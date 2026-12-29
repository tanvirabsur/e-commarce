"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ShieldCheck,
  Send,
  FileSpreadsheet,
  Save,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  Copy,
  Check,
  Clock,
} from "lucide-react";
import { GOOGLE_APPS_SCRIPT_TEMPLATE } from "@/lib/sheets-template";

interface AllowlistAdmin {
  id: string;
  name: string;
  email: string;
  telegramPhone: string;
  telegramChatId: string;
  role: "owner" | "manager";
  createdAt: string;
}

export default function AdminSecurityPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  const [session, setSession] = useState<{ email: string; name: string; exp: number } | null>(null);
  const [admins, setAdmins] = useState<AllowlistAdmin[]>([]);

  const [botTokenInput, setBotTokenInput] = useState("");
  const [botTokenMasked, setBotTokenMasked] = useState("");
  const [botConfigured, setBotConfigured] = useState(false);
  const [orderChatId, setOrderChatId] = useState("");
  const [sheetsUrlInput, setSheetsUrlInput] = useState("");
  const [sheetsMasked, setSheetsMasked] = useState("");
  const [sheetsConfigured, setSheetsConfigured] = useState(false);
  const [siteUrl, setSiteUrl] = useState("");

  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    telegramPhone: "",
    telegramChatId: "",
    role: "manager" as "owner" | "manager",
  });

  const notify = (msg: string) => {
    setErrorMsg(null);
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  const fail = (msg: string) => {
    setNotice(null);
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(null), 5000);
  };

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin-auth/settings", { cache: "no-store" });
      const data = await res.json();
      if (data?.success) {
        setSession(data.session);
        setAdmins(data.admins || []);
        setBotConfigured(data.integrations.telegramBotTokenConfigured);
        setBotTokenMasked(data.integrations.telegramBotTokenMasked || "");
        setOrderChatId(data.integrations.telegramOrderChatId || "");
        setSheetsConfigured(data.integrations.googleSheetsWebhookConfigured);
        setSheetsMasked(data.integrations.googleSheetsWebhookMasked || "");
        setSiteUrl(data.integrations.siteUrl || "");
      }
    } catch {
      fail("Could not load security settings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const saveIntegrations = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin-auth/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          integrations: {
            telegramBotToken: botTokenInput || undefined,
            telegramOrderChatId: orderChatId,
            googleSheetsWebhookUrl: sheetsUrlInput || undefined,
            siteUrl,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) fail(data.error || "Save failed.");
      else {
        setBotTokenInput("");
        setSheetsUrlInput("");
        await loadSettings();
        notify("Telegram & Google Sheets settings saved.");
      }
    } finally {
      setSaving(false);
    }
  };

  const testTelegram = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin-auth/test-telegram", { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.success) fail(data.error || "Telegram test failed.");
      else notify("Test message sent to your Telegram!");
    } finally {
      setSaving(false);
    }
  };

  const testSheet = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin-auth/test-sheet", { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.success) fail(data.error || "Google Sheet test failed.");
      else notify("Sample row appended to your Google Sheet!");
    } finally {
      setSaving(false);
    }
  };

  const addAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin-auth/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ addAdmin: newAdmin }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) fail(data.error || "Could not add admin.");
      else {
        setNewAdmin({ name: "", email: "", telegramPhone: "", telegramChatId: "", role: "manager" });
        await loadSettings();
        notify("Authorized admin updated.");
      }
    } finally {
      setSaving(false);
    }
  };

  const removeAdmin = async (id: string) => {
    if (!window.confirm("Remove this admin from the authorized login list?")) return;
    const res = await fetch("/api/admin-auth/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ removeAdminId: id }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) fail(data.error || "Could not remove admin.");
    else {
      await loadSettings();
      notify("Admin removed.");
    }
  };

  const copyScript = async () => {
    await navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_TEMPLATE);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  if (loading) {
    return <div className="py-20 text-center text-xs text-slate-400">Loading security console...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#0F2F2A] tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#2F6F4E]" />
            <span>Security, Telegram OTP & Google Sheets</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage authorized Gmail + Telegram admins (3-day session expiry), instant order alerts, and auto Google Sheets logging.
          </p>
        </div>

        {session && (
          <div className="px-3.5 py-2 bg-[#F1F7ED] border border-[#2F6F4E]/25 rounded-lg text-xs text-[#2F6F4E] font-bold flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" />
            <span>
              Expires {new Date(session.exp * 1000).toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {notice && (
        <div className="p-3.5 rounded-lg bg-[#F1F7ED] border border-[#2F6F4E]/30 text-[#2F6F4E] text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Row 1: Telegram & Google Sheets Config */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Telegram Card */}
        <div className="bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6EFE2]">
            <h2 className="text-sm font-bold text-[#0F2F2A] flex items-center gap-2">
              <Send className="w-4 h-4 text-[#2F6F4E]" />
              <span>Telegram Bot (OTP & Order Alerts)</span>
            </h2>
            <span
              className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${
                botConfigured
                  ? "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/25"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              }`}
            >
              {botConfigured ? "Connected" : "Setup Needed"}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="font-semibold text-slate-600 block mb-1">
                Telegram Bot Token {botTokenMasked && <span className="font-mono text-slate-400">({botTokenMasked})</span>}
              </label>
              <input
                type="password"
                value={botTokenInput}
                onChange={(e) => setBotTokenInput(e.target.value)}
                placeholder="Paste token from @BotFather (leave blank to keep)"
                className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-600 block mb-1">
                Order Alert Telegram Chat ID
              </label>
              <input
                type="text"
                value={orderChatId}
                onChange={(e) => setOrderChatId(e.target.value)}
                placeholder="e.g. 123456789 (get from @userinfobot)"
                className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-600 block mb-1">
                Public Site URL (used for clickable product links in Telegram & Sheets)
              </label>
              <input
                type="text"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                placeholder="https://yourdomain.com"
                className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono text-[11px]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={saveIntegrations}
              className="px-4 py-2 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white font-bold flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Save Settings
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={testTelegram}
              className="px-4 py-2 rounded-lg border border-[#E6EFE2] bg-white hover:bg-[#FAFCF9] text-[#0F2F2A] font-bold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5 text-[#2F6F4E]" />
              Send Test Alert
            </button>
          </div>
        </div>

        {/* Google Sheets Card */}
        <div className="bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6EFE2]">
            <h2 className="text-sm font-bold text-[#0F2F2A] flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-[#2F6F4E]" />
              <span>Google Sheets Auto-Save</span>
            </h2>
            <span
              className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${
                sheetsConfigured
                  ? "bg-[#F1F7ED] text-[#2F6F4E] border-[#2F6F4E]/25"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              }`}
            >
              {sheetsConfigured ? "Connected" : "Setup Needed"}
            </span>
          </div>

          <div>
            <label className="font-semibold text-slate-600 block mb-1">
              Apps Script Web App URL {sheetsMasked && <span className="font-mono text-slate-400">({sheetsMasked})</span>}
            </label>
            <input
              type="url"
              value={sheetsUrlInput}
              onChange={(e) => setSheetsUrlInput(e.target.value)}
              placeholder="https://script.google.com/macros/s/.../exec"
              className="w-full bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono text-[11px]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={saveIntegrations}
              className="px-4 py-2 rounded-lg bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white font-bold flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Save URL
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={testSheet}
              className="px-4 py-2 rounded-lg border border-[#E6EFE2] bg-white hover:bg-[#FAFCF9] text-[#0F2F2A] font-bold flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#2F6F4E]" />
              Send Test Row
            </button>
            <button
              type="button"
              onClick={copyScript}
              className="px-3.5 py-2 rounded-lg border border-[#E6EFE2] bg-[#FAFCF9] text-[#0F2F2A] font-bold flex items-center gap-1.5"
            >
              {copiedScript ? <Check className="w-3.5 h-3.5 text-[#2F6F4E]" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedScript ? "Copied Script" : "Copy Apps Script"}
            </button>
          </div>

          <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-500 pt-1">
            <li>Open your Google Sheet → <strong>Extensions → Apps Script</strong></li>
            <li>Paste the copied script → <strong>Deploy → New deployment → Web app</strong> (Who has access: Anyone)</li>
            <li>Copy the Web App URL and paste above, then click <strong>Send Test Row</strong></li>
          </ol>
        </div>
      </div>

      {/* Row 2: Authorized Admins Allowlist */}
      <div className="bg-white border border-[#E6EFE2] rounded-md p-6 shadow-xs space-y-4 text-xs">
        <h2 className="text-sm font-bold text-[#0F2F2A] border-b border-[#E6EFE2] pb-3">
          Authorized Admin Accounts ({admins.length})
        </h2>

        <form onSubmit={addAdmin} className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <input
            required
            type="text"
            placeholder="Name"
            value={newAdmin.name}
            onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
            className="md:col-span-2 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
          />
          <input
            required
            type="email"
            placeholder="Authorized Gmail"
            value={newAdmin.email}
            onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
            className="md:col-span-3 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2"
          />
          <input
            required
            type="tel"
            placeholder="Telegram Phone"
            value={newAdmin.telegramPhone}
            onChange={(e) => setNewAdmin({ ...newAdmin, telegramPhone: e.target.value })}
            className="md:col-span-2 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono"
          />
          <input
            type="text"
            placeholder="Telegram Chat ID"
            value={newAdmin.telegramChatId}
            onChange={(e) => setNewAdmin({ ...newAdmin, telegramChatId: e.target.value })}
            className="md:col-span-3 bg-[#FAFCF9] border border-[#E6EFE2] rounded-lg px-3 py-2 font-mono"
          />
          <button
            type="submit"
            disabled={saving}
            className="md:col-span-2 bg-[#2F6F4E] hover:bg-[#0F2F2A] text-white font-bold rounded-lg px-3 py-2 flex items-center justify-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            Add / Update
          </button>
        </form>

        <div className="divide-y divide-[#E6EFE2]">
          {admins.map((a) => (
            <div key={a.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-bold text-[#0F2F2A]">
                  {a.name}{" "}
                  <span className="ml-1.5 px-1.5 py-0.5 text-[9px] uppercase font-bold rounded bg-[#F1F7ED] text-[#2F6F4E]">
                    {a.role}
                  </span>
                </p>
                <p className="text-[11px] text-slate-500 font-mono">
                  {a.email} · {a.telegramPhone} · Chat ID: {a.telegramChatId || "uses default alert chat"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeAdmin(a.id)}
                className="p-1.5 rounded border border-[#E6EFE2] text-slate-400 hover:text-red-600 self-start sm:self-center"
                title="Remove Admin"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
