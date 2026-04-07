import {
    pgTable,
    serial,
    text,
    integer,
    numeric,
    timestamp,
} from "drizzle-orm/pg-core";

export const orders = pgTable('orders', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').notNull(),
    productName: text('product_name').notNull(),
    quantity: integer('quantity').notNull(),
    price: numeric('price', { precision: 10, scale: 2 }).notNull(),
    status: text('status').default('PENDING').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});