import React, { useMemo, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Download, ArrowRight } from 'lucide-react';
import * as echarts from 'echarts';
import windGif from '@/assets/wind.gif';
import type { MitreDataset } from '@/redux/types/Mitre';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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

const BaseChart = ({ option, height = '300px', className }: { option: echarts.EChartsOption; height?: number | string; className?: string }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);
    chart.setOption(option as any);

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, [option]);

  return <div ref={chartRef} style={{ width: '100%', height }} className={className} />;
};

const TasksDonutChart: React.FC<{ 
  completed: number; 
  inProgress: number; 
  pending: number;
}> = ({ completed, inProgress, pending }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  const option = useMemo(() => {
    const data = [
      { value: completed, name: 'Follow-ups', itemStyle: { color: '#a78bfa' } },
      { value: inProgress, name: 'In Progress', itemStyle: { color: '#7c3aed' } },
      { value: pending, name: 'Pending', itemStyle: { color: '#5b21b6' } },
    ].filter(item => item.value > 0);

    return {
      series: [{
        type: 'pie',
        radius: ['60%', '80%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 0,
          borderColor: '#1d1d26',
          borderWidth: 2
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: false
          }
        },
        data: data
      }]
    };
  }, [completed, inProgress, pending]);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);
    chart.setOption(option as any);

    return () => {
      chart.dispose();
    };
  }, [option]);

  return <div ref={chartRef} style={{ width: '100%', height: '100%' }} />;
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
  console.log('MitreCharts topTimeCoverage', (dataset as any)?.topTimeCoverage.data.topTactics);
  const previousTotal = Math.max(Math.round(stats.totalTechniques * 0.83), 0);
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

  const topTactics = (dataset as any)?.topTimeCoverage?.data?.topTactics;
  console.log('MitreCharts topTactics', topTactics);
  
  // Extract unique tactic names from topTactics
  const tacticNames = useMemo(() => {
    if (!Array.isArray(topTactics)) return [];
    const uniqueTactics = new Set<string>();
    topTactics.forEach((t: any) => {
      const tacticName = t?.tacticName || t?.tactic || t?.name;
      if (tacticName) uniqueTactics.add(tacticName);
    });
    return Array.from(uniqueTactics);
  }, [topTactics]);

  // Maximum completion count across all tactics - defines number of rows in heatmap
  const maxCompletionCount = useMemo(() => {
    if (!Array.isArray(topTactics)) return 0;

    return topTactics.reduce((max: number, t: any) => {
      const rawCount = (t as any)?.completionCount ?? (t as any)?.count ?? 0;
      const numericCount = Number.isFinite(rawCount) ? Number(rawCount) : 0;
      return Math.max(max, numericCount);
    }, 0);
  }, [topTactics]);

  return (
    <div className="space-y-6 mb-6">
      {/* Top Section Layout: 4 Columns - Matching Image Design */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6 ">
        {/* Column 1: Stacked */}
        <div className="flex flex-col gap-6">
          {/* Total Techniques */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Techniques</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-bold text-white">{stats.totalTechniques.toLocaleString()}</h2>
                    <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
                      +{Math.abs(parseFloat(trendPercent))}%
                    </span>
                  </div>
                  <div className="mt-4 text-xs text-gray-500">
                    <span>Vs last month: {previousTotal.toLocaleString()}</span>
                  </div>
                </div>
                {/* Bar Chart on Right */}
                <div className="relative h-24 w-20 flex items-end gap-1 ml-4">
                  {[45, 52, 38, 65, 48, 55, 42, 60, 50, 58].map((height, idx) => (
                    <div
                      key={idx}
                      className="flex-1 bg-gradient-to-t from-[#6366f1] to-[#8b5cf6] rounded-t"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-4 text-xs text-gray-500 flex justify-end items-center">
                <ArrowRight className="h-3 w-3 text-gray-600" />
              </div>
            </CardContent>
          </Card>

          {/* Tactics Overview */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Tactics Overview</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Progress Bar with Tasks Done */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">Tasks Done</span>
                  <span className="text-xs text-gray-300 font-medium">{stats.completedTechniques}</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]"
                    style={{ width: `${Math.min((stats.completedTechniques / stats.totalTechniques) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {/* Legend and Donut Chart */}
              <div className="flex items-center justify-between">
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-[2px] bg-[#a78bfa]"></div>
                    <span className="text-gray-400">Follow-ups</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-[2px] bg-[#7c3aed]"></div>
                    <span className="text-gray-400">In Progress</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-[2px] bg-[#5b21b6]"></div>
                    <span className="text-gray-400">Pending</span>
                  </div>
                </div>
                {/* Donut Chart with Center Number */}
                <div className="relative">
                  <div className="h-24 w-24">
                    <TasksDonutChart 
                      completed={stats.completedTechniques}
                      inProgress={stats.inProgressTechniques}
                      pending={Math.max(0, stats.totalTechniques - stats.completedTechniques - stats.inProgressTechniques)}
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-[#1d1d26] rounded-full w-12 h-12 flex items-center justify-center">
                      <span className="text-base font-bold text-white">{stats.inProgressTechniques}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 2: Stacked */}
        <div className="flex flex-col gap-6">
          {/* Coverage Analytics */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1 h-32">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Coverage Analytics</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">{stats.coveragePercent}</h2>
                <span className="text-red-500 text-[10px] bg-red-500/10 px-1.5 py-0.5 rounded font-medium">
                  -{Math.abs(parseFloat(trendPercent))}%
                </span>
              </div>
              <div className="relative h-24 mt-2">
                <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                  <polyline
                    points="0,60 20,55 40,50 60,45 80,40 100,35 120,30 140,35 160,40 180,45 200,50"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="mt-0 text-xs text-gray-500 text-center">Compared to Last Month</p>
            </CardContent>
          </Card>

          {/* Active Tactics */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1 h-32">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Active Tactics</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">{stats.inProgressTechniques.toLocaleString()}</h2>
                <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
                  +{Math.abs(parseFloat(trendPercent))}%
                </span>
              </div>
              <div className="mt-4 text-xs text-gray-500 flex justify-between items-center">
                <span>Vs last month: {previousCompleted.toLocaleString()}</span>
                <ArrowRight className="h-3 w-3 text-gray-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 3: Coverage Sources */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Coverage Sources</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 w-full min-h-[150px] mb-4">
              <div className="relative h-full">
                <canvas ref={coverageCanvasRef} />
              </div>
            </div>
            <div className="space-y-3 mt-4">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Initial Access</span>
                </div>
                <span className="font-semibold text-gray-300">41.50%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Execution</span>
                </div>
                <span className="font-semibold text-gray-300">27%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Persistence</span>
                </div>
                <span className="font-semibold text-gray-300">18%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Defense Evasion</span>
                </div>
                <span className="font-semibold text-gray-300">10.30%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#6366f1]"></div>
                  <span className="text-gray-400">Lateral Movement</span>
                </div>
                <span className="font-semibold text-gray-300">3.20%</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center">
              <span className="text-xs text-gray-400">Annual report</span>
              <Button variant="outline" size="sm" className="h-8 bg-[#2d2d39] border-0 hover:bg-[#363642] text-xs text-blue-400">
                <Download className="h-3 w-3 mr-2" /> Download
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Column 4: Total Coverage (Purple Gradient) */}
        <Card className="bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] border-0 shadow-lg text-white relative overflow-hidden flex flex-col">
          {/* Background GIF */}
          <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
            <img 
              src={windGif} 
              alt="wind" 
              className="w-full h-full object-cover"
            />
          </div>

          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-white/90">Total Coverage</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-white/70" />
          </CardHeader>
          <CardContent className="relative z-10 flex-1 flex flex-col">
            {/* Main Metric with Speedometer */}
            <div className="flex flex-col items-center justify-center py-2 mb-2">
              <div className="text-center mb-2">
                <div className="text-base text-white/80">{stats.totalTechniques} Techniques</div>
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
                  <span className="text-2xl font-bold">{stats.completedTechniques}</span>
                </div>
                <div className="text-xs text-white/70 pl-5">Completed</div>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end gap-2 mb-1">
                  <div className="w-2.5 h-2.5 bg-white rounded border border-purple-300/50"></div>
                  <span className="text-2xl font-bold">{stats.inProgressTechniques}</span>
                </div>
                <div className="text-xs text-white/70">In Progress</div>
              </div>
            </div>

            {/* Coverage Status Section */}
            <div className="mt-6">
              <div className="text-xs font-medium mb-2">Coverage Status</div>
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
                    <span className="font-medium">Completed</span>
                  </div>
                  <span className="font-bold">{completedPercent}%</span>
                </div>
                <div className="flex justify-between text-[11px] items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white/50 rounded border border-purple-300/50"></div>
                    <span className="font-medium">In Progress</span>
                  </div>
                  <span className="font-bold">{inProgressPercent}%</span>
                </div>
                <div className="flex justify-between text-[11px] items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white/20 rounded border border-purple-300/30"></div>
                    <span className="font-medium">Pending</span>
                  </div>
                  <span className="font-bold">{pendingPercent}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Coverage Progress: Spans 2 cols */}
        <Card className="xl:col-span-2 bg-[#1d1d26] border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-gray-400 mb-1">Coverage Progress</CardTitle>
              <div className="flex items-baseline gap-2">
                <h2 className="text-2xl font-bold text-white">
                  {stats.coveragePercent}
                  <span className="text-gray-500 text-lg">%</span>
                </h2>
                <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
                  +{Math.abs(parseFloat(trendPercent))}% vs last month
                </span>
              </div>
            </div>

            <div className="flex items-center bg-[#111116] rounded-lg p-0.5 border border-gray-800">
              {/* <button className="px-3 py-1 text-[11px] font-medium rounded bg-[#2d2d39] text-white shadow-sm">Today</button>
              <button className="px-3 py-1 text-[11px] font-medium text-gray-500 hover:text-white transition-colors">Week</button>
              <button className="px-3 py-1 text-[11px] font-medium text-gray-500 hover:text-white transition-colors">Month</button> */}
              {/* <div className="w-px h-3 bg-gray-800 mx-1"></div>
              <button className="px-2 text-gray-500 hover:text-white">
                <Calendar className="h-3.5 w-3.5" />
              </button> */}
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
            <div className="relative h-56 mt-2">
              <canvas ref={tacticsCanvasRef} />
            </div>
          </CardContent>
        </Card>

        {/* Coverage By Tactic Heatmap */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Coverage By Tactic</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="mt-4">
              {/* Top row: per-tactic completion count */}
              <div
                className="grid gap-1 mb-2"
                style={{ gridTemplateColumns: `repeat(${Math.max(tacticNames.length, 1)}, minmax(0, 1fr))` }}
              >
                {tacticNames.length > 0 ? (
                  tacticNames.map((tacticName) => {
                    const tacticData = Array.isArray(topTactics)
                      ? topTactics.find((t: any) => {
                          const tTacticName = (t.tacticName || t.tactic || t.name) as string | undefined;
                          return tTacticName === tacticName;
                        })
                      : undefined;

                    const completionCount = tacticData
                      ? ((tacticData as any)?.completionCount ?? (tacticData as any)?.count ?? 0)
                      : 0;

                    return (
                      <div key={tacticName} className="text-center">
                        <div className="text-[12px] text-gray-400 mt-0.5">
                          {completionCount}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center text-[9px] text-gray-500">No tactics</div>
                )}
              </div>

              {/* Grid: CompletionCount (rows) x Tactics (columns) */}
              <TooltipProvider>
                <div className="space-y-1">
                  {maxCompletionCount > 0 ? (
                    (() => {
                      const displayMaxRows = Math.min(maxCompletionCount, 5);
                      return Array.from({ length: displayMaxRows }).map((_, rowIdx) => (
                      <div
                        key={rowIdx}
                        className="grid gap-1"
                          style={{ gridTemplateColumns: `repeat(${Math.max(tacticNames.length, 1)}, minmax(0, 1fr))` }}
                      >
                        {tacticNames.length > 0 ? (
                          tacticNames.map((tacticName) => {
                            const tacticData = Array.isArray(topTactics)
                              ? topTactics.find((t: any) => {
                                  const tTacticName = (t.tacticName || t.tactic || t.name) as string | undefined;
                                  return tTacticName === tacticName;
                                })
                              : undefined;

                            const completionCount = tacticData
                              ? ((tacticData as any)?.completionCount ?? (tacticData as any)?.count ?? 0)
                              : 0;

                            // Fill boxes from bottom to top, capped at a maximum visible row count
                            const cappedCompletion = Math.min(completionCount, displayMaxRows);
                            const shouldBeActive = rowIdx >= displayMaxRows - cappedCompletion;

                            const recentItems = (tacticData as any)?.recentItems as
                              | {
                                  name?: string;
                                  technique?: string;
                                  subTechnique?: string;
                                  createdAt?: string;
                                  updatedAt?: string;
                                }[]
                              | undefined;

                            const formatDate = (iso?: string) => {
                              if (!iso) return '';
                              const d = new Date(iso);
                              if (Number.isNaN(d.getTime())) return iso;
                              return d.toLocaleString();
                            };

                            return (
                              <Tooltip key={`${rowIdx}-${tacticName}`}>
                                <TooltipTrigger asChild>
                                  <div
                                    className={`aspect-square rounded border border-gray-800/50 cursor-pointer ${
                                    shouldBeActive ? 'bg-purple-600/70' : 'bg-gray-800'
                                    }`}
                                  />
                                </TooltipTrigger>
                                <TooltipContent className="max-w-xs bg-slate-900 border-slate-700 text-white">
                                  <div className="text-[10px] uppercase text-slate-400 mb-1">
                                    {tacticName}
                                  </div>
                                  {shouldBeActive && Array.isArray(recentItems) && recentItems.length > 0 ? (
                                    (() => {
                                      // Determine which recent item corresponds to this row (bottom-to-top)
                                      const positionFromBottom = displayMaxRows - 1 - rowIdx; // 0 = bottom row
                                      const itemIndex = Math.min(positionFromBottom, recentItems.length - 1);
                                      const item = recentItems[itemIndex];

                                      if (!item) {
                                        return (
                                          <div className="text-[11px] text-slate-400">No activity recorded</div>
                                        );
                                      }

                                      return (
                                        <div className="space-y-2">
                                          <div className="border border-slate-700/60 rounded px-2 py-1.5 bg-slate-900/60">
                                            {item.technique && (
                                              <div className="text-[11px] text-slate-300 mb-1">
                                                <span className="text-slate-500">technique:</span>{' '}
                                                <span className="text-white">{item.technique}</span>
                                              </div>
                                            )}
                                            {(item.createdAt || item.updatedAt) && (
                                              <div className="space-y-0.5 text-[10px] text-slate-400">
                                                {item.createdAt && (
                                                  <div>
                                                    <span className="text-slate-500">created at</span>{' '}
                                                    {formatDate(item.createdAt)}
                                                  </div>
                                                )}
                                                {item.updatedAt && (
                                                  <div>
                                                    <span className="text-slate-500">updated at</span>{' '}
                                                    {formatDate(item.updatedAt)}
                                                  </div>
                                                )}
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      );
                                    })()
                                  ) : (
                                    <div className="text-[11px] text-slate-400">No activity recorded</div>
                                  )}
                                </TooltipContent>
                              </Tooltip>
                            );
                          })
                        ) : (
                          <div className="aspect-square rounded bg-gray-800 border border-gray-800/50" />
                        )}
                        </div>
                      ));
                    })()
                  ) : (
                    <div
                      className="grid gap-1"
                      style={{ gridTemplateColumns: `repeat(${Math.max(tacticNames.length, 1)}, minmax(0, 1fr))` }}
                    >
                      {tacticNames.length > 0 ? (
                        tacticNames.map((tacticName) => (
                          <div
                            key={tacticName}
                            className="aspect-square rounded bg-gray-800 border border-gray-800/50"
                          />
                        ))
                      ) : (
                        <div className="text-[11px] text-slate-400 text-center">No data available</div>
                      )}
                    </div>
                  )}
                </div>
              </TooltipProvider>
            </div>
            
            {/* Bottom row: Tactic names */}
            <div
              className="grid gap-1 mt-2 text-[10px] text-gray-400 text-center w-full uppercase"
              style={{ gridTemplateColumns: `repeat(${Math.max(tacticNames.length, 1)}, minmax(0, 1fr))` }}
            >
              {tacticNames.length > 0 ? (
                tacticNames.map((tacticName) => {
                  const MAX_LABEL_LENGTH = 6;
                  const shortLabel =
                    tacticName.length > MAX_LABEL_LENGTH
                      ? `${tacticName.slice(0, MAX_LABEL_LENGTH)}..`
                      : tacticName;

                  return (
                    <span
                      key={tacticName}
                      className="capitalize"
                      title={tacticName}
                    >
                      {shortLabel}
                    </span>
                  );
                })
              ) : (
                <span>No tactics</span>
              )}
            </div>
          </CardContent>
        </Card>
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
