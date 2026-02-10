import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('hotel', {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  address: text().notNull(),
  city: text().notNull(),
  zip_code: text().notNull(),
  country_code: text().notNull(),
  provider_id: text().notNull(),
  provider: text().notNull(),
  lat: text().notNull(),
  lng: text().notNull(),
  star: integer().notNull(),
  score: integer().notNull(),
  type: text().notNull(),
  timezone: text().notNull(),
  createdAt: integer({ mode: 'timestamp' }).notNull(),
  updateddAt: integer({ mode: 'timestamp' }).notNull(),
})
