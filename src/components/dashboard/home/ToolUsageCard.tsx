import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MoreHorizontal } from "lucide-react"
import { OrderByTimeHeatmap } from "@/components/dashboard-charts"

interface ToolUsageCardProps {
  data: any;
}

export default function ToolUsageCard({ data }: ToolUsageCardProps) {
  const categories = data?.toolCategoriesChart || [];
  const hasCategories = categories.length > 0;
  
  return (
    <Card className="bg-[#1d1d26] border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-400">Tool Usage</CardTitle>
        <MoreHorizontal className="h-4 w-4 text-gray-500" />
      </CardHeader>
      <CardContent>
        <div className="mt-4">
          <OrderByTimeHeatmap />
        </div>
        <div className="flex justify-between mt-2 px-1 text-[10px] text-gray-500 text-center w-full">
          {hasCategories ? (
            categories.slice(0, 7).map((cat: any, idx: number) => (
              <span key={idx} className="truncate">{(cat?.category || 'N/A').substring(0, 3)}</span>
            ))
          ) : (
            <span className="text-center w-full">No categories</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

