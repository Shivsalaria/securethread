import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardOverview } from '@/redux/types/Analytics';
import { LucideIcon, BarChart3, ListChecks, Layers3, Activity, Box } from 'lucide-react';

interface OverviewCardsProps {
  overview?: DashboardOverview;
  loading?: boolean;
}

const overviewConfig: Array<{
  key: keyof DashboardOverview;
  label: string;
  hint: string;
  icon: LucideIcon;
}> = [
  { key: 'totalTools', label: 'Total Tools', hint: 'Unique tools used', icon: Box },
  { key: 'totalInstalledTools', label: 'Installed', hint: 'RTF package manager', icon: ListChecks },
  { key: 'totalCommands', label: 'Commands Run', hint: 'Total executions', icon: Activity },
  { key: 'totalCategories', label: 'Categories', hint: 'Tool groups', icon: Layers3 },
  { key: 'totalPaths', label: 'Workflows', hint: 'Unique paths', icon: BarChart3 }
];

const OverviewCards = ({ overview, loading }: OverviewCardsProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {overviewConfig.map(({ key, label, hint, icon: Icon }) => {
        const value = overview?.[key] ?? 0;
        return (
          <Card
            key={key}
            className="group border border-white/5 bg-[#1e293b] shadow-xl shadow-emerald-500/5 transition-all hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-emerald-500/20"
          >
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
              <div>
                <CardTitle className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {label}
                </CardTitle>
                <p className="text-[11px] text-slate-500">{hint}</p>
              </div>
              <span className="rounded-xl border border-white/10 bg-slate-900/70 p-2 text-emerald-300 group-hover:text-emerald-200">
                <Icon className="h-4 w-4" />
              </span>
            </CardHeader>
            <CardContent className="pt-0">
              {loading ? (
                <div className="h-8 w-24 animate-pulse rounded-full bg-slate-800/80" />
              ) : (
                <div className="text-3xl font-semibold text-white">{value.toLocaleString()}</div>
              )}
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800/80">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 opacity-80" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default OverviewCards;


