import { Sequelize } from "sequelize";
import logger from "./logger";
import env from "./env";

const sequelize = new Sequelize(env.DATABASE_URL, {
  dialect: "postgres",
  logging:
    env.NODE_ENV === "development"
      ? (msg) => logger.debug(msg)
      : false,

  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

export default sequelize;