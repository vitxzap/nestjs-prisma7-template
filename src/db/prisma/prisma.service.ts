import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Environment } from 'config/env';
import { PrismaClient } from 'generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(private readonly configService: ConfigService<Environment>) {
    const database = configService.getOrThrow('DATABASE_URL');
    const adapter = new PrismaPg({
      connectionString: database,
    });
    super({ adapter });
  }
}
