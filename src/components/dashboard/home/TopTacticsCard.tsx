import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import * as echarts from 'echarts'

interface TopTacticsCardProps {
  data: any;
}

export default function TopTacticsCard({ data }: TopTacticsCardProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [isChartReady, setIsChartReady] = useState(false);
  
  // Get tool categories data directly
  const categoriesData = data?.toolCategoriesChart || [];
  const categoriesCount = categoriesData.length || 0;
  
  // Get most active category (highest count)
  const mostActiveCategory = categoriesData.length > 0 
    ? categoriesData.reduce((prev: any, current: any) => 
        (current?.count || 0) > (prev?.count || 0) ? current : prev
      )
    : null;
  
  const mostActiveCategoryName = mostActiveCategory?.category || 'N/A';
  
  // Calculate total count across all categories
  const totalCount = categoriesData.reduce((sum: number, category: any) => 
    sum + (category?.count || 0), 0
  );
  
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
    if (!chartInstance.current || !isChartReady || categoriesData.length === 0) return;
    
    const categories = categoriesData.map((item: any) => item?.category || '');
    const counts = categoriesData.map((item: any) => item?.count || 0);
    const maxCount = Math.max(...counts);
    
    const option: echarts.EChartsOption = {
      grid: { 
        top: 20, 
        bottom: 60, 
        left: 40, 
        right: 20,
        containLabel: true 
      },
      xAxis: {
        type: 'category',
        data: categories,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { 
          color: '#6b7280',
          fontSize: 10,
          fontFamily: 'Inter, sans-serif',
          interval: 0,
          rotate: 20,
          margin: 10
        }
      },
      yAxis: {
        type: 'value',
        max: maxCount + 5,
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
          fontSize: 11,
          fontFamily: 'Inter, sans-serif'
        }
      },
      series: [
        {
          name: 'Count',
          type: 'bar',
          data: counts,
          barWidth: '65%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#a78bfa' },
              { offset: 0.5, color: '#8b5cf6' },
              { offset: 1, color: '#7c3aed' }
            ]),
            borderRadius: [8, 8, 0, 0],
            shadowColor: 'rgba(139, 92, 246, 0.5)',
            shadowBlur: 10,
            shadowOffsetY: 4
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#c4b5fd' },
                { offset: 0.5, color: '#a78bfa' },
                { offset: 1, color: '#8b5cf6' }
              ]),
              shadowBlur: 20,
              shadowColor: 'rgba(139, 92, 246, 0.7)'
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
        padding: [12, 16],
        formatter: function(params: any) {
          const item = params[0];
          const percentage = categoriesData[item.dataIndex]?.percentage || 0;
          return `<div style="font-weight: 600; margin-bottom: 6px; color: #f1f5f9; font-size: 13px;">${item.name}</div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 20px;">
              <span style="color: #cbd5e1;">Count:</span>
              <span style="font-weight: 700; color: #a78bfa; font-size: 16px;">${item.value}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-top: 4px;">
              <span style="color: #cbd5e1;">Percentage:</span>
              <span style="font-weight: 600; color: #f1f5f9;">${percentage}%</span>
            </div>`;
        }
      }
    };
    
    chartInstance.current.setOption(option as any, true);
    
    setTimeout(() => {
      chartInstance.current?.resize();
    }, 50);
  }, [categoriesData, isChartReady]);
  
  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      chartInstance.current?.resize();
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // Handle container resize for more reliable responsiveness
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
    <Card className="xl:col-span-2 bg-[#1d1d26] border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="text-sm font-medium text-gray-400 mb-1">Tool Categories Distribution</CardTitle>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold text-white">{totalCount}</h2>
            <span className="text-gray-500 text-sm">total tools</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-2 py-1 rounded font-semibold">
            Top: {mostActiveCategoryName}
          </span>
          <span className="text-blue-400 text-[10px] bg-blue-400/10 px-2 py-1 rounded font-semibold">
            {categoriesCount} categories
          </span>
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

