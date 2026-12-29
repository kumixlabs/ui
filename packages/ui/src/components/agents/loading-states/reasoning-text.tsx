"use client";

import { type ReactNode, useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";

import { cn } from "@kumix/utils";
import { useHydratedReducedMotion } from "../../../hooks/use-hydrated";
import { EASE_OUT, SPRING_SWAP } from "../../../lib/ease";
import { useMessages } from "../../../lib/i18n";
import {
  TEXT_SHIMMER_CLASS_NAME,
  TEXT_SHIMMER_HIGHLIGHT_CLASS_NAME,
  TEXT_SHIMMER_KEYFRAMES,
  textShimmerStyle,
} from "../../../lib/text-shimmer";
import { Loader } from "../../motion/loader";
import { TextScramble } from "../../motion/text-scramble";
import { type LoadingStatesMessages, loadingStatesMessages } from "./messages";

const MIN_INTERVAL = 600;
const CASCADE_STAGGER = 0.025;
const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter() : null;

export type ReasoningTextVariant = "cascade" | "swap" | "scramble";

export interface ReasoningTextProps {
  /** Phrases cycled through while the agent works. */
  phrases?: string[];
  /** Animation used when the active phrase changes. */
  variant?: ReasoningTextVariant;
  /** Milliseconds each phrase remains visible, at least 600. */
  interval?: number;
  /** Seconds taken for one shimmer pass. */
  shimmerDuration?: number;
  /** Optional leading visual. Defaults to a terminal-style ASCII loader. */
  indicator?: ReactNode;
  /** Override any built-in string, including the default phrases. */
  labels?: Partial<LoadingStatesMessages>;
  /** Classes merged onto the root element. */
  className?: string;
}

type PhraseProps = {
  phrase: string;
  reduce: boolean;
  shimmerDuration: number;
};

const CASCADE_VARIANTS: Variants = {
  initial: { opacity: 0, y: "100%" },
  animate: (delay: number) => ({
    opacity: 1,
    y: "0%",
    transition: { ...SPRING_SWAP, delay },
  }),
  exit: (delay: number) => ({
    opacity: 0,
    y: "-100%",
    transition: { duration: 0.14, ease: EASE_OUT, delay: delay * 0.45 },
  }),
};

function CascadePhrase({
  phrase,
  interval,
  shimmerDuration,
}: Omit<PhraseProps, "reduce"> & { interval: number }) {
  const plain = useHydratedReducedMotion();
  // A phrase can return before its previous exit finishes.
  const [shown, setShown] = useState({ id: 0, phrase });
  if (shown.phrase !== phrase) setShown({ id: shown.id + 1, phrase });

  if (plain) {
    return (
      <span
        className={cn(
          "col-start-1 row-start-1 inline-block justify-self-start whitespace-pre",
          TEXT_SHIMMER_CLASS_NAME,
        )}
        style={textShimmerStyle(shimmerDuration)}
      >
        {phrase}…
      </span>
    );
  }

  const text = `${phrase}…`;
  const characters = segmenter
    ? Array.from(segmenter.segment(text), ({ segment }) => segment)
    : Array.from(text);
  // A long phrase tightens its stagger, so the last letter starts by the
  // middle of the interval and the whole phrase can be read before it goes.
  const stagger = Math.min(CASCADE_STAGGER, interval / 2000 / characters.length);
  // The letters land plain; one highlight layer over the whole phrase carries
  // the shimmer, so it sweeps across instead of every letter pulsing at once.
  // It fades in as the last letter settles.
  const settle = characters.length * stagger + 0.2;

  return (
    <AnimatePresence initial={false}>
      <motion.span
        key={shown.id}
        className="relative col-start-1 row-start-1 inline-block justify-self-start whitespace-pre [font-kerning:none] [font-variant-ligatures:none]"
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {characters.map((character, characterIndex) => (
          <motion.span
            key={characterIndex}
            custom={characterIndex * stagger}
            variants={CASCADE_VARIANTS}
            className="text-muted-foreground inline-block whitespace-pre will-change-[opacity,transform]"
          >
            {character}
          </motion.span>
        ))}
        <motion.span
          aria-hidden="true"
          variants={{
            initial: { opacity: 0 },
            animate: { opacity: 1, transition: { duration: 0.3, ease: EASE_OUT, delay: settle } },
            exit: { opacity: 0, transition: { duration: 0.1, ease: EASE_OUT } },
          }}
          className={cn(
            "pointer-events-none absolute inset-0 whitespace-pre",
            TEXT_SHIMMER_HIGHLIGHT_CLASS_NAME,
          )}
          style={textShimmerStyle(shimmerDuration)}
        >
          {text}
        </motion.span>
      </motion.span>
    </AnimatePresence>
  );
}

function SwapPhrase({ phrase, reduce, shimmerDuration }: PhraseProps) {
  return (
    <AnimatePresence initial={false}>
      <motion.span
        key={phrase}
        className={cn(
          "col-start-1 row-start-1 inline-block justify-self-start whitespace-nowrap will-change-[opacity,transform]",
          TEXT_SHIMMER_CLASS_NAME,
        )}
        style={textShimmerStyle(shimmerDuration)}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 3 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -3 }}
        transition={{
          duration: reduce ? 0.12 : 0.2,
          ease: EASE_OUT,
        }}
      >
        {phrase}…
      </motion.span>
    </AnimatePresence>
  );
}

