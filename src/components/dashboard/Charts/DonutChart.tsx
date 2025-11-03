import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface DonutDatum {
  name: string;
  value: number;
}

interface DonutChartProps {
  title: string;
  data: DonutDatum[];
  height?: number;
}

const DonutChart: React.FC<DonutChartProps> = ({ title, data, height = 260 }) => {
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
      tooltip: { trigger: 'item' },
      legend: {
        orient: 'vertical',
        right: 0,
        top: 20,
        textStyle: { color: '#334155' }
      },
      color: ['#0ea5e9', '#22d3ee', '#10b981', '#f59e0b', '#ef4444', '#6366f1'],
      animationDuration: 600,
      series: [
        {
          type: 'pie',
          radius: ['55%', '80%'],
          center: ['35%', '55%'],
          avoidLabelOverlap: true,
          itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
          label: { show: false },
          labelLine: { show: false },
          data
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
  }, [title, data]);

  return <div ref={chartRef} style={{ width: '100%', height }} />;
};

export default DonutChart;


