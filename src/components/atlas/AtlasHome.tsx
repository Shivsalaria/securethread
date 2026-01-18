import React, { useMemo, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Download, ArrowRight } from 'lucide-react';
import * as echarts from 'echarts';
import windGif from '@/assets/wind.gif';

const TasksDonutChart: React.FC<{ 
  completed: number; 
  inProgress: number; 
  pending: number;
}> = ({ completed, inProgress, pending }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  const option = useMemo(() => {
    const data = [
      { value: completed, name: 'Follow-ups', itemStyle: { color: '#2dd4bf' } },
      { value: inProgress, name: 'In Progress', itemStyle: { color: '#14b8a6' } },
      { value: pending, name: 'Pending', itemStyle: { color: '#0d9488' } },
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

const TacticsDonutChart: React.FC<{ 
  completed: number; 
  inProgress: number; 
  notStarted: number;
}> = ({ completed, inProgress, notStarted }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  const option = useMemo(() => {
    const data = [
      { value: completed, name: 'Completed', itemStyle: { color: '#10b981' } },
      { value: inProgress, name: 'In Progress', itemStyle: { color: '#f59e0b' } },
      { value: notStarted, name: 'Not Started', itemStyle: { color: '#ef4444' } },
    ].filter(item => item.value > 0);

    return {
      series: [{
        type: 'pie',
        radius: ['50%', '80%'],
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
  }, [completed, inProgress, notStarted]);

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

const CoverageSourcesChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  const option = useMemo(() => {
    return {
      grid: { top: 20, bottom: 40, left: 50, right: 20 },
      xAxis: {
        type: 'category',
        data: ['Techniques', 'Sub-techniques'],
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#9ca3af', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#1f2937' } },
        axisLabel: { color: '#9ca3af', fontSize: 11 }
      },
      series: [
        {
          name: 'Completed',
          type: 'bar',
          stack: 'total',
          data: [150, 100],
          itemStyle: { color: '#10b981' },
          barWidth: '40%'
        },
        {
          name: 'Pending',
          type: 'bar',
          stack: 'total',
          data: [200, 400],
          itemStyle: { color: '#ef4444' },
          barWidth: '40%'
        }
      ],
      legend: {
        show: true,
        bottom: 10,
        textStyle: { color: '#9ca3af', fontSize: 11 },
        itemWidth: 12,
        itemHeight: 8
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#1e293b',
        borderColor: '#334155',
        textStyle: { color: '#f1f5f9' }
      }
    };
  }, []);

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

const CoverageProgressChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  const option = useMemo(() => {
    const tactics = [
      'Initial Access', 'Execution', 'Persistence', 
      'Defense Evasion', 'Lateral Movement', 'Collection',
      'Command and Control', 'Exfiltration', 'Impact'
    ];
    const labels = tactics.map(t => t.length > 10 ? `${t.substring(0, 10)}...` : t);
    const values = [85, 70, 60, 45, 30, 25, 20, 15, 10];

    return {
      grid: { top: 10, bottom: 20, left: 40, right: 10 },
      xAxis: {
        type: 'category',
        data: labels,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#64748b', fontSize: 10, rotate: 45 }
      },
      yAxis: {
        type: 'value',
        max: 100,
        splitLine: { lineStyle: { color: '#1e293b' } },
        axisLabel: { color: '#64748b', fontSize: 10 }
      },
      series: [{
        data: values,
        type: 'bar',
        barWidth: '60%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#14b8a6' },
            { offset: 1, color: '#2dd4bf' },
          ]),
          borderRadius: [4, 4, 0, 0]
        }
      }],
      tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } }
    };
  }, []);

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

const AtlasHome: React.FC = () => {
  // Static data for ATLAS dashboard
  const stats = {
    totalTechniques: 885,
    completedTechniques: 0,
    inProgressTechniques: 0,
    coveragePercent: 0,
  };

  const previousTotal = 735;
  const previousCompleted = 0;

  const pendingTechniques = Math.max(0, stats.totalTechniques - stats.completedTechniques - stats.inProgressTechniques);
  const completedPercent = 0;
  const inProgressPercent = 0;
  const pendingPercent = 100;

  return (
    <div className="min-h-screen p-2 md:p-2 lg:p-2 text-slate-100 font-sans">
      <div className="overflow-x-hidden">
        <div className="space-y-6 mb-6">
          {/* Top Section Layout: 4 Columns - Matching Image Design */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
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
                          +NaN%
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
                          className="flex-1 bg-gradient-to-t from-[#14b8a6] to-[#2dd4bf] rounded-t"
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
                        className="h-full bg-gradient-to-r from-[#14b8a6] to-[#2dd4bf]"
                        style={{ width: `${Math.min((stats.completedTechniques / stats.totalTechniques) * 100, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Legend and Donut Chart */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-[2px] bg-[#2dd4bf]"></div>
                        <span className="text-gray-400">Follow-ups</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-[2px] bg-[#14b8a6]"></div>
                        <span className="text-gray-400">In Progress</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-[2px] bg-[#0d9488]"></div>
                        <span className="text-gray-400">Pending</span>
                      </div>
                    </div>
                    {/* Donut Chart with Center Number */}
                    <div className="relative">
                      <div className="h-24 w-24">
                        <TasksDonutChart 
                          completed={stats.completedTechniques}
                          inProgress={stats.inProgressTechniques}
                          pending={pendingTechniques}
                        />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-[#1d1d26] rounded-full w-12 h-12 flex items-center justify-center">
                          <span className="text-base font-bold text-white">0</span>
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
                    <h2 className="text-3xl font-bold text-white">0</h2>
                    <span className="text-red-500 text-[10px] bg-red-500/10 px-1.5 py-0.5 rounded font-medium">
                      -NaN%
                    </span>
                  </div>
                  <div className="relative h-24 mt-2">
                    <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                      <polyline
                        points="0,60 20,55 40,50 60,45 80,40 100,35 120,30 140,35 160,40 180,45 200,50"
                        fill="none"
                        stroke="#14b8a6"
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
                      +NaN%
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
                    <CoverageSourcesChart />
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
                      <div className="w-2.5 h-2.5 rounded-[2px] bg-[#14b8a6]"></div>
                      <span className="text-gray-400">Lateral Movement</span>
                    </div>
                    <span className="font-semibold text-gray-300">3.20%</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center">
                  <span className="text-xs text-gray-400">Annual report</span>
                  <Button variant="outline" size="sm" className="h-8 bg-[#2d2d39] border-0 hover:bg-[#363642] text-xs text-teal-400">
                    <Download className="h-3 w-3 mr-2" /> Download
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Column 4: Total Coverage (Teal Gradient) */}
            <Card className="bg-gradient-to-br from-[#14b8a6] to-[#2dd4bf] border-0 shadow-lg text-white relative overflow-hidden flex flex-col">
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
                      <div className="w-2.5 h-2.5 bg-white rounded border border-teal-300/50"></div>
                      <span className="text-2xl font-bold">{stats.completedTechniques}</span>
                    </div>
                    <div className="text-xs text-white/70 pl-5">Completed</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-2 mb-1">
                      <div className="w-2.5 h-2.5 bg-white rounded border border-teal-300/50"></div>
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
                        <div className="w-3 h-3 bg-white rounded flex items-center justify-center border border-teal-300">
                          <div className="w-1.5 h-1.5 bg-teal-600 rounded-[1px]"></div>
                        </div>
                        <span className="font-medium">Completed</span>
                      </div>
                      <span className="font-bold">{completedPercent}%</span>
                    </div>
                    <div className="flex justify-between text-[11px] items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-white/50 rounded border border-teal-300/50"></div>
                        <span className="font-medium">In Progress</span>
                      </div>
                      <span className="font-bold">{inProgressPercent}%</span>
                    </div>
                    <div className="flex justify-between text-[11px] items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-white/20 rounded border border-teal-300/30"></div>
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
                      +NaN% vs last month
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CoverageProgressChart />
              </CardContent>
            </Card>

            {/* Tactics Completion */}
            <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Tactics Completion</CardTitle>
                <MoreHorizontal className="h-4 w-4 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="relative h-56 mt-2">
                  <TacticsDonutChart 
                    completed={0}
                    inProgress={0}
                    notStarted={stats.totalTechniques}
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-1">Not Started</div>
                      <div className="text-xs text-gray-400">No tactics completed</div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-[2px] bg-[#10b981]"></div>
                    <span className="text-gray-400">Completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-[2px] bg-[#f59e0b]"></div>
                    <span className="text-gray-400">In Progress</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-[2px] bg-[#ef4444]"></div>
                    <span className="text-gray-400">Not Started</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Coverage By Tactic */}
            <Card className="bg-[#1d1d26] border-0 shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Coverage By Tactic</CardTitle>
                <MoreHorizontal className="h-4 w-4 text-gray-500" />
              </CardHeader>
              <CardContent>
                <div className="mt-4 flex flex-col items-center justify-center h-56">
                  <div className="text-center text-gray-500 mb-2">
                    <div className="text-sm font-medium mb-1">No tactics</div>
                    <div className="text-xs">No data available</div>
                    <div className="text-xs mt-1">NO TACTICS</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AtlasHome;
