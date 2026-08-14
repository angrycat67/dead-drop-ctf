import Link from "next/link";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { StaticBackground } from "@/components/ui/StaticBackground";

// Design Doc §6: "SIGNAL LOST" / "THIS FREQUENCY DOESN'T EXIST" — one of the
// 4 sanctioned EncryptedText placements. Keep it short, a 404 is a dead end.
export default function NotFound() {
  return (
    <>
      <StaticBackground />
      <div className="relative mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-4">
        <EncryptedText
          as="p"
          text="> SIGNAL LOST"
          className="font-[var(--font-display)] text-sm text-corruption-violet"
          delay={0}
          duration={500}
        />
        <EncryptedText
          as="h1"
          text="THIS FREQUENCY DOESN'T EXIST"
          className="mt-3 font-[var(--font-display)] text-3xl font-bold text-signal-white sm:text-4xl"
          delay={150}
          duration={800}
        />
        <p className="mt-4 text-static-grey">
          Whatever you were tuning into isn&apos;t broadcasting from here.
        </p>
        <Link
          href="/"
          className="mt-6 border border-corruption-violet px-6 py-3 font-[var(--font-display)] text-sm text-corruption-violet hover:bg-corruption-violet hover:text-void"
        >
          ← BACK TO SIGNAL
        </Link>
      </div>
    </>
  );
}
