import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from 'sequelize';

import sequelize from '../../config/database';
import { DeliveryExecutiveStatus } from '../../enums/delivery-executive-status.enum';

class DeliveryExecutive extends Model<
  InferAttributes<DeliveryExecutive>,
  InferCreationAttributes<DeliveryExecutive>
> {
  declare id: CreationOptional<string>;

  declare firstName: string;

  declare lastName: string;

  declare email: string;

  declare phone: string;

  declare vehicleNumber: string;

  declare profilePic: CreationOptional<string | null>;

  declare status: CreationOptional<DeliveryExecutiveStatus>;

  declare isActive: CreationOptional<boolean>;

  declare readonly createdAt: CreationOptional<Date>;

  declare readonly updatedAt: CreationOptional<Date>;
}

DeliveryExecutive.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'first_name',
    },

    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'last_name',
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },

    vehicleNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'vehicle_number',
    },

    profilePic: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'profile_pic',
    },

    status: {
      type: DataTypes.ENUM(...Object.values(DeliveryExecutiveStatus)),
      defaultValue: DeliveryExecutiveStatus.AVAILABLE,
    },

    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: 'is_active',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "created_at",
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "updated_at",
    },
  },
  {
    sequelize,
    tableName: 'delivery_executives',
    timestamps: true,
    underscored: true,
  },
);

export default DeliveryExecutive;
