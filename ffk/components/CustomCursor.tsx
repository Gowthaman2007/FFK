"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = document.createElement("div");
    cursor.className = "ffk-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="ffk-cursor__ring"></span><span class="ffk-cursor__dot"></span><span class="ffk-cursor__text">I</span><span class="ffk-cursor__hand">↗</span><span class="ffk-cursor__wait"></span>';
    document.body.appendChild(cursor);

    let frame = 0;
    let x = -100;
    let y = -100;
    let visible = false;

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        cursor.classList.add("is-visible");
      }
      if (!frame) {
        frame = requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
          frame = 0;
        });
      }

      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest('a, button, [role="button"], summary, label[for], input[type="checkbox"], input[type="radio"], select');
      const editable = target?.closest('input:not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"], [role="textbox"]');
      const busy = target?.closest('[aria-busy="true"], [data-loading="true"], button:disabled, input:disabled');
      cursor.classList.toggle("is-hand", Boolean(interactive));
      cursor.classList.toggle("is-text", Boolean(editable));
      cursor.classList.toggle("is-wait", Boolean(busy));
    };

    const leave = () => {
      visible = false;
      cursor.classList.remove("is-visible");
    };

    const down = () => cursor.classList.add("is-down");
    const up = () => cursor.classList.remove("is-down");
    const loading = () => cursor.classList.add("is-wait");

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", up);
    window.addEventListener("beforeunload", loading);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
      window.removeEventListener("beforeunload", loading);
      cursor.remove();
    };
  }, []);

  return null;
}
