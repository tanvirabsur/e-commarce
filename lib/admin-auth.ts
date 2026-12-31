import crypto from "crypto";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "elyqor_admin_session";
export const SESSION_MAX_AGE_SECONDS = 3 * 24 * 60 * 60; // Exact 3 days (72 hours)
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

const IS_SERVERLESS_READONLY = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
);

const PRIMARY_DATA_DIR = path.join(process.cwd(), "data");
const PRIMARY_AUTH_FILE = path.join(PRIMARY_DATA_DIR, "admin-auth.json");
const TMP_DATA_DIR = path.join(os.tmpdir(), "elyqor-data");
const TMP_AUTH_FILE = path.join(TMP_DATA_DIR, "admin-auth.json");

export interface AdminAllowlistEntry {
  id: string;
  name: string;
  email: string;
  telegramPhone: string;
  telegramChatId: string;
  role: "owner" | "manager";
  createdAt: string;
}

export interface IntegrationSettings {
  telegramBotToken: string;
  telegramOrderChatId: string;
  googleSheetsWebhookUrl: string;
  siteUrl: string;
}

export interface AdminAuthStore {
  sessionSecret: string;
  admins: AdminAllowlistEntry[];
  integrations: IntegrationSettings;
}

export interface AdminSessionPayload {
  email: string;
  name: string;
  telegramPhone: string;
  role: "owner" | "manager";
  iat: number; // unix seconds
  exp: number; // unix seconds (iat + 259200)
}

interface SignedOtpPayload {
  nonce: string;
  email: string;
  telegramPhone: string;
  telegramChatId: string;
  name: string;
  role: "owner" | "manager";
  codeHash: string;
  iat: number;
  exp: number;
}

// Track used OTP nonces inside the active runtime to block immediate replay
const usedOtpNonces = new Set<string>();

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("880") && digits.length === 13) {
    return `0${digits.slice(3)}`;
  }
  if (digits.length === 10 && digits.startsWith("1")) {
    return `0${digits}`;
  }
  return digits;
}

