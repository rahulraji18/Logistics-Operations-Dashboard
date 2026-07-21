import { QueryInterface, DataTypes } from 'sequelize';
// import { ShipmentStatus } from "../../enums/shipment-status.enum";

export default {
  async up(queryInterface: QueryInterface) {
    const SHIPMENT_STATUSES = [
      'PENDING',
      'PICKED_UP',
      'IN_TRANSIT',
      'OUT_FOR_DELIVERY',
      'DELIVERED',
      'FAILED',
      'CANCELLED',
    ];
    await queryInterface.createTable('shipment_histories', {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },

      shipment_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'shipments',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },

      status: {
        type: DataTypes.ENUM(...SHIPMENT_STATUSES),
        allowNull: false,
      },

      remarks: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      updated_by: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },

      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('shipment_histories');
  },
};
