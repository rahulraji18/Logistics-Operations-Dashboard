import { z } from 'zod';
import { ShipmentStatus } from '../../enums/shipment-status.enum';

export const createShipmentSchema = z.object({
  customerName: z.string().min(2).max(100),

  customerPhone: z.string().min(10).max(15),

  pickupAddress: z.string().min(5),

  deliveryAddress: z.string().min(5),

  packageWeight: z.number().positive(),

  executiveId: z.string().uuid().nullable().optional(),
});

export const updateShipmentSchema = createShipmentSchema.partial();

export const updateShipmentStatusSchema = z.object({
  status: z.nativeEnum(ShipmentStatus),

  remarks: z.string().optional().nullable(),
});
