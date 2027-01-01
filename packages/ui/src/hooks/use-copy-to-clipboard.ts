"use client";

import * as React from "react";

/**
 * Configuration options for the copy to clipboard hook
 */
interface UseCopyToClipboardOptions {
  /** Duration in milliseconds (default: 2000). Zero keeps the last result. */
  timeout?: number;
  /** Callback function executed after successful copy operation */
  onCopy?: () => void;
  onError?: (error: unknown) => void;
}

/**
 * Copies text to the clipboard and exposes temporary copied state.
 *
 * @param options - Configuration options for the hook
 * @returns Object containing copied state and an async copy function. The copy
 * function resolves to `true` when text is copied and `false` otherwise.
 *
 * @example
 * ```tsx
 * const { copied, copy } = useCopyToClipboard({
 *   timeout: 3000,
 *   onCopy: () => toast.success('Copied to clipboard!')
 * });
 *
 * return (
 *   <button onClick={() => copy('Hello World')}>
 *     {copied ? 'Copied!' : 'Copy Text'}
 *   </button>
 * );
 * ```
 */
export function useCopyToClipboard({
  timeout = 2000,
  onCopy,
  onError,
}: UseCopyToClipboardOptions = {}) {
  const [result, setResult] = React.useState<{ isError: boolean }>();
  const copied = result?.isError === false;

  React.useEffect(() => {
    if (!result || timeout === 0) return;
    const timer = setTimeout(() => setResult(undefined), timeout);
    return () => clearTimeout(timer);
  }, [result, timeout]);

  const copy = React.useCallback(
    async (value: string) => {
      if (typeof window === "undefined" || !value) return false;
      if (!navigator.clipboard?.writeText) {
        setResult({ isError: true });
        onError?.(new Error("No clipboard outside a secure context"));
        return false;
      }
      try {
        await navigator.clipboard.writeText(value);
      } catch (error) {
        setResult({ isError: true });
        if (onError) onError(error);
        else console.error(error);
        return false;
      }
      setResult({ isError: false });
      onCopy?.();
      return true;
    },
    [onCopy, onError],
  );

  return {
    /** Whether text was recently copied (true for timeout duration) */
    copied,
    /** Function to copy text to clipboard */
    copy,
    isCopied: copied,
    isError: result?.isError === true,
    copyToClipboard: copy,
  };
}
