import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Calendar } from "lucide-react"
import * as echarts from 'echarts'

interface CompletionTimelineCardProps {
  data: any;
}

type TimelineView = 'daily' | 'weekly' | 'monthly';

export default function CompletionTimelineCard({ data }: CompletionTimelineCardProps) {
  const [activeView, setActiveView] = useState<TimelineView>('daily');
  const [isChartReady, setIsChartReady] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  
  const velocityTrend = data?.totalFindings?.vsLastPeriod || data?.additionalMetrics?.velocityTrend || '+0%';
  
  // Get timeline data based on active view
  const timelineData = data?.completionTimeline?.[activeView] || [];
  
  // Calculate totals for the selected period
  const periodCompleted = timelineData.reduce((sum: number, item: any) => sum + (item?.completed || 0), 0);
  const periodInProgress = timelineData.reduce((sum: number, item: any) => sum + (item?.inProgress || 0), 0);
  
  // Generate labels based on view type
  const getLabels = () => {
    if (activeView === 'weekly') {
      return timelineData.map((item: any) => item?.week || '');
    } else if (activeView === 'monthly') {
      return timelineData.map((item: any) => item?.month || '');
    } else {
      // For daily, show formatted dates
      return timelineData.map((item: any) => {
        if (item?.date) {
          const date = new Date(item.date);
          return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
        return '';
      });
    }
  };
  
  // Initialize chart once on mount
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (!chartRef.current) {
        // console.log('Chart ref not ready');
        return;
      }
      
      const rect = chartRef.current.getBoundingClientRect();
      // console.log('Chart container dimensions:', rect.width, rect.height);
      
      if (rect.width === 0 || rect.height === 0) {
        // console.warn('Chart container has zero dimensions');
        // Try again after another delay
        setTimeout(() => {
          if (chartRef.current && !chartInstance.current) {
            chartInstance.current = echarts.init(chartRef.current);
            setIsChartReady(true);
            // console.log('Chart initialized (retry)');
          }
        }, 200);
        return;
      }
      
      if (!chartInstance.current) {
        // console.log('Initializing chart...');
        chartInstance.current = echarts.init(chartRef.current);
        setIsChartReady(true);
      }
    }, 100);
    
    return () => {
      clearTimeout(timeoutId);
    };
  }, []);
  
  // Update chart data when activeView or data changes
  useEffect(() => {
    if (!chartInstance.current || !isChartReady) {
      // console.log('Chart not ready yet for data update');
      return;
    }
    
    const labels = getLabels();
    const completedData = timelineData.map((item: any) => item?.completed || 0);
    const inProgressData = timelineData.map((item: any) => item?.inProgress || 0);
    
    // console.log('Updating chart data:', { labels, completedData, inProgressData, activeView });
    
    // If no data, show placeholder
    if (labels.length === 0 || completedData.length === 0) {
      // console.warn('No data available for chart');
      return;
    }
    
    const option: echarts.EChartsOption = {
      grid: { 
        top: 40, 
        bottom: 50, 
        left: 50, 
        right: 30,
        containLabel: true 
      },
      xAxis: {
        type: 'category',
        data: labels,
        boundaryGap: false,
        axisLine: { 
          show: false
        },
        axisTick: { 
          show: false 
        },
        axisLabel: { 
          color: '#6b7280', 
          fontSize: 11,
          fontFamily: 'Inter, sans-serif',
          margin: 15
        }
      },
      yAxis: {
        type: 'value',
        splitLine: { 
          show: true,
          lineStyle: { 
            color: '#2d2d39',
            type: 'solid',
            width: 1
          } 
        },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { 
          color: '#6b7280',
          fontSize: 11,
          fontFamily: 'Inter, sans-serif'
        }
      },
      series: [
        {
          name: 'Completed',
          data: completedData,
          type: 'line',
          smooth: true,
          showSymbol: true,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { 
            width: 3, 
            color: '#8b5cf6',
            shadowColor: 'rgba(139, 92, 246, 0.3)',
            shadowBlur: 10,
            shadowOffsetY: 2
          },
          itemStyle: {
            color: '#8b5cf6',
            borderColor: '#fff',
            borderWidth: 2
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(139, 92, 246, 0.3)' },
              { offset: 1, color: 'rgba(139, 92, 246, 0.05)' },
            ]),
          },
          emphasis: {
            itemStyle: {
              color: '#8b5cf6',
              borderColor: '#fff',
              borderWidth: 3,
              shadowBlur: 10,
              shadowColor: 'rgba(139, 92, 246, 0.5)'
            }
          }
        },
        {
          name: 'In Progress',
          data: inProgressData,
          type: 'line',
          smooth: true,
          showSymbol: true,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { 
            width: 3, 
            color: '#fb923c',
            shadowColor: 'rgba(251, 146, 60, 0.3)',
            shadowBlur: 10,
            shadowOffsetY: 2
          },
          itemStyle: {
            color: '#fb923c',
            borderColor: '#fff',
            borderWidth: 2
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(251, 146, 60, 0.3)' },
              { offset: 1, color: 'rgba(251, 146, 60, 0.05)' },
            ]),
          },
          emphasis: {
            itemStyle: {
              color: '#fb923c',
              borderColor: '#fff',
              borderWidth: 3,
              shadowBlur: 10,
              shadowColor: 'rgba(251, 146, 60, 0.5)'
            }
          }
        }
      ],
      tooltip: { 
        trigger: 'axis',
        backgroundColor: 'rgba(29, 29, 38, 0.98)',
        borderColor: '#3b3e4a',
        borderWidth: 1,
        textStyle: { 
          color: '#f1f5f9',
          fontSize: 12,
          fontFamily: 'Inter, sans-serif'
        },
        axisPointer: {
          type: 'cross',
          lineStyle: {
            color: '#4b5563',
            type: 'dashed'
          },
          crossStyle: {
            color: '#4b5563'
          }
        },
        padding: [12, 16],
        formatter: function(params: any) {
          let tooltip = `<div style="font-weight: 600; margin-bottom: 8px; color: #f1f5f9; font-size: 13px;">${params[0].axisValue}</div>`;
          params.forEach((item: any) => {
            const dot = `<span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: ${item.color}; margin-right: 10px; border: 2px solid #fff;"></span>`;
            tooltip += `<div style="margin: 6px 0; display: flex; justify-content: space-between; align-items: center; gap: 30px;">
              <span style="color: #cbd5e1; display: flex; align-items: center;">${dot}${item.seriesName}</span>
              <span style="font-weight: 700; color: #f1f5f9; font-size: 14px;">${item.value}</span>
            </div>`;
          });
          return tooltip;
        }
      },
      legend: {
        data: ['Completed', 'In Progress'],
        textStyle: { 
          color: '#9ca3af',
          fontSize: 12,
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500
        },
        top: 0,
        right: 0,
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 20,
        icon: 'circle'
      }
    };
    
    chartInstance.current.setOption(option as any, true); // notMerge = true for clean update
    
    // Force resize after a short delay to ensure proper rendering
    setTimeout(() => {
      chartInstance.current?.resize();
      // console.log('Chart updated and resized');
    }, 50);
  }, [timelineData, activeView, isChartReady]);
  
  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      chartInstance.current?.resize();
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  // Handle container resize (more reliable than window resize alone)
  useEffect(() => {
    if (!isChartReady || !chartRef.current || !chartInstance.current) return;

    // Guard for environments where ResizeObserver might not be available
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
  }, [isChartReady]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
      }
    };
  }, []);
  
  return (
    <Card className="xl:col-span-2 bg-[#1d1d26] border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <CardTitle className="text-sm font-medium text-gray-400 mb-1">
            Completion Timeline ({activeView.charAt(0).toUpperCase() + activeView.slice(1)})
          </CardTitle>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold text-white">
              {periodCompleted}<span className="text-gray-500 text-lg"> completed</span>
            </h2>
            <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
              {velocityTrend} velocity
            </span>
            {periodInProgress > 0 && (
              <span className="text-blue-500 text-[10px] bg-blue-500/10 px-1.5 py-0.5 rounded font-medium">
                {periodInProgress} in progress
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center bg-[#111116] rounded-lg p-0.5 border border-gray-800">
          <button 
            onClick={() => setActiveView('daily')}
            className={`px-3 py-1 text-[11px] font-medium rounded transition-colors ${
              activeView === 'daily' 
                ? 'bg-[#2d2d39] text-white shadow-sm' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            Daily
          </button>
          <button 
            onClick={() => setActiveView('weekly')}
            className={`px-3 py-1 text-[11px] font-medium rounded transition-colors ${
              activeView === 'weekly' 
                ? 'bg-[#2d2d39] text-white shadow-sm' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            Weekly
          </button>
          <button 
            onClick={() => setActiveView('monthly')}
            className={`px-3 py-1 text-[11px] font-medium rounded transition-colors ${
              activeView === 'monthly' 
                ? 'bg-[#2d2d39] text-white shadow-sm' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            Monthly
          </button>
        </div>
      </CardHeader>
      <CardContent className="relative">
        <div 
          ref={chartRef} 
          className="w-full h-[350px]"
          style={{ width: '100%', height: '350px' }}
        ></div>
        {!isChartReady && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-sm">
            Loading chart...
          </div>
        )}
      </CardContent>
    </Card>
  )
}

