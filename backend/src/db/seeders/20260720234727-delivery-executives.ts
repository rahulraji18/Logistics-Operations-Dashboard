import { QueryInterface } from "sequelize";

export default {
  async up(queryInterface: QueryInterface) {
    await queryInterface.bulkInsert("delivery_executives", [
      {
        id: "22222222-2222-2222-2222-222222222222",
        first_name: "Rahul",
        last_name: "Driver",
        email: "rahul.driver@logistics.com",
        phone: "9876543210",
        vehicle_number: "KL01AB1234",
        profile_pic: null,
        status: "AVAILABLE",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: "33333333-3333-3333-3333-333333333333",
        first_name: "Arun",
        last_name: "Driver",
        email: "arun.driver@logistics.com",
        phone: "9876543211",
        vehicle_number: "KL07CD5678",
        profile_pic: null,
        status: "ON_DELIVERY",
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.bulkDelete("delivery_executives", {});
  },
};