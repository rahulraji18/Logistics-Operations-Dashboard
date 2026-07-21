import { Request, Response } from 'express';

import {
  createDeliveryExecutiveSchema,
  updateDeliveryExecutiveSchema,
  updateStatusSchema,
} from './validator';

import {
  createExecutiveService,
  findAllExecutivesService,
  findExecutiveService,
  updateExecutiveService,
  deleteExecutiveService,
  updateExecutiveStatusService,
} from './service';

export const create = async (req: Request, res: Response) => {
  try {
    const body = createDeliveryExecutiveSchema.parse(req.body);

    const executive = await createExecutiveService(body);

    res.status(201).json({
      success: true,

      message: 'Delivery executive created successfully',

      data: executive,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const findAll = async (req: Request, res: Response) => {
  try {
    const executives = await findAllExecutivesService(req.query);

    res.status(200).json({
      success: true,

      ...executives,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};

export const findOne = async (req: Request, res: Response) => {
  try {
    const executive = await findExecutiveService(req.params.id as string);

    res.status(200).json({
      success: true,

      data: executive,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,

      message: error.message,
    });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const body = updateDeliveryExecutiveSchema.parse(req.body);

    const executive = await updateExecutiveService(req.params.id as string, body);

    res.status(200).json({
      success: true,

      message: 'Delivery executive updated successfully',

      data: executive,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const deleteExecutive = async (req: Request, res: Response) => {
  try {
    await deleteExecutiveService(req.params.id as string);

    res.status(200).json({
      success: true,

      message: 'Delivery executive deleted successfully',
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,

      message: error.message,
    });
  }
};

export const updateStatus = async (req: Request, res: Response) => {
  try {
    const body = updateStatusSchema.parse(req.body);

    const executive = await updateExecutiveStatusService(
      req.params.id as string,
      body.status,
    );

    res.status(200).json({
      success: true,

      message: 'Delivery executive status updated successfully',

      data: executive,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};
