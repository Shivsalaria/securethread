import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { commandHistoryData } from '@/components/dashboard/staticData';

const TopTools: React.FC = () => {
  const top = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of commandHistoryData) {
      counts[item.tool] = (counts[item.tool] || 0) + 1;
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, []);

  return (
    <Card className="border-slate-200 h-full">
      <CardHeader>
        <CardTitle className="text-base">Top Tools</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[260px]">
          <div className="space-y-3">
            {top.map(([tool, count]) => (
              <div key={tool} className="flex items-center justify-between border-b last:border-0 border-slate-200 pb-3">
                <div className="text-sm font-medium text-slate-800">{tool}</div>
                <div className="text-xs text-slate-500">{count} uses</div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default TopTools;


