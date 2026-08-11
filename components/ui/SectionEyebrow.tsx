import { EncryptedText } from "@/components/ui/EncryptedText";

/**
 * The "> LABEL" line above each landing-page section heading. Design Doc
 * §3 point 2 — decrypts in the first time the section scrolls into view.
 * Copy below is an original first pass, not finalized — easy to swap.
 */
export function SectionEyebrow({ text }: { text: string }) {
  return (
    <EncryptedText
      as="p"
      text={text}
      triggerOn="inView"
      duration={500}
      className="font-[var(--font-display)] text-sm text-signal-green"
    />
  );
}
