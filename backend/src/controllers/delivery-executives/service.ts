import { Op } from 'sequelize';

import DeliveryExecutive from '../../db/models/delivery-executive.model';

import { DeliveryExecutiveStatus } from '../../enums/delivery-executive-status.enum';

interface FindAllQuery {
  page?: string;

  limit?: string;

  search?: string;

  sortBy?: string;

  order?: string;

  status?: DeliveryExecutiveStatus;
}

export const createExecutiveService = async (data: any) => {
  const exists = await DeliveryExecutive.findOne({
    where: {
      email: data.email,
    },
  });

  if (exists) {
    throw new Error('Delivery executive already exists');
  }

  return await DeliveryExecutive.create(data);
};

export const findAllExecutivesService = async (query: FindAllQuery) => {
  const page = Number(query.page) || 1;

  const limit = Number(query.limit) || 10;

  const offset = (page - 1) * limit;

  const search = query.search || '';

  const where: any = {};

  if (search) {
    where[Op.or] = [
      {
        firstName: {
          [Op.iLike]: `%${search}%`,
        },
      },

      {
        lastName: {
          [Op.iLike]: `%${search}%`,
        },
      },

      {
        email: {
          [Op.iLike]: `%${search}%`,
        },
      },

      {
        phone: {
          [Op.iLike]: `%${search}%`,
        },
      },
    ];
  }

  if (query.status) {
    where.status = query.status;
  }

  const allowedSort = ['firstName', 'lastName', 'createdAt'];

  const sortBy = allowedSort.includes(query.sortBy!)
    ? query.sortBy!
    : 'createdAt';

  const order = query.order === 'ASC' ? 'ASC' : 'DESC';

  const { rows, count } = await DeliveryExecutive.findAndCountAll({
    where,

    limit,

    offset,

    order: [[sortBy, order]],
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

export const findExecutiveService = async (id: string) => {
  const executive = await DeliveryExecutive.findByPk(id);

  if (!executive) {
    throw new Error('Delivery executive not found');
  }

  return executive;
};

export const updateExecutiveService = async (id: string, data: any) => {
  const executive = await DeliveryExecutive.findByPk(id);

  if (!executive) {
    throw new Error('Delivery executive not found');
  }

  await executive.update(data);

  return executive;
};

export const deleteExecutiveService = async (id: string) => {
  const executive = await DeliveryExecutive.findByPk(id);

  if (!executive) {
    throw new Error('Delivery executive not found');
  }

  await executive.destroy();
};

export const updateExecutiveStatusService = async (
  id: string,
  status: DeliveryExecutiveStatus,
) => {
  const executive: any = await DeliveryExecutive.findByPk(id);

  if (!executive) {
    throw new Error('Delivery executive not found');
  }

  executive.status = status;

  await executive.save();

  return executive;
};
