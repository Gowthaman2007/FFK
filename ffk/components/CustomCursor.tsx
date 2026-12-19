"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = document.createElement("div");
    cursor.className = "ffk-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = `
      <span class="ffk-cursor__ring"></span>
      <span class="ffk-cursor__arrow">
        <svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3 2 L3 29 L10.5 22 L16 35 L21 33 L15.5 20 L27 19 Z" fill="#080609" stroke="#f4e9eb" stroke-width="1.7" stroke-linejoin="round"/><path d="M3 2 L3 29 L10.5 22 L16 35" fill="none" stroke="#e1192f" stroke-width="2.1" stroke-linejoin="round"/></svg>
      </span>
      <span class="ffk-cursor__dot"></span>
      <span class="ffk-cursor__hand">↗</span>
      <span class="ffk-cursor__text">I</span>
      <span class="ffk-cursor__precision">+</span>
      <span class="ffk-cursor__wait"></span>`;

    const trail = Array.from({ length: 5 }, (_, index) => {
      const node = document.createElement("span");
      node.className = "ffk-cursor-trail";
      node.style.setProperty("--trail-index", String(index));
      document.body.appendChild(node);
      return node;
    });
    document.body.appendChild(cursor);

    let targetX = -100, targetY = -100;
    let trailX = Array(5).fill(-100), trailY = Array(5).fill(-100);
    let frame = 0;
    let visible = false;

    const animate = () => {
      cursor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-2px, -2px)`;
      let moving = false;
      for (let i = 0; i < trail.length; i++) {
        const followX = i === 0 ? targetX : trailX[i - 1];
        const followY = i === 0 ? targetY : trailY[i - 1];
        const ease = i === 0 ? .34 : .25;
        trailX[i] += (followX - trailX[i]) * ease;
        trailY[i] += (followY - trailY[i]) * ease;
        trail[i].style.transform = `translate3d(${trailX[i]}px, ${trailY[i]}px, 0) translate(-50%, -50%)`;
        if (Math.abs(followX - trailX[i]) + Math.abs(followY - trailY[i]) > 0.7) moving = true;
      }
      if (moving) frame = requestAnimationFrame(animate);
      else frame = 0;
    };

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        cursor.classList.add("is-visible");
        trail.forEach(node => node.classList.add("is-visible"));
        trailX.fill(targetX);
        trailY.fill(targetY);
      }
      if (!frame) frame = requestAnimationFrame(animate);

      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest('a, button, [role="button"], summary, label[for], input[type="checkbox"], input[type="radio"], select');
      const editable = target?.closest('input:not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"], [role="textbox"]');
      const precision = target?.closest('[draggable="true"], [data-cursor="precision"]');
      const busy = target?.closest('[aria-busy="true"], [data-loading="true"], button:disabled, input:disabled');
      cursor.classList.toggle("is-hand", Boolean(interactive));
      cursor.classList.toggle("is-text", Boolean(editable));
      cursor.classList.toggle("is-precision", Boolean(precision));
      cursor.classList.toggle("is-wait", Boolean(busy));
    };

    const leave = () => {
      visible = false;
      cursor.classList.remove("is-visible");
      trail.forEach(node => node.classList.remove("is-visible"));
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
      trail.forEach(node => node.remove());
    };
  }, []);

  return null;
}
