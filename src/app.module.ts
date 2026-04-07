import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { DatabaseModule } from './database/database.module';
import { OrderModule } from './order/order.module';

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true,
      store: require('cache-manager-redis-store'),
      host: process.env.REDIS_HOST || 'localhost',
      port: Number(process.env.REDIS_PORT) || 6379,
      ttl: Number(process.env.CACHE_TTL) || 60,
    }),
    DatabaseModule,
    OrderModule,
  ],
})
export class AppModule {}