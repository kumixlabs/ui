"use client";

import { type ReactNode, useId } from "react";
import { Check, ChevronDown, CircleAlert, LoaderCircle, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cn } from "@kumix/utils";
import { useStatusOpen } from "../../hooks/use-status-open";
import { EASE_OUT, SPRING_PRESS, SPRING_SWAP } from "../../lib/ease";
import { useMessages } from "../../lib/i18n";
import { AgentCode, type AgentCodeLanguage } from "./agent-code";
import { AgentDisclosure } from "./agent-disclosure";
import { IconSwap } from "./icon-swap";

export type ToolApprovalStatus =
  | "pending"
  | "approving"
  | "approved"
  | "denied"
  | "running"
  | "complete"
  | "error";

/** English defaults. Override per instance with `labels`, or app-wide with `LocaleProvider`. */
export const toolApprovalMessages = {
  title: "Allow this tool to run?",
  viewDetails: "View details",
  allowOnce: "Allow once",
  alwaysAllow: "Always allow",
  deny: "Deny",
  pending: "Approval required",
  approving: "Approving",
  approved: "Approved",
  denied: "Denied",
  running: "Running",
  complete: "Completed",
  error: "Failed",
};

export type ToolApprovalMessages = typeof toolApprovalMessages;

export interface ToolApprovalParameter {
  /** Unique key for the row. */
  id: string;
  /** Parameter name, shown muted in the left column of the details. */
  label: ReactNode;
  /** Parameter value, shown in monospace in the right column. */
  value: ReactNode;
}

export interface ToolApprovalCodeProps {
  /** Source text to show, wrapped rather than scrolled. */
  code: string;
  /** Language used for syntax highlighting. Default: "bash" */
  language?: AgentCodeLanguage;
  /** Classes merged onto the code block. */
  className?: string;
}

export interface ToolApprovalProps {
  /** Tool name shown in monospace under the title. */
  tool: ReactNode;
  /** Heading for the request. Default: "Allow this tool to run?" */
  title?: ReactNode;
  /** Short explanation of what the tool will do. */
  description?: ReactNode;
  /** Arguments listed in the expandable details panel. */
  parameters?: ToolApprovalParameter[];
  /** Request state, which sets the icon, badge and action buttons. Default: "pending" */
  status?: ToolApprovalStatus;
  /** Whether the details panel is expanded, for controlled use. */
  open?: boolean;
  /** Whether the details panel starts expanded when uncontrolled. Default: false */
  defaultOpen?: boolean;
  /** Called with the new state when the details panel opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Called when the "Allow once" button is pressed. */
  onApprove?: () => void;
  /** Called when "Always allow" is pressed. The button shows only when set. */
  onAlwaysAllow?: () => void;
  /** Called when the "Deny" button is pressed. */
  onDeny?: () => void;
  /** Override any built-in string. */
  labels?: Partial<ToolApprovalMessages>;
  /** Classes merged onto the root element. */
  className?: string;
}

function getStatusBadgeClass(status: ToolApprovalStatus) {
  if (status === "pending") {
    return "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400";
  }
  if (status === "approving" || status === "running") {
    return "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400";
  }
  if (status === "approved" || status === "complete") {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
  }
  return "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400";
}

export function ToolApprovalCode({ code, language = "bash", className }: ToolApprovalCodeProps) {
  return (
    <AgentCode
      code={code}
      language={language}
      className={cn(
        // Parameter values sit in a narrow grid column with nowhere to scroll
        // on touch, so they wrap instead of clipping (as ToolResultOutput does).
        "border-border/50 bg-muted/30 rounded-lg border px-2.5 py-2 wrap-break-word whitespace-pre-wrap",
        className,
      )}
    />
  );
}

