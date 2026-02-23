import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { fetchAnalyticsDashboard } from '@/redux/asyncthunk/analytics';
import Home from './home';

const Dashboard = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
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

  if (!location.pathname.startsWith('/dashboard')) {
    return null;
  }


  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0f172a] text-slate-100">
    <Home />
    </div>
  );
};

export default Dashboard;

