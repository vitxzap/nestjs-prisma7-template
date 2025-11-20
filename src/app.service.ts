import { Injectable } from '@nestjs/common';
import { PrismaService } from './db/prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prismaService: PrismaService) {}
  async getHello(): Promise<string> {
    return await this.prismaService
      .$queryRaw`SELECT 'Hello World from postgres' AS Message`;
  }
}
