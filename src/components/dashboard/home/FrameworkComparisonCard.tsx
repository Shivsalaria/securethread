import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import * as echarts from 'echarts'

interface FrameworkComparisonCardProps {
  data: any;
}

export default function FrameworkComparisonCard({ data }: FrameworkComparisonCardProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [isChartReady, setIsChartReady] = useState(false);
  
  const comparisonData = data?.frameworkComparison?.chart || [];
  
  // Initialize chart once on mount
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (!chartRef.current) return;
      
      const rect = chartRef.current.getBoundingClientRect();
      
      if (rect.width === 0 || rect.height === 0) {
        setTimeout(() => {
          if (chartRef.current && !chartInstance.current) {
            chartInstance.current = echarts.init(chartRef.current);
            setIsChartReady(true);
          }
        }, 200);
        return;
      }
      
      if (!chartInstance.current) {
        chartInstance.current = echarts.init(chartRef.current);
        setIsChartReady(true);
      }
    }, 100);
    
    return () => clearTimeout(timeoutId);
  }, []);
  
  // Update chart data
  useEffect(() => {
    if (!chartInstance.current || !isChartReady || comparisonData.length === 0) return;
    
    const metrics = comparisonData.map((item: any) => item?.metric || '');
    const attackData = comparisonData.map((item: any) => item?.attack || 0);
    const atlasData = comparisonData.map((item: any) => item?.atlas || 0);
    
    const option: echarts.EChartsOption = {
      grid: { 
        top: 40, 
        bottom: 40, 
        left: 50, 
        right: 20,
        containLabel: true 
      },
      xAxis: {
        type: 'category',
        data: metrics,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { 
          color: '#6b7280',
          fontSize: 10,
          fontFamily: 'Inter, sans-serif',
          interval: 0
        }
      },
      yAxis: {
        type: 'value',
        splitLine: { 
          show: true,
          lineStyle: { 
            color: '#2d2d39',
            type: 'solid'
          } 
        },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { 
          color: '#6b7280',
          fontSize: 10,
          fontFamily: 'Inter, sans-serif'
        }
      },
      series: [
        {
          name: 'Attack Infra',
          type: 'bar',
          data: attackData,
          barWidth: '35%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#8b5cf6' },
              { offset: 1, color: '#6d28d9' }
            ]),
            borderRadius: [6, 6, 0, 0]
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#a78bfa' },
                { offset: 1, color: '#8b5cf6' }
              ])
            }
          }
        },
        {
          name: 'Attack Ai',
          type: 'bar',
          data: atlasData,
          barWidth: '35%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#ec4899' },
              { offset: 1, color: '#be185d' }
            ]),
            borderRadius: [6, 6, 0, 0]
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#f472b6' },
                { offset: 1, color: '#ec4899' }
              ])
            }
          }
        }
      ],
      tooltip: { 
        trigger: 'axis',
        backgroundColor: 'rgba(29, 29, 38, 0.98)',
        borderColor: '#8b5cf6',
        borderWidth: 1,
        textStyle: { 
          color: '#f1f5f9',
          fontSize: 12,
          fontFamily: 'Inter, sans-serif'
        },
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(139, 92, 246, 0.1)'
          }
        },
        padding: [0, 0],
        formatter: function(params: any) {
          let tooltip = `<div style="font-weight: 600; margin-bottom: 8px; color: #f1f5f9; font-size: 13px;">${params[0].axisValue}</div>`;
          params.forEach((item: any) => {
            const dot = `<span style="display: inline-block; width: 10px; height: 10px; border-radius: 2px; background: ${item.color}; margin-right: 8px;"></span>`;
            tooltip += `<div style="margin: 6px 0; display: flex; justify-content: space-between; align-items: center; gap: 20px;">
              <span style="color: #cbd5e1; display: flex; align-items: center;">${dot}${item.seriesName}</span>
              <span style="font-weight: 700; color: #f1f5f9; font-size: 14px;">${item.value}</span>
            </div>`;
          });
          return tooltip;
        }
      },
      legend: {
        data: ['Attack Infra', 'Attack Ai'],
        textStyle: { 
          color: '#9ca3af',
          fontSize: 11,
          fontFamily: 'Inter, sans-serif',
          fontWeight: 500
        },
        top: 0,
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 15,
        icon: 'roundRect'
      }
    };
    
    chartInstance.current.setOption(option as any, true);
    
    setTimeout(() => {
      chartInstance.current?.resize();
    }, 50);
  }, [comparisonData, isChartReady]);
  
  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      chartInstance.current?.resize();
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Handle container resize for better responsiveness
  useEffect(() => {
    if (!isChartReady || !chartRef.current || !chartInstance.current) return;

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
    <Card className="bg-[#1d1d26] border-0 shadow-lg h-[450px] flex flex-col xl:col-span-2">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-gray-400 mb-1">Framework Comparison</CardTitle>
        <div className="flex items-center gap-2">
          <span className="text-xs text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded font-semibold">
            Attack Infra
          </span>
          <span className="text-gray-600">vs</span>
          <span className="text-xs text-pink-400 bg-pink-400/10 px-2 py-0.5 rounded font-semibold">
            Attack Ai
          </span>
        </div>
      </CardHeader>
      <CardContent className="relative flex-1 overflow-hidden">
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


