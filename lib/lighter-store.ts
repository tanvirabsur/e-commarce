import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { DEFAULT_LIGHTER_DB } from "./lighter-defaults";
import type { LighterDatabase } from "./lighter-types";

const IS_SERVERLESS_READONLY = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
);

const PRIMARY_DATA_DIR = path.join(process.cwd(), "data");
const PRIMARY_STORE_FILE = path.join(PRIMARY_DATA_DIR, "lighter-store.json");
const TMP_DATA_DIR = path.join(os.tmpdir(), "elyqor-data");
const TMP_STORE_FILE = path.join(TMP_DATA_DIR, "lighter-store.json");

let writeChain: Promise<void> = Promise.resolve();
let inMemoryDB: LighterDatabase | null = null;

function isReadOnlyFsError(err: unknown): boolean {
  const code = (err as NodeJS.ErrnoException)?.code;
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

function hydrateDB(parsed: Partial<LighterDatabase>): LighterDatabase {
  return {
    config: { ...DEFAULT_LIGHTER_DB.config, ...parsed.config },
    products: Array.isArray(parsed.products)
      ? parsed.products
      : DEFAULT_LIGHTER_DB.products,
    orders: Array.isArray(parsed.orders)
      ? parsed.orders
      : DEFAULT_LIGHTER_DB.orders,
    reviews: Array.isArray(parsed.reviews)
      ? parsed.reviews
      : DEFAULT_LIGHTER_DB.reviews,
  };
}

async function ensureStoreFile(): Promise<LighterDatabase> {
  // 1. On serverless, prefer /tmp copy if written during this runtime
  if (IS_SERVERLESS_READONLY) {
    try {
      const tmpRaw = await fs.readFile(TMP_STORE_FILE, "utf8");
      const hydrated = hydrateDB(JSON.parse(tmpRaw));
      inMemoryDB = hydrated;
      return hydrated;
    } catch {
      // fall through to bundled data/lighter-store.json
    }
  }

  // 2. Read bundled/local data/lighter-store.json
  try {
    const raw = await fs.readFile(PRIMARY_STORE_FILE, "utf8");
    const hydrated = hydrateDB(JSON.parse(raw));
    inMemoryDB = hydrated;
    return hydrated;
  } catch {
    if (inMemoryDB) return inMemoryDB;
    const seed = structuredClone(DEFAULT_LIGHTER_DB);
    inMemoryDB = seed;

    if (!IS_SERVERLESS_READONLY) {
      try {
        await fs.mkdir(PRIMARY_DATA_DIR, { recursive: true });
        await fs.writeFile(PRIMARY_STORE_FILE, JSON.stringify(seed, null, 2), "utf8");
      } catch (err) {
        if (!isReadOnlyFsError(err)) {
          // ignore non-critical seed errors
        }
      }
    }
    return seed;
  }
}

export async function readLighterDB(): Promise<LighterDatabase> {
  return ensureStoreFile();
}

export async function writeLighterDB(db: LighterDatabase): Promise<void> {
  inMemoryDB = db;
  const task = writeChain.then(async () => {
    const serialized = JSON.stringify(db, null, 2);

    if (!IS_SERVERLESS_READONLY) {
      try {
        await fs.mkdir(PRIMARY_DATA_DIR, { recursive: true });
        const tmpFile = `${PRIMARY_STORE_FILE}.${Date.now()}.tmp`;
        await fs.writeFile(tmpFile, serialized, "utf8");
        await fs.rename(tmpFile, PRIMARY_STORE_FILE);
        return;
      } catch (err) {
        if (!isReadOnlyFsError(err)) throw err;
      }
    }

    // Read-only serverless fallback (Vercel / Lambda) -> /tmp
    await fs.mkdir(TMP_DATA_DIR, { recursive: true });
    await fs.writeFile(TMP_STORE_FILE, serialized, "utf8");
  });
  writeChain = task.catch(() => {});
  return task;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
