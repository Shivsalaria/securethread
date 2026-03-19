import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MoreHorizontal } from "lucide-react"
import {
  TasksDonutChart,
} from "@/components/dashboard-charts"

interface TopCardsSectionProps {
  data: any;
}

// Simple Wave Chart Component
const SimpleWaveChart = ({ color = "#6366f1" }: { color?: string }) => {
  return (
    <svg width="100%" height="60" viewBox="0 0 300 80" preserveAspectRatio="none" className="my-4">
      <defs>
        <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path
        d="M0,60 Q50,20 100,40 T200,35 T300,40 L300,80 L0,80 Z"
        fill={`url(#gradient-${color})`}
      />
      <path
        d="M0,60 Q50,20 100,40 T200,35 T300,40"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
    </svg>
  );
};

export default function TopCardsSection({ data }: TopCardsSectionProps) {
  const totalFindings = data?.totalFindings?.total || 0;
  const completed = data?.totalFindings?.completed || 0;
  const inProgress = data?.totalFindings?.inProgress || 0;
  const vsLastPeriod = data?.totalFindings?.vsLastPeriod || '+0%';

  // C2 Infrastructure data
  const c2Data = data?.c2Infrastructure || {};
  const totalC2Frameworks = c2Data?.totalFrameworks || 0;
  const activeC2Frameworks = c2Data?.active || 0;
  const totalC2Agents = c2Data?.totalAgents || 0;
  
  // Finding Coverage data
  const coverageData = data?.findingCoverage || {};
  const overallCoverage = coverageData.overall || {};
  const attackCoverage = coverageData['mitre-attack'] || {};

  const overallCompleted = overallCoverage?.completed || 0;
  const overallTotal = overallCoverage?.totalFindings || 0;
  const overallInProgress = overallCoverage?.inProgress || 0;
  const overallPending = Math.max(0, overallTotal - overallCompleted - overallInProgress);

  const attackCompleted = attackCoverage?.completed || 0;
  const attackTotal = attackCoverage?.totalFindings || 0;
  const attackInProgress = attackCoverage?.inProgress || 0;
  const attackPending = Math.max(0, attackTotal - attackCompleted - attackInProgress);
  
  return (
    <>
      {/* Column 1: Stacked */}
      <div className="flex flex-col gap-2">
        {/* Total Findings */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Total Findings</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl font-bold text-white">{totalFindings}</h2>
              <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
                {vsLastPeriod}
              </span>
            </div>

            {/* Simple Wave Chart */}
            <SimpleWaveChart color="#6366f1" />

            {/* Status Chips */}
            <div className="flex items-center gap-2 mt-0">
              <div className="flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-gray-300">Completed: <span className="font-semibold text-white">{completed}</span></span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                <span className="text-xs text-gray-300">In Progress: <span className="font-semibold text-white">{inProgress}</span></span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overall Coverage */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Overall Coverage</CardTitle>
            <span className="text-xs text-gray-500">Total: <span className="text-gray-300">{overallCoverage?.totalFindings || 0}</span></span>
          </CardHeader>
          <CardContent>
            {/* Gradient Progress Bar */}
            <div className="h-1.5 w-full bg-gray-800 rounded-full mb-6 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                style={{ width: `${overallCoverage?.completionRate || 0}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-[2px] bg-emerald-500"></div>
                  <span className="text-gray-400">Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-[2px] bg-[#6366f1]"></div>
                  <span className="text-gray-400">Incomplete</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Rate: {overallCoverage?.completionRate || 0}%</span>
                </div>
              </div>
              <div className="relative">
                <TasksDonutChart
                  completed={overallCompleted}
                  inProgress={overallInProgress}
                  pending={overallPending}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-lg font-bold text-white">{overallCoverage?.completed || 0}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Column 2: Stacked */}
      <div className="flex flex-col gap-2">

        {/* C2 Infrastructure */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">C2 Infrastructure</CardTitle>
            <MoreHorizontal className="h-4 w-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl font-bold text-white">{totalC2Frameworks}</h2>
              <span className="text-orange-500 text-[10px] bg-orange-500/10 px-1.5 py-0.5 rounded font-medium">
                Frameworks
              </span>
            </div>

            {/* Simple Wave Chart */}
            <SimpleWaveChart color="#f97316" />

            {/* Status Chips */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-gray-300">Active: <span className="font-semibold text-white">{activeC2Frameworks}</span></span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                <span className="text-xs text-gray-300">Agents: <span className="font-semibold text-white">{totalC2Agents}</span></span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Attack Infra Coverage */}
        <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Attack Infra Coverage</CardTitle>
            <span className="text-xs text-gray-500">Total: <span className="text-gray-300">{attackCoverage?.totalFindings || 0}</span></span>
          </CardHeader>
          <CardContent>
            {/* Gradient Progress Bar */}
            <div className="h-1.5 w-full bg-gray-800 rounded-full mb-6 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                style={{ width: `${attackCoverage?.completionRate || 0}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-[2px] bg-emerald-500"></div>
                  <span className="text-gray-400">Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-[2px] bg-[#6366f1]"></div>
                  <span className="text-gray-400">Incomplete</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-[2px] bg-[#3b3e4a]"></div>
                  <span className="text-gray-400">Rate: {attackCoverage?.completionRate || 0}%</span>
                </div>
              </div>
              <div className="relative">
                <TasksDonutChart
                  completed={attackCompleted}
                  inProgress={attackInProgress}
                  pending={attackPending}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-lg font-bold text-white">{attackCoverage?.completed || 0}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>


      </div>
    </>
  )
}


