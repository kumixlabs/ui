"use client";

import {
  Brain,
  Check,
  Circle,
  FileText,
  Globe2,
  ImageIcon,
  MessageSquare,
  PencilLine,
  Search,
  SquareTerminal,
  Wrench,
} from "lucide-react";
import { AnimatePresence, motion, PresenceContext, useReducedMotion } from "motion/react";

import { cn } from "@kumix/utils";
import { EASE_OUT, SPRING_LAYOUT } from "../../../lib/ease";
import { IconSwap } from "../icon-swap";
import type { AgentActivityTranslate } from "./messages";
import type {
  AgentActivityItem,
  AgentActivitySearch,
  AgentActivityStep,
  AgentActivityText,
  AgentActivityTool,
  AgentActivityTrace,
  AgentSearchResult,
} from "./types";

function StepRow({ item }: { item: AgentActivityStep }) {
  const state = item.status ?? "complete";

  return (
    <div className="flex min-h-7 items-start gap-2.5 rounded-md px-1.5 py-1">
      {/* The marker morphs as the step moves on: a finished step's dot
          blurs into its check rather than snapping. */}
      <span
        aria-hidden="true"
        className="text-muted-foreground/70 relative mt-0.5 grid size-4 shrink-0 place-items-center"
      >
        <IconSwap id={state}>
          {state === "complete" ? (
            <Check className="size-4" strokeWidth={1.8} />
          ) : state === "active" ? (
            <span className="relative grid size-3 place-items-center">
              {/* The pulse is a mount animation. Clear the presence context so
                    IconSwap cannot freeze it on a step that mounts active. */}
              <PresenceContext.Provider value={null}>
                <motion.span
                  className="bg-foreground/10 absolute inset-0 rounded-full"
                  animate={{ opacity: [0.35, 0.8, 0.35] }}
                  transition={{
                    duration: 1.5,
                    ease: "easeInOut",
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />
              </PresenceContext.Provider>
              <span className="bg-foreground/60 size-1.5 rounded-full" />
            </span>
          ) : (
            <Circle className="size-3" strokeWidth={1.5} />
          )}
        </IconSwap>
      </span>
      <span
        className={cn(
          "min-w-0 flex-1 leading-5",
          state === "pending" ? "text-muted-foreground/55" : "text-foreground/90",
        )}
      >
        {item.label}
      </span>
      {item.meta ? (
        <span className="text-muted-foreground/55 shrink-0 leading-5">{item.meta}</span>
      ) : null}
    </div>
  );
}

function TextRow({ item }: { item: AgentActivityText }) {
  return (
    <div className="text-muted-foreground rounded-md px-1.5 py-1 leading-5">{item.content}</div>
  );
}

function SearchResultRow({ result }: { result: AgentSearchResult }) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="text-muted-foreground grid size-5 shrink-0 place-items-center"
      >
        {result.icon ?? <Globe2 className="size-3" strokeWidth={2} />}
      </span>
      <span className="text-foreground/90 min-w-0 truncate font-medium">{result.title}</span>
      {result.domain ? (
        <span className="text-muted-foreground/55 min-w-0 truncate">{result.domain}</span>
      ) : null}
    </>
  );
  const className = cn(
    "flex min-h-7 items-center gap-2 rounded-md px-1.5 py-1 text-left transition-colors outline-none",
    result.url && "hover:bg-foreground/[0.04] focus-visible:ring-ring focus-visible:ring-2",
  );

  return result.url ? (
    <a href={result.url} className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

function SearchRow({ item, t }: { item: AgentActivitySearch; t: AgentActivityTranslate }) {
  const reduce = useReducedMotion() ?? false;
  const enter = reduce ? { opacity: 1 } : { opacity: 0, y: 6 };
  const visible = { opacity: 1, y: 0 };
  const exit = reduce ? { opacity: 0 } : { opacity: 0, y: -3 };
  const transition = reduce
    ? { duration: 0 }
    : {
        opacity: { duration: 0.18, ease: EASE_OUT },
        y: SPRING_LAYOUT,
        layout: SPRING_LAYOUT,
      };

  return (
    <div className="space-y-0.5">
      <div className="text-muted-foreground flex min-h-7 items-center gap-2.5 rounded-md px-1.5 py-1">
        <Search aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.7} />
        <span className="min-w-0 truncate">{item.query}</span>
      </div>
      {item.results?.length ? (
        <div className="space-y-0.5 pl-4">
          <AnimatePresence initial mode="popLayout">
            {item.results.map((result) => (
              <motion.div
                layout="position"
                key={result.id}
                initial={enter}
                animate={visible}
                exit={exit}
                transition={transition}
              >
                <SearchResultRow result={result} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : null}
      <AnimatePresence initial>
        {item.moreCount ? (
          <motion.div
            key="more-results"
            initial={enter}
            animate={visible}
            exit={exit}
            transition={transition}
            className="text-muted-foreground/55 px-1.5 py-1 pl-8"
          >
            {t("moreResults", { count: item.moreCount })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ActionIcon({ action }: { action: string }) {
  if (action === "read") return <FileText className="size-4" />;
  if (action === "edit" || action === "write") {
    return <PencilLine className="size-4" />;
  }
  if (action === "run") return <SquareTerminal className="size-4" />;
  return <Wrench className="size-4" />;
}

const KNOWN_ACTIONS = ["read", "edit", "write", "run"] as const;

function ToolRow({ item, t }: { item: AgentActivityTool; t: AgentActivityTranslate }) {
  const known = KNOWN_ACTIONS.find((action) => action === item.action);
  const action = known ? t(known) : item.action.charAt(0).toUpperCase() + item.action.slice(1);

  return (
    <div className="flex min-h-8 min-w-0 items-center gap-2.5 rounded-md px-1.5 py-0.5 leading-5">
      <span
        aria-hidden="true"
        className="text-muted-foreground/70 grid size-4 shrink-0 place-items-center"
      >
        <ActionIcon action={item.action} />
      </span>
      <span className="text-foreground/90 shrink-0 font-medium">{action}</span>
      <span className="bg-muted/80 text-muted-foreground/70 min-w-0 flex-1 truncate rounded-full px-2.5 py-1 font-mono text-xs">
        {item.target}
      </span>
      {typeof item.additions === "number" || typeof item.deletions === "number" ? (
        <span className="flex shrink-0 items-center gap-2 font-mono tabular-nums">
          {typeof item.additions === "number" ? (
            <span className="text-emerald-500">+{item.additions}</span>
          ) : null}
          {typeof item.deletions === "number" ? (
            <span className="text-rose-500">−{item.deletions}</span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}

function TraceIcon({ kind }: { kind: AgentActivityTrace["kind"] }) {
  if (kind === "thinking") return <Brain className="size-4" />;
  if (kind === "message") return <MessageSquare className="size-4" />;
  if (kind === "write") return <PencilLine className="size-4" />;
  if (kind === "run") return <SquareTerminal className="size-4" />;
  if (kind === "read") return <ImageIcon className="size-4" />;
  return <Wrench className="size-4" />;
}

function TraceRow({ item }: { item: AgentActivityTrace }) {
  return (
    <div className="grid min-h-8 grid-cols-[1rem_auto_minmax(0,1fr)] items-center gap-2.5 rounded-md px-1.5 py-0.5">
      <span aria-hidden="true" className="text-muted-foreground/70 grid size-4 place-items-center">
        {item.icon ?? <TraceIcon kind={item.kind} />}
      </span>
      <span className="text-foreground/90 font-medium">{item.label}</span>
      {item.detail ? (
        <span className="bg-muted/80 text-muted-foreground/70 min-w-0 truncate rounded-full px-2.5 py-1 font-mono text-xs">
          {item.detail}
        </span>
      ) : (
        <span />
      )}
    </div>
  );
}

export function ActivityRow({ item, t }: { item: AgentActivityItem; t: AgentActivityTranslate }) {
  if (item.type === "text") return <TextRow item={item} />;
  if (item.type === "search") return <SearchRow item={item} t={t} />;
  if (item.type === "tool") return <ToolRow item={item} t={t} />;
  if (item.type === "trace") return <TraceRow item={item} />;
  return <StepRow item={item} />;
}
