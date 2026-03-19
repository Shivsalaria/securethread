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

// Keep for potential future use
// const commonChartOptions = {
//     textStyle: { fontFamily: 'Inter, sans-serif' },
//     grid: { containLabel: true, left: 10, right: 10, bottom: 0, top: 30 },
// };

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

interface TasksDonutChartProps {
    completed?: number;
    inProgress?: number;
    pending?: number;
}

export const    TasksDonutChart = ({
    completed,
    inProgress,
    pending,
}: TasksDonutChartProps) => {
    const safeCompleted = completed ?? 0;
    const safeInProgress = inProgress ?? 0;
    const safePending = pending ?? 0;

    const total = safeCompleted + safeInProgress + safePending;

    // If no dynamic data is provided, fall back to the original static values
    const doneValue = total > 0 ? safeCompleted : 15;
    const inProgressValue = total > 0 ? safeInProgress : 10;
    const todoValue = total > 0 ? safePending : 5;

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
                    { value: doneValue, name: 'Done', itemStyle: { color: '#ffffff' } }, // White highlight
                    { value: inProgressValue, name: 'In Progress', itemStyle: { color: '#2053dd' } },
                    { value: todoValue, name: 'To Do', itemStyle: { color: '#1e293b' } },
                ],
            },
        ],
    };
    return <BaseChart option={option} height={100} />;
}

interface TacticsCompletionDonutProps {
    completed?: number;
    inProgress?: number;
    pending?: number;
}

export const TacticsCompletionDonut = ({
    completed = 0,
    inProgress = 0,
    pending = 0,
}: TacticsCompletionDonutProps) => {
    const total = Math.max(0, completed + inProgress + pending);
    const completedPercent = total > 0 ? Math.round((completed / total) * 100) : 0;
    const remaining = Math.max(0, total - completed);

    const option: echarts.EChartsOption = {
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            borderColor: '#334155',
            borderWidth: 1,
            textStyle: { color: '#f1f5f9', fontSize: 12, fontFamily: 'Inter, sans-serif' },
            formatter: (params: any) => {
                const value = Number(params?.value ?? 0);
                const percent = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
                return `${params?.name}: ${value} (${percent}%)`;
            },
        },
        graphic: [
            {
                type: 'text',
                left: 'center',
                top: '44%',
                style: {
                    text: `${completedPercent}%`,
                    fill: '#ffffff',
                    fontSize: 34,
                    fontWeight: 700,
                    fontFamily: 'Inter, sans-serif',
                },
            },
            {
                type: 'text',
                left: 'center',
                top: '58%',
                style: {
                    text: `${completed}/${total || 0} done`,
                    fill: '#94a3b8',
                    fontSize: 12,
                    fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                },
            },
        ],
        series: [
            {
                type: 'pie',
                radius: ['60%', '63%'],
                center: ['50%', '50%'],
                silent: true,
                label: { show: false },
                data: [{ value: 100, itemStyle: { color: 'rgba(59, 130, 246, 0.22)' } }],
            },
            {
                name: 'Tactics Completion',
                type: 'pie',
                radius: ['68%', '88%'],
                center: ['50%', '50%'],
                startAngle: 90,
                minAngle: 2,
                label: { show: false },
                labelLine: { show: false },
                itemStyle: {
                    borderColor: '#1d1d26',
                    borderWidth: 3,
                    shadowBlur: 18,
                    shadowColor: 'rgba(15, 23, 42, 0.5)',
                },
                data: [
                    {
                        value: completed,
                        name: 'Completed',
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                                { offset: 0, color: '#34d399' },
                                { offset: 1, color: '#10b981' },
                            ]),
                        },
                    },
                    {
                        value: inProgress,
                        name: 'In Progress',
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                                { offset: 0, color: '#f59e0b' },
                                { offset: 1, color: '#f97316' },
                            ]),
                        },
                    },
                    {
                        value: pending > 0 ? pending : remaining,
                        name: 'Not Started',
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                                { offset: 0, color: '#ef4444' },
                                { offset: 1, color: '#dc2626' },
                            ]),
                        },
                    },
                ],
            },
        ],
    };

    return <BaseChart option={option} height={250} />;
};

interface RevenueChartProps {
    data?: Array<{ date: string; completed: number; inProgress: number }>;
    labels?: string[];
}

