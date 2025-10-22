import pino from 'pino';
import { APP_NAME, LOG_LEVEL } from './config';

export const logger = pino({
  name: APP_NAME || 'leap',
  level: LOG_LEVEL || 'debug'
});
