import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, TrendingUp } from "lucide-react"

interface CoverageStatsCardProps {
  data: any;
}

type FrameworkTab = 'mitre-attack' | 'mitre-atlas';

export default function CoverageStatsCard({ data }: CoverageStatsCardProps) {
  const [activeTab, setActiveTab] = useState<FrameworkTab>('mitre-attack');
  
  const coverageData = data?.findingCoverage || {};
  const attackData = coverageData['mitre-attack'] || {};
  const atlasData = coverageData['mitre-atlas'] || {};
  const overall = coverageData.overall || {};
  
  const activeData = activeTab === 'mitre-attack' ? attackData : atlasData;
  const activeColor = activeTab === 'mitre-attack' ? 'purple' : 'pink';
  const ActiveIcon = activeTab === 'mitre-attack' ? Target : TrendingUp;
  
  return (
    <Card className="bg-[#1d1d26] border-0 shadow-lg h-[450px] flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="text-sm font-medium text-gray-400 mb-1">Coverage Stats</CardTitle>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold text-white">{overall?.completionRate || 0}%</h2>
            <span className="text-gray-500 text-sm">complete</span>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex items-center bg-[#111116] rounded-lg p-0.5 border border-gray-800">
          <button 
            onClick={() => setActiveTab('mitre-attack')}
            className={`px-2.5 py-1 text-[10px] font-semibold rounded transition-colors ${
              activeTab === 'mitre-attack' 
                ? 'bg-[#2d2d39] text-purple-400 shadow-sm' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            Attack Infra
          </button>
          <button 
            onClick={() => setActiveTab('mitre-atlas')}
            className={`px-2.5 py-1 text-[10px] font-semibold rounded transition-colors ${
              activeTab === 'mitre-atlas' 
                ? 'bg-[#2d2d39] text-pink-400 shadow-sm' 
                : 'text-gray-500 hover:text-white'
            }`}
          >
            Attack Ai
          </button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          {/* Active Framework Section */}
          <div className={`bg-[#25252f] rounded-lg p-4 border ${activeColor === 'purple' ? 'border-purple-500/20' : 'border-pink-500/20'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <ActiveIcon className={`h-4 w-4 ${activeColor === 'purple' ? 'text-purple-400' : 'text-pink-400'}`} />
                <h3 className={`text-xs font-semibold ${activeColor === 'purple' ? 'text-purple-400' : 'text-pink-400'}`}>
                  {activeTab === 'mitre-attack' ? 'Attack Infra' : 'Attack Ai'}
                </h3>
              </div>
              <span className={`text-xs font-bold ${activeColor === 'purple' ? 'text-purple-400 bg-purple-400/10' : 'text-pink-400 bg-pink-400/10'} px-2 py-0.5 rounded`}>
                {activeData?.completionRate || 0}%
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#1d1d26] rounded p-2">
                <div className="text-[10px] text-gray-500 mb-1">Total Findings</div>
                <div className="text-lg font-bold text-white">{activeData?.totalFindings || 0}</div>
              </div>
              <div className="bg-[#1d1d26] rounded p-2">
                <div className="text-[10px] text-gray-500 mb-1">Completed</div>
                <div className="text-lg font-bold text-emerald-400">{activeData?.completed || 0}</div>
              </div>
            </div>
            
            <div className="mt-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Tactics Coverage</span>
                <span className="text-gray-300 font-semibold">
                  {activeData?.tacticsCovered || 0}/{activeData?.tacticsCount || 0}
                  <span className={activeColor === 'purple' ? 'text-purple-400 ml-1' : 'text-pink-400 ml-1'}>
                    ({activeData?.tacticsCoveragePercent || 0}%)
                  </span>
                </span>
              </div>
              <div className="w-full bg-[#1d1d26] rounded-full h-1.5">
                <div 
                  className={`h-1.5 rounded-full ${activeColor === 'purple' ? 'bg-gradient-to-r from-purple-600 to-purple-400' : 'bg-gradient-to-r from-pink-600 to-pink-400'}`}
                  style={{ width: `${activeData?.tacticsCoveragePercent || 0}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Techniques Coverage</span>
                <span className="text-gray-300 font-semibold">
                  {activeData?.techniquesCovered || 0}/{activeData?.techniquesCount || 0}
                  <span className={activeColor === 'purple' ? 'text-purple-400 ml-1' : 'text-pink-400 ml-1'}>
                    ({activeData?.techniquesCoveragePercent || 0}%)
                  </span>
                </span>
              </div>
              <div className="w-full bg-[#1d1d26] rounded-full h-1.5">
                <div 
                  className={`h-1.5 rounded-full ${activeColor === 'purple' ? 'bg-gradient-to-r from-purple-600 to-purple-400' : 'bg-gradient-to-r from-pink-600 to-pink-400'}`}
                  style={{ width: `${activeData?.techniquesCoveragePercent || 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


