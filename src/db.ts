import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || "mahi",
  password: process.env.DB_PASSWORD || "1234",
  database: process.env.DB_NAME || "redis-learn",
});

export async function testDbConnection(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query("SELECT 1");
    console.log("Database connected successfully");
  } finally {
    client.release();
  }
}
