import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { ClientProxy } from '@nestjs/microservices';
import { desc } from 'drizzle-orm';
import { DRIZZLE } from '../database/database.constants';
import { db } from '../database/database.provider';
import { CreateOrderDto } from './dto/create-order.dto';
import { orders } from '../database/schema/orders.schema';

@Injectable()
export class OrderService implements OnApplicationBootstrap {
  private readonly logger = new Logger(OrderService.name);

  constructor(
    @Inject(DRIZZLE) private readonly database: typeof db,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    @Inject('ORDER_SERVICE') private readonly orderClient: ClientProxy,
  ) {}

  async onApplicationBootstrap() {
    await this.orderClient.connect();
    this.logger.log('RabbitMQ client connected');
  }

  async createOrder(data: CreateOrderDto) {
    const result = await this.database
      .insert(orders)
      .values({
        userId: data.userId,
        productName: data.productName,
        quantity: data.quantity,
        price: data.price.toString(),
      })
      .returning();

    const createdOrder = result[0];

    await this.cacheManager.del('orders');

    this.logger.log(`Publishing event: ${JSON.stringify(createdOrder)}`);
    this.orderClient.emit('order_created', createdOrder);

    return createdOrder;
  }

  async getOrders() {
    const cachedOrders = await this.cacheManager.get('orders');

    if (cachedOrders) {
      this.logger.log('Returning orders from Redis cache');
      return cachedOrders;
    }

    this.logger.log('Returning orders from PostgreSQL');

    const dbOrders = await this.database
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt));

    await this.cacheManager.set('orders', dbOrders, 60000);

    return dbOrders;
  }
}