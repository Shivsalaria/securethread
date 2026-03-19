import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import { fetchLicense, fetchUsers } from '@/modules/auth/redux/asyncthunk/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Copy, Check, Key, Calendar, Users, Sparkles, Download, Terminal } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import type { TabType } from './index';

interface LicenseInfoProps {
  activeTab?: TabType;
  onTabChange?: (tab: TabType) => void;
}

export const LicenseInfo: React.FC<LicenseInfoProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { license, dockerCompose, loading, users } = useSelector((state: RootState) => state.admin);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Only fetch if data is not already in Redux (caching)
    if (!license) {
      dispatch(fetchLicense());
    }
    if (users.length === 0) {
      dispatch(fetchUsers(100));
    }
  }, [dispatch, license, dockerCompose, users.length]);

  const activeUsers = useMemo(() => users.filter((u) => u.isActive).length, [users]);
  const inactiveUsers = useMemo(() => users.length - activeUsers, [users, activeUsers]);
  const seatsUsed = license ? (license.currentSeats || license.usedSeats || 0) : 0;
  const seatsAvailable = license ? Math.max(0, license.maxSeats - seatsUsed) : 0;

  const handleCopyDockerCompose = () => {
    if (dockerCompose) {
      navigator.clipboard.writeText(dockerCompose);
      setCopied(true);
      toast({
        title: 'Copied!',
        description: 'Docker Compose configuration copied to clipboard',
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadDockerCompose = () => {
    if (dockerCompose) {
      const blob = new Blob([dockerCompose], { type: 'text/yaml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'docker-compose.yml';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: 'Downloaded!',
        description: 'Docker Compose file has been downloaded',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800/50 to-slate-900">
      <div className="mx-auto p-2 md:p-2 lg:p-2 space-y-2">

        {loading && !license ? (
          <Card className="border-0 shadow-xl bg-slate-800/50 border-slate-700">
            <CardContent className="p-16 text-center">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-12 h-12 border-4 border-purple-800 border-t-purple-500 rounded-full animate-spin"></div>
                <p className="text-gray-400 font-medium">Loading license information...</p>
              </div>
            </CardContent>
          </Card>
        ) : license ? (
          <>
            {/* License Card */}
            <Card className="border-0 shadow-xl overflow-hidden bg-slate-800/50 border-slate-700">
              <div className="bg-[#1d1d26] p-8 md:p-12 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                
                <div className="relative">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Key className="w-5 h-5" />
                        <p className="text-blue-200 text-sm font-bold uppercase tracking-wider">
                          License Key
                        </p>
                      </div>
                      <h2 className="text-3xl md:text-4xl font-mono font-bold tracking-wider">
                        {license.licenseKey}
                      </h2>
                    </div>
                    <Badge
                      variant={license.isActive ? 'default' : 'destructive'}
                      className={`
                        ${license.isActive
                          ? 'bg-green-500 text-white border-0 shadow-lg'
                          : 'bg-red-500 text-white border-0 shadow-lg'
                        } px-4 py-2 text-base
                      `}
                    >
                      {license.isActive ? '✓ Active' : '✗ Inactive'}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12 bg-slate-800/50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Seat Usage */}
                  <Card className="border-2 border-purple-800/50 bg-gradient-to-br from-purple-900/30 to-slate-800/50 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-purple-800/50 rounded-lg">
                          <Users className="w-5 h-5 text-purple-400" />
                        </div>
                        <CardTitle className="text-sm text-gray-300">Seat Usage</CardTitle>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-white">
                          {seatsUsed}
                        </span>
                        <span className="text-xl text-gray-400">/ {license.maxSeats}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-purple-600 h-full rounded-full transition-all duration-500 shadow-lg"
                          style={{
                            width: `${
                              ((license.currentSeats || license.usedSeats || 0) / license.maxSeats) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">
                        {seatsAvailable} seats available
                      </p>
                    </CardContent>
                  </Card>

                  {/* Valid Until */}
                  <Card className="border-2 border-blue-800/50 bg-gradient-to-br from-blue-900/30 to-slate-800/50 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-800/50 rounded-lg">
                          <Calendar className="w-5 h-5 text-blue-400" />
                        </div>
                        <CardTitle className="text-sm text-gray-300">Valid Until</CardTitle>
                      </div>
                      <p className="text-2xl font-bold text-white">
                        {new Date(license.validUntil).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span>Daily staleness check</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Features */}
                  <Card className="border-2 border-amber-800/50 bg-gradient-to-br from-amber-900/30 to-slate-800/50 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-amber-800/50 rounded-lg">
                          <Sparkles className="w-5 h-5 text-amber-400" />
                        </div>
                        <CardTitle className="text-sm text-gray-300">Active Features</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {license.features && Object.entries(license.features).length > 0 ? (
                          Object.entries(license.features).map(
                            ([key, value]) =>
                              value && (
                                <Badge
                                  key={key}
                                  variant="secondary"
                                  className="bg-amber-900/50 text-amber-300 border-amber-700 hover:bg-amber-800/50 transition-colors"
                                >
                                  {key.replace(/_/g, ' ')}
                                </Badge>
                              )
                          )
                        ) : (
                          <span className="text-sm text-gray-500">No features listed</span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Card>

            {/* User Metrics & List */}
            <Card className="border-0 shadow-xl overflow-hidden bg-slate-800/50 border-slate-700">
              <CardHeader className="border-b border-slate-700 bg-gradient-to-r from-slate-800/50 to-slate-800/30">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold text-white">User Overview</CardTitle>
                    <p className="text-sm text-gray-400 mt-1">Active user stats and account status</p>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                    {activeUsers} Active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Card className="bg-slate-900/60 border-slate-700/70 shadow-none">
                    <CardContent className="p-4">
                      <div className="text-xs text-slate-400">Total Users</div>
                      <div className="text-2xl font-bold text-slate-100 mt-1">{users.length}</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-emerald-900/20 border-emerald-700/40 shadow-none">
                    <CardContent className="p-4">
                      <div className="text-xs text-emerald-300">Active Users</div>
                      <div className="text-2xl font-bold text-emerald-200 mt-1">{activeUsers}</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-red-900/20 border-red-700/40 shadow-none">
                    <CardContent className="p-4">
                      <div className="text-xs text-red-300">Inactive Users</div>
                      <div className="text-2xl font-bold text-red-200 mt-1">{inactiveUsers}</div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-slate-900/40 border-slate-700/70 shadow-none">
                  <CardContent className="p-0">
                    <div className="max-h-[360px] overflow-y-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-slate-700/70 hover:bg-transparent">
                            <TableHead className="text-slate-300">User Name</TableHead>
                            <TableHead className="text-slate-300">Email</TableHead>
                            <TableHead className="text-slate-300">Role</TableHead>
                            <TableHead className="text-slate-300 text-right">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {users.length === 0 ? (
                            <TableRow className="border-slate-800/70">
                              <TableCell colSpan={4} className="text-center text-slate-400 py-8">
                                No users found
                              </TableCell>
                            </TableRow>
                          ) : (
                            users.map((user) => {
                              const fullName = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || user.email;
                              return (
                                <TableRow
                                  key={user.id}
                                  className="border-slate-800/70 hover:bg-slate-800/40 transition-colors"
                                >
                                  <TableCell className="font-medium text-slate-100">{fullName}</TableCell>
                                  <TableCell className="text-slate-300">{user.email}</TableCell>
                                  <TableCell>
                                    <Badge variant="outline" className="border-slate-600 text-slate-300">
                                      {user.role}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-right">
                                    <Badge
                                      className={
                                        user.isActive
                                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                          : 'bg-red-500/20 text-red-300 border border-red-500/30'
                                      }
                                    >
                                      {user.isActive ? 'Active' : 'Inactive'}
                                    </Badge>
                                  </TableCell>
                                </TableRow>
                              );
                            })
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            {/* Docker Compose Section */}
            {dockerCompose && (
              <Card className="border-0 shadow-xl overflow-hidden bg-slate-800/50 border-slate-700">
                <CardHeader className="border-b border-slate-700 bg-gradient-to-r from-slate-800/50 to-slate-800/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-800 rounded-lg">
                        <Terminal className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold text-white">Deployment Configuration</CardTitle>
                        <p className="text-sm text-gray-400 mt-1">Docker Compose setup for your infrastructure</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDownloadDockerCompose}
                        className="gap-2 hover:bg-blue-900/50 hover:border-blue-600 hover:text-blue-300 transition-all border-slate-600 text-gray-300"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyDockerCompose}
                        className="gap-2 hover:bg-green-900/50 hover:border-green-600 hover:text-green-300 transition-all border-slate-600 text-gray-300"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="bg-gray-950 p-6 overflow-x-auto">
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-800">
                      <span className="text-gray-400 text-xs font-mono">docker-compose.yml</span>
                      <div className="flex gap-2 ml-auto">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>
                    <pre className="text-sm text-green-400 font-mono leading-relaxed">
                      <code>{dockerCompose}</code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          <Card className="border-0 shadow-xl bg-slate-800/50 border-slate-700">
            <CardContent className="p-16 text-center">
              <div className="flex flex-col items-center space-y-4">
                <div className="p-4 bg-red-900/50 rounded-full">
                  <Key className="w-8 h-8 text-red-400" />
                </div>
                <p className="text-red-400 font-medium text-lg">Failed to load license information</p>
                <p className="text-gray-400 text-sm">Please try refreshing the page or contact support</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
