import { Controller, Logger } from '@nestjs/common';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';

@Controller()
export class OrderConsumer {
  private readonly logger = new Logger(OrderConsumer.name);

  @EventPattern('order_created')
  handleOrderCreated(@Payload() data: any, @Ctx() context: RmqContext) {
    this.logger.log(`Order processed: ${JSON.stringify(data)}`);

    const channel = context.getChannelRef();
    const message = context.getMessage();
    channel.ack(message);
  }
}