import { Request, Response } from 'express';

import {
  createShipmentSchema,
  updateShipmentSchema,
  updateShipmentStatusSchema,
} from './validator';

import * as service from './service';

export const createShipment = async (req: Request, res: Response) => {
  try {
    const body = createShipmentSchema.parse(req.body);

    const shipment = await service.createShipmentService(
      body,
      (req as any).user.id,
    );

    res.status(201).json({
      success: true,

      data: shipment,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const getShipments = async (req: Request, res: Response) => {
  try {
    const result = await service.getShipmentsService(req.query);

    res.json({
      success: true,

      ...result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};

export const getShipmentById = async (req: Request, res: Response) => {
  try {
    const shipment = await service.getShipmentByIdService(req.params.id as string);

    res.json({
      success: true,

      data: shipment,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,

      message: error.message,
    });
  }
};

export const updateShipment = async (req: Request, res: Response) => {
  try {
    const body = updateShipmentSchema.parse(req.body);

    const shipment = await service.updateShipmentService(req.params.id as string, body);

    res.json({
      success: true,

      data: shipment,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const deleteShipment = async (req: Request, res: Response) => {
  await service.deleteShipmentService(req.params.id as string);

  res.json({
    success: true,

    message: 'Shipment deleted',
  });
};

export const updateShipmentStatus = async (req: Request, res: Response) => {
  try {
    const body = updateShipmentStatusSchema.parse(req.body);

    const shipment = await service.updateShipmentStatusService(
      req.params.id as string,

      body.status,

      body.remarks || null,

      (req as any).user.id,
    );

    res.json({
      success: true,

      data: shipment,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const getShipmentHistory = async (req: Request, res: Response) => {
  const history = await service.getShipmentHistoryService(req.params.id as string);

  res.json({
    success: true,

    data: history,
  });
};
