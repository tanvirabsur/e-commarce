import { promises as fs } from "fs";
import path from "path";
import { DEFAULT_LIGHTER_DB } from "./lighter-defaults";
import type { LighterDatabase } from "./lighter-types";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "lighter-store.json");

let writeChain: Promise<void> = Promise.resolve();

async function ensureStoreFile(): Promise<LighterDatabase> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(STORE_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LighterDatabase>;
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
  } catch {
    const seed = structuredClone(DEFAULT_LIGHTER_DB);
    await fs.writeFile(STORE_FILE, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
}

export async function readLighterDB(): Promise<LighterDatabase> {
  return ensureStoreFile();
}

export async function writeLighterDB(db: LighterDatabase): Promise<void> {
  const task = writeChain.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${STORE_FILE}.${Date.now()}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmpFile, STORE_FILE);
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
