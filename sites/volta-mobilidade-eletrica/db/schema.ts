import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
export const store = sqliteTable('store', { id: text('id').primaryKey(), data: text('data').notNull() });
