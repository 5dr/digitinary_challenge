import { Config } from "../types/config";
const dotenv = require("dotenv");
dotenv.config();

const tests: Config = {
  ENV: process.env.NODE_ENV,
  PORT: process.env.TEST_PORT,
  HOST: process.env.TEST_HOST,
  JWT: {
    JWT_SECRET: process.env.JWT_SECRET,
    EXPIRES_IN: process.env.EXPIRES_IN,
  },
  DATA_BASE: {
    HOST: process.env.TEST_DB_HOST,
    PORT: process.env.TEST_DB_PORT,
    USER: process.env.TEST_DB_USER,
    PASSWORD: process.env.TEST_DB_PASSWORD,
    NAME: process.env.TEST_DB_NAME,
  },
  APP_DEPLOYED: process.env.APP_DEPLOYED,
  SEND_GRID_API_KEY: process.env.SEND_GRID_API_KEY,
  TMDB_API_KEY: process.env.TMDB_API_KEY,
  APP_NAME: process.env.APP_NAME,
  LOG_LEVEL: process.env.LOG_LEVEL,
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: process.env.REDIS_PORT,
};
export default tests;
