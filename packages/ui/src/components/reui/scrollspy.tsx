"use client";

import type { ReactNode, RefObject } from "react";
import { useEffect, useRef } from "react";

type ScrollspyProps = {
  children: ReactNode;
  /** What scrolls: an element, or without it the page. */
  targetRef?: RefObject<HTMLElement | HTMLDivElement | Document | null | undefined>;
  /** Called when another section comes to the top, and on every press. */
  onUpdate?: (id: string) => void;
  offset?: number;
  smooth?: boolean;
  className?: string;
  dataAttribute?: string;
  history?: boolean;
  throttleTime?: number;
};

/** How far down the page an element starts, however far anything has scrolled. */
function getPageTop(element: HTMLElement) {
  let top = 0;
  let box: Element | null = element;
  while (box instanceof HTMLElement) {
    top += box.offsetTop;
    box = box.offsetParent;
  }
  return top;
}

export function Scrollspy({
  children,
  targetRef,
  onUpdate,
  className,
  offset = 0,
  smooth = true,
  dataAttribute = "scrollspy",
  history = true,
}: ScrollspyProps) {
  const selfRef = useRef<HTMLDivElement | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const hasOpenedRef = useRef(false);
  const addressTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Read as it is called: one written inline is new on every render, and must
  // not set the spy up again.
  const onUpdateRef = useRef(onUpdate);
  useEffect(() => {
    onUpdateRef.current = onUpdate;
  }, [onUpdate]);

  useEffect(() => {
    const nav = selfRef.current;
    if (!nav) return;

    const anchorName = `data-${dataAttribute}-anchor`;
    const getAnchors = () => Array.from(nav.querySelectorAll<HTMLElement>(`[${anchorName}]`));
    const getId = (anchor: HTMLElement) => anchor.getAttribute(anchorName)?.replace("#", "") ?? "";

    // The page, or the target: its viewport where that is a scroll area, and
    // nothing until it is mounted.
    const getScroller = () => {
      const target = targetRef ? targetRef.current : document;
      if (target === document) {
        return (document.scrollingElement ?? document.documentElement) as HTMLElement;
      }
      const box = target as HTMLElement | null | undefined;
      return box?.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]') ?? box;
    };

    // Where a scroll puts an anchor's section at the top, less the offset.
    const getSectionTop = (anchor: HTMLElement, scroller: HTMLElement) => {
      const section = document.getElementById(getId(anchor));
      if (!section) return null;
      const own = anchor.getAttribute(`data-${dataAttribute}-offset`);
      return getPageTop(section) - getPageTop(scroller) - (own ? parseInt(own, 10) : offset);
    };

    const setActive = (active: HTMLElement, isPressed: boolean) => {
      const id = getId(active);
      for (const anchor of getAnchors()) {
        if (getId(anchor) === id) anchor.setAttribute("data-active", "true");
        else anchor.removeAttribute("data-active");
      }
      if (!isPressed && activeIdRef.current === id) return;
      activeIdRef.current = id;
      onUpdateRef.current?.(id);

      if (!history) return;
      // With the state it has: a router goes back by what it keeps there.
      const writeAddress = () => {
        window.history.replaceState(window.history.state, "", `#${id}`);
      };
      clearTimeout(addressTimeoutRef.current);
      // A scroll writes it as it settles: Safari throws after 100 changes of
      // the address in 30 seconds.
      if (isPressed) writeAddress();
      else addressTimeoutRef.current = setTimeout(writeAddress, 200);
    };

    const spy = () => {
      const scroller = getScroller();
      const anchors = getAnchors();
      if (!scroller) return;

      // The last section that starts at the top or above it, else the first. A
      // pixel of slack: a scroll to a section can stop a fraction before it.
      let active = anchors[0];
      let activeTop = -Infinity;
      for (const anchor of anchors) {
        const top = getSectionTop(anchor, scroller);
        if (top !== null && top <= scroller.scrollTop + 1 && top > activeTop) {
          active = anchor;
          activeTop = top;
        }
      }
      // Scrolled to the end: the last, which may be too short to get to the top.
      const end = scroller.scrollHeight - scroller.clientHeight - 2;
      if (scroller.scrollTop > 0 && scroller.scrollTop >= end) {
        active = anchors[anchors.length - 1];
      }
      if (active) setActive(active, false);
    };

    const scrollToAnchor = (anchor: HTMLElement) => {
      const scroller = getScroller();
      const top = scroller ? getSectionTop(anchor, scroller) : null;
      if (!scroller || top === null) return;
      scroller.scrollTo({ top, left: 0, behavior: smooth ? "smooth" : "auto" });
      setActive(anchor, true);
    };

    const onClick = (event: MouseEvent) => {
      const anchor =
        event.target instanceof Element && event.target.closest<HTMLElement>(`[${anchorName}]`);
      if (!anchor || !nav.contains(anchor)) return;
      event.preventDefault();
      scrollToAnchor(anchor);
    };

    // On the window as it captures, so a target that mounts later is heard. The
    // page's own scroll comes from the document.
    const onScroll = (event: Event) => {
      const scroller = getScroller();
      if (event.target === document || scroller?.contains(event.target as Node)) spy();
    };

    nav.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, true);

    const openTimeout = setTimeout(() => {
      const hash = window.location.hash.replace("#", "");
      const anchor =
        !hasOpenedRef.current && getAnchors().find((item) => hash && getId(item) === hash);
      // Once: later it would pull a reader back to the section they are leaving.
      hasOpenedRef.current = true;
      if (anchor) scrollToAnchor(anchor);
      else spy();
    }, 100);

    return () => {
      nav.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll, true);
      clearTimeout(openTimeout);
    };
  }, [targetRef, offset, smooth, dataAttribute, history]);

  useEffect(() => () => clearTimeout(addressTimeoutRef.current), []);

  return (
    <div data-slot="scrollspy" className={className} ref={selfRef}>
      {children}
    </div>
  );
}
