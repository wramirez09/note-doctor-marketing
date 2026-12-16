"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Fades a section's children up as it scrolls into view. Progressive: the
 * server HTML is fully visible, and the hidden state is only applied from
 * JavaScript, only to sections still below the fold, and only when the
 * visitor allows motion.
 */
export function ScrollReveal({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.dataset.reveal = "hidden";
    let done: number | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.reveal = "shown";
          io.disconnect();
          // Once the stagger has played, drop the attribute so each child's own
          // hover and focus transitions apply again.
          done = window.setTimeout(() => delete el.dataset.reveal, 1000);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(done);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/**
 * Sets data-play on its wrapper: "ready" while the block waits below the fold,
 * "play" once it scrolls into view. CSS keyed to those values runs a one-time
 * animation. Like ScrollReveal, nothing is hidden without JavaScript or when
 * the visitor prefers reduced motion.
 */
export function PlayOnView({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    el.dataset.play = "ready";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.play = "play";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -50% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/**
 * A soft glow that follows the pointer across its parent card and settles back
 * in the corner when the pointer leaves. Fine pointers only; under reduced
 * motion it stays in the corner.
 */
export function FollowGlow() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const card = glow?.parentElement;
    if (!glow || !card) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;

    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      glow.style.left = `${Math.round(e.clientX - r.left - 210)}px`;
      glow.style.top = `${Math.round(e.clientY - r.top - 210)}px`;
    };
    const leave = () => {
      glow.style.left = "";
      glow.style.top = "";
    };
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    return () => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute left-[calc(100%-300px)] top-[calc(100%-260px)] h-[420px] w-[420px] rounded-full transition-[left,top] duration-[350ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]"
      style={{ background: "radial-gradient(circle, var(--blue-glow), transparent 70%)" }}
    />
  );
}

/** Pulls its child a few pixels toward the pointer. Fine pointers only, never under reduced motion. */
export function Magnetic({ children, strength = 6 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      el.style.transform = `translate(${(x * strength).toFixed(1)}px, ${(y * strength).toFixed(1)}px)`;
    };
    const leave = () => {
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <span ref={ref} className="inline-flex transition-transform duration-200 ease-out">
      {children}
    </span>
  );
}
