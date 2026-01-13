import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { commandHistoryData } from '@/components/dashboard/staticData';

const statusColor: Record<string, string> = {
  Completed: 'bg-emerald-100 text-emerald-700',
  Failed: 'bg-rose-100 text-rose-700',
  Running: 'bg-amber-100 text-amber-800'
};

const RecentCommands: React.FC = () => {
  const recent = [...commandHistoryData].slice(0, 8);

  return (
    <Card className="border-slate-200 h-full">
      <CardHeader>
        <CardTitle className="text-base">Recent Commands</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[260px] pr-2">
          <div className="space-y-3">
            {recent.map((item, idx) => (
              <div key={idx} className="flex items-start justify-between gap-2 border-b last:border-0 border-slate-200 pb-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-800 truncate">{item.command}</div>
                  <div className="text-xs text-slate-500 mt-1 truncate">{item.timestamp} • {item.tool}</div>
                </div>
                <Badge className={`${statusColor[item.status] || 'bg-slate-100 text-slate-700'} whitespace-nowrap`}>{item.status}</Badge>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default RecentCommands;


