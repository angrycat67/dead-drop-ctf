import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { EVENT_CONFIG } from "@/lib/config/event";

export function PrizesSection() {
  const { isTBA, totalPool, list } = EVENT_CONFIG.prizes;

  return (
    <TerminalWindow title="$ cat ./prizes.json" maxWidth="2xl">
      <div className="space-y-4 font-[var(--font-data)] text-sm">
        {isTBA ? (
          <>
            <div className="flex items-baseline gap-3">
              <span className="shrink-0 text-static-grey/80">prize_pool</span>
              <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
              <span className="shrink-0 font-bold text-signal-white">TBA</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="shrink-0 text-static-grey/80">details</span>
              <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
              <span className="shrink-0 text-corruption-violet/80">announcing_soon_</span>
            </div>
          </>
        ) : (
          <>
            {list.map((prize) => (
              <div key={prize.place} className="flex items-baseline gap-3">
                <span className="shrink-0 text-static-grey/80">
                  {prize.place}_place
                </span>
                <span className="grow border-b border-dotted border-static-grey/30 mb-1" />
                <span className={`shrink-0 font-bold ${prize.color ?? "text-signal-white"}`}>
                  {prize.amount}
                </span>
              </div>
            ))}

            <div className="border-t border-dashed border-static-grey/20 my-2" />

            <div className="flex items-baseline justify-between gap-3">
              <span className="text-static-grey/80 font-semibold">
                total_pool
              </span>
              <span className="font-bold text-corruption-violet/90">
                {totalPool}
              </span>
            </div>
          </>
        )}
      </div>
    </TerminalWindow>
  );
}
