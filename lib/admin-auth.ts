import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "elyqor_admin_session";
export const SESSION_MAX_AGE_SECONDS = 3 * 24 * 60 * 60; // Exact 3 days (72 hours)
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const OTP_RESEND_COOLDOWN_MS = 30 * 1000; // 30 seconds
const OTP_MAX_ATTEMPTS = 5;

const DATA_DIR = path.join(process.cwd(), "data");
const AUTH_FILE = path.join(DATA_DIR, "admin-auth.json");

export interface AdminAllowlistEntry {
  id: string;
  name: string;
  email: string;
  telegramPhone: string;
  telegramChatId: string;
  role: "owner" | "manager";
  createdAt: string;
}

export interface PendingOtpEntry {
  challengeId: string;
  email: string;
  telegramPhone: string;
  telegramChatId: string;
  name: string;
  role: "owner" | "manager";
  codeHash: string;
  attempts: number;
  expiresAt: number;
  createdAt: number;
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
  pendingOtps: PendingOtpEntry[];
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
  return {
    sessionSecret: crypto.randomBytes(32).toString("hex"),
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
    pendingOtps: [],
    integrations: {
      telegramBotToken: (process.env.TELEGRAM_BOT_TOKEN || "").trim(),
      telegramOrderChatId: (process.env.TELEGRAM_ORDER_CHAT_ID || "").trim(),
      googleSheetsWebhookUrl: (process.env.GOOGLE_SHEETS_WEBHOOK_URL || "").trim(),
      siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").trim(),
    },
  };
}

let authWriteChain: Promise<void> = Promise.resolve();

