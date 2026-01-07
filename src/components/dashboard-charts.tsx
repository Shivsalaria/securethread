import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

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

const commonChartOptions = {
    textStyle: { fontFamily: 'Inter, sans-serif' },
    grid: { containLabel: true, left: 10, right: 10, bottom: 0, top: 30 },
};
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _used = commonChartOptions;

export const TotalContactsChart = () => {
    const option: echarts.EChartsOption = {
        grid: { top: 10, bottom: 0, left: -20, right: 0, containLabel: false },
        xAxis: { show: false, type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
        yAxis: { show: false, type: 'value' },
        series: [
            {
                data: [4, 6, 5, 7, 12, 16, 10],
                type: 'bar',
                barWidth: '40%',
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: '#6366f1' },
                        { offset: 1, color: '#4338ca' },
                    ]),
                    borderRadius: [4, 4, 0, 0]
                },
            },
        ],
        tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    };
    return <BaseChart option={option} height={60} />;
};

export const LeadAnalyticsChart = () => {
    const option: echarts.EChartsOption = {
        grid: { top: 5, bottom: 5, left: -20, right: 0, containLabel: false },
        xAxis: { show: false, type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
        yAxis: { show: false, type: 'value' },
        series: [
            {
                data: [120, 132, 101, 134, 90, 230, 210],
                type: 'line',
                smooth: true,
                showSymbol: false,
                lineStyle: { width: 2, color: '#8b5cf6' },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(139, 92, 246, 0.2)' },
                        { offset: 1, color: 'rgba(139, 92, 246, 0)' },
                    ]),
                },
            },
        ],
        tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    };
    return <BaseChart option={option} height={60} />;
};

export const TrafficSourcesChart = () => {
    const option: echarts.EChartsOption = {
        grid: { top: 10, bottom: 20, left: 0, right: 0 },
        xAxis: { type: 'category', show: false, data: ['Organic', 'Direct', 'Referral', 'Social'] },
        yAxis: { type: 'value', show: false },
        series: [{
            data: [40, 27, 18, 10],
            type: 'bar',
            barWidth: '60%',
            itemStyle: {
                color: '#4f46e5',
                borderRadius: 4
            },
            showBackground: true,
            backgroundStyle: { color: '#1e293b', borderRadius: 4 }
        }],
        tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    };
    const barOption: echarts.EChartsOption = {
        grid: { top: 10, bottom: 20, left: 0, right: 0 },
        xAxis: { type: 'category', show: false, data: ['Organic', 'Direct', 'Referral', 'Social'] },
        yAxis: { type: 'value', show: false },
        series: [{
            data: [40, 27, 25, 20],
            type: 'bar',
            barWidth: '92%',
            itemStyle: {
                color: '#2d303e',
                borderRadius: 4
            },
            showBackground: false
        }],
        tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
    };
    return <BaseChart option={barOption} height={100} />;
};

export const TotalEarningGauge = () => {
    const option: echarts.EChartsOption = {
        series: [
            {
                type: 'gauge',
                startAngle: 180,
                endAngle: 0,
                min: 0,
                max: 100,
                splitNumber: 8,
                radius: '130%',
                center: ['50%', '85%'],
                axisLine: {
                    lineStyle: {
                        width: 30,
                        color: [
                            [1, new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                                { offset: 0, color: 'rgba(255,255,255,0.8)' },
                                { offset: 1, color: 'rgba(255,255,255,0.1)' }
                            ]) as unknown as string]
                        ],
                    },
                },
                pointer: { show: false },
                axisTick: { show: false },
                splitLine: { show: false },
                axisLabel: { show: false },
                title: { show: false },
                detail: { show: false },
                data: [{ value: 70 }],
            },
        ],
    };
    return <BaseChart option={option} height={150} />;
};

