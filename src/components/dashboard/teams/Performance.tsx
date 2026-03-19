import React, { useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import type { SystemLog } from '@/modules/auth/redux/types/Admin';
import { fetchSystemLogs } from '@/redux/asyncthunk/SystemLogs';
import * as echarts from 'echarts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  RefreshCw,
  Trophy,
  Activity,
  Command,
  Users,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  PieChart,
  BarChart3,
} from 'lucide-react';
import {
  getCompletedScopeLeaderboard,
} from '@/utils/scopeCompletion';

const COMPLETION_PATTERNS = [
  /\bcompleted?\b/i,
  /\bdone\b/i,
  /\bclosed\b/i,
  /\bin[-\s]?scope\b/i,
  /\bscope[-\s]?complete/i,
  /\bmark(ed)?\b.*\bcomplete/i,
];

const isCompletedScopeLog = (log: SystemLog) => {
  const haystack = `${log.cmd || ''} ${log.tool || ''} ${log.sessionName || ''}`.toLowerCase();
  return COMPLETION_PATTERNS.some((pattern) => pattern.test(haystack));
};

const formatDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getContributionCellClass = (count: number | null, max: number) => {
  if (count === null) return 'bg-transparent border-transparent';
  if (count === 0 || max === 0) return 'bg-slate-800/75 border-slate-700/60';
  const ratio = count / max;
  if (ratio < 0.25) return 'bg-emerald-900/50 border-emerald-900/70';
  if (ratio < 0.5) return 'bg-emerald-700/55 border-emerald-700/70';
  if (ratio < 0.75) return 'bg-emerald-500/70 border-emerald-500/80';
  return 'bg-emerald-300/80 border-emerald-300/90';
};

const PerformanceAnalyticsLineChart: React.FC<{
  data: Array<{ label: string; completed: number; inProgress: number }>;
}> = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    chartInstance.current = echarts.init(chartRef.current);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!chartInstance.current) return;

    const labels = data.map((item) => item.label);
    const completedData = data.map((item) => item.completed);
    const inProgressData = data.map((item) => item.inProgress);
    const maxY = Math.max(3, ...completedData, ...inProgressData);

    const option: echarts.EChartsOption = {
      grid: { top: 20, bottom: 30, left: 32, right: 20, containLabel: true },
      xAxis: {
        type: 'category',
        data: labels,
        boundaryGap: false,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#64748b', fontSize: 10, interval: 1 },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: maxY,
        splitNumber: 3,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#64748b', fontSize: 10 },
        splitLine: { lineStyle: { color: '#273043' } },
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#e2e8f0' },
      },
      legend: {
        bottom: 0,
        left: 0,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { color: '#94a3b8', fontSize: 11 },
        data: ['Completed', 'In Progress'],
      },
      series: [
        {
          name: 'Completed',
          type: 'line',
          smooth: true,
          data: completedData,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { width: 3, color: '#8b5cf6' },
          itemStyle: { color: '#8b5cf6', borderColor: '#f8fafc', borderWidth: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(139, 92, 246, 0.35)' },
              { offset: 1, color: 'rgba(139, 92, 246, 0.02)' },
            ]),
          },
        },
        {
          name: 'In Progress',
          type: 'line',
          smooth: true,
          data: inProgressData,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { width: 3, color: '#fb923c' },
          itemStyle: { color: '#fb923c', borderColor: '#f8fafc', borderWidth: 2 },
          areaStyle: { color: 'transparent' },
        },
      ],
    };

    chartInstance.current.setOption(option as any);
  }, [data]);

  return <div ref={chartRef} className="w-full h-[190px]" />;
};

const EChartBlock: React.FC<{ option: echarts.EChartsOption; height?: number }> = ({
  option,
  height = 220,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const instance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    instance.current = echarts.init(ref.current);
    const onResize = () => instance.current?.resize();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      instance.current?.dispose();
      instance.current = null;
    };
  }, []);

  useEffect(() => {
    instance.current?.setOption(option as any, true);
  }, [option]);

  return <div ref={ref} style={{ height }} className="w-full" />;
};

