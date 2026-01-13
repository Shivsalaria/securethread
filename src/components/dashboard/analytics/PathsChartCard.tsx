import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DonutChart from '@/components/dashboard/Charts/DonutChart';
import { PathAnalyticsDatum } from '@/redux/types/Analytics';

interface PathsChartCardProps {
  paths?: PathAnalyticsDatum[];
  loading?: boolean;
}

const PathsChartCard = ({ paths = [], loading }: PathsChartCardProps) => {
  const chartData = paths.map((path, index) => ({
    name: path.path || `Workflow ${index + 1}`,
    value: path.commandCount ?? 0,
  }));

  return (
    <Card className="h-full border border-white/5 bg-slate-900/60 text-slate-100 shadow-2xl shadow-slate-950/40"> 
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-white">Activity by Workflow</CardTitle>
        <p className="text-sm text-slate-400">
          Mirrors the Mitre donut style so workflows share the same neon energy.
        </p>
      </CardHeader>
      <CardContent className="min-h-[320px]">
        {loading ? (
          <div className="h-64 animate-pulse rounded-2xl bg-slate-800/70" />
        ) : chartData.length ? (
          <DonutChart title="" data={chartData} height={280} />
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-slate-400">
            Workflow analytics not available
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PathsChartCard;