export const RevenueChart = ({ data = [], labels = [] }: RevenueChartProps) => {
    // Extract completed and inProgress values from data
    const completedData = data.map(item => item?.completed || 0);
    const inProgressData = data.map(item => item?.inProgress || 0);
    
    // Use provided labels or extract from data
    const xAxisLabels = labels.length > 0 
        ? labels 
        : data.map(item => {
            if (item?.date) {
                // Format date nicely
                const date = new Date(item.date);
                return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            }
            return '';
        });

    const option: echarts.EChartsOption = {
        grid: { top: 20, bottom: 50, left: 50, right: 20 },
        xAxis: {
            type: 'category',
            data: xAxisLabels.length > 0 ? xAxisLabels : ['No Data'],
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { 
                color: '#64748b', 
                fontSize: 11,
                fontFamily: 'Inter, sans-serif'
            }
        },
        yAxis: {
            type: 'value',
            splitLine: { 
                show: true,
                lineStyle: { 
                    color: '#1e293b',
                    type: 'solid'
                } 
            },
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { 
                color: '#64748b',
                fontSize: 11,
                fontFamily: 'Inter, sans-serif'
            }
        },
        series: [
            {
                name: 'Completed',
                data: completedData.length > 0 ? completedData : [0],
                type: 'bar',
                stack: 'total',
                barWidth: '45%',
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                        { offset: 0, color: '#4338ca' },
                        { offset: 0.5, color: '#6366f1' },
                        { offset: 1, color: '#818cf8' },
                    ]),
                    borderRadius: [0, 0, 0, 0]
                },
                emphasis: {
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                            { offset: 0, color: '#3730a3' },
                            { offset: 0.5, color: '#4f46e5' },
                            { offset: 1, color: '#6366f1' },
                        ])
                    }
                }
            },
            {
                name: 'In Progress',
                data: inProgressData.length > 0 ? inProgressData : [0],
                type: 'bar',
                stack: 'total',
                barWidth: '45%',
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                        { offset: 0, color: '#818cf8' },
                        { offset: 0.5, color: '#a5b4fc' },
                        { offset: 1, color: '#c7d2fe' },
                    ]),
                    borderRadius: [8, 8, 0, 0]
                },
                emphasis: {
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                            { offset: 0, color: '#6366f1' },
                            { offset: 0.5, color: '#818cf8' },
                            { offset: 1, color: '#a5b4fc' },
                        ]),
                        borderRadius: [8, 8, 0, 0]
                    }
                }
            }
        ],
        tooltip: { 
            trigger: 'axis',
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            borderColor: '#334155',
            borderWidth: 1,
            textStyle: { 
                color: '#f1f5f9',
                fontSize: 12,
                fontFamily: 'Inter, sans-serif'
            },
            axisPointer: {
                type: 'shadow',
                shadowStyle: {
                    color: 'rgba(99, 102, 241, 0.1)'
                }
            },
            padding: [10, 15],
            formatter: function(params: any) {
                let tooltip = `<div style="font-weight: 600; margin-bottom: 8px; color: #f1f5f9;">${params[0].axisValue}</div>`;
                params.forEach((item: any) => {
                    const dot = `<span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: ${item.color}; margin-right: 8px;"></span>`;
                    tooltip += `<div style="margin: 4px 0; display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: #cbd5e1;">${dot}${item.seriesName}</span>
                        <span style="font-weight: 600; margin-left: 20px; color: #f1f5f9;">${item.value}</span>
                    </div>`;
                });
                return tooltip;
            }
        },
        legend: {
            data: ['Completed', 'In Progress'],
            textStyle: { 
                color: '#94a3b8',
                fontSize: 11,
                fontFamily: 'Inter, sans-serif'
            },
            bottom: 10,
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 20,
            icon: 'circle'
        }
    };
    return <BaseChart option={option} height={300} />;
}

interface RetentionRateChartProps {
    data?: Array<{ 
        tacticName: string; 
        completionCount: number; 
        inProgressCount: number;
        totalFindings: number;
        completionRate: number;
    }>;
}