function ScramblePhrase({ phrase, shimmerDuration }: PhraseProps) {
  const target = `${phrase}…`;

  return (
    <TextScramble
      text={target}
      className={cn(
        "col-start-1 row-start-1 justify-self-start tabular-nums",
        TEXT_SHIMMER_CLASS_NAME,
      )}
      style={textShimmerStyle(shimmerDuration)}
    />
  );
}

export function ReasoningText({
  phrases,
  variant = "cascade",
  interval = 1800,
  shimmerDuration = 2.2,
  indicator,
  labels,
  className,
}: ReasoningTextProps) {
  const t = useMessages("loadingStates", loadingStatesMessages, labels);
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const statusId = useId();
  const safePhrases =
    phrases && phrases.length > 0
      ? phrases
      : [t("phraseThinking"), t("phraseReading"), t("phraseConnecting"), t("phraseForming")];
  const phrase = safePhrases[index % safePhrases.length];
  const longestPhrase = safePhrases.reduce((longest, current) =>
    current.length > longest.length ? current : longest,
  );
  const phraseProps = { phrase, reduce, shimmerDuration };
  const phraseInterval = Math.max(MIN_INTERVAL, interval);

  useEffect(() => {
    if (safePhrases.length < 2) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % safePhrases.length);
    }, phraseInterval);

    return () => window.clearInterval(timer);
  }, [phraseInterval, safePhrases.length]);

  return (
    <>
      <style>{TEXT_SHIMMER_KEYFRAMES}</style>
      <span
        role="status"
        aria-live="polite"
        aria-labelledby={statusId}
        className={cn(
          "text-muted-foreground inline-flex items-center gap-2 text-sm font-medium",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="inline-flex size-3 shrink-0 items-center justify-center"
        >
          {indicator ?? (
            <Loader variant="ascii-line" size={14} speed={0.8} label={t("reasoning")} />
          )}
        </span>

        <span aria-hidden="true" className="grid overflow-hidden text-left">
          <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
            {longestPhrase}…
          </span>
          {variant === "cascade" ? (
            <CascadePhrase {...phraseProps} interval={phraseInterval} />
          ) : variant === "scramble" ? (
            <ScramblePhrase {...phraseProps} />
          ) : (
            <SwapPhrase {...phraseProps} />
          )}
        </span>

        <span id={statusId} className="sr-only">
          {phrase}
        </span>
      </span>
    </>
  );
}
