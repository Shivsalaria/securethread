import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RecentCommand } from '@/redux/types/Analytics';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';

interface RecentCommandsListProps {
  recentCommands?: RecentCommand[];
  loading?: boolean;
}

const RecentCommandsList = ({ recentCommands = [], loading }: RecentCommandsListProps) => {
  return (
    <Card className="flex h-[520px] flex-col border border-white/5 bg-slate-900/60 text-slate-100 shadow-2xl shadow-slate-950/40">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-white">Recent Commands</CardTitle>
        <p className="text-sm text-slate-400">
          Mirroring the Mitre console, every command glows against a deep slate canvas.
        </p>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-20 animate-pulse rounded-2xl bg-slate-800/70" />
            ))}
          </div>
        ) : recentCommands.length ? (
          <ScrollArea className="h-full pr-2">
            <div className="space-y-4">
              {recentCommands.slice(0, 10).map((command, index) => {
                const toolLabel = command.tool || 'Unknown tool';
                const pathLabel = command.path || 'Path unavailable';
                const cmdText = command.cmd || 'No command payload';
                const useCount = command.useCount ?? 0;
                const categoryLabel = command.category || 'Unmapped';
                const timestampLabel = command.timestamp
                  ? formatDistanceToNow(new Date(command.timestamp), { addSuffix: true })
                  : 'Unknown time';

                return (
                  <div
                    key={`${toolLabel}-${command.timestamp}-${index}`}
                    className="rounded-2xl border border-white/5 bg-slate-950/60 p-4 shadow-inner shadow-black/40"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-base font-semibold text-emerald-300">{toolLabel}</p>
                      <span className="text-xs text-slate-400">{timestampLabel}</span>
                    </div>
                    <p className="mb-2 text-xs text-slate-500">{pathLabel}</p>
                    <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-3 font-mono text-sm text-cyan-200">
                      {cmdText}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                      <span>Used {useCount.toLocaleString()} times</span>
                      <Badge className="border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
                        {categoryLabel}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-slate-400">
            Command history will appear here once available
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentCommandsList;


