import {
  CreationOptional,
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from 'sequelize';

import { ShipmentStatus } from '../../enums/shipment-status.enum';
import sequelize from '../../config/database';

class ShipmentHistory extends Model<
  InferAttributes<ShipmentHistory>,
  InferCreationAttributes<ShipmentHistory>
> {
  declare id: CreationOptional<string>;

  declare shipmentId: string;

  declare status: ShipmentStatus;

  declare remarks: CreationOptional<string | null>;

  declare updatedBy: string;

  declare readonly createdAt: CreationOptional<Date>;
}

ShipmentHistory.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    shipmentId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'shipment_id',
    },

    status: {
      type: DataTypes.ENUM(...Object.values(ShipmentStatus)),
      allowNull: false,
    },

    remarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    updatedBy: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'updated_by',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at',
    },
  },
  {
    sequelize,
    tableName: 'shipment_histories',
    updatedAt: false,
    timestamps: true,
    underscored: true,
  },
);

export default ShipmentHistory;
