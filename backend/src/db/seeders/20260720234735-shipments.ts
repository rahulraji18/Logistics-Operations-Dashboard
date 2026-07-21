import { QueryInterface } from "sequelize";

export default {
  async up(queryInterface: QueryInterface) {
    await queryInterface.bulkInsert("shipments", [
      {
        id: "44444444-4444-4444-4444-444444444444",
        tracking_number: "TRK100001",
        customer_name: "John Doe",
        customer_phone: "9876543212",
        pickup_address: "Kochi",
        delivery_address: "Trivandrum",
        package_weight: 2.5,
        status: "PENDING",
        executive_id: "22222222-2222-2222-2222-222222222222",
        created_by: "11111111-1111-1111-1111-111111111111",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: "55555555-5555-5555-5555-555555555555",
        tracking_number: "TRK100002",
        customer_name: "Alice",
        customer_phone: "9876543213",
        pickup_address: "Kollam",
        delivery_address: "Kottayam",
        package_weight: 5,
        status: "IN_TRANSIT",
        executive_id: "33333333-3333-3333-3333-333333333333",
        created_by: "11111111-1111-1111-1111-111111111111",
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.bulkDelete("shipments", {});
  },
};