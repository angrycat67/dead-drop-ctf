import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-static-grey/30 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-static-grey sm:flex-row sm:items-center sm:justify-between">
        <div className="font-[var(--font-data)]">
          DEAD DROP CTF · The Big O, Acharya campus
        </div>
        <div className="flex gap-6">
          <Link href="/sponsor" className="hover:text-signal-green">
            Sponsor
          </Link>
          <Link href="/register" className="hover:text-signal-green">
            Register
          </Link>
          {/* TODO: fill in real contact — Instagram/WhatsApp/email, whatever The Big O uses */}
          <span>Contact: TBD</span>
        </div>
      </div>
    </footer>
  );
}
