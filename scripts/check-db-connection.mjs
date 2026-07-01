import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("DATABASE_URL is not defined.");
  process.exit(1);
}

let url;

try {
  url = new URL(databaseUrl);
} catch {
  console.error("DATABASE_URL is not a valid URL.");
  process.exit(1);
}

const useSsl = process.env.DATABASE_SSL !== "false";

const pool = new Pool({
  connectionString: databaseUrl,
  connectionTimeoutMillis: 10_000,
  idleTimeoutMillis: 5_000,
  max: 1,
  ssl: useSsl ? { rejectUnauthorized: false } : undefined,
});

try {
  await pool.query("select 1");
  console.log(
    `Database connection OK: ${url.hostname}/${url.pathname.replace("/", "")}`
  );
} catch (error) {
  console.error(
    `Database connection failed: ${url.hostname}/${url.pathname.replace("/", "")}`
  );
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
