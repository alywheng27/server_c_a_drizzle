import { sql } from "drizzle-orm";
import { datetime, int, mssqlTable, varchar } from "drizzle-orm/mssql-core";
import { createInsertSchema, createUpdateSchema, createSelectSchema } from "drizzle-orm/zod";
import type { z } from "zod";

// Dizzle Schema
export const PostTable = mssqlTable("posts", {
  id: int().primaryKey().identity(),
  title: varchar("name", { length: 255 }).notNull(),
  body: varchar("body", { length: 255 }).notNull(),
  created_at: datetime("created_at").default(sql`GETDATE()`).notNull(),
});

// Zod Schema
export const postSelectSchema = createSelectSchema(PostTable).strict();

export const postInsertSchema = createInsertSchema(PostTable, {
  title: (schema) => schema.min(1, "Title is required").max(255),
  body: (schema) => schema.min(1, "Body is requred").max(255),
}).omit({ created_at: true }).strict()

export const postUpdateSchema = createUpdateSchema(PostTable, {
  title: (schema) => schema.min(1, "Title is required").max(255),
  body: (schema) => schema.min(1, "Body is requred").max(255),
}).omit({ created_at: true }).strict()

// types
export type PostSelect = z.infer<typeof postSelectSchema>;
export type PostInsert = z.infer<typeof postInsertSchema>;
export type PostUpdate = z.infer<typeof postUpdateSchema>;
