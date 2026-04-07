import { Body, Controller, Get, Post } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async create(@Body() body: CreateOrderDto) {
    return this.orderService.createOrder(body);
  }

  @Get()
    async findAll() {
    return this.orderService.getOrders();
  }

}