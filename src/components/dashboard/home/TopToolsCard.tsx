import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MoreHorizontal, Wrench } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface TopToolsCardProps {
  data: any;
}

export default function TopToolsCard({ data }: TopToolsCardProps) {
  const topTools = data?.topTools || [];
  const hasTools = topTools.length > 0;
  
  // Empty state component
  if (!hasTools) {
    return (
      <Card className="bg-[#1d1d26] border-0 shadow-lg flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-400">Top Tools</CardTitle>
          <MoreHorizontal className="h-4 w-4 text-gray-500" />
        </CardHeader>
        <CardContent className="flex-1 flex flex-col items-center justify-center py-12">
          <div className="flex flex-col items-center text-center max-w-xs">
            <div className="w-16 h-16 rounded-full bg-gray-800/30 flex items-center justify-center mb-4">
              <Wrench className="h-8 w-8 text-gray-600" strokeWidth={1.5} />
            </div>
            <h3 className="text-sm font-semibold text-gray-300 mb-2">No Tools Found</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Tool usage data will appear here once scans are completed and tools are detected in your findings.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card className="bg-[#1d1d26] border-0 shadow-lg flex flex-col h-[450px]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-400">Top Tools</CardTitle>
        <MoreHorizontal className="h-4 w-4 text-gray-500" />
      </CardHeader>
      <CardContent className="flex-1 flex flex-col overflow-hidden">
        <ScrollArea className="flex-1 pr-2">
          <div className="space-y-3">
            {topTools.map((tool: any, idx: number) => (
              <div key={idx} className="bg-[#25252f] rounded-lg p-4 hover:bg-[#2d2d39] transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{tool?.toolName?.charAt(0) || 'T'}</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-200">{tool?.toolName || 'Unknown'}</h3>
                      <p className="text-xs text-gray-500">{tool?.category || 'N/A'}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-400 bg-blue-400/10 px-2 py-1 rounded">
                    {tool?.linkedFindings || 0} findings
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-gray-500">Usage: </span>
                      <span className="text-gray-300 font-medium">{tool?.usageCount || 0}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Last used: </span>
                      <span className="text-gray-300 font-medium">
                        {tool?.lastUsed ? new Date(tool.lastUsed).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

