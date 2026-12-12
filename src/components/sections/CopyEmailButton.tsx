"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const RESET_MS = 2000;

/** Copies the email; if the Clipboard API is missing or refuses, it stays quiet (the mailto link is right next to it). */
export function CopyEmailButton({ email }: { email: string }) {
  const t = useTranslations("contact");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), RESET_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Permission denied or insecure context: keep the original label.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors duration-300 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-grad-from)] ${
        copied ? "border-success/40 text-fg" : "border-border text-muted"
      }`}
    >
      {/* Re-keyed so the new icon pops in on every state change. */}
      <span key={String(copied)} className="icon-pop inline-flex">
        {copied ? <Check className="size-4 text-success" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      </span>
      <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
    </button>
  );
}
