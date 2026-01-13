import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TopTool } from '@/redux/types/Analytics';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';

interface TopToolsTableProps {
  topTools?: TopTool[];
  loading?: boolean;
}

const TopToolsTable = ({ topTools = [], loading }: TopToolsTableProps) => {
  return (
    <Card className="flex h-[520px] flex-col border border-white/5 bg-slate-900/60 text-slate-100 shadow-2xl shadow-slate-950/40">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-white">Top Tools</CardTitle>
        <p className="text-sm text-slate-400">
          Track the busiest operators, styled to match the Mitre neon charts.
        </p>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-14 animate-pulse rounded-2xl bg-slate-800/70" />
            ))}
          </div>
        ) : topTools.length ? (
          <ScrollArea className="h-full pr-2">
            <div className="space-y-3">
              {topTools.slice(0, 10).map((tool, index) => {
                const label = tool.tool || 'Unknown tool';
                const safePaths =
                  tool.paths && tool.paths.length ? tool.paths.join(', ') : 'Unknown path';
                const uses = tool.useCount ?? 0;
                const categoryLabel = tool.category || 'Unmapped';
                const lastUsedLabel = tool.lastUsed
                  ? formatDistanceToNow(new Date(tool.lastUsed), { addSuffix: true })
                  : 'No usage data';

                return (
                  <div
                    key={`${label}-${index}`}
                    className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-slate-900/70 p-4 shadow-inner shadow-black/30 transition hover:-translate-y-1 hover:border-emerald-400/50"
                  >
                    <div className="flex items-center justify-between text-sm font-semibold text-white">
                      <span className="text-emerald-300/90">#{index + 1}</span>
                      <Badge className="border-emerald-300/30 bg-emerald-500/10 text-emerald-200">
                        {categoryLabel}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-base font-semibold text-white">{label}</p>
                        <p className="text-xs text-slate-400">{safePaths}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-cyan-300">
                          {uses.toLocaleString()} uses
                        </p>
                        <p className="text-xs text-slate-400">{lastUsedLabel}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-slate-400">
            No tool usage data available
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TopToolsTable;