export const RetentionRateChart = ({ data = [] }: RetentionRateChartProps) => {
    // Extract data
    const tacticNames = data.map(item => {
        // Format tacticName: "reconnaissance" -> "Reconnaissance"
        const name = item?.tacticName || '';
        return name.charAt(0).toUpperCase() + name.slice(1).replace(/([A-Z])/g, ' $1').trim();
    });
    const completedData = data.map(item => item?.completionCount || 0);
    const inProgressData = data.map(item => item?.inProgressCount || 0);

    const option: echarts.EChartsOption = {
        grid: { top: 10, bottom: 20, left: 10, right: 10, containLabel: false },
        xAxis: {
            type: 'category',
            data: tacticNames.length > 0 ? tacticNames : ['No Data'],
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { 
                color: '#64748b',
                fontSize: 10,
                fontFamily: 'Inter, sans-serif',
                interval: 0,
                rotate: tacticNames.length > 6 ? 15 : 0
            }
        },
        yAxis: { show: false, type: 'value' },
        series: [
            {
                name: 'Completed',
                type: 'bar',
                stack: 'total',
                barWidth: '60%',
                data: completedData.length > 0 ? completedData : [0],
                itemStyle: { 
                    color: '#6366f1',
                    borderRadius: [0, 0, 0, 0]
                },
                emphasis: {
                    itemStyle: {
                        color: '#4f46e5'
                    }
                }
            },
            {
                name: 'In Progress',
                type: 'bar',
                stack: 'total',
                data: inProgressData.length > 0 ? inProgressData : [0],
                itemStyle: { 
                    color: '#4338ca',
                    borderRadius: [0, 0, 0, 0]
                },
                emphasis: {
                    itemStyle: {
                        color: '#3730a3'
                    }
                }
            },
            {
                name: 'Total',
                type: 'bar',
                stack: 'total',
                data: data.map(item => {
                    const remaining = (item?.totalFindings || 0) - (item?.completionCount || 0) - (item?.inProgressCount || 0);
                    return Math.max(0, remaining);
                }),
                itemStyle: { 
                    color: '#312e81', 
                    borderRadius: [8, 8, 0, 0]
                },
                emphasis: {
                    itemStyle: {
                        color: '#1e1b4b',
                        borderRadius: [8, 8, 0, 0]
                    }
                }
            }
        ],
        tooltip: { 
            trigger: 'axis',
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            borderColor: '#334155',
            borderWidth: 1,
            textStyle: { 
                color: '#f1f5f9',
                fontSize: 12,
                fontFamily: 'Inter, sans-serif'
            },
            axisPointer: {
                type: 'shadow',
                shadowStyle: {
                    color: 'rgba(99, 102, 241, 0.1)'
                }
            },
            padding: [10, 15],
            formatter: function(params: any) {
                const tacticData = data[params[0].dataIndex];
                const tacticName = tacticData?.tacticName || params[0].axisValue;
                
                let tooltip = `<div style="font-weight: 600; margin-bottom: 8px; color: #f1f5f9;">${tacticName}</div>`;
                
                tooltip += `<div style="margin: 4px 0; display: flex; justify-content: space-between; align-items: center;">
                    <span style="color: #cbd5e1;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #6366f1; margin-right: 8px;"></span>
                        Completed
                    </span>
                    <span style="font-weight: 600; margin-left: 20px; color: #f1f5f9;">${tacticData?.completionCount || 0}</span>
                </div>`;
                
                tooltip += `<div style="margin: 4px 0; display: flex; justify-content: space-between; align-items: center;">
                    <span style="color: #cbd5e1;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #4338ca; margin-right: 8px;"></span>
                        In Progress
                    </span>
                    <span style="font-weight: 600; margin-left: 20px; color: #f1f5f9;">${tacticData?.inProgressCount || 0}</span>
                </div>`;
                
                tooltip += `<div style="margin: 4px 0; display: flex; justify-content: space-between; align-items: center;">
                    <span style="color: #cbd5e1;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #312e81; margin-right: 8px;"></span>
                        Pending
                    </span>
                    <span style="font-weight: 600; margin-left: 20px; color: #f1f5f9;">${Math.max(0, (tacticData?.totalFindings || 0) - (tacticData?.completionCount || 0) - (tacticData?.inProgressCount || 0))}</span>
                </div>`;
                
                return tooltip;
            }
        }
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
