import { useState } from "react";

export type TimelineItem = { name: string; date: string };

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function groupByDate(items: TimelineItem[]): [string, TimelineItem[]][] {
  const groups: Record<string, TimelineItem[]> = {};
  items.forEach((item) => {
    const key = formatDate(item.date);
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  });
  return Object.entries(groups);
}

type PhaseKey = 0 | 1 | 2 | 3;
const phaseColors: Record<PhaseKey, { dot: string; glow: string; badge: string }> = {
  0: { dot: "#22d3ee", glow: "rgba(34,211,238,0.3)", badge: "bg-cyan-900/40 text-cyan-300 border-cyan-700/50" },
  1: { dot: "#f59e0b", glow: "rgba(245,158,11,0.3)", badge: "bg-amber-900/40 text-amber-300 border-amber-700/50" },
  2: { dot: "#ef4444", glow: "rgba(239,68,68,0.3)", badge: "bg-red-900/40 text-red-300 border-red-700/50" },
  3: { dot: "#a855f7", glow: "rgba(168,85,247,0.3)", badge: "bg-purple-900/40 text-purple-300 border-purple-700/50" },
};

function getPhase(index: number): PhaseKey {
  if (index === 0) return 0;
  if (index <= 7) return 1;
  if (index <= 13) return 2;
  return 3;
}

const phaseLabels: Record<PhaseKey, string> = { 0: "Init", 1: "Recon", 2: "Attack", 3: "Exploit" };

export default function Timeline({ data }: { data: TimelineItem[] | null }) {
  const [selected, setSelected] = useState<number | null>(null);

//   console.log('data in Timeline', data);

  const timelineData = data || [];
  const grouped = groupByDate(timelineData);

  if (!data || data.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-200 p-8 font-sans antialiased">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="p-4 rounded-full bg-zinc-800/50 border border-zinc-700 mb-4">
              <svg className="w-12 h-12 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-base font-semibold text-zinc-300 mb-2">No Timeline Data Available</p>
            <p className="text-sm text-zinc-500">
              Timeline events will appear here once data is loaded.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 p-8 font-sans antialiased">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
          <span className="text-sm font-medium tracking-widest uppercase text-zinc-400">Threat Intelligence</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-1">
            Attack Infra Timeline
          </h1>
        <p className="text-base text-zinc-400">
          {timelineData.length} events &nbsp;·&nbsp; {formatDate(timelineData[0].date)} — {formatDate(timelineData[timelineData.length - 1].date)}
        </p>

        {/* Phase Legend */}
        <div className="flex gap-2 mt-6 flex-wrap">
          {Object.entries(phaseColors).map(([k, v]) => (
            <span
              key={k}
              className="text-xs font-semibold tracking-wider uppercase px-3 py-1.5 rounded-md border"
              style={{
                borderColor: `${v.dot}66`,
                color: v.dot,
                background: `${v.dot}18`,
              }}
            >
              {phaseLabels[Number(k) as PhaseKey]}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-7xl mx-auto mt-12">
        {grouped.map(([date, items]) => (
          <div key={date} className="mb-8">
            {/* Date separator */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm font-semibold tracking-wider uppercase text-zinc-300 px-4 py-2 rounded-md border border-zinc-600/60 bg-zinc-800/60">
                {date}
              </span>
              <div className="flex-1 h-px bg-zinc-600/50" />
            </div>

            {/* Items */}
            {items.map((item) => {
              const globalIdx = timelineData.findIndex(t => t.date === item.date && t.name === item.name);
              const phase = getPhase(globalIdx);
              const color = phaseColors[phase];
              const isFirst = globalIdx === 0;
              const isLast = globalIdx === timelineData.length - 1;
              const isSelected = selected === globalIdx;

              return (
                <div
                  key={item.date + item.name}
                  className="group cursor-pointer transition-all duration-200 ease-in-out flex gap-4 mb-2 animate-fade-in"
                  style={{ animationDelay: `${globalIdx * 0.03}s` }}
                  onClick={() => setSelected(isSelected ? null : globalIdx)}
                >
                  {/* Left: connector */}
                  <div className="flex flex-col items-center w-6 flex-shrink-0">
                    {/* Dot */}
                    <div
                      className={isLast ? "animate-pulse" : ""}
                      style={{
                        width: isFirst || isLast ? 14 : 10,
                        height: isFirst || isLast ? 14 : 10,
                        borderRadius: "50%",
                        background: color.dot,
                        boxShadow: `0 0 ${isLast ? 12 : 6}px ${color.glow}`,
                        flexShrink: 0,
                        marginTop: 14,
                        border: isSelected ? `2px solid ${color.dot}` : "none",
                        transition: "all 0.2s",
                      }}
                    />
                    {/* Line */}
                    {!isLast && (
                      <div className="w-px flex-1 min-h-4 mt-1 bg-gradient-to-b from-zinc-600/80 to-zinc-800/30" />
                    )}
                  </div>

                  {/* Right: card */}
                  <div
                    className={`flex-1 rounded-lg py-3 px-5 mb-1 transition-all duration-200 ease-in-out border ${
                      !isSelected ? "bg-zinc-900/80 border-zinc-600/50 group-hover:bg-zinc-800/90 group-hover:border-zinc-500/50" : ""
                    }`}
                    style={{
                      ...(isSelected
                        ? {
                            background: "rgba(39,39,42,0.95)",
                            borderColor: color.dot + "55",
                            boxShadow: `0 0 20px ${color.glow}`,
                          }
                        : {}),
                    }}
                  >
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-3">
                        <span
                          className="text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded border flex-shrink-0"
                          style={{
                            color: color.dot,
                            borderColor: color.dot + "66",
                            background: color.dot + "18",
                          }}
                        >
                          {phaseLabels[phase]}
                        </span>
                        <span className="text-base font-semibold text-zinc-100">{item.name}</span>
                      </div>
                      <span className="text-sm text-zinc-400 tabular-nums">{formatTime(item.date)}</span>
                    </div>

                    {isSelected && (
                      <div className="mt-4 pt-4 border-t border-zinc-600/50 flex gap-6 flex-wrap">
                        <div>
                          <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Event</div>
                          <div className="text-sm text-zinc-300">#{globalIdx + 1} of {timelineData.length}</div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Timestamp</div>
                          <div className="text-sm text-zinc-300 font-mono break-all">{new Date(item.date).toISOString()}</div>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Phase</div>
                          <div className="text-sm font-medium" style={{ color: color.dot }}>{phaseLabels[phase]}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="max-w-3xl mx-auto mt-10 text-center">
        <span className="text-sm text-zinc-500 tracking-wide">CLICK ANY EVENT TO EXPAND DETAILS</span>
      </div>
    </div>
  );
}
