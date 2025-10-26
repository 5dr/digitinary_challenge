export type Config = {
  ENV: string;
  PORT: string;
  HOST: string;
  JWT: {
    JWT_SECRET: string;
    EXPIRES_IN: string;
  };
  DATA_BASE: {
    HOST: string;
    PORT: string;
    USER: string;
    PASSWORD: string;
    NAME: string;
  };
  APP_DEPLOYED: string;
  TMDB_API_KEY: string;
  REDIS_HOST: string;
  REDIS_PORT: string;
  SEND_GRID_API_KEY?: string;
  APP_NAME?: string;
  LOG_LEVEL?: string;
};
