"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@kumix/utils";
import { useMessages } from "../../../lib/i18n";
import { ActionSwapIcon } from "../action-swap";
import { type WalletCardMessages, walletCardMessages } from "./messages";

/**
 * Copies `value` to the clipboard and swaps the copy icon for a check via the
 * library's ActionSwapIcon. Stops click propagation so it can sit inside a
 * selectable row.
 */
export function CopyButton({
  value,
  className,
  labels,
}: {
  value: string;
  className?: string;
  labels?: Partial<WalletCardMessages>;
}) {
  const t = useMessages("walletCard", walletCardMessages, labels);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // clipboard may be unavailable (insecure context) - swap anyway
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <button
      type="button"
      aria-label={copied ? t("copied") : t("copyAddress")}
      onClick={(e) => {
        e.stopPropagation();
        copy();
      }}
      className={cn(
        "text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors outline-none",
        className,
      )}
    >
      <ActionSwapIcon value={copied ? "check" : "copy"} animation="cascade" className="h-3.5 w-3.5">
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </ActionSwapIcon>
    </button>
  );
}
