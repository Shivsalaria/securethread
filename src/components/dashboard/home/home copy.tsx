import { useState, useEffect } from "react"
import TopCardsSection from "./TopCardsSection"
import TopToolsCard from "./TopToolsCard"
import FindingCoverageCard from "./FindingCoverageCard"
import CompletionTimelineCard from "./CompletionTimelineCard"
import TopTacticsCard from "./TopTacticsCard"
import ToolUsageCard from "./ToolUsageCard"
// import AnalyticsAction from "@/redux/actions/Analytics"

interface DashboardData {
  totalFindings: any;
  topTools: any[];
  toolCategoriesChart: any[];
  findingCoverage: any;
  c2Infrastructure: any;
  completionTimeline: any;
  topTacticsCoverage: any;
  additionalMetrics?: any;
  metadata: any;
  recentActivity?: any[];
  coverageHeatmap?: any;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get profileId from localStorage or your state management
        const profileId = localStorage.getItem('selectedProfileId') || '696a8dbf2abc50ead8b129f0';
        
        const analyticsAction = new AnalyticsAction();
        const response = await analyticsAction.fetchDashboardAnalytics({ 
          profileId,
          days: 30 
        });

        if (response.data && response.data.success) {
          setData(response.data.data);
        } else {
          setError('Failed to fetch dashboard data');
        }
      } catch (err: any) {
        console.error('Error fetching dashboard data:', err);
        setError(err.message || 'An error occurred while fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-100">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-2">⚠️ Error</div>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-100">
        <p>No data available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-2 md:p-2 lg:p-2 text-slate-100 font-sans">

      {/* Top Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
        
        {/* First 4 Cards Section (2 columns with stacked cards each) */}
        <TopCardsSection data={data} />

        {/* Top Tools Card */}
        <TopToolsCard data={data} />

        {/* Finding Coverage Card */}
        <FindingCoverageCard data={data} />

      </div>

      {/* Bottom Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

        {/* Completion Timeline Card */}
        <CompletionTimelineCard data={data} />

        {/* Top Tactics Card */}
        <TopTacticsCard data={data} />

        {/* Tool Usage Card */}
        <ToolUsageCard data={data} />

      </div>
    </div>
  )
}
