import TopCardsSection from "./TopCardsSection"
import TopToolsCard from "./TopToolsCard"
import FindingCoverageCard from "./FindingCoverageCard"
import CompletionTimelineCard from "./CompletionTimelineCard"
import TopTacticsCard from "./TopTacticsCard"
import RecentActivityCard from "./RecentActivityCard"
import FrameworkComparisonCard from "./FrameworkComparisonCard"
// import CoverageStatsCard from "./CoverageStatsCard"
import { mockDashboardData } from "./data"
// import { APP_VERSION, APP_BRANDING } from "@/constants/app"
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
  // Using static mock data instead of Redux
  const data = mockDashboardData.data as DashboardData;

  return (
    <div className="min-h-screen p-2 md:p-2 lg:p-2 text-slate-100 font-sans">

      {/* Top Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-2 mb-2">
        
        {/* First 4 Cards Section (2 columns with stacked cards each) */}
        <TopCardsSection data={data} />

        {/* Top Tools Card */}
        <TopToolsCard data={data} />

        {/* Finding Coverage Card */}
        <FindingCoverageCard data={data} />

      </div>

      {/* Bottom Section Layout: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-2 mb-2">

        {/* Completion Timeline Card */}
        <CompletionTimelineCard data={data} />

        {/* Top Tactics Card */}
        <TopTacticsCard data={data} />

      </div>

      {/* Last Row: 4 Columns */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-2 mb-2">

        {/* Recent Activity Card - 2 columns */}
        <RecentActivityCard data={data} />

        {/* Framework Comparison Card - 1 column */}
        <FrameworkComparisonCard data={data} />

        {/* Coverage Stats Card - 1 column */}
        {/* <CoverageStatsCard data={data} /> */}

      </div>

      {/* App branding footer – visible to users */}
      {/* <footer className="mt-6 mb-4 flex flex-col items-center justify-center text-center text-slate-500">
        <p className="text-sm">
          {APP_BRANDING.madeBy}
        </p>
        <p className="text-xs mt-0.5 font-medium text-slate-600">
          {APP_BRANDING.version(APP_VERSION)}
        </p>
      </footer> */}
    </div>
  )
}