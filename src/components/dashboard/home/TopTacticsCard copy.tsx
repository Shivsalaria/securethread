import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RetentionRateChart } from "@/components/dashboard-charts"

interface TopTacticsCardProps {
  data: any;
}

type FrameworkView = 'combined' | 'mitre-attack' | 'mitre-atlas';

export default function TopTacticsCard({ data }: TopTacticsCardProps) {
  const [activeFramework, setActiveFramework] = useState<FrameworkView>('combined');
  
  // Get tactics based on selected framework
  const getTacticsData = () => {
    return data?.topTacticsCoverage?.[activeFramework] || [];
  };
  
  const tacticsData = getTacticsData();
  const tacticsCount = tacticsData.length || 0;
  
  // Get most active tactic (highest totalFindings)
  const mostActiveTactic = tacticsData.length > 0 
    ? tacticsData.reduce((prev: any, current: any) => 
        (current?.totalFindings || 0) > (prev?.totalFindings || 0) ? current : prev
      )
    : null;
  
  const mostActiveTacticName = mostActiveTactic?.tacticName 
    ? mostActiveTactic.tacticName.charAt(0).toUpperCase() + mostActiveTactic.tacticName.slice(1).replace(/([A-Z])/g, ' $1').trim()
    : 'N/A';
  
  // Calculate total findings across all tactics
  const totalFindings = tacticsData.reduce((sum: number, tactic: any) => 
    sum + (tactic?.totalFindings || 0), 0
  );
  
  return (
    <Card className="xl:col-span-2 bg-[#1d1d26] border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-400">Top Tactics</CardTitle>
        <div className="flex items-center gap-1 bg-[#111116] rounded-lg p-0.5 border border-gray-800">
          <button 
            onClick={() => setActiveFramework('combined')}
            className={`px-2 py-0.5 text-[10px] font-medium rounded transition-colors ${
              activeFramework === 'combined' 
                ? 'bg-[#2d2d39] text-white' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            All
          </button>
          <button 
            onClick={() => setActiveFramework('mitre-attack')}
            className={`px-2 py-0.5 text-[10px] font-medium rounded transition-colors ${
              activeFramework === 'mitre-attack' 
                ? 'bg-[#2d2d39] text-white' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            ATT&CK
          </button>
          <button 
            onClick={() => setActiveFramework('mitre-atlas')}
            className={`px-2 py-0.5 text-[10px] font-medium rounded transition-colors ${
              activeFramework === 'mitre-atlas' 
                ? 'bg-[#2d2d39] text-white' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            ATLAS
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-3 mb-4">
          <h2 className="text-3xl font-bold text-white">{totalFindings}</h2>
          <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded font-medium">
            {mostActiveTacticName}
          </span>
          <span className="text-blue-500 text-[10px] bg-blue-500/10 px-1.5 py-0.5 rounded font-medium">
            {tacticsCount} tactics
          </span>
        </div>
        <div className="h-[180px]">
          <RetentionRateChart data={tacticsData} />
        </div>
        <div className="flex justify-center gap-4 mt-4 text-[10px] text-gray-500 flex-wrap">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#6366f1]"></div>
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#4338ca]"></div>
            <span>In Progress</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#312e81]"></div>
            <span>Pending</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

