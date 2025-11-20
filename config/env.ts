import z from 'zod';
import 'dotenv/config';
import { Logger } from '@nestjs/common';
const envSchema = z.object({
  
  // Application
  NODE_ENV: z.enum(['production', 'development']).default('development'),
  PORT: z.coerce.number().optional().default(3000),

  // Prisma
  DATABASE_URL: z.string().nonempty().nonoptional(),

  // Postgres
  POSTGRES_DB: z.string().nonempty().nonoptional(),
  POSTGRES_USER: z.string().nonempty().default('postgres').nonoptional(),
  POSTGRES_PASSWORD: z.string().nonempty().nonoptional(),
});


// Exposing env type
export type Environment = z.infer<typeof envSchema>

// parsed schema
export const parsedEnv = envSchema.parse(process.env);

// Validates all enviroment variables, used on ConfigModule
export function validateEnv(config: Record<string, unknown>) {
  const logger = new Logger('Environment');
  const parsedEnv = envSchema.safeParse(config);
  if (parsedEnv.error) {
    logger.error(
      `An error occured when trying to load env variables: ${parsedEnv.error.message}`,
    );
  }
  logger.log('Environment variables initialized');
  return parsedEnv;
}
