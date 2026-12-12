"use client";

import { useEffect, useEffectEvent } from "react";

type ScrollFrame = { y: number; layoutChanged: boolean };
type FrameListener = (frame: ScrollFrame) => void;
const listeners = new Set<FrameListener>();
let observeLayout: (() => void) | undefined;
let paintedY: number | undefined;

function paint(y: number, layoutChanged: boolean) {
  if (y === paintedY && !layoutChanged) return;
  paintedY = y;
  for (const update of listeners) update({ y, layoutChanged });
}

function watchPage() {
  let frame = 0;
  let layoutChanged = false;
  function draw() {
    frame = 0;
    const changed = layoutChanged;
    layoutChanged = false;
    paint(window.scrollY, changed);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function invalidate() {
    layoutChanged = true;
    schedule();
  }
  const observer = new ResizeObserver(invalidate);
  observer.observe(document.body);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", invalidate);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", invalidate);
    cancelAnimationFrame(frame);
  };
}

export function useScrollFrame(update: FrameListener) {
  const onFrame = useEffectEvent(update);
  useEffect(() => {
    const listener: FrameListener = (frame) => onFrame(frame);
    observeLayout ??= watchPage();
    listeners.add(listener);
    listener({ y: window.scrollY, layoutChanged: true });
    return () => {
      listeners.delete(listener);
      if (listeners.size) return;
      observeLayout?.();
      observeLayout = undefined;
      paintedY = undefined;
    };
  }, []);
}

export function ScrollMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let current = 0;
    let target = 0;
    let written = 0;
    let limit = 0;
    const scrollKeys = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " ", "Tab"]);

    function cancel() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function draw() {
      if (window.scrollY !== written) {
        cancel();
        return;
      }

      current += (target - current) * .11;
      if (Math.abs(target - current) < .4) current = target;
      window.scrollTo({ top: current, behavior: "instant" });
      written = window.scrollY;
      paint(written, false);
      if (current !== target) frame = requestAnimationFrame(draw);
      else cancel();
    }

    function wheel(event: WheelEvent) {
      const { deltaMode, deltaX, deltaY } = event;
      if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey ||
        event.shiftKey || !deltaY || Math.abs(deltaX) >= Math.abs(deltaY)) return;
      if (event.target instanceof Element &&
        event.target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false']), [data-native-scroll]")) return;

      const scale = deltaMode === 1 ? 32 : deltaMode === 2 ? window.innerHeight : 1;
      if (!frame || window.scrollY !== written) {
        cancel();
        current = target = written = window.scrollY;
        limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      }
      const next = Math.max(0, Math.min(limit, target + deltaY * scale));
      if (next === target && !frame) return;
      event.preventDefault();
      target = next;
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function keyboard(event: KeyboardEvent) {
      if (scrollKeys.has(event.key)) cancel();
    }

    function updatePreference() {
      cancel();
      window.removeEventListener("wheel", wheel);
      if (preference.matches) window.addEventListener("wheel", wheel, { passive: false });
    }

    updatePreference();
    preference.addEventListener("change", updatePreference);
    window.addEventListener("pointerdown", cancel, { passive: true });
    window.addEventListener("keydown", keyboard);
    window.addEventListener("resize", cancel);
    window.addEventListener("hashchange", cancel);
    window.addEventListener("popstate", cancel);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      cancel();
      preference.removeEventListener("change", updatePreference);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", keyboard);
      window.removeEventListener("resize", cancel);
      window.removeEventListener("hashchange", cancel);
      window.removeEventListener("popstate", cancel);
      document.removeEventListener("visibilitychange", cancel);
    };
  }, []);
  return null;
}
