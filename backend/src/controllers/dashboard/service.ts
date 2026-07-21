import Shipment from '../../db/models/shipment.model';
import DeliveryExecutive from '../../db/models/delivery-executive.model';
import { fn, col, where, Op } from 'sequelize';
import { ShipmentStatus } from '../../enums/shipment-status.enum';

interface AnalyticsDto {
  year?: string;
  month?: string;
  range?: '7d' | '30d' | '90d';
}

const toGraphStatus = (status?: string) => {
  const key = status?.toUpperCase() ?? '';
  if (key === 'DELIVERED') return 'delivered';
  if (key === 'IN_TRANSIT' || key === 'PICKED_UP' || key === 'OUT_FOR_DELIVERY')
    return 'inTransit';
  return 'delayed';
};

export const getKPIsService = async () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [totalShipments, deliveredToday, inTransit, delayed, totalExecutives] =
    await Promise.all([
      Shipment.count(),

      Shipment.count({
        where: {
          status: ShipmentStatus.DELIVERED,
          updatedAt: {
            [Op.gte]: today,
          },
        },
      }),

      Shipment.count({
        where: {
          status: [
            ShipmentStatus.IN_TRANSIT,
            ShipmentStatus.PICKED_UP,
            ShipmentStatus.OUT_FOR_DELIVERY,
          ],
        },
      }),

      Shipment.count({
        where: {
          status: [ShipmentStatus.FAILED, ShipmentStatus.CANCELLED],
        },
      }),

      DeliveryExecutive.count(),
    ]);

  const onTimeRate =
    totalShipments === 0
      ? 100
      : Math.round(((totalShipments - delayed) / totalShipments) * 100);

  return {
    totalShipments,
    inTransit,
    deliveredToday,
    delayed,
    activeExecutives: totalExecutives,
    onTimeRate,
  };
};

export const getAnalyticsService = async ({
  year,
  month,
  range = '30d',
}: AnalyticsDto) => {
  const filters: any[] = [];

  if (year) {
    filters.push(where(fn('EXTRACT', 'YEAR', col('created_at')), year));
  }

  if (month) {
    filters.push(where(fn('EXTRACT', 'MONTH', col('created_at')), month));
  }

  const days = Number(range.replace('d', ''));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - days + 1);

  const analyticsRows = await Shipment.findAll({
    attributes: [
      [fn('DATE_TRUNC', 'day', col('created_at')), 'date'],
      'status',
      [fn('COUNT', col('id')), 'count'],
    ],
    where: {
      ...(filters.length ? { [Op.and]: filters } : {}),
      createdAt: {
        [Op.gte]: startDate,
      },
    },
    group: [fn('DATE_TRUNC', 'day', col('created_at')), 'status'],
    order: [[fn('DATE_TRUNC', 'day', col('created_at')), 'ASC']],
    raw: true,
  });

  const pointMap = new Map<
    string,
    { label: string; delivered: number; inTransit: number; delayed: number }
  >();

  for (let i = 0; i < days; i += 1) {
    const current = new Date(startDate);
    current.setDate(startDate.getDate() + i);
    const key = current.toISOString().slice(0, 10);
    pointMap.set(key, {
      label: current.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      }),
      delivered: 0,
      inTransit: 0,
      delayed: 0,
    });
  }

  analyticsRows.forEach((row: any) => {
    const dateValue = row.date instanceof Date ? row.date : new Date(row.date);
    const key = dateValue.toISOString().slice(0, 10);
    const point = pointMap.get(key);
    if (!point) return;

    const count = Number(row.count) || 0;
    const bucket = toGraphStatus(row.status);
    point[bucket] += count;
  });

  return Array.from(pointMap.values());
};
