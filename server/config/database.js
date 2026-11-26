
import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const databasePath = path.resolve(
  __dirname,
  "../../database/sociao.db"
);

const schemaPath = path.resolve(
  __dirname,
  "../../database/schema.sql"
);

const db = new Database(databasePath);

// Enable foreign key constraints
db.pragma("foreign_keys = ON");

// Initialize database tables
const schema = fs.readFileSync(schemaPath, "utf-8");
db.exec(schema);

console.log("SQLite database connected successfully!");

export default db;
