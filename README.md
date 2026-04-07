# GPT Order Processor API

A production-style backend project built with **NestJS**, **TypeScript**, **PostgreSQL**, **Redis**, **RabbitMQ**, **Drizzle ORM**, and **Docker**.

## Overview

This project simulates a simple order processing system.

When a user creates an order:

1. The order is saved in **PostgreSQL**
2. Cached order data is cleared in **Redis**
3. An event is published to **RabbitMQ**
4. A background consumer processes the event

This project demonstrates a real backend architecture with synchronous and asynchronous workflows.

---

## Tech Stack

* NestJS
* TypeScript
* Drizzle ORM
* PostgreSQL
* Redis
* RabbitMQ
* Docker Compose

---

## Features

* Create orders with `POST /orders`
* Fetch orders with `GET /orders`
* Store persistent data in PostgreSQL
* Cache order reads with Redis
* Publish order events with RabbitMQ
* Consume background events asynchronously
* Validate request payloads with DTOs
* Use environment-based configuration with `.env`

---

## Architecture Flow

### Write Flow

```text
Client
→ POST /orders
→ OrderController
→ OrderService
→ PostgreSQL (save order)
→ Redis (invalidate cache)
→ RabbitMQ (publish event)
→ OrderConsumer (process event)
```

### Read Flow

```text
Client
→ GET /orders
→ OrderController
→ OrderService
→ Redis cache check
   ↳ cache hit → return cached data
   ↳ cache miss → fetch from PostgreSQL → cache result → return data
```

---

## Project Structure

```text
src/
  database/
    database.constants.ts
    database.module.ts
    database.provider.ts
    schema/
      orders.schema.ts

  order/
    dto/
      create-order.dto.ts
    order.consumer.ts
    order.controller.ts
    order.module.ts
    order.service.ts

  app.module.ts
  main.ts
```

---

## Environment Variables

Create a `.env` file in the root:

```env
PORT=3000

DATABASE_URL=postgresql://postgres:postgres@localhost:5432/order_processor

REDIS_HOST=localhost
REDIS_PORT=6379
CACHE_TTL=60

RABBITMQ_URL=amqp://guest:guest@localhost:5672
RABBITMQ_QUEUE=order_queue
```

---

## Running Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Start infrastructure

```bash
docker compose up -d
```

### 3. Run migrations

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

### 4. Start the app

```bash
npm run start:dev
```

---

## API Endpoints

### Create Order

`POST /orders`

```json
{
  "userId": 1,
  "productName": "Keyboard",
  "quantity": 2,
  "price": 100
}
```

### Get Orders

`GET /orders`

Returns all orders (uses Redis cache when available).

---

## Test Commands

### Create order

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "productName": "Keyboard",
    "quantity": 2,
    "price": 100
  }'
```

### Get orders

```bash
curl http://localhost:3000/orders
```

---

## What I Learned

* NestJS modules, controllers, and services
* Dependency injection in NestJS
* PostgreSQL integration with Drizzle ORM
* Database migrations
* Redis caching patterns
* RabbitMQ event-driven architecture
* Dockerized backend development
* Environment-based configuration
* Debugging backend tooling and infrastructure issues

---

## Future Improvements

* Add Swagger API documentation
* Add unit and integration tests
* Add authentication and authorization
* Add order status updates
* Add dead-letter queue handling
* Add AWS deployment

---

## Author

Built by Arinze
