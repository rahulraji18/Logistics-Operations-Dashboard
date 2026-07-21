import { Op } from 'sequelize';

import User from '../../db/models/user.model';

import bcrypt from 'bcrypt';
import env from '../../config/env';

import { Role } from '../../enums/role.enum';

interface UserQuery {
  page?: string;

  limit?: string;

  search?: string;

  role?: Role;
}

export const createUserService = async (data: any) => {
  const exists = await User.findOne({
    where: {
      email: data.email,
    },
  });

  if (exists) {
    throw new Error('Email already exists');
  }

  const hashedPassword = await bcrypt.hash(
    data.password,
    env.BCRYPT_SALT_ROUNDS,
  );

  return await User.create({
    ...data,

    password: hashedPassword,
  });
};

export const getAllUsersService = async (query: UserQuery) => {
  const page = Number(query.page) || 1;

  const limit = Number(query.limit) || 10;

  const offset = (page - 1) * limit;

  const where: any = {};

  if (query.search) {
    where[Op.or] = [
      {
        firstName: {
          [Op.iLike]: `%${query.search}%`,
        },
      },

      {
        lastName: {
          [Op.iLike]: `%${query.search}%`,
        },
      },

      {
        email: {
          [Op.iLike]: `%${query.search}%`,
        },
      },
    ];
  }

  if (query.role) {
    where.role = query.role;
  }

  const { rows, count } = await User.findAndCountAll({
    where,

    attributes: {
      exclude: ['password'],
    },

    limit,

    offset,

    order: [['createdAt', 'DESC']],
  });

  return {
    data: rows,

    pagination: {
      total: count,

      page,

      limit,

      totalPages: Math.ceil(count / limit),
    },
  };
};

export const getUserByIdService = async (id: string) => {
  const user = await User.findByPk(id, {
    attributes: {
      exclude: ['password'],
    },
  });

  if (!user) {
    throw new Error('User not found');
  }

  return user;
};

export const updateUserService = async (id: string, data: any) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error('User not found');
  }

  if (data.password) {
    data.password = await bcrypt.hash(data.password, env.BCRYPT_SALT_ROUNDS);
  }

  await user.update(data);

  return user;
};

export const deleteUserService = async (id: string) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error('User not found');
  }

  await user.destroy();
};

export const updateUserStatusService = async (
  id: string,
  isActive: boolean,
) => {
  const user: any = await User.findByPk(id);

  if (!user) {
    throw new Error('User not found');
  }

  user.isActive = isActive;

  await user.save();

  return user;
};
