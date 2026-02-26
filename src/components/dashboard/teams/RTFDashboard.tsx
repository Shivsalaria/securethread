import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import { fetchAdminStats, fetchOrganization } from '@/modules/auth/redux/asyncthunk/admin';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { SystemLogs } from './SystemLogs';
import {
  Users,
  UserCheck,
  Key,
  Shield,
  UserCog,
  Download,
  FileText,
  TrendingUp
} from 'lucide-react';
import type { TabType } from './index';
import { UsersManagement } from './UsersManagement';
import { LicenseInfo } from './LicenseInfo';
import { AuditLogs } from './AuditLogs';

interface RTFDashboardProps {
  onTabChange?: (tab: TabType) => void;
}

export const RTFDashboard: React.FC<RTFDashboardProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const { stats, organization } = useSelector((state: RootState) => state.admin);
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';
  const isMember = user?.role === 'MEMBER';

  // Determine default active tab based on role
  const getDefaultTab = () => {
    if (isMember) return 'audit';
    if (isAdmin) return 'users';
    return '';
  };

  const [activeQuickAction, setActiveQuickAction] = useState<string>(getDefaultTab());

  // console.log(stats, 'ghjkl')
  // console.log(user?.role, 'user role')

  useEffect(() => {
    // Only fetch if data is not already in Redux (caching)
    if (isAdmin && !stats) {
      dispatch(fetchAdminStats());
    }
    if (!organization) {
      dispatch(fetchOrganization());
    }
  }, [dispatch, isAdmin, stats, organization]);

  useEffect(() => {
    // Update active tab when user role is identified
    setActiveQuickAction(getDefaultTab());
  }, [user?.role]);

  const statCards = stats ? [
    {
      id: 'totalUsers',
      icon: Users,
      title: 'Total Users',
      value: stats.totalUsers,
      subtitle: 'Across all teams',
      gradient: 'from-blue-500 to-blue-600',
      shadow: 'shadow-blue-500/40',
      hoverBorder: 'hover:border-blue-500/50',
      badge: null,
      badgeColor: null,
      displayValue: stats.totalUsers.toString(),
    },
    {
      id: 'activeUsers',
      icon: UserCheck,
      title: 'Active Users',
      value: stats.activeUsers,
      subtitle: 'Currently online',
      gradient: 'from-green-500 to-green-600',
      shadow: 'shadow-green-500/40',
      hoverBorder: 'hover:border-green-500/50',
      badge: stats.totalUsers > 0 ? Math.round((stats.activeUsers / stats.totalUsers) * 100) : 0,
      badgeColor: 'bg-green-500/30 text-green-300 border-green-500/50',
      displayValue: stats.activeUsers.toString(),
    },
    {
      id: 'licenses',
      icon: Key,
      title: 'Licenses',
      value: stats.activeLicenses,
      subtitle: 'Available licenses',
      gradient: 'from-purple-500 to-purple-600',
      shadow: 'shadow-purple-500/40',
      hoverBorder: 'hover:border-purple-500/50',
      badge: stats.totalLicenses > 0 ? Math.round((stats.activeLicenses / stats.totalLicenses) * 100) : 0,
      badgeColor: stats.activeLicenses === stats.totalLicenses
        ? 'bg-green-500/30 text-green-300 border-green-500/50'
        : 'bg-amber-500/30 text-amber-300 border-amber-500/50',
      displayValue: `${stats.activeLicenses}/${stats.totalLicenses}`,
    },
    {
      id: '2fa',
      icon: Shield,
      title: '2FA Enabled',
      value: stats.twoFactorEnabledUsers || 0,
      subtitle: 'Security enhanced',
      gradient: 'from-amber-500 to-amber-600',
      shadow: 'shadow-amber-500/40',
      hoverBorder: 'hover:border-amber-500/50',
      badge: stats.totalUsers > 0 ? Math.round(((stats.twoFactorEnabledUsers || 0) / stats.totalUsers) * 100) : 0,
      badgeColor: 'bg-amber-500/30 text-amber-300 border-amber-500/50',
      displayValue: (stats.twoFactorEnabledUsers || 0).toString(),
    },
  ] : [];

  // Wait for user role to be identified
  if (!user?.role) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100">
      <div className="mx-auto p-4 md:p-2 lg:p-2 space-y-2 md:space-y-2">

        {/* Admin Stats */}
        {isAdmin && stats && statCards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-2">
            {statCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <Card
                  key={card.id}
                  className={`border border-slate-700/70 shadow-xl hover:shadow-2xl ${card.hoverBorder} transition-all duration-300 bg-[#1d1d26] overflow-hidden group backdrop-blur-sm h-auto rounded-md`}
                >
                  <CardContent className="p-4 md:p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`p-2.5 bg-gradient-to-br ${card.gradient} rounded-xl shadow-lg ${card.shadow} group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      </div>
                      {card.badge !== null && (
                        <Badge className={`${card.badgeColor} font-semibold text-xs`}>
                          {card.badge}%
                        </Badge>
                      )}
                      {card.id === 'totalUsers' && (
                        <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </div>
                    <p className="text-xs md:text-sm text-slate-300 font-medium mb-1">{card.title}</p>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-50 mb-2">
                      {card.id === 'licenses' ? (
                        <>
                          {stats.activeLicenses}<span className="text-base md:text-lg text-slate-400">/{stats.totalLicenses}</span>
                        </>
                      ) : (
                        card.displayValue
                      )}
                    </h3>
                    <div className="mt-2 pt-2 border-t border-slate-700/70">
                      <p className="text-xs text-slate-400">{card.subtitle}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Quick Actions Tabs */}
        {isAdmin && (
          <Card className="border border-slate-700/70 shadow-xl hover:shadow-2xl transition-all duration-300 bg-[#1d1d26] backdrop-blur-sm">
            <CardHeader className="border-b border-slate-700/70 bg-slate-900/60 pb-4 md:pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg md:text-xl font-bold text-slate-50">Quick Actions</CardTitle>
                  <CardDescription className="text-xs md:text-sm mt-1 text-slate-300">Access key features and management tools</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              <Tabs value={activeQuickAction} onValueChange={setActiveQuickAction} className="w-full">
                <TabsList className={`grid w-full ${isMember ? 'grid-cols-1' : isAdmin ? 'grid-cols-4' : 'grid-cols-1'} bg-slate-800/70 border border-slate-700/70 p-1 rounded-lg mb-4 md:mb-6`}>
                  {isAdmin && (
                    <TabsTrigger
                      value="users"
                      className="data-[state=active]:bg-green-600/80 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-300 rounded-md transition-all hover:text-slate-100 py-2 text-xs md:text-sm font-medium"
                    >
                      <div className="flex items-center gap-1.5 md:gap-2">
                        <UserCog className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span className="hidden sm:inline">Users</span>
                      </div>
                    </TabsTrigger>
                  )}
                  {isAdmin && (
                    <TabsTrigger
                      value="license"
                      className="data-[state=active]:bg-purple-600/80 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-300 rounded-md transition-all hover:text-slate-100 py-2 text-xs md:text-sm font-medium"
                    >
                      <div className="flex items-center gap-1.5 md:gap-2">
                        <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span className="hidden sm:inline">License</span>
                      </div>
                    </TabsTrigger>
                  )}
                  <TabsTrigger
                    value="audit"
                    className="data-[state=active]:bg-amber-600/80 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-300 rounded-md transition-all hover:text-slate-100 py-2 text-xs md:text-sm font-medium"
                  >
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <FileText className="w-3.5 h-3.5 md:w-4 md:h-4" />
                      <span className="hidden sm:inline"> Audit Logs</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger
                    value="system"
                    className="data-[state=active]:bg-amber-600/80 data-[state=active]:text-white data-[state=active]:shadow-lg text-slate-300 rounded-md transition-all hover:text-slate-100 py-2 text-xs md:text-sm font-medium"
                  >
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <FileText className="w-3.5 h-3.5 md:w-4 md:h-4" />
                      <span className="hidden sm:inline">System Logs</span>
                    </div>
                  </TabsTrigger>
                </TabsList>

                {isAdmin && (
                  <TabsContent value="users" className="mt-0">
                    <div className=" rounded-lg bg-slate-900/30 border border-slate-700/50">
                      <style>{`
                      .quick-action-content > div:first-child {
                        background: transparent !important;
                        min-height: 0 !important;
                        padding: 1rem !important;
                      }
                    `}</style>
                      <div className="quick-action-content">
                        <UsersManagement />
                      </div>
                    </div>
                  </TabsContent>
                )}

                {isAdmin && (
                  <TabsContent value="license" className="mt-0">
                    <div className=" rounded-lg bg-slate-900/30 border border-slate-700/50">
                      <style>{`
                      .quick-action-content > div:first-child {
                        background: transparent !important;
                        min-height: 0 !important;
                        padding: 1rem !important;
                      }
                    `}</style>
                      <div className="quick-action-content">
                        <LicenseInfo />
                      </div>
                    </div>
                  </TabsContent>
                )}

                {isAdmin && (
                  <TabsContent value="audit" className="mt-0">
                    <div className=" rounded-lg bg-slate-900/30 border border-slate-700/50">
                      <style>{`
                    .quick-action-content > div:first-child {
                      background: transparent !important;
                      min-height: 0 !important;
                      padding: 1rem !important;
                    }
                  `}</style>
                      <div className="quick-action-content">
                        <AuditLogs />
                      </div>
                    </div>
                  </TabsContent>
                )}
                {isAdmin && (
                  <TabsContent value="system" className="mt-0">
                    <div className=" rounded-lg bg-slate-900/30 border border-slate-700/50">
                      <style>{`
                      .quick-action-content > div:first-child {
                        background: transparent !important;
                        min-height: 0 !important;
                        padding: 1rem !important;
                      }
                    `}</style>
                      <div className="quick-action-content">
                        <SystemLogs />
                      </div>
                    </div>
                  </TabsContent>
                )}
              </Tabs>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

