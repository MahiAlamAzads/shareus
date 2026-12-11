import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { pool, testDbConnection } from "./db";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", async (_req: Request, res: Response) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch (err) {
    res.status(500).json({ status: "error", db: "disconnected" });
  }
});

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Express + TypeScript server is running" });
});

async function start() {
  try {
    await testDbConnection();
  } catch (err) {
    console.warn("Database connection failed on startup:", err);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();
