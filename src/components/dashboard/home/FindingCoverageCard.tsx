import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MoreHorizontal } from "lucide-react"
import windGif from '@/assets/wind.gif';

interface FindingCoverageCardProps {
  data: any;
}

export default function FindingCoverageCard({ data }: FindingCoverageCardProps) {
  // Overall metrics
  const totalFindings = data?.findingCoverage?.overall?.totalFindings || 0;
  const completed = data?.findingCoverage?.overall?.completed || 0;
  const incomplete = data?.findingCoverage?.overall?.incomplete || 0;
  const completionRate = data?.findingCoverage?.overall?.completionRate || 0;
  
  // Attack Infra metrics
  const attackFindings = data?.findingCoverage?.['mitre-attack']?.totalFindings || 0;
  const attackCompleted = data?.findingCoverage?.['mitre-attack']?.completed || 0;
  const attackCompletionRate = data?.findingCoverage?.['mitre-attack']?.completionRate || 0;
  const attackTacticsCovered = data?.findingCoverage?.['mitre-attack']?.tacticsCovered || 0;
  const attackTacticsTotal = data?.findingCoverage?.['mitre-attack']?.tacticsCount || 0;
  const attackTacticsCoveragePercent = data?.findingCoverage?.['mitre-attack']?.tacticsCoveragePercent || 0;
  const attackTechniquesCovered = data?.findingCoverage?.['mitre-attack']?.techniquesCovered || 0;
  const attackTechniquesTotal = data?.findingCoverage?.['mitre-attack']?.techniquesCount || 0;
  const attackTechniquesCoveragePercent = data?.findingCoverage?.['mitre-attack']?.techniquesCoveragePercent || 0;
  
  // Attack Ai metrics
  const atlasFindings = data?.findingCoverage?.['mitre-atlas']?.totalFindings || 0;
  const atlasCompleted = data?.findingCoverage?.['mitre-atlas']?.completed || 0;
  const atlasCompletionRate = data?.findingCoverage?.['mitre-atlas']?.completionRate || 0;
  const atlasTacticsCovered = data?.findingCoverage?.['mitre-atlas']?.tacticsCovered || 0;
  const atlasTacticsTotal = data?.findingCoverage?.['mitre-atlas']?.tacticsCount || 0;
  const atlasTacticsCoveragePercent = data?.findingCoverage?.['mitre-atlas']?.tacticsCoveragePercent || 0;
  const atlasTechniquesCovered = data?.findingCoverage?.['mitre-atlas']?.techniquesCovered || 0;
  const atlasTechniquesTotal = data?.findingCoverage?.['mitre-atlas']?.techniquesCount || 0;
  const atlasTechniquesCoveragePercent = data?.findingCoverage?.['mitre-atlas']?.techniquesCoveragePercent || 0;
  
  // C2 Infrastructure
  const activeC2 = data?.c2Infrastructure?.active || 0;
  const totalC2 = data?.c2Infrastructure?.totalFrameworks || 0;
  
  return (
    <Card className="bg-[#0000] border-0 shadow-lg text-white relative overflow-hidden flex flex-col">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[20%] w-64 h-64 bg-white/30 rounded-full blur-[80px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-48 h-48 bg-purple-300/30 rounded-full blur-[60px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      <div className="absolute inset-0 opacity-15 pointer-events-none overflow-hidden">
        <img 
          src={windGif} 
          alt="wind" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
        <CardTitle className="text-sm font-medium text-white/90">Finding Coverage</CardTitle>
        <MoreHorizontal className="h-4 w-4 text-white/70" />
      </CardHeader>
      
      <CardContent className="relative z-10 flex-1 flex flex-col space-y-4">
        {/* Overall Completion */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs text-white/70 mb-1">Overall Progress</div>
              <div className="text-3xl font-bold">{completionRate}%</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-white/70 mb-1">Findings</div>
              <div className="text-lg font-semibold">
                {completed}<span className="text-white/60">/{totalFindings}</span>
              </div>
              <div className="text-[10px] text-white/50">
                {incomplete} incomplete
              </div>
            </div>
          </div>
          {/* Progress Bar */}
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* Framework Breakdown */}
        <div className="grid grid-cols-2 gap-3">
          {/* Attack Infra */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-medium text-white/90">Attack Infra</div>
              <div className="text-lg font-bold">{attackCompletionRate}%</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-white/70">Findings</span>
                <span className="font-semibold text-white">{attackCompleted}/{attackFindings}</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-white/70">Tactics</span>
                <span className="font-semibold text-white">
                  {attackTacticsCovered}/{attackTacticsTotal}
                  <span className="text-white/60 ml-1">({attackTacticsCoveragePercent}%)</span>
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-white/70">Techniques</span>
                <span className="font-semibold text-white">
                  {attackTechniquesCovered}/{attackTechniquesTotal}
                  <span className="text-white/60 ml-1">({attackTechniquesCoveragePercent}%)</span>
                </span>
              </div>
            </div>
            {/* Mini Progress Bar */}
            <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white/90 rounded-full"
                style={{ width: `${attackCompletionRate}%` }}
              />
            </div>
          </div>

          {/* Attack Ai */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-medium text-white/90">Attack Ai</div>
              <div className="text-lg font-bold">{atlasCompletionRate}%</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-white/70">Findings</span>
                <span className="font-semibold text-white">{atlasCompleted}/{atlasFindings}</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-white/70">Tactics</span>
                <span className="font-semibold text-white">
                  {atlasTacticsCovered}/{atlasTacticsTotal}
                  <span className="text-white/60 ml-1">({atlasTacticsCoveragePercent}%)</span>
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-white/70">Techniques</span>
                <span className="font-semibold text-white">
                  {atlasTechniquesCovered}/{atlasTechniquesTotal}
                  <span className="text-white/60 ml-1">({atlasTechniquesCoveragePercent}%)</span>
                </span>
              </div>
            </div>
            {/* Mini Progress Bar */}
            <div className="mt-2 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white/90 rounded-full"
                style={{ width: `${atlasCompletionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* C2 Infrastructure */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-white/90">C2 Frameworks</span>
            </div>
            <div className="text-lg font-bold">{activeC2}<span className="text-white/60 text-sm">/{totalC2}</span></div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


