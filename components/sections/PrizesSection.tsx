import { Trophy, Medal, Award, Sparkles, Terminal } from "lucide-react";
import { EVENT_CONFIG } from "@/lib/config/event";

export function PrizesSection() {
  const { isTBA, totalPool, list } = EVENT_CONFIG.prizes;

  if (isTBA) {
    return (
      <div className="mx-auto max-w-2xl border border-static-grey/30 bg-[#0a0a0a] p-8 text-center font-[var(--font-data)]">
        <div className="inline-flex items-center gap-2 text-corruption-violet mb-3">
          <span className="text-xs uppercase tracking-widest">[PRIZE_POOL_STATUS]</span>
        </div>
        <h3 className="text-2xl font-bold text-signal-white mb-2">Prizes To Be Announced</h3>
        <p className="text-sm text-static-grey/80">
          The official prize pool breakdown will be unlocked soon. Stay tuned!
        </p>
      </div>
    );
  }

  // Styling configurations for 1st, 2nd, 3rd places
  const placeConfig: Record<
    string,
    { icon: typeof Trophy; color: string; bg: string; border: string; label: string }
  > = {
    "1st": {
      icon: Trophy,
      color: "text-amber-400/90",
      bg: "bg-amber-500/10",
      border: "border-amber-500/40",
      label: "CHAMPION",
    },
    "2nd": {
      icon: Medal,
      color: "text-slate-300",
      bg: "bg-slate-400/10",
      border: "border-slate-400/40",
      label: "RUNNER UP",
    },
    "3rd": {
      icon: Award,
      color: "text-amber-600",
      bg: "bg-amber-700/10",
      border: "border-amber-700/40",
      label: "2ND RUNNER UP",
    },
  };

  return (
    <div className="mx-auto max-w-4xl font-[var(--font-data)] space-y-6">
      {/* Total Pool Banner */}
      <div className="relative overflow-hidden border border-signal-green/30 bg-[#0a0a0a] p-6 text-center">
        <span className="text-xs uppercase tracking-widest text-corruption-violet">
          [TOTAL PRIZE POOL]
        </span>
        <div className="mt-1 text-2xl font-semibold tracking-wider text-signal-white">
          {totalPool}
        </div>
        <p className="mt-2 text-xs text-static-grey/90">
          Cash Prizes + Certificate & Exclusive Swag for top teams
        </p>
      </div>

      {/* Prize Podium Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {list.map((prize) => {
          const config = placeConfig[prize.place] ?? {
            color: "text-corruption-violet",
            bg: "bg-corruption-violet/10",
            border: "border-corruption-violet/30",
            label: `RANK ${prize.place}`,
          };
          const Icon = config.icon;

          return (
            <div
              key={prize.place}
              className={`group relative flex flex-col justify-between border bg-[#0a0a0a] p-6 text-center ${config.border}`}
            >
              <div>
                {/* Place Label / Tag */}
                <div className="flex items-center justify-between text-xs text-static-grey/60 mb-4 font-mono">
                  <span className={`text-xs px-2 py-0.5 ${config.color}`}>
                    [{config.label}]
                  </span>
                </div>

                {/* Trophy / Medal Icon */}
                <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${config.bg} ${config.color}`}>
                  <Icon size={24} strokeWidth={1.75} />
                </div>

                {/* Prize Amount */}
                <div className={`text-xl font-semibold tracking-tight ${config.color}`}>
                  {prize.amount}
                </div>
              </div>

              {/* Footer Note */}
              <div className="mt-6 border-t border-static-grey/10 pt-3 text-xs text-static-grey/70">
                + Swag & Certificate
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
