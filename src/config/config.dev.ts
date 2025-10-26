import { Config } from "./../types/config";
const dotenv = require("dotenv");
dotenv.config();

const dev: Config = {
  ENV: process.env.NODE_ENV,
  PORT: process.env.DEV_PORT,
  HOST: process.env.DEV_HOST,
  JWT: {
    JWT_SECRET: process.env.JWT_SECRET,
    EXPIRES_IN: process.env.EXPIRES_IN,
  },
  DATA_BASE: {
    HOST: process.env.DEV_DB_HOST,
    PORT: process.env.DEV_DB_PORT,
    USER: process.env.DEV_DB_USER,
    PASSWORD: process.env.DEV_DB_PASSWORD,
    NAME: process.env.DEV_DB_NAME,
  },
  APP_DEPLOYED: process.env.APP_DEPLOYED,
  SEND_GRID_API_KEY: process.env.SEND_GRID_API_KEY,
  TMDB_API_KEY: process.env.TMDB_API_KEY,
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: process.env.REDIS_PORT,
};
export default dev;
