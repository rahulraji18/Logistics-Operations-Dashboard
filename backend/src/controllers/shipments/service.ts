import { Op } from 'sequelize';

import Shipment from '../../db/models/shipment.model';
import ShipmentHistory from '../../db/models/shipment_history.model';
import DeliveryExecutive from '../../db/models/delivery-executive.model';

import { ShipmentStatus } from '../../enums/shipment-status.enum';

interface Query {
  page?: string;

  limit?: string;

  search?: string;

  status?: string;

  executiveId?: string;

  sortBy?: string;

  order?: string;
}

export const createShipmentService = async (data: any, userId: string) => {
  const trackingNumber = 'TRK-' + Date.now();

  const shipment = await Shipment.create({
    ...data,

    trackingNumber,

    createdBy: userId,
  });

  return shipment;
};

export const getShipmentsService = async (query: Query) => {
  const page = Number(query.page) || 1;

  const limit = Number(query.limit) || 10;

  const offset = (page - 1) * limit;

  const where: any = {};

  if (query.search) {
    where[Op.or] = [
      {
        trackingNumber: {
          [Op.iLike]: `%${query.search}%`,
        },
      },

      {
        customerName: {
          [Op.iLike]: `%${query.search}%`,
        },
      },

      {
        customerPhone: {
          [Op.iLike]: `%${query.search}%`,
        },
      },
    ];
  }

  if (query.status) {
    const normalizedStatus = query.status.toLowerCase();
    if (normalizedStatus === 'delayed') {
      where.status = [ShipmentStatus.FAILED, ShipmentStatus.CANCELLED];
    } else {
      where.status = query.status.toUpperCase();
    }
  }

  if (query.executiveId) {
    where.executiveId = query.executiveId;
  }

  const sortBy = query.sortBy || 'createdAt';

  const order = query.order === 'ASC' ? 'ASC' : 'DESC';

  const { rows, count } = await Shipment.findAndCountAll({
    where,

    include: [
      {
        model: DeliveryExecutive,
        as: 'deliveryExecutive',
      },
    ],

    limit,

    offset,

    order: [[sortBy, order]],
  });

  return {
    data: rows,

    pagination: {
      total: count,

      page,

      limit,

      totalPages: Math.ceil(count / limit),
    },
  };
};

export const getShipmentByIdService = async (id: string) => {
  const shipment = await Shipment.findByPk(id, {
    include: [
      {
        model: DeliveryExecutive,
        as: 'deliveryExecutive',
      },

      {
        model: ShipmentHistory,
        as: 'history',
      },
    ],
  });

  if (!shipment) {
    throw new Error('Shipment not found');
  }

  return shipment;
};

export const updateShipmentService = async (id: string, data: any) => {
  const shipment = await Shipment.findByPk(id);

  if (!shipment) {
    throw new Error('Shipment not found');
  }

  await shipment.update(data);

  return shipment;
};

export const deleteShipmentService = async (id: string) => {
  const shipment = await Shipment.findByPk(id);

  if (!shipment) {
    throw new Error('Shipment not found');
  }

  await shipment.destroy();
};

export const updateShipmentStatusService = async (
  id: string,
  status: ShipmentStatus,
  remarks: string | null,
  userId: string,
) => {
  const shipment: any = await Shipment.findByPk(id);

  if (!shipment) {
    throw new Error('Shipment not found');
  }

  shipment.status = status;

  await shipment.save();

  await ShipmentHistory.create({
    shipmentId: id,

    status,

    remarks,

    updatedBy: userId,
  });

  return shipment;
};

export const getShipmentHistoryService = async (id: string) => {
  return await ShipmentHistory.findAll({
    where: {
      shipmentId: id,
    },

    order: [['createdAt', 'DESC']],
  });
};
