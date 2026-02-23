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

    const axisColor = '#94a3b8';
    const gridColor = 'rgba(148, 163, 184, 0.15)';

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      title: {
        text: title,
        left: 'left',
        textStyle: { color: '#e2e8f0', fontSize: 14, fontWeight: 600 },
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
          shadowStyle: { color: 'rgba(14, 165, 233, 0.08)' },
        },
        backgroundColor: 'rgba(2, 6, 23, 0.95)',
        borderColor: '#22d3ee',
        textStyle: { color: '#e2e8f0' },
      },
      xAxis: {
        type: 'category',
        data: categories,
        axisLine: { lineStyle: { color: axisColor } },
        axisLabel: { color: axisColor },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        splitLine: { lineStyle: { color: gridColor } },
        axisLabel: { color: axisColor },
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
              { offset: 0, color: '#22d3ee' },
              { offset: 0.5, color: '#38bdf8' },
              { offset: 1, color: '#a855f7' },
            ]),
            borderRadius: [10, 10, 0, 0],
            shadowBlur: 10,
            shadowColor: 'rgba(8, 47, 73, 0.6)',
          },
        },
      ],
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


