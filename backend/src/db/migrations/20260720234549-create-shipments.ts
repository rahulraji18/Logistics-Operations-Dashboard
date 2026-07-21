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
    await queryInterface.createTable('shipments', {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },

      tracking_number: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },

      customer_name: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },

      customer_phone: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },

      pickup_address: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      delivery_address: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      package_weight: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },

      status: {
        type: DataTypes.ENUM(...SHIPMENT_STATUSES),
        allowNull: false,
        defaultValue: 'PENDING',
      },

      executive_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'delivery_executives',
          key: 'id',
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      },

      created_by: {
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

      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    });
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.dropTable('shipments');
  },
};
