import sequelize from "../config/database";

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:");
    console.error(error);
  } finally {
    await sequelize.close();
  }
})();