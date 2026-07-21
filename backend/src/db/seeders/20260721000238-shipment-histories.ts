import { QueryInterface } from "sequelize";

export default {
  async up(queryInterface: QueryInterface) {
    await queryInterface.bulkInsert("shipment_histories", [
      {
        id: "66666666-6666-6666-6666-666666666666",
        shipment_id: "44444444-4444-4444-4444-444444444444",
        status: "PENDING",
        remarks: "Shipment Created",
        updated_by: "11111111-1111-1111-1111-111111111111",
        created_at: new Date(),
      },
      {
        id: "77777777-7777-7777-7777-777777777777",
        shipment_id: "55555555-5555-5555-5555-555555555555",
        status: "IN_TRANSIT",
        remarks: "Picked Up",
        updated_by: "11111111-1111-1111-1111-111111111111",
        created_at: new Date(),
      },
    ]);
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.bulkDelete("shipment_histories", {});
  },
};