import { Request, Response } from 'express';
import { getKPIsService, getAnalyticsService } from './service';

import { analyticsSchema } from './validator';

export const getKPIs = async (req: Request, res: Response) => {
  try {
    const data = await getKPIsService();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const query = analyticsSchema.parse(req.query);

    const data = await getAnalyticsService(query);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
