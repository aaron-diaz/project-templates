// src/config/database.ts
import { PrismaClient } from '@prisma/client';
import { config } from './index';

export const prisma = new PrismaClient({
  log: config.nodeEnv === 'development' ? ['query', 'error', 'warn'] : ['error'],
});
