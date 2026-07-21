import { z } from 'zod';
import { DeliveryExecutiveStatus } from '../../enums/delivery-executive-status.enum';

export const createDeliveryExecutiveSchema = z.object({
  firstName: z.string().trim().min(2).max(100),

  lastName: z.string().trim().min(2).max(100),

  email: z.string().email(),

  phone: z.string().min(10).max(15),

  vehicleNumber: z.string().trim().min(3),

  profilePic: z.string().optional().nullable(),

  status: z.nativeEnum(DeliveryExecutiveStatus).optional(),
});

export const updateDeliveryExecutiveSchema =
  createDeliveryExecutiveSchema.partial();

export const updateStatusSchema = z.object({
  status: z.nativeEnum(DeliveryExecutiveStatus),
});
