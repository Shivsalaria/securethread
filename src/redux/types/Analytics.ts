export interface DashboardOverview {
  totalTools: number;
  totalInstalledTools: number;
  totalCommands: number;
  totalCategories: number;
  totalPaths: number;
}

export interface TopTool {
  tool: string;
  useCount: number;
  category: string;
  lastUsed: string;
  paths: string[];
}

export interface RecentCommand {
  tool: string;
  cmd: string;
  path: string;
  timestamp: string;
  useCount: number;
  category: string;
}

export interface ToolCategoryDatum {
  category: string;
  count: number;
  tools: string[];
}

export interface PathAnalyticsDatum {
  path: string;
  toolCount: number;
  commandCount: number;
  topTools: string[];
}

export interface DashboardAnalyticsPayload {
  success?: boolean;
  data?: {
    overview?: Partial<DashboardOverview>;
    topTools?: Array<Partial<TopTool>>;
    recentCommands?: Array<Partial<RecentCommand>>;
    categoriesChart?: Array<Partial<ToolCategoryDatum>>;
    pathsChart?: Array<Partial<PathAnalyticsDatum>>;
  };
}

export interface DashboardAnalytics {
  overview: DashboardOverview;
  topTools: TopTool[];
  recentCommands: RecentCommand[];
  categoriesChart: ToolCategoryDatum[];
  pathsChart: PathAnalyticsDatum[];
}


