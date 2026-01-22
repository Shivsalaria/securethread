import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Download, Calendar } from "lucide-react"
import windGif from '@/assets/wind.gif';
// import { Badge } from "@/components/ui/badge"
import {
  TotalContactsChart,
  LeadAnalyticsChart,
  TasksDonutChart,
  RevenueChart,
  TrafficSourcesChart,
  RetentionRateChart,
  // TotalEarningGauge,
  // OrderStatusBars,
  OrderByTimeHeatmap,
} from "@/components/dashboard-charts"

export default function Dashboard() {
  return (
    <div className="min-h-screen p-2 md:p-2 lg:p-2 text-slate-100 font-sans">

      {/* Top Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">

        {/* Column 1: Stacked */}
        <div className="flex flex-col gap-6">
          {/* Total Contacts */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Contacts</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">5,758</h2>
                {/* <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 px-1 py-0.5 text-[10px] rounded">
                  +2.57%
                </Badge> */}
              </div>
              <TotalContactsChart />
              <div className="mt-4 text-xs text-gray-500 flex justify-between items-center">
                <span>Vs last month: 1,195</span>
                <span className="text-gray-600">→</span>
              </div>
            </CardContent>
          </Card>

          {/* Tasks Overview */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Tasks Overview</CardTitle>
              <span className="text-xs text-gray-500">Tasks Done: <span className="text-gray-300">25</span></span>
            </CardHeader>
            <CardContent>
              {/* Gradient Progress Bar */}
              <div className="h-1.5 w-full bg-gray-800 rounded-full mb-6 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 w-[60%] shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-3 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-[2px] bg-[#3b3e4a]"></div>
                    <span className="text-gray-400">Follow-ups</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-[2px] bg-[#3b3e4a]"></div>
                    <span className="text-gray-400">In Progress</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-[2px] bg-[#6366f1]"></div> {/* Active color matching donut */}
                    <span className="text-gray-400">Pending</span>
                  </div>
                </div>
                <div className="relative">
                  <TasksDonutChart />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-lg font-bold text-white">15</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 2: Stacked */}
        <div className="flex flex-col gap-6">
          {/* Lead Analytics */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Lead Analytics</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">70</h2>
                {/* <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20 px-1 py-0.5 text-[10px] rounded">
                  -2.57%
                </Badge> */}
              </div>
              <LeadAnalyticsChart />
              <p className="mt-4 text-xs text-gray-500 text-center">Compared to Last Month</p>
            </CardContent>
          </Card>

          {/* Active Deals */}
          <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Active Deals</CardTitle>
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-white">1,249</h2>
                {/* <Badge className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 px-1 py-0.5 text-[10px] rounded">
                  +2.57%
                </Badge> */}
              </div>
              {/* Spacer to push footer down if needed, or chart placeholder */}
              <div className="h-10"></div>

              <div className="mt-4 text-xs text-gray-500 flex justify-between items-center">
                <span>Vs last month: 1,195</span>
                <span className="text-gray-600">→</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 3: Traffic Sources */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Traffic Sources</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 w-full min-h-[150px]">
              <TrafficSourcesChart />
            </div>
            <div className="space-y-3 mt-4">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Organic Search</span>
                </div>
                <span className="font-semibold text-gray-300">41.50%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Direct Traffic</span>
                </div>
                <span className="font-semibold text-gray-300">27%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Referral Traffic</span>
                </div>
                <span className="font-semibold text-gray-300">18%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Social Media</span>
                </div>
                <span className="font-semibold text-gray-300">10.30%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-[2px] bg-[#6366f1]"></div>
                  <span className="text-gray-400">Email Traffic</span>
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

        {/* Column 4: Total Earning */}
        <Card className="bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] border-0 shadow-lg text-white relative overflow-hidden flex flex-col">
          {/* Background Effect (simulating GIF with animated blur) */}
          <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
            <div className="absolute top-[-20%] left-[20%] w-64 h-64 bg-white/30 rounded-full blur-[80px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-48 h-48 bg-purple-300/30 rounded-full blur-[60px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
<div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
            <img 
              src={windGif} 
              alt="wind" 
              className="w-full h-full object-cover"
            />
          </div>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-white/90">Total Earning</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-white/70" />
          </CardHeader>
          <CardContent className="relative z-10 flex-1 flex flex-col">
            {/* Main Metric with Speedometer */}
            <div className="flex flex-col items-center justify-center py-2 mb-2">
              <div className="text-center mb-2">
                <div className="text-base text-white/80">673 Orders</div>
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
                  {/* Progress Arc (82% progress) */}
                  <path
                    d="M 20 80 A 80 80 0 0 1 180 80"
                    fill="none"
                    stroke="white"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray="206 251.32"
                  />
                </svg>
                {/* Center Percentage Display */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-20 pointer-events-none">
                  <div className="text-4xl font-bold text-white">82%</div>
                </div>
              </div>
            </div>

            {/* Sub-Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-left">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2.5 h-2.5 bg-white rounded border border-purple-300/50"></div>
                  <span className="text-2xl font-bold">$2.78m</span>
                </div>
                <div className="text-xs text-white/70 pl-5">245 Pickups</div>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end gap-2 mb-1">
                  <div className="w-2.5 h-2.5 bg-white rounded border border-purple-300/50"></div>
                  <span className="text-2xl font-bold">$65,823</span>
                </div>
                <div className="text-xs text-white/70">120 Shipment</div>
              </div>
            </div>

            {/* Orders Status Section */}
            <div className="mt-6">
              <div className="text-xs font-medium mb-2">Orders Status</div>
              <div className="space-y-2 mb-3">
                <div className="h-2 bg-white/20 rounded-full overflow-hidden relative">
                  {/* Paid: 70% */}
                  <div
                    className="h-full bg-white/80 rounded-full"
                    style={{ width: '70%' }}
                  />
                  {/* Cancelled: 25% */}
                  <div
                    className="absolute top-0 h-full bg-white/50 rounded-full"
                    style={{
                      left: '70%',
                      width: '25%'
                    }}
                  />
                  {/* Refunded: 5% */}
                  <div
                    className="absolute top-0 h-full bg-white/20 rounded-full"
                    style={{
                      left: '95%',
                      width: '5%'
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
                    <span className="font-medium">Paid</span>
                  </div>
                  <span className="font-bold">70%</span>
                </div>
                <div className="flex justify-between text-[11px] items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white/50 rounded border border-purple-300/50"></div>
                    <span className="font-medium">Cancelled</span>
                  </div>
                  <span className="font-bold">25%</span>
                </div>
                <div className="flex justify-between text-[11px] items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-white/20 rounded border border-purple-300/30"></div>
                    <span className="font-medium">Refunded</span>
                  </div>
                  <span className="font-bold">5%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Bottom Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

        {/* Revenue: Spans 2 cols */}
        <Card className="xl:col-span-2 bg-[#1d1d26] border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-sm font-medium text-gray-400 mb-1">Revenue</CardTitle>
              <div className="flex items-baseline gap-2">
                <h2 className="text-2xl font-bold text-white">$2,56,054<span className="text-gray-500 text-lg">.50</span></h2>
                <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">+20% vs last month</span>
              </div>
            </div>

            <div className="flex items-center bg-[#111116] rounded-lg p-0.5 border border-gray-800">
              <button className="px-3 py-1 text-[11px] font-medium rounded bg-[#2d2d39] text-white shadow-sm">Today</button>
              <button className="px-3 py-1 text-[11px] font-medium text-gray-500 hover:text-white transition-colors">Week</button>
              <button className="px-3 py-1 text-[11px] font-medium text-gray-500 hover:text-white transition-colors">Month</button>
              <div className="w-px h-3 bg-gray-800 mx-1"></div>
              <button className="px-2 text-gray-500 hover:text-white">
                <Calendar className="h-3.5 w-3.5" />
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <RevenueChart />
            </div>
          </CardContent>
        </Card>

        {/* Retention Rate */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Retention Rate</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white">92%</h2>
              <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">+15% vs last month</span>
            </div>
            <div className="h-[180px]">
              <RetentionRateChart />
            </div>
            <div className="flex justify-center gap-4 mt-6 text-[10px] text-gray-500">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-[1px] bg-[#6366f1]"></div>
                <span>SMEs</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-[1px] bg-[#4338ca]"></div>
                <span>Startups</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-[1px] bg-[#312e81]"></div>
                <span>Enterprises</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order By Time Heatmap */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Order By Time</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="mt-4">
              <OrderByTimeHeatmap />
            </div>
            <div className="flex justify-between mt-2 px-1 text-[10px] text-gray-500 text-center w-full uppercase">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
