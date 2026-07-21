import { QueryInterface, DataTypes } from "sequelize";
// import { DeliveryExecutiveStatus } from "../../enums/delivery-executive-status.enum";

export default {
  async up(queryInterface: QueryInterface) {
    const DELIVERY_EXECUTIVE_STATUSES = [
  "AVAILABLE",
  "ON_DELIVERY",
  "OFF_DUTY",
];
    await queryInterface.createTable("delivery_executives", {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },

      first_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      last_name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },

      phone: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },

      vehicle_number: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      profile_pic: {
        type: DataTypes.TEXT,
        allowNull: true,
      },

      status: {
        type: DataTypes.ENUM(...DELIVERY_EXECUTIVE_STATUSES),
        allowNull: false,
        defaultValue: "AVAILABLE",
      },

      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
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
    await queryInterface.dropTable("delivery_executives");
  },
};