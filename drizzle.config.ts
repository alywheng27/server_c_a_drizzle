import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL is not set. Add it to .env (used by drizzle-kit) or export it in your shell.",
  );
}

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "mssql",
  dbCredentials: {
    url: databaseUrl,
  },
  verbose: true,
  strict: true,
});
