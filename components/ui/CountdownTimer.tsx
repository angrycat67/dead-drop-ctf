"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  /** ISO date string or null if TBA */
  targetDate?: string | null;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetDate: string): TimeLeft {
  const targetTime = new Date(targetDate).getTime();
  if (isNaN(targetTime)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = Math.max(0, targetTime - Date.now());
  const seconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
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
export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    if (!targetDate) return;
    const tick = () => setTimeLeft(getTimeLeft(targetDate));
    const initial = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, [targetDate]);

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
