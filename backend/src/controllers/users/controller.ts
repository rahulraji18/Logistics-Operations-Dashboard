import { Request, Response } from 'express';

import {
  createUserSchema,
  updateUserSchema,
  updateUserStatusSchema,
} from './validator';

import * as service from './service';

export const createUser = async (req: Request, res: Response) => {
  try {
    const body = createUserSchema.parse(req.body);

    const user = await service.createUserService(body);

    res.status(201).json({
      success: true,

      message: 'User created successfully',

      data: user,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await service.getAllUsersService(req.query);

    res.json({
      success: true,

      ...users,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await service.getUserByIdService(req.params.id as string);

    res.json({
      success: true,

      data: user,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,

      message: error.message,
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const body = updateUserSchema.parse(req.body);

    const user = await service.updateUserService(
      req.params.id as string,

      body,
    );

    res.json({
      success: true,

      data: user,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    await service.deleteUserService(req.params.id as string);

    res.json({
      success: true,

      message: 'User deleted successfully',
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,

      message: error.message,
    });
  }
};

export const updateUserStatus = async (req: Request, res: Response) => {
  try {
    const body = updateUserStatusSchema.parse(req.body);

    const user = await service.updateUserStatusService(
      req.params.id as string,

      body.isActive,
    );

    res.json({
      success: true,

      message: 'User status updated',

      data: user,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};