export const OrderStatusBars = () => {
    const option: echarts.EChartsOption = {
        grid: { top: 0, bottom: 0, left: 0, right: 0 },
        xAxis: { type: 'value', show: false, max: 100 },
        yAxis: { type: 'category', show: false, data: ['Status'] },
        series: [
            {
                name: 'Paid',
                type: 'bar',
                stack: 'total',
                barWidth: 8,
                data: [70],
                itemStyle: { color: '#ffffff', borderRadius: [4, 0, 0, 4] }
            },
            {
                name: 'Cancelled',
                type: 'bar',
                stack: 'total',
                data: [25],
                itemStyle: { color: 'rgba(255,255,255,0.4)' }
            },
            {
                name: 'Refunded',
                type: 'bar',
                stack: 'total',
                data: [5],
                itemStyle: { color: 'rgba(255,255,255,0.2)', borderRadius: [0, 4, 4, 0] }
            }
        ],
        tooltip: { trigger: 'item' }
    };
    return <BaseChart option={option} height={30} />;
}

export const TasksDonutChart = () => {
    const option: echarts.EChartsOption = {
        tooltip: { trigger: 'item', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } },
        series: [
            {
                name: 'Tasks',
                type: 'pie',
                radius: ['75%', '90%'], // Thinner ring
                center: ['50%', '50%'],
                avoidLabelOverlap: false,
                label: { show: false, position: 'center' },
                emphasis: { label: { show: true, fontSize: '16', fontWeight: 'bold', color: '#fff' } },
                labelLine: { show: false },
                data: [
                    { value: 15, name: 'Done', itemStyle: { color: '#ffffff' } }, // White highlight
                    { value: 10, name: 'In Progress', itemStyle: { color: '#4f46e5' } },
                    { value: 5, name: 'To Do', itemStyle: { color: '#1e293b' } },
                ],
            },
        ],
    };
    return <BaseChart option={option} height={100} />;
}

export const RevenueChart = () => {
    const option: echarts.EChartsOption = {
        grid: { top: 10, bottom: 20, left: 40, right: 10 },
        xAxis: {
            type: 'category',
            data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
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
            data: [120, 350, 450, 120, 200, 180, 300, 120, 250, 350, 250, 180],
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
    return <BaseChart option={option} height={300} />;
}

export const RetentionRateChart = () => {
    // Stacked bar chart like the image
    const option: echarts.EChartsOption = {
        grid: { top: 10, bottom: 20, left: 10, right: 10, containLabel: false },
        xAxis: {
            type: 'category',
            data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: '#64748b' }
        },
        yAxis: { show: false, type: 'value' },
        series: [
            {
                name: 'SMEs',
                type: 'bar',
                stack: 'total',
                barWidth: '60%',
                data: [30, 45, 40, 30, 35, 30],
                itemStyle: { color: '#6366f1' }
            },
            {
                name: 'Startups',
                type: 'bar',
                stack: 'total',
                data: [10, 15, 10, 20, 10, 10],
                itemStyle: { color: '#4338ca' }
            },
            {
                name: 'Enterprises',
                type: 'bar',
                stack: 'total',
                data: [5, 10, 5, 5, 5, 5],
                itemStyle: { color: '#312e81', borderRadius: [4, 4, 0, 0] }
            }
        ],
        tooltip: { trigger: 'axis', backgroundColor: '#1e293b', borderColor: '#334155', textStyle: { color: '#f1f5f9' } }
    };
    return <BaseChart option={option} height={200} />;
};

export const OrderByTimeHeatmap = () => {
    // Grid of squares
    const hours = ['8am', '10am', '12pm', '2pm', '4pm'];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    // Create data points
    const data = days.flatMap((_, i) =>
        hours.map((_, j) => {
            // Randomly assign value for color intensity
            return [i, j, Math.random() > 0.7 ? 1 : 0]
        })
    );

    const option: echarts.EChartsOption = {
        tooltip: { show: false },
        grid: { top: 0, bottom: 20, left: 30, right: 0 },
        xAxis: {
            type: 'category',
            data: days,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: '#94a3b8', fontSize: 10 }
        },
        yAxis: {
            type: 'category',
            data: hours,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: '#94a3b8', fontSize: 10 }
        },
        visualMap: { show: false, min: 0, max: 1, inRange: { color: ['#e2e8f0', '#818cf8'] } },
        series: [{
            type: 'heatmap',
            data: data,
            itemStyle: {
                borderColor: '#020617', // Match background
                borderWidth: 2,
                borderRadius: 4
            }
        }]
    };
    return <BaseChart option={option} height={200} />;
}
