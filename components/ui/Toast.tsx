"use client";

import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  type?: "success" | "error" | "info";
  onClose?: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#0F2F2A] text-white border border-[#88B04B] px-5 py-3.5 rounded-lg shadow-2xl flex items-center gap-3 animate-fade-in text-xs font-medium max-w-md">
      {type === "success" && <CheckCircle2 className="w-4 h-4 text-[#88B04B] shrink-0" />}
      {type === "error" && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
      {type === "info" && <Info className="w-4 h-4 text-emerald-400 shrink-0" />}
      <span className="flex-1 leading-snug">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="text-white/60 hover:text-white p-0.5 rounded transition"
          aria-label="Close"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
