import path from "node:path";
import { pool } from "./db.js";
import fs from "fs/promises";
import { writeFile } from "node:fs/promises";
//

async function getLastMigratedFile() {}

async function migrate() {
  try {
    const migrationDir = path.join(import.meta.dirname, "../migrations");
    const files = await fs.readdir(migrationDir);

    // detect migration.sql file and execute it first, then rename it with timestamp and create a new migration.sql file for future migrations
    for (let i = 0; i < files.length; i++) {
      const filePath = path.join(migrationDir, files[i]);
      console.log("filePath1: ", filePath);
      if (files[i] == "migration.sql") {
        const sqlQuery = await fs.readFile(filePath, "utf-8");
        const res = await pool.query("BEGIN;\n" + sqlQuery + "\nCOMMIT;");
        const timestamp = new Date()
          .toISOString()
          .replace(/[-:.]/g, "")
          .slice(0, 15);
        const newFileName = `${timestamp}_migration.sql`;
        const newFilePath = path.join(migrationDir, newFileName);
        await fs.writeFile(newFilePath, sqlQuery);
        const targetFile = path.join(migrationDir, "migration.sql");
        await fs.writeFile(
          targetFile,
          `--your latest migration saved in: ${newFileName}\n--start new SQL from below: \n`,
          "utf8",
        );
        console.log(res);
        return;
      }
    }
    console.log(files);
  } catch (error) {
    console.error("error: ", error);
  } finally {
    await pool.end();
  }
}

migrate();

// ekhon ja ase:
// 1. migrate function ta sob migration file gulo read korbe and execute korbe then new file create korbe migration history er jonno
