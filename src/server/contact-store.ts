import "server-only";
import { createHmac } from "node:crypto";
import { attachDatabasePool } from "@vercel/functions";
import pg from "pg";
import type { ContactInput } from "@/lib/contact";

let pool: pg.Pool | null = null;

function getPool() {
  if (pool) return pool;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  pool = new pg.Pool({ connectionString, max: 3, idleTimeoutMillis: 5_000, connectionTimeoutMillis: 10_000, statement_timeout: 8_000 });
  pool.on("error", (e) => console.error("Idle database connection failed:", e.message));
  attachDatabasePool(pool);
  return pool;
}

/** Keyed hash: enough to count messages per visitor, useless for recovering the address without the key. */
export function hashIp(ip: string) {
  const secret = process.env.IP_HASH_SECRET;
  if (!secret) throw new Error("IP_HASH_SECRET is not set");
  return createHmac("sha256", secret).update(ip).digest("hex").slice(0, 32);
}

/** Resolves to the message id, or null when a sending limit is reached. */
export async function saveMessage(m: ContactInput, ip: string): Promise<string | null> {
  const { rows } = await getPool().query("select submit_contact($1, $2, $3, $4, $5, $6) as id", [m.name, m.email, m.company, m.service, m.message, hashIp(ip)]);
  return rows[0].id;
}
