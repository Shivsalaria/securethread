import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import OverviewCards from '@/components/dashboard/analytics/OverviewCards';
import CategoriesChartCard from '@/components/dashboard/analytics/CategoriesChartCard';
import PathsChartCard from '@/components/dashboard/analytics/PathsChartCard';
import TopToolsTable from '@/components/dashboard/analytics/TopToolsTable';
import RecentCommandsList from '@/components/dashboard/analytics/RecentCommandsList';
import EmptyState from '@/components/dashboard/analytics/EmptyState';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { fetchAnalyticsDashboard } from '@/redux/asyncthunk/analytics';

const Dashboard = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((state) => state.analytics);
  const { profiles, activeProfile } = useAppSelector((state) => state.profile);

  const profileRecord = useMemo(
    () => profiles.find((profile) => profile.name === activeProfile),
    [profiles, activeProfile]
  );

  const resolvedProfileId =
    profileRecord?._id ||
    (typeof window !== 'undefined' ? localStorage.getItem('selectedProfileId') || '' : '');

  useEffect(() => {
    if (!location.pathname.startsWith('/dashboard')) return;
    if (!resolvedProfileId) return;
    dispatch(fetchAnalyticsDashboard({ profileId: resolvedProfileId, days: 30 }));
  }, [dispatch, resolvedProfileId, location.pathname]);

  const handleRefresh = () => {
    if (resolvedProfileId) {
      dispatch(fetchAnalyticsDashboard({ profileId: resolvedProfileId, days: 30 }));
    }
  };

  if (!location.pathname.startsWith('/dashboard')) {
    return null;
  }

  if (!resolvedProfileId) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-slate-950 p-6">
        <EmptyState
          title="No profile selected"
          description="Select or create a profile to view analytics."
        />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0f172a] text-slate-100">
      <div className="mx-auto flex w-full flex-col gap-2 px-2 py-2 lg:px-3">
        {error && (
          <div className="flex items-center justify-between rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200 shadow-lg shadow-red-900/30">
            <span>{error}</span>
            <Button
              size="sm"
              variant="ghost"
              className="text-red-100 hover:bg-red-500/20"
              onClick={handleRefresh}
            >
              Retry
            </Button>
          </div>
        )}

        <OverviewCards overview={data?.overview} loading={loading} />

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          <CategoriesChartCard categories={data?.categoriesChart} loading={loading} />
          <PathsChartCard paths={data?.pathsChart} loading={loading} />
        </div>

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          <TopToolsTable topTools={data?.topTools} loading={loading} />
          <RecentCommandsList recentCommands={data?.recentCommands} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

