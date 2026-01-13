import { createAsyncThunk } from '@reduxjs/toolkit';
import AnalyticsAction from '../actions/Analytics';
import {
  DashboardAnalytics,
  DashboardAnalyticsPayload,
  PathAnalyticsDatum,
  RecentCommand,
  ToolCategoryDatum,
  TopTool
} from '../types/Analytics';

const analyticsAction = new AnalyticsAction();

const sanitizeText = (value?: string) =>
  typeof value === 'string' ? value.replace(/[^\x20-\x7E]/g, '').trim() : '';

const coerceNumber = (value: unknown, fallback = 0): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const normalizeTopTools = (records?: Array<Partial<TopTool>>): TopTool[] =>
  Array.isArray(records)
    ? records.map((record) => ({
        tool: sanitizeText(record.tool) || 'Unknown',
        useCount: coerceNumber(record.useCount),
        category: sanitizeText(record.category) || 'Other',
        lastUsed: record.lastUsed ? new Date(record.lastUsed).toISOString() : '',
        paths: Array.isArray(record.paths)
          ? record.paths.map((path) => sanitizeText(path) || '/')
          : []
      }))
    : [];

const normalizeRecentCommands = (records?: Array<Partial<RecentCommand>>): RecentCommand[] =>
  Array.isArray(records)
    ? records.map((record) => ({
        tool: sanitizeText(record.tool) || 'Unknown',
        cmd: sanitizeText(record.cmd) || '',
        path: sanitizeText(record.path) || '/',
        timestamp: record.timestamp ? new Date(record.timestamp).toISOString() : '',
        useCount: coerceNumber(record.useCount),
        category: sanitizeText(record.category) || 'Other'
      }))
    : [];

const normalizeCategories = (records?: Array<Partial<ToolCategoryDatum>>): ToolCategoryDatum[] =>
  Array.isArray(records)
    ? records.map((record) => ({
        category: sanitizeText(record.category) || 'Other',
        count: coerceNumber(record.count),
        tools: Array.isArray(record.tools)
          ? record.tools.map((tool) => sanitizeText(tool) || 'Unknown')
          : []
      }))
    : [];

const normalizePaths = (records?: Array<Partial<PathAnalyticsDatum>>): PathAnalyticsDatum[] =>
  Array.isArray(records)
    ? records.map((record) => ({
        path: sanitizeText(record.path) || '/',
        toolCount: coerceNumber(record.toolCount),
        commandCount: coerceNumber(record.commandCount),
        topTools: Array.isArray(record.topTools)
          ? record.topTools.map((tool) => sanitizeText(tool) || 'Unknown')
          : []
      }))
    : [];

const normalizeAnalytics = (payload?: DashboardAnalyticsPayload): DashboardAnalytics => {
  const overview = payload?.data?.overview ?? {};
  return {
    overview: {
      totalTools: coerceNumber(overview.totalTools),
      totalInstalledTools: coerceNumber(overview.totalInstalledTools),
      totalCommands: coerceNumber(overview.totalCommands),
      totalCategories: coerceNumber(overview.totalCategories),
      totalPaths: coerceNumber(overview.totalPaths)
    },
    topTools: normalizeTopTools(payload?.data?.topTools),
    recentCommands: normalizeRecentCommands(payload?.data?.recentCommands),
    categoriesChart: normalizeCategories(payload?.data?.categoriesChart),
    pathsChart: normalizePaths(payload?.data?.pathsChart)
  };
};

export interface FetchAnalyticsArgs {
  profileId: string;
  days?: number;
}

export const fetchAnalyticsDashboard = createAsyncThunk<
  DashboardAnalytics,
  FetchAnalyticsArgs,
  { rejectValue: string }
>('analytics/fetchDashboard', async ({ profileId, days }, { rejectWithValue }) => {
  try {
    const response = await analyticsAction.fetchDashboardAnalytics({ profileId, days });
    const normalized = normalizeAnalytics(response?.data);
    return normalized;
  } catch (error: any) {
    const message =
      error?.response?.data?.message ??
      error?.message ??
      'Unable to load dashboard analytics';
    return rejectWithValue(message);
  }
});


