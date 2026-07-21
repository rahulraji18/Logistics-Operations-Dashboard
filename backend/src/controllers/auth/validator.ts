import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string({
      error: "Email is required",
    })
    .trim()
    .email("Invalid email address"),

  password: z
    .string({
      error: "Password is required",
    })
    .min(6, "Password must be at least 6 characters"),
});

export type LoginDto = z.infer<typeof loginSchema>;

export const updateProfileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .max(100)
    .optional(),

  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .max(100)
    .optional(),

  profilePic: z
    .string()
    .url("Invalid profile image URL")
    .nullable()
    .optional(),
});

export type UpdateProfileDto = z.infer<typeof updateProfileSchema>;

export const changePasswordSchema = z.object({
  currentPassword: z
    .string({
      error: "Current password is required",
    })
    .min(6),

  newPassword: z
    .string({
      error: "New password is required",
    })
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
      "Password must contain uppercase, lowercase, number and special character"
    ),
});

export type ChangePasswordDto = z.infer<typeof changePasswordSchema>;