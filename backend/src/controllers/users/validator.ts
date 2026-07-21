import { z } from 'zod';
import { Role } from '../../enums/role.enum';

export const createUserSchema = z.object({
  firstName: z.string().min(2).max(100),

  lastName: z.string().min(2).max(100),

  email: z.string().email(),

  password: z.string().min(6),

  role: z.nativeEnum(Role).optional(),

  profilePic: z.string().nullable().optional(),
});

export const updateUserSchema = createUserSchema.partial();

export const updateUserStatusSchema = z.object({
  isActive: z.boolean(),
});
