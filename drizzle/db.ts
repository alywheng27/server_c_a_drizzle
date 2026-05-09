import { drizzle } from "drizzle-orm/node-mssql";
import * as schema from "./schema";

export const db = drizzle(process.env.DATABASE_URL as string, {
  schema,
  logger: true,
});
