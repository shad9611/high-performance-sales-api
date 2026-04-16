import { z } from 'zod';

export const envSchema = z.object({
  DB_NAME: z.string().min(1, 'DB_NAME is required'),
  DB_USER: z.string().min(1, 'DB_USER is required'),
  DB_PASS: z.string().min(1, 'DB_PASS is required'),
  DB_HOST: z.string().min(1, 'DB_HOST is required'),
  DB_PORT: z.string().regex(/^\d+$/, 'DB_PORT must be a number').transform(val => parseInt(val, 10)),
});

export type EnvConfig = z.infer<typeof envSchema>;