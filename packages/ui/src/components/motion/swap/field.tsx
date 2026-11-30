"use client";

import { useId } from "react";
import { ChevronDown, Loader2, Wallet } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { useMessages } from "../../../lib/i18n";
import { EASE } from "./constants";
import { type SwapMessages, swapMessages } from "./messages";
import { TokenDot } from "./token-badges";
import type { Chain, Token, TokenSide } from "./types";
import { formatAmount, sanitizeAmount } from "./utils";

export function Field({
  side,
  token,
  chain,
  amount,
  onAmount,
  editable,
  quoting,
  onOpenPicker,
  labels,
}: {
  side: TokenSide;
  token: Token;
  chain: Chain;
  amount: string;
  onAmount?: (v: string) => void;
  editable: boolean;
  quoting: boolean;
  onOpenPicker: () => void;
  labels?: Partial<SwapMessages>;
}) {
  const t = useMessages("swap", swapMessages, labels);
  const reduce = useReducedMotion();
  const id = useId();
  const usdValue = (Number(amount) || 0) * (token.usd ?? 0);

  return (
    <div className="border-border/50 bg-background/40 relative rounded-2xl border p-3.5">
      <label
        htmlFor={id}
        className="text-muted-foreground mb-2 block text-[11px] font-medium tracking-wider uppercase"
      >
        {side === "from" ? t("youPay") : t("youGet")}
      </label>

      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          {editable ? (
            <input
              id={id}
              inputMode="decimal"
              value={amount}
              onChange={(e) => onAmount?.(sanitizeAmount(e.target.value))}
              placeholder="0"
              className="text-foreground placeholder:text-muted-foreground/60 w-full bg-transparent text-2xl font-medium tracking-tight tabular-nums outline-none"
            />
          ) : (
            <div className="flex h-9 items-center gap-2 text-2xl font-medium tracking-tight tabular-nums">
              <motion.span
                animate={{
                  opacity: quoting ? 0.55 : 1,
                  filter: quoting ? "blur(2px)" : "blur(0px)",
                }}
                transition={{ duration: 0.18, ease: EASE }}
                className="text-foreground"
              >
                {amount || "0"}
              </motion.span>
              <AnimatePresence>
                {quoting ? (
                  <motion.span
                    initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
                    transition={{ duration: 0.14, ease: EASE }}
                  >
                    <Loader2 className="text-muted-foreground h-4 w-4 animate-spin" />
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
          )}
          <p className="text-muted-foreground mt-1 text-[11px] tabular-nums">
            ≈ ${formatAmount(usdValue, 2)}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPicker}
          className="group border-border bg-card text-foreground hover:border-border inline-flex h-10 items-center gap-2 rounded-full border pr-2.5 pl-1 text-sm font-medium transition-transform active:scale-[0.97]"
        >
          <TokenDot token={token} chain={chain} />
          <span>{token.symbol}</span>
          <ChevronDown className="text-muted-foreground h-3.5 w-3.5" />
        </button>
      </div>

      <div className="text-muted-foreground mt-2 flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1">
          <Wallet className="h-3 w-3" />
          <span className="tabular-nums">
            {token.balance ? formatAmount(token.balance) : "0.00"}
          </span>
          <span>· {chain.name}</span>
        </span>
        {side === "from" && token.balance ? (
          <button
            type="button"
            onClick={() => onAmount?.(String(token.balance))}
            className="text-muted-foreground hover:bg-muted/60 hover:text-foreground rounded-full px-2 py-0.5 text-[11px] font-medium tracking-wider uppercase"
          >
            {t("max")}
          </button>
        ) : null}
      </div>
    </div>
  );
}
