"use client";

import { useState, useEffect } from "react";
import { EVENT_CONFIG, isRegistrationClosed } from "@/lib/config/event";

export function useRegistrationStatus() {
  const [isClosed, setIsClosed] = useState<boolean>(() => isRegistrationClosed());
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
    setIsClosed(isRegistrationClosed());

    const targetIso = EVENT_CONFIG.registration?.deadlineIso || EVENT_CONFIG.date?.isoDate;
    if (!targetIso) return;

    const targetTime = new Date(targetIso).getTime();
    if (isNaN(targetTime)) return;

    const interval = setInterval(() => {
      const closed = Date.now() >= targetTime;
      setIsClosed(closed);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return { isClosed, isMounted };
}

