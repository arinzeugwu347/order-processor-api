import { Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { DatabaseModule } from './database/database.module';
import { OrderModule } from './order/order.module';

@Module({
  imports: [
    CacheModule.register({
  isGlobal: true,
  store: require('cache-manager-redis-store'),
  url: process.env.REDIS_URL,
  ttl: Number(process.env.CACHE_TTL) || 60,
}),
    DatabaseModule,
    OrderModule,
  ],
})
export class AppModule {}