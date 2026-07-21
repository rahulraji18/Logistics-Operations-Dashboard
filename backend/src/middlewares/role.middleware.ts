import { NextFunction, Request, Response } from 'express';
import { Role } from '../enums/role.enum';

export const authorize =
  (...roles: Role[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const user = req?.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    // Allow super admins to bypass role restrictions
    if (user.role === Role.SUPER_ADMIN) {
      return next();
    }

    if (!roles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden',
      });
    }

    next();
  };
