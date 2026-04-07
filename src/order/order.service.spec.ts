import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { ClientProxy } from '@nestjs/microservices';
import { desc } from 'drizzle-orm';
import { DRIZZLE } from '../database/database.constants';
import { CreateOrderDto } from './dto/create-order.dto';
import { orders } from '../database/schema/orders.schema';

@Injectable()
export class OrderService {
  constructor(
    @Inject(DRIZZLE) private db: any,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    @Inject('ORDER_SERVICE') private orderClient: ClientProxy,
  ) {}

  async createOrder(data: CreateOrderDto) {
    const result = await this.db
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

    this.orderClient.emit('order_created', createdOrder);

    return createdOrder;
  }

  async getOrders() {
    const cachedOrders = await this.cacheManager.get('orders');

    if (cachedOrders) {
      console.log('Returning orders from Redis cache');
      return cachedOrders;
    }

    console.log('Returning orders from PostgreSQL');

    const dbOrders = await this.db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt));

    await this.cacheManager.set('orders', dbOrders, 60000);

    return dbOrders;
  }
}