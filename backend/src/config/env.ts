import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: Number(process.env.PORT) || 5000,
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:3000",
  DB_PROVIDER: (process.env.DB_PROVIDER || "sqlite") as "sqlite" | "supabase",
  DATABASE_URL: process.env.DATABASE_URL || "file:./prisma/dev.db",
  SUPABASE_URL: process.env.SUPABASE_URL || "",
  SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY || "",
  RATE_LIMIT_WINDOW_MS: Number(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
  RATE_LIMIT_MAX_PUBLIC: Number(process.env.RATE_LIMIT_MAX_PUBLIC) || 20,
};