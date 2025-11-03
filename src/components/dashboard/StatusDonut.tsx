import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import DonutChart from '@/components/dashboard/Charts/DonutChart';
import { commandHistoryData } from '@/components/dashboard/staticData';

const StatusDonut: React.FC = () => {
  const data = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of commandHistoryData) {
      counts[item.status] = (counts[item.status] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  return (
    <Card className="border-slate-200 h-full">
      <CardHeader>
        <CardTitle className="text-base">Command Status</CardTitle>
      </CardHeader>
      <CardContent>
        <DonutChart title="" data={data} height={260} />
      </CardContent>
    </Card>
  );
};

export default StatusDonut;


