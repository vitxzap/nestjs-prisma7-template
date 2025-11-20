import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { parsedEnv } from 'config/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(parsedEnv.PORT ?? 3000);
}
bootstrap();