function defaultAuthStore(): AdminAuthStore {
  const envSecret = (process.env.ADMIN_SESSION_SECRET || "").trim();
  return {
    sessionSecret: envSecret || crypto.randomBytes(32).toString("hex"),
    admins: [
      {
        id: "adm_owner_01",
        name: "Elyqor Owner",
        email: normalizeEmail(process.env.ADMIN_EMAIL || "admin@elyqor.com"),
        telegramPhone: normalizePhone(process.env.ADMIN_TELEGRAM_PHONE || "01700000001"),
        telegramChatId: (process.env.ADMIN_TELEGRAM_CHAT_ID || "").trim(),
        role: "owner",
        createdAt: new Date().toISOString(),
      },
    ],
    integrations: {
      telegramBotToken: (process.env.TELEGRAM_BOT_TOKEN || "").trim(),
      telegramOrderChatId: (process.env.TELEGRAM_ORDER_CHAT_ID || "").trim(),
      googleSheetsWebhookUrl: (process.env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim(),
      siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").trim(),
    },
  };
}

let authWriteChain: Promise<void> = Promise.resolve();
let inMemoryAuthStore: AdminAuthStore | null = null;

function isReadOnlyFsError(err: unknown): boolean {
  const code = (err as NodeJS.ErrnoException)?.code;
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

function mergeWithEnvDefaults(parsed: Partial<AdminAuthStore>): AdminAuthStore {
  const fallback = defaultAuthStore();
  return {
    sessionSecret: parsed.sessionSecret || fallback.sessionSecret,
    admins:
      Array.isArray(parsed.admins) && parsed.admins.length > 0
        ? parsed.admins
        : fallback.admins,
    integrations: {
      telegramBotToken: parsed.integrations?.telegramBotToken || "",
      telegramOrderChatId: parsed.integrations?.telegramOrderChatId || "",
      googleSheetsWebhookUrl: parsed.integrations?.googleSheetsWebhookUrl || "",
      siteUrl: parsed.integrations?.siteUrl || "",
    },
  };
}

export async function readAdminAuthStore(): Promise<AdminAuthStore> {
  // 1. On serverless, check /tmp first if admin updated settings during this instance
  if (IS_SERVERLESS_READONLY) {
    try {
      const tmpRaw = await fs.readFile(TMP_AUTH_FILE, "utf8");
      const merged = mergeWithEnvDefaults(JSON.parse(tmpRaw));
      inMemoryAuthStore = merged;
      return merged;
    } catch {
      // fall through to primary or env seed
    }
  }

  // 2. Try reading bundled/local data/admin-auth.json (never writes here on Vercel)
  try {
    const raw = await fs.readFile(PRIMARY_AUTH_FILE, "utf8");
    const merged = mergeWithEnvDefaults(JSON.parse(raw));
    inMemoryAuthStore = merged;
    return merged;
  } catch {
    if (inMemoryAuthStore) return inMemoryAuthStore;
    const seed = defaultAuthStore();
    inMemoryAuthStore = seed;

    // Only attempt to seed on disk when NOT on read-only serverless
    if (!IS_SERVERLESS_READONLY) {
      try {
        await fs.mkdir(PRIMARY_DATA_DIR, { recursive: true });
        await fs.writeFile(PRIMARY_AUTH_FILE, JSON.stringify(seed, null, 2), "utf8");
      } catch (writeErr) {
        if (!isReadOnlyFsError(writeErr)) {
          // ignore non-critical seed write errors on ephemeral hosts
        }
      }
    }
    return seed;
  }
}

export async function writeAdminAuthStore(store: AdminAuthStore): Promise<void> {
  inMemoryAuthStore = store;
  const task = authWriteChain.then(async () => {
    const serialized = JSON.stringify(store, null, 2);

    if (!IS_SERVERLESS_READONLY) {
      try {
        await fs.mkdir(PRIMARY_DATA_DIR, { recursive: true });
        const tmp = `${PRIMARY_AUTH_FILE}.${Date.now()}.tmp`;
        await fs.writeFile(tmp, serialized, "utf8");
        await fs.rename(tmp, PRIMARY_AUTH_FILE);
        return;
      } catch (err) {
        if (!isReadOnlyFsError(err)) throw err;
      }
    }

    // Read-only serverless fallback (Vercel / Lambda) -> /tmp
    await fs.mkdir(TMP_DATA_DIR, { recursive: true });
    await fs.writeFile(TMP_AUTH_FILE, serialized, "utf8");
  });
  authWriteChain = task.catch(() => {});
  return task;
}

export async function getEffectiveIntegrations(): Promise<IntegrationSettings> {
  const store = await readAdminAuthStore();
  return {
    telegramBotToken:
      (process.env.TELEGRAM_BOT_TOKEN || "").trim() || store.integrations.telegramBotToken || "",
    telegramOrderChatId:
      (process.env.TELEGRAM_ORDER_CHAT_ID || "").trim() ||
      store.integrations.telegramOrderChatId ||
      "",
    googleSheetsWebhookUrl:
      (process.env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim() ||
      store.integrations.googleSheetsWebhookUrl ||
      "",
    siteUrl:
      (process.env.NEXT_PUBLIC_SITE_URL || "").trim() || store.integrations.siteUrl || "",
  };
}

function getSigningSecret(store: AdminAuthStore): string {
  return (process.env.ADMIN_SESSION_SECRET || "").trim() || store.sessionSecret;
}

export function hashOtp(code: string, secret: string): string {
  return crypto.createHash("sha256").update(`${code}:${secret}`).digest("hex");
}

function signPayload<T>(payload: T, secret: string): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

function verifySignedPayload<T>(token: string | undefined, secret: string): T | null {
  if (!token || !token.includes(".")) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function signSessionToken(payload: AdminSessionPayload, secret: string): string {
  return signPayload(payload, secret);
}

export function verifySessionToken(
  token: string | undefined,
  secret: string
): AdminSessionPayload | null {
  const payload = verifySignedPayload<AdminSessionPayload>(token, secret);
  if (!payload) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  if (!payload.email || typeof payload.exp !== "number" || payload.exp <= nowSec) {
    return null;
  }
  return payload;
}

export function createSessionCookieToken(
  admin: AdminAllowlistEntry,
  store: AdminAuthStore
): {
  token: string;
  payload: AdminSessionPayload;
} {
  const iat = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    email: admin.email,
    name: admin.name,
    telegramPhone: admin.telegramPhone,
    role: admin.role,
    iat,
    exp: iat + SESSION_MAX_AGE_SECONDS, // Exact 3 days (72 hours)
  };
  return {
    token: signSessionToken(payload, getSigningSecret(store)),
    payload,
  };
}

export async function getSessionFromCookies(): Promise<AdminSessionPayload | null> {
  try {
    const jar = await cookies();
    const token = jar.get(ADMIN_SESSION_COOKIE)?.value;
    if (!token) return null;
    const store = await readAdminAuthStore();
    return verifySessionToken(token, getSigningSecret(store));
  } catch {
    return null;
  }
}

export async function getSessionFromRequest(
  request: Request
): Promise<AdminSessionPayload | null> {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${ADMIN_SESSION_COOKIE}=`));
  if (!match) return null;
  const rawVal = match.slice(ADMIN_SESSION_COOKIE.length + 1);
  const token = decodeURIComponent(rawVal);
  const store = await readAdminAuthStore();
  return verifySessionToken(token, getSigningSecret(store));
}

export async function issueOtpChallenge(
  emailInput: string,
  phoneInput: string
): Promise<
  | {
      ok: true;
      challengeId: string;
      code: string;
      admin: AdminAllowlistEntry;
      expiresInSeconds: number;
    }
  | { ok: false; status: number; error: string }
> {
  const email = normalizeEmail(emailInput);
  const phone = normalizePhone(phoneInput);
  const store = await readAdminAuthStore();

  // Require a shared signing secret on serverless so OTP & session stay consistent across lambdas
  if (IS_SERVERLESS_READONLY && !(process.env.ADMIN_SESSION_SECRET || "").trim()) {
    return {
      ok: false,
      status: 500,
      error:
        "ADMIN_SESSION_SECRET is missing in Vercel Environment Variables. Add it and redeploy.",
    };
  }

  const envOwnerEmail = normalizeEmail(process.env.ADMIN_EMAIL || "");
  const envOwnerPhone = normalizePhone(process.env.ADMIN_TELEGRAM_PHONE || "");
  const envOwnerChatId = (process.env.ADMIN_TELEGRAM_CHAT_ID || "").trim();

  // Always honor current .env / Vercel env owner credentials
  const envOwnerMatch =
    Boolean(envOwnerEmail && envOwnerPhone) &&
    email === envOwnerEmail &&
    phone === envOwnerPhone;

  const admin =
    store.admins.find(
      (a) =>
        normalizeEmail(a.email) === email && normalizePhone(a.telegramPhone) === phone
    ) ||
    (envOwnerMatch
      ? {
          id: "adm_env_owner",
          name: "Elyqor Owner",
          email: envOwnerEmail,
          telegramPhone: envOwnerPhone,
          telegramChatId: envOwnerChatId,
          role: "owner" as const,
          createdAt: new Date().toISOString(),
        }
      : undefined);

  if (!admin) {
    return {
      ok: false,
      status: 403,
      error: "This Gmail and Telegram number are not authorized for admin access.",
    };
  }

  // Stateless HMAC-SHA256 signed OTP challenge (zero disk write required — works 100% on Vercel)
  const now = Date.now();
  const code = String(crypto.randomInt(100000, 1000000));
  const secret = getSigningSecret(store);

  const otpPayload: SignedOtpPayload = {
    nonce: crypto.randomBytes(12).toString("hex"),
    email: admin.email,
    telegramPhone: admin.telegramPhone,
    telegramChatId: admin.telegramChatId,
    name: admin.name,
    role: admin.role,
    codeHash: hashOtp(code, secret),
    iat: now,
    exp: now + OTP_TTL_MS,
  };

  const challengeId = signPayload(otpPayload, secret);

  return {
    ok: true,
    challengeId,
    code,
    admin,
    expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
  };
}

export async function verifyOtpChallenge(
  challengeId: string,
  codeInput: string
): Promise<
  | { ok: true; token: string; session: AdminSessionPayload }
  | { ok: false; status: number; error: string }
> {
  const code = codeInput.replace(/\D/g, "").slice(0, 6);
  if (code.length !== 6) {
    return { ok: false, status: 400, error: "Please enter the 6-digit verification code." };
  }

  const store = await readAdminAuthStore();
  if (IS_SERVERLESS_READONLY && !(process.env.ADMIN_SESSION_SECRET || "").trim()) {
    return {
      ok: false,
      status: 500,
      error:
        "ADMIN_SESSION_SECRET is missing in Vercel Environment Variables. Add it and redeploy.",
    };
  }

  const secret = getSigningSecret(store);
  const entry = verifySignedPayload<SignedOtpPayload>(challengeId, secret);

  if (!entry || !entry.nonce || !entry.codeHash) {
    return {
      ok: false,
      status: 400,
      error: "Verification session is invalid. Please request a new code.",
    };
  }

  if (usedOtpNonces.has(entry.nonce)) {
    return {
      ok: false,
      status: 400,
      error: "This code has already been used. Please request a new code.",
    };
  }

  if (typeof entry.exp !== "number" || entry.exp <= Date.now()) {
    return {
      ok: false,
      status: 400,
      error: "OTP code has expired (5 min limit). Please request a new code.",
    };
  }

  const providedHash = Buffer.from(hashOtp(code, secret), "hex");
  const expectedHash = Buffer.from(entry.codeHash, "hex");
  const valid =
    providedHash.length === expectedHash.length &&
    crypto.timingSafeEqual(providedHash, expectedHash);

  if (!valid) {
    return {
      ok: false,
      status: 401,
      error: "Invalid 6-digit verification code. Please check Telegram and try again.",
    };
  }

  usedOtpNonces.add(entry.nonce);
  if (usedOtpNonces.size > 500) {
    const first = usedOtpNonces.values().next().value;
    if (first) usedOtpNonces.delete(first);
  }

  const admin: AdminAllowlistEntry =
    store.admins.find((a) => normalizeEmail(a.email) === normalizeEmail(entry.email)) || {
      id: "adm_env_owner",
      name: entry.name,
      email: entry.email,
      telegramPhone: entry.telegramPhone,
      telegramChatId: entry.telegramChatId,
      role: entry.role,
      createdAt: new Date().toISOString(),
    };

  const { token, payload } = createSessionCookieToken(admin, store);
  return { ok: true, token, session: payload };
}

export function maskSecret(value: string): string {
  if (!value) return "";
  if (value.length <= 8) return "••••••••";
  return `${value.slice(0, 4)}••••${value.slice(-4)}`;
}
