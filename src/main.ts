import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672'],
      queue: process.env.RABBITMQ_QUEUE || 'order_queue',
      queueOptions: {
        durable: true,
      },
      noAck: false,
    },
  });

  const port = Number(process.env.PORT) || 3000;

  await app.startAllMicroservices();
  await app.listen(port);

  console.log(`HTTP server running on http://localhost:${port}`);
}
bootstrap();