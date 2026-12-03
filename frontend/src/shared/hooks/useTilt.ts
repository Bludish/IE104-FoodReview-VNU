import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";

// Use the stationary surface for pointer coordinates and update at most once per frame.
export function useTilt(max = 4) {
  const frame = useRef(0);
  const rect = useRef<DOMRect | null>(null);
  const active = useRef<HTMLElement | null>(null);
  const preference = useRef<MediaQueryList | null>(null);

  const reset = () => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    active.current?.style.removeProperty("--tilt-x");
    active.current?.style.removeProperty("--tilt-y");
    active.current?.removeAttribute("data-tilting");
    active.current = null;
    rect.current = null;
  };

  useEffect(() => {
    const query = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    preference.current = query;
    query.addEventListener("change", reset);
    return () => {
      query.removeEventListener("change", reset);
      reset();
    };
  }, []);

  const track = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !preference.current?.matches) return;
    const element = event.currentTarget;
    if (active.current !== element || !rect.current) {
      rect.current = element.getBoundingClientRect();
      active.current = element;
      element.dataset.tilting = "true";
    }

    const bounds = rect.current;
    const x = event.clientX;
    const y = event.clientY;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const vertical = 1 - 2 * ((y - bounds.top) / bounds.height);
      const horizontal = 2 * ((x - bounds.left) / bounds.width) - 1;
      const scale = max / Math.max(1, Math.hypot(vertical, horizontal));
      const verticalAngle = vertical * scale;
      const horizontalAngle = horizontal * scale;
      element.style.setProperty("--tilt-x", `${verticalAngle}deg`);
      element.style.setProperty("--tilt-y", `${horizontalAngle}deg`);
    });
  };

  return {
    onPointerEnter: track,
    onPointerMove: track,
    onPointerLeave: reset,
    onPointerCancel: reset,
  };
}
