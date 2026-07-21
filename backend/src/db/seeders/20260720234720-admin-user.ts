import { QueryInterface } from "sequelize";
import bcrypt from "bcryptjs";

export default {
  async up(queryInterface: QueryInterface) {
    const password = await bcrypt.hash("Admin@123", 10);

    await queryInterface.bulkInsert("users", [
      {
        id: "11111111-1111-1111-1111-111111111111",
        first_name: "Super",
        last_name: "Admin",
        email: "admin@logistics.com",
        password,
        role: "SUPER_ADMIN",
        profile_pic: null,
        is_active: true,
        last_login: null,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface: QueryInterface) {
    await queryInterface.bulkDelete("users", {
      email: "admin@logistics.com",
    });
  },
};