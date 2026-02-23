import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, CheckCircle2, Loader2, Activity } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface RecentActivityCardProps {
  data: any;
}

export default function RecentActivityCard({ data }: RecentActivityCardProps) {
  const activities = data?.recentActivity || [];
  
  const getStatusIcon = (status: string) => {
    if (status === 'completed') {
      return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
    } else if (status === 'in_progress') {
      return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
    }
    return <Activity className="h-4 w-4 text-gray-500" />;
  };
  
  const getStatusBadge = (status: string) => {
    if (status === 'completed') {
      return (
        <span className="text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
          Completed
        </span>
      );
    } else if (status === 'in_progress') {
      return (
        <span className="text-[10px] font-semibold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded">
          In Progress
        </span>
      );
    }
    return null;
  };
  
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'finding': return 'bg-purple-500/10 text-purple-400';
      case 'tool': return 'bg-blue-500/10 text-blue-400';
      case 'c2': return 'bg-orange-500/10 text-orange-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };
  
  return (
    <Card className="xl:col-span-2 bg-[#1d1d26] border-0 shadow-lg h-[450px] flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="text-sm font-medium text-gray-400 mb-1">Recent Activity</CardTitle>
          <div className="flex items-baseline gap-2">
            <h2 className="text-2xl font-bold text-white">{activities.length}</h2>
            <span className="text-gray-500 text-sm">recent actions</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock className="h-4 w-4" />
          <span>Last 24 hours</span>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-2">
          <div className="space-y-3">
            {activities.map((activity: any, idx: number) => (
              <div 
                key={activity?.id || idx}
                className="bg-[#25252f] rounded-lg p-4 hover:bg-[#2d2d39] transition-all duration-200 border border-transparent hover:border-purple-500/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-0.5">
                      {getStatusIcon(activity?.status)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-gray-200 truncate">
                          {activity?.title}
                        </h3>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${getTypeColor(activity?.type)}`}>
                          {activity?.type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mb-2 line-clamp-1">
                        {activity?.path}
                      </p>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-gray-600">
                          {activity?.actor}
                        </span>
                        <span className="text-gray-700">•</span>
                        <span className="text-gray-600">
                          {activity?.relativeTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    {getStatusBadge(activity?.status)}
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

