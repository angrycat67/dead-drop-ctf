"use client";

import { useEffect, useRef, useState } from "react";

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#________";

interface EncryptedTextProps {
  text: string;
  /** Runs the decrypt animation once, then stays resolved. Matches design
   * doc §3: hero title runs once per session, not on every scroll. */
  triggerOnce?: boolean;
  /** "mount" (default) starts as soon as the component renders — right for
   * above-the-fold text like the hero. "inView" waits until the element
   * scrolls into the viewport — right for section eyebrows further down
   * the page, per design doc §3 point 2. */
  triggerOn?: "mount" | "inView";
  /** Delay in ms before the animation starts. */
  delay?: number;
  /** Total resolve duration in ms. */
  duration?: number;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}

/**
 * A from-scratch scramble-to-plaintext reveal, standing in for Aceternity
 * UI's "Encrypted Text" component. NOTE: this sandbox couldn't reach
 * ui.aceternity.com to copy their exact source, so this is an original
 * implementation of the same idea (a scramble interval, no framer-motion
 * dependency needed for it) — swap in the real Aceternity snippet if you
 * want their exact easing/feel.
 *
 * Placement is intentionally limited to 4 spots per the design doc §3:
 * hero title, section eyebrows, admin-gate headline, 404 headline. Don't
 * reach for this on body copy, form labels, or the countdown digits.
 */
export function EncryptedText({
  text,
  triggerOnce = true,
  triggerOn = "mount",
  delay = 0,
  duration = 900,
  className,
  as: Tag = "span",
}: EncryptedTextProps) {
  const [display, setDisplay] = useState(text);
  const hasRun = useRef(false);
  const elementRef = useRef<HTMLElement | null>(null);
  // Lazy init covers both "mount" mode and browsers without
  // IntersectionObserver — resolves the observer effect down to only the
  // one case that actually needs to *subscribe* to something (the whole
  // point of a set-state-in-effect being fine when it's inside a callback,
  // not called directly in the effect body).
  const [isInView, setIsInView] = useState(
    () => triggerOn === "mount" || typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (triggerOn !== "inView" || isInView || !elementRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [triggerOn, isInView]);

  useEffect(() => {
    if (!isInView) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      const t = setTimeout(() => setDisplay(text), 0);
      return () => clearTimeout(t);
    }

    if (triggerOnce && hasRun.current) return;
    hasRun.current = true;

    let frame: ReturnType<typeof setInterval>;
    const startTimeout = setTimeout(() => {
      const startedAt = Date.now();
      frame = setInterval(() => {
        const elapsed = Date.now() - startedAt;
        const progress = Math.min(elapsed / duration, 1);
        const resolvedCount = Math.floor(progress * text.length);

        const next = text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < resolvedCount) return char;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join("");

        setDisplay(next);


        if (progress >= 1) {
          clearInterval(frame);
          setDisplay(text);
        }
      }, 40);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, isInView]);

  return (
    <Tag ref={elementRef as never} className={className} aria-label={text}>
      {display}
    </Tag>
  );
}
