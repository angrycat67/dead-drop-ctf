"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  /** ISO date string or null if TBA */
  targetDate?: string | null;
  /** Optional callback fired when countdown reaches zero */
  onExpire?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetDate: string): { timeLeft: TimeLeft; isExpired: boolean } {
  const targetTime = new Date(targetDate).getTime();
  if (isNaN(targetTime)) {
    return { timeLeft: { days: 0, hours: 0, minutes: 0, seconds: 0 }, isExpired: false };
  }
  const diff = targetTime - Date.now();
  if (diff <= 0) {
    return { timeLeft: { days: 0, hours: 0, minutes: 0, seconds: 0 }, isExpired: true };
  }
  const seconds = Math.floor(diff / 1000);
  return {
    timeLeft: {
      days: Math.floor(seconds / 86400),
      hours: Math.floor((seconds % 86400) / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60,
    },
    isExpired: false,
  };
}

const UNITS: Array<{ key: keyof TimeLeft; label: string }> = [
  { key: "days", label: "DAYS" },
  { key: "hours", label: "HRS" },
  { key: "minutes", label: "MIN" },
  { key: "seconds", label: "SEC" },
];

/**
 * Terminal-readout countdown. Deliberately NOT wrapped in EncryptedText —
 * design doc §3 explicitly excludes the changing digits from the decrypt
 * effect, since they need to stay instantly readable every tick.
 * Responsive: 1x4 desktop, 2x2 mobile (design doc §5).
 */
export function CountdownTimer({ targetDate, onExpire }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isExpired, setIsExpired] = useState<boolean>(false);

  useEffect(() => {
    if (!targetDate) return;
    const tick = () => {
      const res = getTimeLeft(targetDate);
      setTimeLeft(res.timeLeft);
      setIsExpired(res.isExpired);
      if (res.isExpired && onExpire) {
        onExpire();
      }
    };
    const initial = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, [targetDate, onExpire]);

  // Render nothing time-dependent on the server — avoids a hydration
  // mismatch between server render time and client render time.
  if (!timeLeft) {
    return (
      <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-hidden="true">
        {UNITS.map((u) => (
          <div key={u.key} className="border border-static-grey/40 p-2 sm:p-4 text-center">
            <div className="font-[var(--font-data)] text-lg sm:text-3xl text-signal-green">--</div>
            <div className="mt-1 font-[var(--font-data)] text-[10px] sm:text-xs text-static-grey">{u.label}</div>
          </div>
        ))}
      </div>
    );
  }

  if (isExpired) {
    return (
      <div className="py-6 sm:py-8 flex flex-col items-center justify-center text-center">
        <div className="font-[var(--font-display)] text-2xl sm:text-4xl font-extrabold uppercase tracking-wider text-red-500 animate-pulse drop-shadow-[0_0_12px_rgba(239,68,68,0.3)]">
          Registration closed
        </div>
        <p className="mt-2 font-[var(--font-data)] text-xs text-red-400/80 font-mono">
          # REGISTRATION PERIOD HAS ENDED
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-4 gap-2 sm:gap-3"
      role="timer"
      aria-label={`Countdown to Dead Drop CTF: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds`}
    >
      {UNITS.map((u) => (
        <div key={u.key} className="border border-static-grey/40 p-2 sm:p-4 text-center">
          <div className="font-[var(--font-data)] text-lg sm:text-3xl font-bold text-signal-green tabular-nums">
            {String(timeLeft[u.key]).padStart(2, "0")}
          </div>
          <div className="mt-1 font-[var(--font-data)] text-[10px] sm:text-xs tracking-wider text-static-grey">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
