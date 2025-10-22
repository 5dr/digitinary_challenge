const { Sequelize } = require("sequelize");
import { default as config } from "../config";

export const sequelize = new Sequelize(
  config.DATA_BASE.NAME,
  config.DATA_BASE.USER,
  config.DATA_BASE.PASSWORD,
  {
    host: config.DATA_BASE.HOST,
    port: config.DATA_BASE.PORT,
    dialect: "mysql",
    charset: "utf8",
  }
);
