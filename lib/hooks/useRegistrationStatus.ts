"use client";

import { EVENT_CONFIG, isRegistrationClosed } from "@/lib/config/event";

export function useRegistrationStatus() {
  return { isClosed: isRegistrationClosed(), isMounted: true };
}
