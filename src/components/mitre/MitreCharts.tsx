import React, { useMemo, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MoreHorizontal } from 'lucide-react';
import * as echarts from 'echarts';
import windGif from '@/assets/wind.gif';
import type { MitreDataset } from '@/redux/types/Mitre';
import {
  TasksDonutChart,
  TacticsCompletionDonut,
} from "@/components/dashboard-charts"

interface MitreChartsProps {
  tacticsCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  coverageCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  topTacticsCanvasRef?: React.RefObject<HTMLCanvasElement | null>;
  stats?: {
    totalTechniques: number;
    completedTechniques: number;
    inProgressTechniques: number;
    coveragePercent: number;
  };
  tacticsProgress?: { name: string; progress: number }[];
  dataset?: MitreDataset | null;
}

// Simple Wave Chart - same design as TopCardsSection
const SimpleWaveChart = ({ color = '#6366f1' }: { color?: string }) => {
  const safeId = color.replace('#', '');
  return (
    <svg width="100%" height="60" viewBox="0 0 300 80" preserveAspectRatio="none" className="my-4">
      <defs>
        <linearGradient id={`gradient-${safeId}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path
        d="M0,60 Q50,20 100,40 T200,35 T300,40 L300,80 L0,80 Z"
        fill={`url(#gradient-${safeId})`}
      />
      <path
        d="M0,60 Q50,20 100,40 T200,35 T300,40"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
    </svg>
  );
};

// Coverage By Tactic - line chart with same data, tooltip shows technique, created at, updated at
const CoverageByTacticLineChart: React.FC<{
  topTactics: any[];
  periodCompleted: number;
  velocityTrend: string;
}> = ({ topTactics = [] }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  const labels = useMemo(() => {
    if (!Array.isArray(topTactics)) return [];
    return topTactics.map((t: any) => {
      const name = t?.tacticName || t?.tactic || t?.name || '';
      return name.length > 8 ? `${name.slice(0, 8)}..` : name;
    });
  }, [topTactics]);

  // Max recentItems length so we have one series (point) per index → tooltip shows recentItems[index]
  const maxItemCount = useMemo(() => {
    if (!Array.isArray(topTactics)) return 0;
    return Math.max(1, ...topTactics.map((t: any) => (t?.recentItems || []).length));
  }, [topTactics]);

  // Stacked series: series[i] = 1 at tactic if recentItems[i] exists, else 0. So point at (tactic, series i) = recentItems[i]
  const completedStackedSeries = useMemo(() => {
    if (!Array.isArray(topTactics) || maxItemCount === 0) return [];
    return Array.from({ length: maxItemCount }, (_, itemIndex) =>
      topTactics.map((t: any) => ((t?.recentItems || []).length > itemIndex ? 1 : 0))
    );
  }, [topTactics, maxItemCount]);

  const inProgressData = useMemo(
    () => (Array.isArray(topTactics) ? topTactics.map((t: any) => t?.inProgressCount ?? 0) : []),
    [topTactics]
  );

  // Robust init that works even when the container starts at 0x0
  // (e.g. after switching tabs and the grid/layout hasn't sized yet).
  useEffect(() => {
    let cancelled = false;

    const tryInit = () => {
      if (cancelled || !chartRef.current) return;

      const rect = chartRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        // Wait a bit and try again until the card has a real size.
        window.setTimeout(tryInit, 100);
        return;
      }

      if (!chartInstance.current) {
        chartInstance.current = echarts.init(chartRef.current);
      } else {
        chartInstance.current.resize();
      }
    };

    tryInit();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!chartInstance.current || !chartRef.current) return;
    if (labels.length === 0 && completedStackedSeries.length === 0) return;

    const xLabels = labels.length > 0 ? labels : ['No data'];
    const inProgress = inProgressData.length > 0 ? inProgressData : [0];

    const formatDate = (iso?: string) => {
      if (!iso) return '';
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? iso : d.toLocaleString();
    };

    // Stacked "Completed" series: each series = one item index, so tooltip can show recentItems[seriesIndex]
    const completedSeries = completedStackedSeries.map((data) => ({
      name: 'Completed',
      data,
      type: 'line' as const,
      stack: 'Completed',
      smooth: true,
      showSymbol: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: { width: 3, color: '#8b5cf6', shadowColor: 'rgba(139, 92, 246, 0.3)', shadowBlur: 10, shadowOffsetY: 2 },
      itemStyle: { color: '#8b5cf6', borderColor: '#fff', borderWidth: 2 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(139, 92, 246, 0.3)' },
          { offset: 1, color: 'rgba(139, 92, 246, 0.05)' },
        ]),
      },
    }));

    const option: echarts.EChartsOption = {
      grid: { top: 40, bottom: 50, left: 50, right: 30, containLabel: true },
      xAxis: {
        type: 'category',
        data: xLabels,
        boundaryGap: false,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#6b7280', fontSize: 11, fontFamily: 'Inter, sans-serif', margin: 15 },
      },
      yAxis: {
        type: 'value',
        splitLine: { show: true, lineStyle: { color: '#2d2d39', type: 'solid', width: 1 } },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#6b7280', fontSize: 11, fontFamily: 'Inter, sans-serif' },
      },
      series: [
        ...completedSeries,
        {
          name: 'In Progress',
          data: inProgress,
          type: 'line' as const,
          smooth: true,
          showSymbol: true,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { width: 3, color: '#fb923c', shadowColor: 'rgba(251, 146, 60, 0.3)', shadowBlur: 10, shadowOffsetY: 2 },
          itemStyle: { color: '#fb923c', borderColor: '#fff', borderWidth: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(251, 146, 60, 0.3)' },
              { offset: 1, color: 'rgba(251, 146, 60, 0.05)' },
            ]),
          },
        },
      ],
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(29, 29, 38, 0.98)',
        borderColor: '#3b3e4a',
        borderWidth: 1,
        textStyle: { color: '#f1f5f9', fontSize: 12, fontFamily: 'Inter, sans-serif' },
        padding: [12, 16],
        formatter: function (params: any) {
          const p = Array.isArray(params) ? params[0] : params;
          const dataIndex = p?.dataIndex ?? 0;
          const seriesIndex = p?.seriesIndex ?? 0;
          const tacticData = Array.isArray(topTactics) ? topTactics[dataIndex] : null;
          const tacticName = (tacticData?.tacticName || tacticData?.tactic || tacticData?.name || p?.axisValue || '').toUpperCase();
          const recentItems = (tacticData?.recentItems || []) as {
            technique?: string;
            subTechnique?: string | null;
            createdAt?: string;
            updatedAt?: string;
            name?: string;
          }[];

          // In Progress series is last
          const isInProgress = seriesIndex >= completedStackedSeries.length;
          if (isInProgress) {
            let tooltip = `<div style="font-weight: 700; margin-bottom: 8px; color: #f1f5f9; font-size: 13px; text-transform: uppercase;">${tacticName}</div>`;
            tooltip += `<div style="font-size: 12px;"><span style="color: #94a3b8;">In Progress:</span> <span style="color: #f1f5f9; font-weight: 600;">${p?.value ?? 0}</span></div>`;
            return tooltip;
          }

          // Completed: seriesIndex = recentItems index (point 1 → 0, point 2 → 1, ...)
          const itemIndex = seriesIndex;
          const item = recentItems[itemIndex] ?? null;

          let tooltip = `<div style="font-weight: 700; margin-bottom: 8px; color: #f1f5f9; font-size: 13px; text-transform: uppercase;">${tacticName}</div>`;
          tooltip += `<div style="margin-bottom: 8px; font-size: 12px;"><span style="color: #94a3b8;">Completed</span> <span style="color: #f1f5f9;">(item ${itemIndex + 1})</span></div>`;

          if (item) {
            tooltip += `<div style="border: 1px solid #475569; border-radius: 6px; padding: 8px 10px; background: rgba(30, 41, 59, 0.5);">`;
            if (item.name) {
              tooltip += `<div style="font-size: 11px; color: #cbd5e1; margin-bottom: 4px;">${item.name}</div>`;
            }
            if (item.technique) {
              const techniqueDisplay = item.subTechnique ? `${item.technique}_${item.subTechnique}` : item.technique;
              tooltip += `<div style="font-size: 11px;"><span style="color: #94a3b8;">technique:</span> <span style="color: #f1f5f9;">${techniqueDisplay}</span></div>`;
            }
            if (item.createdAt) {
              tooltip += `<div style="margin: 2px 0; font-size: 10px;"><span style="color: #94a3b8;">created at</span> <span style="color: #94a3b8;">${formatDate(item.createdAt)}</span></div>`;
            }
            if (item.updatedAt) {
              tooltip += `<div style="margin: 2px 0; font-size: 10px;"><span style="color: #94a3b8;">updated at</span> <span style="color: #94a3b8;">${formatDate(item.updatedAt)}</span></div>`;
            }
            tooltip += `</div>`;
          } else {
            tooltip += `<div style="font-size: 11px; color: #94a3b8;">No item at this index</div>`;
          }

          return tooltip;
        },
      },
      legend: {
        data: ['Completed', 'In Progress'],
        textStyle: { color: '#9ca3af', fontSize: 12, fontFamily: 'Inter, sans-serif', fontWeight: 500 },
        top: 0,
        right: 0,
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 20,
        icon: 'circle',
      },
    };
    chartInstance.current.setOption(option as any, true);
    setTimeout(() => chartInstance.current?.resize(), 50);
  }, [labels, completedStackedSeries, inProgressData, topTactics]);

  // Window resize handler – same pattern as CompletionTimelineCard
  useEffect(() => {
    const handleResize = () => {
      chartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, []);

  return (
    <Card className="bg-[#1d1d26] border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <CardTitle className="text-sm font-medium text-gray-400 mb-1">Tactic Breakdown</CardTitle>
        </div>
      </CardHeader>
      <div className="relative">
        <div ref={chartRef} className="w-full h-[300px]" style={{ width: '100%', height: '300px' }} />
      </div>
    </Card>
  );
};

const BaseChart = ({
  option,
  height = '300px',
  className,
}: {
  option: echarts.EChartsOption;
  height?: number | string;
  className?: string;
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  // Init / update option
  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    chartInstance.current.setOption(option as any);
  }, [option]);

  // Window resize (same idea as CompletionTimelineCard)
  useEffect(() => {
    const handleResize = () => {
      chartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Container resize (for grid / layout changes)
  useEffect(() => {
    if (!chartRef.current || !chartInstance.current) return;

    if (typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(() => {
      chartInstance.current?.resize();
    });

    observer.observe(chartRef.current);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, []);

  return <div ref={chartRef} style={{ width: '100%', height }} className={className} />;
};

const MitreCharts: React.FC<MitreChartsProps> = ({
  tacticsCanvasRef,
  coverageCanvasRef,
  stats = {
    totalTechniques: 0,
    completedTechniques: 0,
    inProgressTechniques: 0,
    coveragePercent: 0,
  },
  tacticsProgress = [],
  dataset,
}) => {
  // Safely log top time coverage structure (if available) for debugging
  // console.log('MitreCharts topTimeCoverage', (dataset as any)?.topTimeCoverage.data.topTactics);
  const previousCompleted = Math.max(Math.round(stats.completedTechniques * 0.85), 0);
  const trendPercent = stats.totalTechniques > 0
    ? (((stats.completedTechniques - previousCompleted) / previousCompleted) * 100).toFixed(2)
    : '0.00';

  // Calculate percentages for Coverage Status
  const pendingTechniques = Math.max(0, stats.totalTechniques - stats.completedTechniques - stats.inProgressTechniques);
  const completedPercent = stats.totalTechniques > 0
    ? Math.round((stats.completedTechniques / stats.totalTechniques) * 100)
    : 0;
  const inProgressPercent = stats.totalTechniques > 0
    ? Math.round((stats.inProgressTechniques / stats.totalTechniques) * 100)
    : 0;
  const pendingPercent = stats.totalTechniques > 0
    ? Math.round((pendingTechniques / stats.totalTechniques) * 100)
    : 0;

  // Derive coverage-based counts for Active Tactics card
  const coveredTechniques = stats.totalTechniques > 0
    ? Math.round((stats.coveragePercent / 100) * stats.totalTechniques)
    : 0;
  const uncoveredTechniques = Math.max(0, stats.totalTechniques - coveredTechniques);

  const topTactics = (dataset as any)?.topTimeCoverage?.data?.topTactics;
  // console.log('topTactics', topTactics);

  const periodCompleted = useMemo(
    () =>
      Array.isArray(topTactics)
        ? topTactics.reduce((sum: number, t: any) => sum + (t?.completionCount ?? t?.count ?? 0), 0)
        : 0,
    [topTactics]
  );

  const tacticsCompletionMetrics = useMemo(() => {
    const completed = tacticsProgress.filter((t) => t.progress === 100).length;
    const inProgress = tacticsProgress.filter((t) => t.progress > 0 && t.progress < 100).length;
    const pending = tacticsProgress.filter((t) => t.progress === 0).length;

    return { completed, inProgress, pending };
  }, [tacticsProgress]);

  return (
    <div className="space-y-2 mb-6">
      {/* Top Section Layout: 4 Columns - Matching Image Design */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-2">
        {/* Column 1: Stacked */}
        <div className="flex flex-col gap-2">
          {/* Total Techniques - same design as Total Findings */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Techniques</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">{stats.totalTechniques.toLocaleString()}</h2>
                <span className="dashboard-pill dashboard-pill-success">
                  +{Math.abs(parseFloat(trendPercent))}%
                </span>
              </div>
              <SimpleWaveChart color="#6366f1" />
              <div className="flex items-center gap-2 mt-0">
                <div className="dashboard-pill dashboard-pill-success">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                  <span>Completed: <span className="dashboard-pill-value">{stats.completedTechniques}</span></span>
                </div>
                <div className="dashboard-pill dashboard-pill-info">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <span>In Progress: <span className="dashboard-pill-value">{stats.inProgressTechniques}</span></span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tactics Overview - same design as Overall Coverage */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Tactics Overview</CardTitle>
              <span className="dashboard-pill dashboard-pill-info">
                Total: <span className="dashboard-pill-value">{stats.totalTechniques}</span>
              </span>
            </CardHeader>
            <CardContent>
              <div className="h-1.5 w-full bg-gray-800 rounded-full mb-6 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                  style={{ width: `${stats.totalTechniques > 0 ? Math.min((stats.completedTechniques / stats.totalTechniques) * 100, 100) : 0}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-3 text-xs">
                  <div className="dashboard-pill dashboard-pill-success">
                    <div className="w-2 h-2 rounded-[2px] bg-emerald-500"></div>
                    <span>Completed</span>
                  </div>
                  <div className="dashboard-pill dashboard-pill-info">
                    <div className="w-2 h-2 rounded-[2px] bg-[#6366f1]"></div>
                    <span>Incomplete</span>
                  </div>
                  <div className="dashboard-pill">
                    <div className="w-2 h-2 rounded-[2px] bg-[#3b3e4a]"></div>
                    <span>
                      Rate: <span className="dashboard-pill-value">{stats.totalTechniques > 0 ? Math.round((stats.completedTechniques / stats.totalTechniques) * 100) : 0}%</span>
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <div className="h-24 w-24">
                    <TasksDonutChart
                      completed={stats.completedTechniques}
                      inProgress={stats.inProgressTechniques}
                      pending={Math.max(0, stats.totalTechniques - stats.completedTechniques - stats.inProgressTechniques)}
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="dashboard-pill dashboard-pill-success">{stats.completedTechniques}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 2: Stacked */}
        <div className="flex flex-col gap-2">
          {/* Coverage Analytics - same design as C2 Infrastructure */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Progress Analytics</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">{stats.coveragePercent}%</h2>
                <span className="dashboard-pill dashboard-pill-warn">Coverage</span>
              </div>
              <SimpleWaveChart color="#f97316" />
              <div className="flex items-center gap-2 mt-2">
                <div className="dashboard-pill dashboard-pill-success">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                  <span>Completed: <span className="dashboard-pill-value">{stats.completedTechniques}</span></span>
                </div>
                <div className="dashboard-pill dashboard-pill-info">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <span>In Progress: <span className="dashboard-pill-value">{stats.inProgressTechniques}</span></span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Tactics - same design as MITRE ATT&CK Coverage */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Active Tactics</CardTitle>
              <span className="dashboard-pill dashboard-pill-info">
                Progress: <span className="dashboard-pill-value">{stats.coveragePercent}%</span>
              </span>
            </CardHeader>
            <CardContent>
              <div className="h-1.5 w-full bg-gray-800 rounded-full mb-6 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                  style={{ width: `${stats.coveragePercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-3 text-xs">
                  <div className="dashboard-pill dashboard-pill-success">
                    <div className="w-2 h-2 rounded-[2px] bg-emerald-500"></div>
                    <span>Covered Techniques</span>
                  </div>
                  <div className="dashboard-pill dashboard-pill-info">
                    <div className="w-2 h-2 rounded-[2px] bg-[#6366f1]"></div>
                    <span>Uncovered</span>
                  </div>
                  <div className="dashboard-pill">
                    <div className="w-2 h-2 rounded-[2px] bg-[#3b3e4a]"></div>
                    <span>Rate: <span className="dashboard-pill-value">{stats.coveragePercent}%</span></span>
                  </div>
                </div>
                <div className="relative">
                  <div className="h-24 w-24">
                    <TasksDonutChart
                      completed={coveredTechniques}
                      inProgress={0}
                      pending={uncoveredTechniques}
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="dashboard-pill dashboard-pill-info">{stats.coveragePercent}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 3: Coverage Sources */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Source Breakdown</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 w-full min-h-[150px] mb-4">
              <div className="relative h-full">
                <canvas ref={coverageCanvasRef} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Column 4: Total Coverage (Purple Gradient) */}
        <Card className="bg-[#1d1d26] border-0 opacity-80 shadow-lg text-white relative overflow-hidden flex flex-col">
          {/* Background GIF */}
          <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
            <img
              src={windGif}
              alt="wind"
              className="w-full h-full object-cover"
            />
          </div>

          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-white/90">Overall Progress</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-white/70" />
          </CardHeader>
          <CardContent className="relative z-10 flex-1 flex flex-col">
            {/* Main Metric with Speedometer */}
            <div className="flex flex-col items-center justify-center py-2 mb-2">
              <div className="text-center mb-2">
                <div className="dashboard-pill dashboard-pill-info">
                  Techniques: <span className="dashboard-pill-value">{stats.totalTechniques}</span>
                </div>
              </div>

              {/* Semi-Circular Gauge with Center Percentage */}
              <div className="relative w-full max-w-[220px] h-28 mb-2 z-20">
                <svg className="w-full h-full relative z-10" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet">
                  {/* Background Arc */}
                  <path
                    d="M 20 80 A 80 80 0 0 1 180 80"
                    fill="none"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  {/* Progress Arc */}
                  <path
                    d="M 20 80 A 80 80 0 0 1 180 80"
                    fill="none"
                    stroke="white"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={`${(stats.coveragePercent / 100) * 251.32} 251.32`}
                  />
                </svg>
                {/* Center Percentage Display */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-20 pointer-events-none">
                  <div className="text-4xl font-bold text-white">{stats.coveragePercent}%</div>
                </div>
              </div>
            </div>

            {/* Sub-Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2.5 h-2.5 bg-white rounded border border-purple-300/50"></div>
                    <span className="dashboard-pill dashboard-pill-success text-sm">{stats.completedTechniques}</span>
                  </div>
                  <div className="pl-5">
                    <span className="dashboard-pill dashboard-pill-success">Completed</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2 mb-1">
                    <div className="w-2.5 h-2.5 bg-white rounded border border-purple-300/50"></div>
                    <span className="dashboard-pill dashboard-pill-warn text-sm">{stats.inProgressTechniques}</span>
                  </div>
                  <span className="dashboard-pill dashboard-pill-warn">In Progress</span>
                </div>
              </div>

            {/* Coverage Status Section */}
            <div className="mt-6">
              <div className="mb-2">
                <span className="dashboard-pill">Progress Status</span>
              </div>
              <div className="space-y-2 mb-3">
                <div className="h-2 bg-white/20 rounded-full overflow-hidden relative">
                  <div
                    className="h-full bg-white/80 rounded-full"
                    style={{ width: `${completedPercent}%` }}
                  />
                  <div
                    className="absolute top-0 h-full bg-white/50 rounded-full"
                    style={{
                      left: `${completedPercent}%`,
                      width: `${inProgressPercent}%`
                    }}
                  />
                  <div
                    className="absolute top-0 h-full bg-white/20 rounded-full"
                    style={{
                      left: `${completedPercent + inProgressPercent}%`,
                      width: `${pendingPercent}%`
                    }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white rounded flex items-center justify-center border border-purple-300">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-[1px]"></div>
                    </div>
                    <span className="dashboard-pill dashboard-pill-success">Completed</span>
                  </div>
                  <span className="dashboard-pill dashboard-pill-success">{completedPercent}%</span>
                </div>
                <div className="flex justify-between text-[11px] items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white/50 rounded border border-purple-300/50"></div>
                    <span className="dashboard-pill dashboard-pill-warn">In Progress</span>
                  </div>
                  <span className="dashboard-pill dashboard-pill-warn">{inProgressPercent}%</span>
                </div>
                <div className="flex justify-between text-[11px] items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white/20 rounded border border-purple-300/30"></div>
                    <span className="dashboard-pill dashboard-pill-danger">Pending</span>
                  </div>
                  <span className="dashboard-pill dashboard-pill-danger">{pendingPercent}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-2">
        {/* Coverage Progress: Spans 2 cols */}
        <Card className="xl:col-span-2 bg-[#1d1d26] border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-gray-400 mb-1">Completion Trend</CardTitle>
              <div className="flex items-baseline gap-2">
                <h2 className="dashboard-pill dashboard-pill-info text-base">
                  Coverage: <span className="dashboard-pill-value">{stats.coveragePercent}%</span>
                </h2>
                <span className="dashboard-pill dashboard-pill-success">
                  +{Math.abs(parseFloat(trendPercent))}% vs last month
                </span>
              </div>
            </div>

            <div className="flex items-center bg-[#111116] rounded-lg p-0.5 border border-gray-800">
            </div>
          </CardHeader>
          <CardContent>
            <CoverageProgressChart tacticsProgress={tacticsProgress} />
          </CardContent>
        </Card>


        <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Tactics Completion</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="relative h-[250px]">
              <TacticsCompletionDonut
                completed={tacticsCompletionMetrics.completed}
                inProgress={tacticsCompletionMetrics.inProgress}
                pending={tacticsCompletionMetrics.pending}
              />
              {/* Keep legacy canvas mounted for existing home-level chart lifecycle logic */}
              <div className="absolute inset-0 opacity-0 pointer-events-none">
                <canvas ref={tacticsCanvasRef} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Coverage By Tactic  */}
        <CoverageByTacticLineChart
          topTactics={topTactics ?? []}
          periodCompleted={periodCompleted}
          velocityTrend={trendPercent}
        />
      </div>
    </div>
  );
};

const CoverageProgressChart: React.FC<{ tacticsProgress: { name: string; progress: number }[] }> = ({ tacticsProgress }) => {
  const chartData = useMemo(() => {
    // Take top tactics (limit to reasonable number for display)
    const sorted = [...tacticsProgress].sort((a, b) => b.progress - a.progress).slice(0, 12);
    const labels = sorted.map(t => t.name.length > 10 ? `${t.name.substring(0, 10)}...` : t.name);
    const values = sorted.map(t => t.progress);

    return { labels, values };
  }, [tacticsProgress]);

  const option: echarts.EChartsOption = {
    grid: { top: 10, bottom: 20, left: 40, right: 10 },
    xAxis: {
      type: 'category',
      data: chartData.labels,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#64748b' }
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#1e293b' } },
      axisLabel: { color: '#64748b' }
    },
    series: [{
      data: chartData.values,
      type: 'bar',
      barWidth: '60%',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#6366f1' },
          { offset: 1, color: '#818cf8' },
        ]),
        borderRadius: [4, 4, 0, 0]
      }
    }],
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } }
  };

  return <BaseChart option={option} height={280} />;
};

export default MitreCharts;