export const Performance: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { systemLogs, loading, error } = useSelector((state: RootState) => state.admin);

  useEffect(() => {
    dispatch(fetchSystemLogs({ page: 1, limit: 500 }));
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchSystemLogs({ page: 1, limit: 500 }));
  };

  const metrics = useMemo(() => {
    const totalLogs = systemLogs.length;
    const uniqueUsers = new Set(systemLogs.map((log) => log.username || 'Unknown User')).size;
    const completedLogs = systemLogs.filter(isCompletedScopeLog).length;
    const completionRate = totalLogs > 0 ? Math.round((completedLogs / totalLogs) * 100) : 0;
    return { totalLogs, uniqueUsers, completedLogs, completionRate };
  }, [systemLogs]);

  const activityRanking = useMemo(() => {
    const grouped: Record<string, { total: number; completed: number; scopes: Set<string> }> = {};

    for (const log of systemLogs) {
      const user = log.username || 'Unknown User';
      if (!grouped[user]) {
        grouped[user] = { total: 0, completed: 0, scopes: new Set<string>() };
      }

      grouped[user].total += 1;
      if (isCompletedScopeLog(log)) {
        grouped[user].completed += 1;
      }

      if (log.profile?.name) {
        grouped[user].scopes.add(log.profile.name);
      }
    }

    return Object.entries(grouped)
      .map(([username, value]) => {
        const completedScopes = value.scopes.size;
        const score = value.completed * 5 + completedScopes * 3 + value.total;
        const completionPercent = value.total > 0 ? Math.round((value.completed / value.total) * 100) : 0;
        return {
          username,
          totalLogs: value.total,
          completedTtps: value.completed,
          completedScopes,
          completionPercent,
          score,
        };
      })
      .sort((a, b) => b.score - a.score)
      .map((item, idx) => ({ ...item, rank: idx + 1 }));
  }, [systemLogs]);

  const completedScopeRanking = useMemo(
    () =>
      getCompletedScopeLeaderboard().map((item, index) => ({
        rank: index + 1,
        user: item.user,
        completedScopes: item.completedScopes,
        firstCompletedAt: item.firstCompletedAt,
        scopes: item.scopeNames,
      })),
    []
  );

  const last14DaysTrend = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const points: Array<{ label: string; total: number; completed: number }> = [];
    for (let i = 13; i >= 0; i -= 1) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const label = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      const key = formatDateKey(date);

      let total = 0;
      let completed = 0;
      for (const log of systemLogs) {
        const executedDate = new Date(log.executedAt);
        executedDate.setHours(0, 0, 0, 0);
        if (formatDateKey(executedDate) === key) {
          total += 1;
          if (isCompletedScopeLog(log)) completed += 1;
        }
      }
      points.push({ label, total, completed });
    }
    return points;
  }, [systemLogs]);

  const analyticsLineData = useMemo(
    () =>
      last14DaysTrend.map((point) => ({
        label: point.label,
        completed: point.completed,
        inProgress: Math.max(point.total - point.completed, 0),
      })),
    [last14DaysTrend]
  );

  const contributionGrid = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(start.getDate() - 364);
    const alignedStart = new Date(start);
    alignedStart.setDate(alignedStart.getDate() - alignedStart.getDay());

    const dailyCounts: Record<string, number> = {};
    for (const log of systemLogs) {
      const d = new Date(log.executedAt);
      d.setHours(0, 0, 0, 0);
      if (d < start || d > today) continue;
      const key = formatDateKey(d);
      dailyCounts[key] = (dailyCounts[key] || 0) + 1;
    }

    const weeks: Array<Array<{ dateKey: string; dateLabel: string; count: number | null; inRange: boolean }>> = [];
    const cursor = new Date(alignedStart);
    while (cursor <= today) {
      const week: Array<{ dateKey: string; dateLabel: string; count: number | null; inRange: boolean }> = [];
      for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
        const date = new Date(cursor);
        const key = formatDateKey(date);
        const inRange = date >= start && date <= today;
        week.push({
          dateKey: key,
          dateLabel: date.toLocaleDateString(),
          count: inRange ? (dailyCounts[key] || 0) : null,
          inRange,
        });
        cursor.setDate(cursor.getDate() + 1);
      }
      weeks.push(week);
    }

    const maxCount = Math.max(0, ...Object.values(dailyCounts));
    return { weeks, maxCount };
  }, [systemLogs]);

  const recentLogs = useMemo(
    () =>
      [...systemLogs]
        .sort((a, b) => new Date(b.executedAt).getTime() - new Date(a.executedAt).getTime())
        .slice(0, 12),
    [systemLogs]
  );

  const completionBreakdown = useMemo(() => {
    const completed = metrics.completedLogs;
    const inProgress = Math.max(metrics.totalLogs - completed, 0);
    return { completed, inProgress };
  }, [metrics.completedLogs, metrics.totalLogs]);

  const topToolUsage = useMemo(() => {
    const map: Record<string, number> = {};
    for (const log of systemLogs) {
      const tool = log.tool || 'Unknown';
      map[tool] = (map[tool] || 0) + 1;
    }
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [systemLogs]);

  const completionDonutOption = useMemo<echarts.EChartsOption>(
    () => ({
      tooltip: { trigger: 'item', backgroundColor: '#0f172a', borderColor: '#334155', textStyle: { color: '#e2e8f0' } },
      legend: {
        bottom: 0,
        textStyle: { color: '#94a3b8', fontSize: 11 },
        data: ['Completed', 'In Progress'],
      },
      series: [
        {
          name: 'Completion',
          type: 'pie',
          radius: ['62%', '82%'],
          center: ['50%', '45%'],
          label: { show: false },
          emphasis: { scale: true },
          data: [
            { value: completionBreakdown.completed, name: 'Completed', itemStyle: { color: '#10b981' } },
            { value: completionBreakdown.inProgress, name: 'In Progress', itemStyle: { color: '#fb923c' } },
          ],
        },
      ],
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: '37%',
          style: {
            text: `${metrics.completionRate}%`,
            fill: '#f8fafc',
            fontSize: 20,
            fontWeight: 700,
          },
        },
        {
          type: 'text',
          left: 'center',
          top: '50%',
          style: {
            text: 'Completion',
            fill: '#94a3b8',
            fontSize: 11,
          },
        },
      ],
    }),
    [completionBreakdown.completed, completionBreakdown.inProgress, metrics.completionRate]
  );

  const topToolsBarOption = useMemo<echarts.EChartsOption>(
    () => ({
      grid: { top: 14, right: 12, left: 12, bottom: 36, containLabel: true },
      xAxis: {
        type: 'category',
        data: topToolUsage.map((item) => item.name),
        axisLine: { lineStyle: { color: '#334155' } },
        axisLabel: { color: '#94a3b8', fontSize: 10, interval: 0, rotate: 20 },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#1e293b' } },
        axisLabel: { color: '#64748b', fontSize: 10 },
      },
      tooltip: { trigger: 'axis', backgroundColor: '#0f172a', borderColor: '#334155', textStyle: { color: '#e2e8f0' } },
      series: [
        {
          type: 'bar',
          barWidth: '42%',
          data: topToolUsage.map((item) => item.value),
          itemStyle: {
            borderRadius: [6, 6, 0, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#22d3ee' },
              { offset: 1, color: '#2563eb' },
            ]),
          },
        },
      ],
    }),
    [topToolUsage]
  );

  const topUsersScoreOption = useMemo<echarts.EChartsOption>(
    () => ({
      grid: { top: 10, right: 15, left: 90, bottom: 10, containLabel: true },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#1e293b' } },
        axisLabel: { color: '#64748b', fontSize: 10 },
      },
      yAxis: {
        type: 'category',
        data: activityRanking.slice(0, 5).map((u) => u.username),
        axisLabel: { color: '#cbd5e1', fontSize: 10 },
        axisLine: { show: false },
      },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, backgroundColor: '#0f172a', borderColor: '#334155', textStyle: { color: '#e2e8f0' } },
      series: [
        {
          type: 'bar',
          data: activityRanking.slice(0, 5).map((u) => u.score),
          barWidth: 12,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              { offset: 0, color: '#a855f7' },
              { offset: 1, color: '#6366f1' },
            ]),
          },
        },
      ],
    }),
    [activityRanking]
  );

  const topRanked = completedScopeRanking[0]?.user ?? activityRanking[0]?.username;

  return (
    <div className="relative w-full p-2 md:p-2 space-y-2">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <Card className="relative overflow-hidden border-slate-700/70 bg-gradient-to-r from-[#0f172a] via-[#111322] to-[#102334]">
        <CardContent className="p-4 md:p-5">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
                <Sparkles className="h-3 w-3" />
                Team Performance Analytics
              </div>
              <h1 className="text-2xl font-bold text-slate-100">Team Performance</h1>
              <p className="text-xs md:text-sm text-slate-300">
                Analytics derived from system logs: completion trends, rankings, heatmap, and recent activity.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {topRanked && (
                <Badge className="bg-amber-500/20 text-amber-200 border-amber-500/40 h-8">
                  <Trophy className="mr-1 h-3 w-3" />
                  Top User: {topRanked}
                </Badge>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={loading}
                className="gap-1.5 border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-50 bg-slate-900/60"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                Refresh Data
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        <Card className="bg-[#111322] border-slate-700/70 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
          <CardHeader className="pb-2 border-b border-slate-800/70">
            <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
              <span>365 Days Team Contribution Heatmap</span>
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-[2px] border border-slate-700 bg-slate-800/80" />
                <span className="h-2.5 w-2.5 rounded-[2px] border border-emerald-900/70 bg-emerald-900/50" />
                <span className="h-2.5 w-2.5 rounded-[2px] border border-emerald-700/70 bg-emerald-700/55" />
                <span className="h-2.5 w-2.5 rounded-[2px] border border-emerald-500/80 bg-emerald-500/70" />
                <span className="h-2.5 w-2.5 rounded-[2px] border border-emerald-300/90 bg-emerald-300/80" />
                <span>More</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="rounded-lg border border-slate-800/70 bg-slate-950/40 p-3">
              <div className="overflow-x-auto">
                <div className="min-w-[860px]">
                  <div className="flex gap-2">
                    <div className="grid grid-rows-7 gap-1 pt-4 text-[10px] text-slate-500">
                      <span className="h-3" />
                      <span className="h-3">Mon</span>
                      <span className="h-3" />
                      <span className="h-3">Wed</span>
                      <span className="h-3" />
                      <span className="h-3">Fri</span>
                      <span className="h-3" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-[10px] text-slate-500">All users - last 365 days</div>
                      <div className="flex gap-1">
                        {contributionGrid.weeks.map((week, weekIndex) => (
                          <div key={`week-${weekIndex}`} className="grid grid-rows-7 gap-1">
                            {week.map((dayCell, dayIndex) => (
                              <div
                                key={`${dayCell.dateKey}-${dayIndex}`}
                                className={`h-3 w-3 rounded-[2px] border ${getContributionCellClass(dayCell.count, contributionGrid.maxCount)}`}
                                title={
                                  dayCell.inRange
                                    ? `${dayCell.dateLabel} | ${dayCell.count ?? 0} logs`
                                    : ''
                                }
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Card className="group bg-[#111322] border-slate-700/70 hover:border-cyan-500/40 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-slate-300 text-xs">
                  <div className="h-7 w-7 rounded-md bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
                    <Command className="h-4 w-4 text-cyan-300" />
                  </div>
                  Total Logs
                </div>
                <Badge variant="outline" className="border-slate-600/70 text-slate-300 text-[10px]">Live</Badge>
              </div>
              <div className="text-2xl font-bold text-slate-100">{metrics.totalLogs}</div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800/80">
                <div className="h-1.5 rounded-full bg-cyan-400/80" style={{ width: '100%' }} />
              </div>
            </CardContent>
          </Card>

          <Card className="group bg-[#111322] border-slate-700/70 hover:border-indigo-500/40 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-slate-300 text-xs">
                  <div className="h-7 w-7 rounded-md bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center">
                    <Users className="h-4 w-4 text-indigo-300" />
                  </div>
                  Active Users
                </div>
                <Badge variant="outline" className="border-slate-600/70 text-slate-300 text-[10px]">Team</Badge>
              </div>
              <div className="text-2xl font-bold text-slate-100">{metrics.uniqueUsers}</div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800/80">
                <div className="h-1.5 rounded-full bg-indigo-400/80" style={{ width: `${Math.min(100, metrics.uniqueUsers * 10)}%` }} />
              </div>
            </CardContent>
          </Card>

          <Card className="group bg-[#111322] border-slate-700/70 hover:border-emerald-500/40 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-slate-300 text-xs">
                  <div className="h-7 w-7 rounded-md bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  </div>
                  Completed TTPs
                </div>
                <Badge variant="outline" className="border-slate-600/70 text-slate-300 text-[10px]">Scope</Badge>
              </div>
              <div className="text-2xl font-bold text-slate-100">{metrics.completedLogs}</div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800/80">
                <div className="h-1.5 rounded-full bg-emerald-400/80" style={{ width: `${Math.max(6, metrics.completionRate)}%` }} />
              </div>
            </CardContent>
          </Card>

          <Card className="group bg-[#111322] border-slate-700/70 hover:border-orange-500/40 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-slate-300 text-xs">
                  <div className="h-7 w-7 rounded-md bg-orange-500/15 border border-orange-400/30 flex items-center justify-center">
                    <Activity className="h-4 w-4 text-orange-300" />
                  </div>
                  Completion Rate
                </div>
                <Badge variant="outline" className="border-slate-600/70 text-slate-300 text-[10px]">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  KPI
                </Badge>
              </div>
              <div className="text-2xl font-bold text-slate-100">{metrics.completionRate}%</div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-800/80">
                <div className="h-1.5 rounded-full bg-orange-400/80" style={{ width: `${Math.max(6, metrics.completionRate)}%` }} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        <Card className="bg-[#111322] border-slate-700/70 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
          <CardHeader className="pb-2 border-b border-slate-800/70">
            <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
              <span>Activity Analytics (Last 14 Days)</span>
              <Badge variant="outline" className="text-[10px] border-purple-500/40 text-purple-200">Trend</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <PerformanceAnalyticsLineChart data={analyticsLineData} />
          </CardContent>
        </Card>

        <Card className="bg-[#111322] border-slate-700/70 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
          <CardHeader className="pb-2 border-b border-slate-800/70">
            <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
              <span>User Ranking (Completed Scope Based)</span>
              <Badge variant="outline" className="text-[10px] border-amber-500/40 text-amber-200">Top 8</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800/70 hover:bg-transparent">
                  <TableHead className="text-slate-300">Rank</TableHead>
                  <TableHead className="text-slate-300">User</TableHead>
                  <TableHead className="text-slate-300">Completed Scope</TableHead>
                  <TableHead className="text-slate-300">Scope Names</TableHead>
                  <TableHead className="text-slate-300">First Completed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {completedScopeRanking.slice(0, 8).map((user) => (
                  <TableRow key={user.user} className="border-slate-800/60 hover:bg-slate-900/60">
                    <TableCell>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-200">
                        {user.rank <= 3 && <Trophy className="h-3 w-3 text-amber-400" />}
                        #{user.rank}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-slate-200 font-medium">{user.user}</TableCell>
                    <TableCell>
                      <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/50">
                        {user.completedScopes}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-slate-300 max-w-[180px] truncate" title={user.scopes.join(', ')}>
                      {user.scopes.join(', ') || 'N/A'}
                    </TableCell>
                    <TableCell className="text-xs text-slate-300">
                      {user.firstCompletedAt ? new Date(user.firstCompletedAt).toLocaleString() : 'N/A'}
                    </TableCell>
                  </TableRow>
                ))}
                {completedScopeRanking.length === 0 && (
                  <TableRow className="border-slate-800/60">
                    <TableCell colSpan={5} className="py-8 text-center text-xs text-slate-400">
                      No completed scope data yet. Complete scope from Attack Ai Home project scope tab.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <Card className="bg-[#111322] border-slate-700/70 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
          <CardHeader className="pb-2 border-b border-slate-800/70">
            <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
              <span className="flex items-center gap-2"><PieChart className="h-4 w-4 text-emerald-300" />Completion Split</span>
              <Badge variant="outline" className="text-[10px] border-emerald-500/40 text-emerald-200">Donut</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <EChartBlock option={completionDonutOption} height={240} />
          </CardContent>
        </Card>

        <Card className="bg-[#111322] border-slate-700/70 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
          <CardHeader className="pb-2 border-b border-slate-800/70">
            <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
              <span className="flex items-center gap-2"><BarChart3 className="h-4 w-4 text-cyan-300" />Top Tool Usage</span>
              <Badge variant="outline" className="text-[10px] border-cyan-500/40 text-cyan-200">Bar</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <EChartBlock option={topToolsBarOption} height={240} />
          </CardContent>
        </Card>

        <Card className="bg-[#111322] border-slate-700/70 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
          <CardHeader className="pb-2 border-b border-slate-800/70">
            <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
              <span className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-violet-300" />Top User Score</span>
              <Badge variant="outline" className="text-[10px] border-violet-500/40 text-violet-200">Rank Bar</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <EChartBlock option={topUsersScoreOption} height={240} />
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#111322] border-slate-700/70 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
        <CardHeader className="pb-2 border-b border-slate-800/70">
          <CardTitle className="text-sm text-slate-100 flex items-center justify-between">
            <span>Recent Logs Snapshot</span>
            <Badge variant="outline" className="text-[10px] border-slate-600/70 text-slate-300">
              Latest {recentLogs.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[340px]">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800/70 hover:bg-transparent">
                  <TableHead className="text-slate-300">Time</TableHead>
                  <TableHead className="text-slate-300">User</TableHead>
                  <TableHead className="text-slate-300">Command & Tool</TableHead>
                  <TableHead className="text-slate-300">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLogs.map((log) => (
                  <TableRow key={log._id} className="border-slate-800/60 hover:bg-slate-900/60">
                    <TableCell className="text-xs text-slate-300">
                      {new Date(log.executedAt).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-xs text-slate-200 font-medium">{log.username || 'Unknown User'}</TableCell>
                    <TableCell className="text-xs text-slate-200">
                      <div className="space-y-1 max-w-[520px]">
                        <Badge className="bg-cyan-500/15 text-cyan-200 border-cyan-500/40 text-[10px] w-fit">{log.tool || 'Unknown'}</Badge>
                        <code className="block text-[11px] text-slate-100 bg-slate-900/90 border border-slate-700/70 rounded-md px-2 py-1 whitespace-pre-wrap break-all">
                          {log.cmd}
                        </code>
                      </div>
                    </TableCell>
                    <TableCell>
                      {isCompletedScopeLog(log) ? (
                        <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/50">Completed</Badge>
                      ) : (
                        <Badge variant="outline" className="border-slate-600/70 text-slate-300">Activity</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {!loading && recentLogs.length === 0 && (
                  <TableRow className="border-slate-800/60">
                    <TableCell colSpan={4} className="py-10 text-center text-slate-400">
                      No logs available.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>

      {error && (
        <p className="text-xs text-red-400">
          Data warning: {error}
        </p>
      )}
      <p className="text-[11px] text-slate-500">
        Ranking and completed scope metrics are derived from command/log patterns in system logs.
      </p>
    </div>
  );
};


