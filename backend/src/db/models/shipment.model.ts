import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from 'sequelize';

import { ShipmentStatus } from '../../enums/shipment-status.enum';
import sequelize from '../../config/database';

class Shipment extends Model<
  InferAttributes<Shipment>,
  InferCreationAttributes<Shipment>
> {
  declare id: CreationOptional<string>;

  declare trackingNumber: string;

  declare customerName: string;

  declare customerPhone: string;

  declare pickupAddress: string;

  declare deliveryAddress: string;

  declare packageWeight: number;

  declare status: CreationOptional<ShipmentStatus>;

  declare executiveId: string | null;

  declare createdBy: string;

  declare readonly createdAt: CreationOptional<Date>;

  declare readonly updatedAt: CreationOptional<Date>;
}

Shipment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    trackingNumber: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      field: 'tracking_number',
    },

    customerName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'customer_name',
    },

    customerPhone: {
      type: DataTypes.STRING(20),
      allowNull: false,
      field: 'customer_phone',
    },

    pickupAddress: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'pickup_address',
    },

    deliveryAddress: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'delivery_address',
    },

    packageWeight: {
      type: DataTypes.FLOAT,
      allowNull: false,
      field: 'package_weight',
    },

    status: {
      type: DataTypes.ENUM(...Object.values(ShipmentStatus)),
      defaultValue: ShipmentStatus.PENDING,
    },

    executiveId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'executive_id',
    },

    createdBy: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'created_by',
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
    tableName: 'shipments',
    timestamps: true,
    underscored: true,
  },
);

export default Shipment;
