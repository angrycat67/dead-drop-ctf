/**
 * Central Event Configuration for Dead Drop CTF
 * Edit this file to easily update Event Date, Time, Schedule, Venue, and Prizes.
 */

export interface PrizeItem {
  place: string;
  amount: string;
  color?: string;
}

export const EVENT_CONFIG = {
  // ─── DATE & TIME CONFIGURATION ─────────────────────────────────────────
  date: {
    /** Set to true if the date is not yet finalized */
    isTBA: false,
    /** Display text shown in UI when finalized (or "TBA") */
    displayText: "19 November 2026", // e.g. "02 NOV 2026 (SAT)" or "TBA"
    /** Target ISO string for the Countdown Timer (registration deadline: 19 Nov 00:00 IST). */
    isoDate: "2026-11-19T00:00:00+05:30" as string | null,
    /** Event start time */
    eventStartIso: "2026-11-19T11:00:00+05:30" as string | null,
  },

  // ─── REGISTRATION CONFIGURATION ─────────────────────────────────────────
  registration: {
    /** Last day for registration display text */
    deadlineText: "19 November 2026, 00:00 IST",
    /** Target ISO string for registration cutoff */
    deadlineIso: "2026-11-19T00:00:00+05:30",
  },

  runtime: {
    /** Set to true if timing is not yet finalized */
    isTBA: false,
    /** Display string for runtime/schedule */
    displayText: "11:00AM - 06:00PM", // e.g. "09:00 - 20:00" or "TBA"
    /** Duration blurb */
    durationText: "5 hours",
  },

  // ─── VENUE & PARTICIPATION DETAILS ─────────────────────────────────────
  venue: {
    name: "Acharya Institute of Technology",
    city: "Bangalore",
    fullLocation: "Acharya Institute of Technology",
    mapsUrl: "https://maps.app.goo.gl/mu3h1kMui8tMU4iW6",
  },

  format: "jeopardy_style",
  teamSize: "2-3 players",
  registration_fee: "₹300 per team",
  access: "students from any university",
  status: "registration_open_",

  // ─── PRIZES CONFIGURATION ──────────────────────────────────────────────
  prizes: {
    /** Set to true if the prize pool is to be announced */
    isTBA: false,
    /** Overall prize pool text (e.g. "₹16,000+" or "TBA") */
    totalPool: "₹6,000+",
    /** Individual prize breakdown */
    list: [
      { place: "1st", amount: "₹3,000", color: "text-signal-white" },
      { place: "2nd", amount: "₹2,000", color: "text-signal-white" },
      { place: "3rd", amount: "₹1,000", color: "text-signal-white" },
    ] as PrizeItem[],
  },
};

/**
 * Helper to determine whether the registration deadline has passed.
 */
export function isRegistrationClosed(): boolean {
  const deadline = EVENT_CONFIG.registration?.deadlineIso || EVENT_CONFIG.date?.isoDate;
  if (!deadline) return false;
  const deadlineTime = new Date(deadline).getTime();
  if (isNaN(deadlineTime)) return false;
  return Date.now() >= deadlineTime;
}
