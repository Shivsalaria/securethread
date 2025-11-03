import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface BarChartProps {
  title: string;
  categories: string[];
  values: number[];
  height?: number;
}

const BarChart: React.FC<BarChartProps> = ({ title, categories, values, height = 260 }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const instance = echarts.init(chartRef.current, undefined, { renderer: 'svg' });
    chartInstanceRef.current = instance;

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      title: {
        text: title,
        left: 'left',
        textStyle: { color: '#0f172a', fontSize: 14, fontWeight: 600 }
      },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: {
        type: 'category',
        data: categories,
        axisLine: { lineStyle: { color: '#cbd5e1' } },
        axisLabel: { color: '#475569' }
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        splitLine: { lineStyle: { color: '#e2e8f0' } },
        axisLabel: { color: '#475569' }
      },
      grid: { left: 40, right: 20, top: 48, bottom: 24 },
      animationDuration: 600,
      series: [
        {
          type: 'bar',
          data: values,
          barWidth: 24,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#0ea5e9' },
              { offset: 1, color: '#22d3ee' }
            ]),
            borderRadius: [6, 6, 0, 0]
          }
        }
      ]
    };

    // Cast to any to satisfy echarts v4 typings installed with echarts v5 runtime
    instance.setOption(option as any);

    const onResize = () => instance.resize();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      instance.dispose();
    };
  }, [title, categories, values]);

  return (
    <div ref={chartRef} style={{ width: '100%', height }} />
  );
};

export default BarChart;


