"use client";

export function focusWhenVisible(element: HTMLElement, options?: FocusOptions) {
  const from = document.activeElement;
  element.focus(options);
  if (document.activeElement === element) return;
  const stop = () => {
    cancelAnimationFrame(frame);
    document.removeEventListener("transitionend", onTransition, true);
  };
  const retry = () => {
    if (element.isConnected && document.activeElement === from) element.focus(options);
    if (!element.isConnected || document.activeElement !== from) stop();
  };
  const onTransition = (event: TransitionEvent) => {
    if (
      event.propertyName === "visibility" &&
      event.target instanceof Element &&
      event.target.contains(element)
    )
      retry();
  };
  const frame = requestAnimationFrame(retry);
  document.addEventListener("transitionend", onTransition, true);
  return stop;
}
