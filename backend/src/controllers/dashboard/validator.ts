import { z } from 'zod';

export const analyticsSchema = z.object({
  year: z
    .string()
    .regex(/^\d{4}$/, 'Year must be a valid 4-digit year')
    .optional(),

  month: z
    .string()
    .regex(/^(0?[1-9]|1[0-2])$/, 'Month must be between 1 and 12')
    .optional(),

  range: z.enum(['7d', '30d', '90d']).optional(),
});

export type AnalyticsDto = z.infer<typeof analyticsSchema>;