export async function readAdminAuthStore(): Promise<AdminAuthStore> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(AUTH_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<AdminAuthStore>;
    const fallback = defaultAuthStore();
    return {
      sessionSecret: parsed.sessionSecret || fallback.sessionSecret,
      admins: Array.isArray(parsed.admins) && parsed.admins.length > 0 ? parsed.admins : fallback.admins,
      pendingOtps: Array.isArray(parsed.pendingOtps) ? parsed.pendingOtps : [],
      integrations: {
        telegramBotToken: parsed.integrations?.telegramBotToken || "",
        telegramOrderChatId: parsed.integrations?.telegramOrderChatId || "",
        googleSheetsWebhookUrl: parsed.integrations?.googleSheetsWebhookUrl || "",
        siteUrl: parsed.integrations?.siteUrl || "",
      },
    };
  } catch {
    const seed = defaultAuthStore();
    await fs.writeFile(AUTH_FILE, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
}

export async function writeAdminAuthStore(store: AdminAuthStore): Promise<void> {
  const task = authWriteChain.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmp = `${AUTH_FILE}.${Date.now()}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(store, null, 2), "utf8");
    await fs.rename(tmp, AUTH_FILE);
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

export function signSessionToken(payload: AdminSessionPayload, secret: string): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined, secret: string): AdminSessionPayload | null {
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
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as AdminSessionPayload;
    const nowSec = Math.floor(Date.now() / 1000);
    if (!payload?.email || typeof payload.exp !== "number" || payload.exp <= nowSec) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function createSessionCookieToken(admin: AdminAllowlistEntry, store: AdminAuthStore): {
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
    exp: iat + SESSION_MAX_AGE_SECONDS, // 3 days exact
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

export async function getSessionFromRequest(request: Request): Promise<AdminSessionPayload | null> {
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

export async function issueOtpChallenge(emailInput: string, phoneInput: string): Promise<
  | { ok: true; challengeId: string; code: string; admin: AdminAllowlistEntry; expiresInSeconds: number }
  | { ok: false; status: number; error: string }
> {
  const email = normalizeEmail(emailInput);
  const phone = normalizePhone(phoneInput);
  const store = await readAdminAuthStore();
  const envOwnerEmail = normalizeEmail(process.env.ADMIN_EMAIL || "");
  const envOwnerPhone = normalizePhone(process.env.ADMIN_TELEGRAM_PHONE || "");
  const envOwnerChatId = (process.env.ADMIN_TELEGRAM_CHAT_ID || "").trim();

  // Always honor current .env.local owner credentials so updating env never gets shadowed by an older data/admin-auth.json
  const envOwnerMatch =
    Boolean(envOwnerEmail && envOwnerPhone) &&
    email === envOwnerEmail &&
    phone === envOwnerPhone;

  const admin =
    store.admins.find(
      (a) => normalizeEmail(a.email) === email && normalizePhone(a.telegramPhone) === phone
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

  const now = Date.now();
  // Clean expired OTPs
  store.pendingOtps = store.pendingOtps.filter((o) => o.expiresAt > now);

  const recent = store.pendingOtps.find(
    (o) => o.email === admin.email && now - o.createdAt < OTP_RESEND_COOLDOWN_MS
  );
  if (recent) {
    const wait = Math.ceil((OTP_RESEND_COOLDOWN_MS - (now - recent.createdAt)) / 1000);
    return {
      ok: false,
      status: 429,
      error: `Please wait ${wait}s before requesting another Telegram code.`,
    };
  }

  // Generate 6-digit CSPRNG OTP
  const code = String(crypto.randomInt(100000, 1000000));
  const challengeId = `otp_${crypto.randomBytes(12).toString("hex")}`;
  const secret = getSigningSecret(store);

  // Replace previous challenges for this admin
  store.pendingOtps = store.pendingOtps.filter((o) => o.email !== admin.email);
  store.pendingOtps.push({
    challengeId,
    email: admin.email,
    telegramPhone: admin.telegramPhone,
    telegramChatId: admin.telegramChatId,
    name: admin.name,
    role: admin.role,
    codeHash: hashOtp(code, secret),
    attempts: 0,
    expiresAt: now + OTP_TTL_MS,
    createdAt: now,
  });

  await writeAdminAuthStore(store);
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
  const now = Date.now();
  const entry = store.pendingOtps.find((o) => o.challengeId === challengeId);

  if (!entry) {
    return { ok: false, status: 400, error: "Verification session expired. Request a new code." };
  }
  if (entry.expiresAt <= now) {
    store.pendingOtps = store.pendingOtps.filter((o) => o.challengeId !== challengeId);
    await writeAdminAuthStore(store);
    return { ok: false, status: 400, error: "OTP code has expired. Please request a new code." };
  }
  if (entry.attempts >= OTP_MAX_ATTEMPTS) {
    store.pendingOtps = store.pendingOtps.filter((o) => o.challengeId !== challengeId);
    await writeAdminAuthStore(store);
    return { ok: false, status: 429, error: "Too many wrong attempts. Request a new code." };
  }

  const secret = getSigningSecret(store);
  const providedHash = Buffer.from(hashOtp(code, secret), "hex");
  const expectedHash = Buffer.from(entry.codeHash, "hex");
  const valid =
    providedHash.length === expectedHash.length &&
    crypto.timingSafeEqual(providedHash, expectedHash);

  if (!valid) {
    entry.attempts += 1;
    await writeAdminAuthStore(store);
    const left = Math.max(0, OTP_MAX_ATTEMPTS - entry.attempts);
    return {
      ok: false,
      status: 401,
      error: left > 0 ? `Invalid code. ${left} attempt(s) remaining.` : "Invalid code. Request a new one.",
    };
  }

  const admin: AdminAllowlistEntry =
    store.admins.find((a) => a.email === entry.email) || {
      id: "adm_tmp",
      name: entry.name,
      email: entry.email,
      telegramPhone: entry.telegramPhone,
      telegramChatId: entry.telegramChatId,
      role: entry.role,
      createdAt: new Date().toISOString(),
    };

  // Single-use OTP: remove challenge after success
  store.pendingOtps = store.pendingOtps.filter((o) => o.challengeId !== challengeId);
  await writeAdminAuthStore(store);

  const { token, payload } = createSessionCookieToken(admin, store);
  return { ok: true, token, session: payload };
}

export function maskSecret(value: string): string {
  if (!value) return "";
  if (value.length <= 8) return "••••••••";
  return `${value.slice(0, 4)}••••${value.slice(-4)}`;
}