export function ToolApproval({
  tool,
  title,
  description,
  parameters = [],
  status = "pending",
  open,
  defaultOpen = false,
  onOpenChange,
  onApprove,
  onAlwaysAllow,
  onDeny,
  labels,
  className,
}: ToolApprovalProps) {
  const reduce = useReducedMotion() ?? false;
  const t = useMessages("toolApproval", toolApprovalMessages, labels);
  const baseId = useId();
  const detailsId = `${baseId}-details`;
  // The details fold once a decision is made.
  const [currentOpen, setOpen] = useStatusOpen({
    status,
    open,
    defaultOpen,
    onOpenChange,
    decide: (previous, next) => (previous === "pending" && next !== "pending" ? false : undefined),
  });
  const busy = status === "approving" || status === "running";
  const pending = status === "pending";
  const error = status === "error";

  return (
    <div
      data-state={status}
      aria-busy={busy}
      className={cn(
        "border-border/60 bg-background w-full overflow-hidden rounded-2xl border text-sm",
        className,
      )}
    >
      <div className="flex items-start gap-3 p-4">
        <span
          aria-hidden="true"
          className={cn(
            "border-border/60 bg-background text-muted-foreground mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border",
            error && "text-destructive",
          )}
        >
          {/* The icon tells the story of the request, so each change morphs:
              shield, then spinner, then check or cross. */}
          <IconSwap id={busy ? "busy" : status}>
            {busy ? (
              <LoaderCircle className={cn("size-4", !reduce && "animate-spin")} />
            ) : error ? (
              <CircleAlert className="size-4" />
            ) : status === "denied" ? (
              <X className="size-4" />
            ) : status === "approved" || status === "complete" ? (
              <Check className="size-4" />
            ) : (
              <ShieldCheck className="size-4" />
            )}
          </IconSwap>
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-foreground font-medium">{title ?? t("title")}</div>
              <div className="text-muted-foreground mt-0.5 truncate font-mono text-xs">{tool}</div>
            </div>
            <span
              className={cn(
                "relative shrink-0 overflow-hidden rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors",
                getStatusBadgeClass(status),
              )}
            >
              {/* The label rolls up as the status moves on. */}
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={status}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: reduce ? 0.12 : 0.18, ease: EASE_OUT }}
                  className="block"
                >
                  {t(status)}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
          {description ? (
            <p className="text-muted-foreground mt-2 leading-5">{description}</p>
          ) : null}

          {parameters.length ? (
            <button
              type="button"
              aria-expanded={currentOpen}
              aria-controls={detailsId}
              onClick={() => setOpen(!currentOpen)}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring mt-2 inline-flex items-center gap-1 rounded-full text-xs font-medium transition-colors outline-none focus-visible:ring-2"
            >
              {t("viewDetails")}
              <motion.span
                aria-hidden="true"
                animate={{ rotate: currentOpen ? 180 : 0 }}
                transition={reduce ? { duration: 0 } : SPRING_SWAP}
              >
                <ChevronDown className="size-3.5" />
              </motion.span>
            </button>
          ) : null}
        </div>
      </div>

      <AgentDisclosure id={detailsId} open={currentOpen}>
        <dl className="border-border/50 bg-background/70 mx-4 mb-4 grid gap-2 rounded-xl border p-3">
          {parameters.map((parameter) => (
            <div
              key={parameter.id}
              className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] items-center gap-3 text-xs"
            >
              <dt className="text-muted-foreground">{parameter.label}</dt>
              <dd className="text-foreground/85 min-w-0 font-mono wrap-break-word">
                {parameter.value}
              </dd>
            </div>
          ))}
        </dl>
      </AgentDisclosure>

      <AnimatePresence initial={false}>
        {pending ? (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.12 : 0.22, ease: EASE_OUT }}
            className="border-border/60 flex flex-wrap items-center gap-2 border-t px-4 py-3"
          >
            <motion.button
              type="button"
              onClick={onApprove}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={SPRING_PRESS}
              className="bg-primary text-primary-foreground focus-visible:ring-ring rounded-full px-3 py-1.5 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {t("allowOnce")}
            </motion.button>
            {onAlwaysAllow ? (
              <motion.button
                type="button"
                onClick={onAlwaysAllow}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                transition={SPRING_PRESS}
                className="border-border/60 bg-background text-foreground hover:bg-foreground/6 focus-visible:ring-ring rounded-full border px-3 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2"
              >
                {t("alwaysAllow")}
              </motion.button>
            ) : null}
            <motion.button
              type="button"
              onClick={onDeny}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={SPRING_PRESS}
              className="text-muted-foreground hover:bg-foreground/6 hover:text-foreground focus-visible:ring-ring rounded-full px-3 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2"
            >
              {t("deny")}
            </motion.button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
