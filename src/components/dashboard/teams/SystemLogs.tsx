import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import { fetchSystemLogs } from '@/redux/asyncthunk/SystemLogs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Terminal,
  Activity,
  Clock,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Users,
  Command,
  BarChart3,
  User,
} from 'lucide-react';

export const SystemLogs: React.FC = () => {
  const ALL_USERS_TAB = 'all-users';
  const dispatch = useDispatch<AppDispatch>();
  const { systemLogs, systemLogsPagination, loading, error } = useSelector(
    (state: RootState) => state.admin
  );

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [activeUser, setActiveUser] = useState('');

  const total = systemLogsPagination?.totalItems ?? systemLogs.length;
  const totalPages = Math.max(systemLogsPagination?.totalPages ?? 1, 1);
  const currentPage = systemLogsPagination?.page ?? page;

  useEffect(() => {
    dispatch(fetchSystemLogs({ page, limit }));
  }, [dispatch, page, limit]);

  const handleRefresh = () => {
    dispatch(fetchSystemLogs({ page, limit }));
  };

  const uniqueUsers = useMemo(
    () => new Set(systemLogs.map((log) => log.username || 'Unknown')).size,
    [systemLogs]
  );

  const uniqueSessions = useMemo(
    () => new Set(systemLogs.map((log) => log.sessionId)).size,
    [systemLogs]
  );

  const formatDateKey = (date: Date) => {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const buildContributionData = (logs: typeof systemLogs) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(start.getDate() - 364);
    const alignedStart = new Date(start);
    alignedStart.setDate(alignedStart.getDate() - alignedStart.getDay());

    const dailyCounts: Record<string, number> = {};
    for (const log of logs) {
      const executedDate = new Date(log.executedAt);
      executedDate.setHours(0, 0, 0, 0);
      if (executedDate < start || executedDate > today) continue;
      const key = formatDateKey(executedDate);
      dailyCounts[key] = (dailyCounts[key] || 0) + 1;
    }

    const weeks: Array<
      Array<{ dateKey: string; dateLabel: string; count: number | null; inRange: boolean }>
    > = [];
    const cursor = new Date(alignedStart);

    while (cursor <= today) {
      const week: Array<{ dateKey: string; dateLabel: string; count: number | null; inRange: boolean }> = [];
      for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
        const dateForCell = new Date(cursor);
        const dateKey = formatDateKey(dateForCell);
        const inRange = dateForCell >= start && dateForCell <= today;
        week.push({
          dateKey,
          dateLabel: dateForCell.toLocaleDateString(),
          count: inRange ? (dailyCounts[dateKey] || 0) : null,
          inRange,
        });
        cursor.setDate(cursor.getDate() + 1);
      }
      weeks.push(week);
    }

    return {
      weeks,
      maxCount: Math.max(0, ...Object.values(dailyCounts)),
    };
  };

  const groupedUsers = useMemo(() => {
    const grouped: Record<string, typeof systemLogs> = {};
    for (const log of systemLogs) {
      const username = log.username || 'Unknown User';
      if (!grouped[username]) {
        grouped[username] = [];
      }
      grouped[username].push(log);
    }

    return Object.entries(grouped)
      .map(([username, logs]) => {
        const { weeks, maxCount } = buildContributionData(logs);
        return {
          username,
          logs: logs.sort(
            (a, b) => new Date(b.executedAt).getTime() - new Date(a.executedAt).getTime()
          ),
          weeks,
          maxCount,
        };
      })
      .sort((a, b) => b.logs.length - a.logs.length);
  }, [systemLogs]);

  const allUsersData = useMemo(() => {
    const logs = [...systemLogs].sort(
      (a, b) => new Date(b.executedAt).getTime() - new Date(a.executedAt).getTime()
    );
    const { weeks, maxCount } = buildContributionData(logs);
    return {
      username: 'All Users',
      logs,
      weeks,
      maxCount,
    };
  }, [systemLogs]);

  useEffect(() => {
    if (groupedUsers.length === 0 && allUsersData.logs.length === 0) {
      setActiveUser('');
      return;
    }
    const exists =
      activeUser === ALL_USERS_TAB ||
      groupedUsers.some((userData) => userData.username === activeUser);
    if (!exists) {
      setActiveUser(ALL_USERS_TAB);
    }
  }, [groupedUsers, activeUser, allUsersData.logs.length]);

  const getContributionCellClass = (count: number | null, max: number) => {
    if (count === null) return 'bg-transparent border-transparent';
    if (count === 0 || max === 0) return 'bg-slate-800/75 border-slate-700/60';
    const ratio = count / max;
    if (ratio < 0.25) return 'bg-emerald-900/50 border-emerald-900/70';
    if (ratio < 0.5) return 'bg-emerald-700/55 border-emerald-700/70';
    if (ratio < 0.75) return 'bg-emerald-500/70 border-emerald-500/80';
    return 'bg-emerald-300/80 border-emerald-300/90';
  };

  return (
    <div className="w-full bg-transparent">
      <div className="w-full mx-auto p-2 md:p-4 space-y-3">
        <div className="relative">
          <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg shadow-lg shadow-emerald-500/40">
                <Terminal className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-50 tracking-tight">
                  Team System Logs
                </h1>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  Individual user command telemetry with activity heat map and detailed table.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {loading && (
                <span className="flex items-center gap-1 text-xs text-emerald-300">
                  <Activity className="w-3 h-3 animate-pulse" />
                  Fetching latest logs...
                </span>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={loading}
                className="gap-1.5 border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-50 bg-slate-900/60"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card className="bg-[#111322] border-slate-700/70">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-slate-300 text-xs mb-1">
                <Command className="h-4 w-4 text-emerald-400" />
                Total Commands
              </div>
              <div className="text-2xl font-bold text-slate-100">{total}</div>
            </CardContent>
          </Card>
          <Card className="bg-[#111322] border-slate-700/70">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-slate-300 text-xs mb-1">
                <Users className="h-4 w-4 text-cyan-400" />
                Unique Users
              </div>
              <div className="text-2xl font-bold text-slate-100">{uniqueUsers}</div>
            </CardContent>
          </Card>
          <Card className="bg-[#111322] border-slate-700/70">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-slate-300 text-xs mb-1">
                <BarChart3 className="h-4 w-4 text-purple-400" />
                Active Sessions
              </div>
              <div className="text-2xl font-bold text-slate-100">{uniqueSessions}</div>
            </CardContent>
          </Card>
        </div>

        {loading ? (
          <Card className="border border-slate-700/70 shadow-xl overflow-hidden bg-[#111322]">
            <CardContent className="py-16">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                <p className="text-slate-400 font-medium text-sm">Loading system logs...</p>
              </div>
            </CardContent>
          </Card>
        ) : error ? (
          <Card className="border border-slate-700/70 shadow-xl overflow-hidden bg-[#111322]">
            <CardContent className="py-12 text-center">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-red-400">Failed to load system logs</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleRefresh}
                  className="border-red-500/60 text-red-300 hover:bg-red-500/20"
                >
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : groupedUsers.length === 0 ? (
          <Card className="border border-slate-700/70 shadow-xl overflow-hidden bg-[#111322]">
            <CardContent className="py-12 text-center">
              <div className="space-y-3">
                <p className="text-slate-200 font-medium text-sm">No system commands recorded yet</p>
                <p className="text-xs text-slate-400">Execute commands in terminal and they will show here.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border border-slate-700/70 shadow-xl overflow-hidden bg-[#111322]">
            <CardContent className="p-3 md:p-4">
              <Tabs value={activeUser} onValueChange={setActiveUser} className="flex flex-col md:flex-row gap-4">
                <TabsList className="h-auto w-full md:w-64 shrink-0 flex-col items-stretch justify-start space-y-2 rounded-lg border border-slate-700/70 bg-slate-950/50 p-2">
                  <TabsTrigger
                    value={ALL_USERS_TAB}
                    className="w-full justify-between rounded-md border border-slate-700/50 bg-transparent px-3 py-2 text-left text-slate-300 data-[state=active]:border-cyan-500/60 data-[state=active]:bg-cyan-500/15 data-[state=active]:text-cyan-100 data-[state=active]:shadow-none"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Users className="h-4 w-4 shrink-0" />
                      <span className="truncate">All</span>
                    </span>
                    <Badge className="ml-2 bg-slate-900/90 text-slate-200 border-slate-700 text-[10px]">
                      {allUsersData.logs.length}
                    </Badge>
                  </TabsTrigger>
                  {groupedUsers.map(({ username, logs }) => (
                    <TabsTrigger
                      key={username}
                      value={username}
                      className="w-full justify-between rounded-md border border-slate-700/50 bg-transparent px-3 py-2 text-left text-slate-300 data-[state=active]:border-cyan-500/60 data-[state=active]:bg-cyan-500/15 data-[state=active]:text-cyan-100 data-[state=active]:shadow-none"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <User className="h-4 w-4 shrink-0" />
                        <span className="truncate">{username}</span>
                      </span>
                      <Badge className="ml-2 bg-slate-900/90 text-slate-200 border-slate-700 text-[10px]">
                        {logs.length}
                      </Badge>
                    </TabsTrigger>
                  ))}
                </TabsList>

                <div className="min-w-0 flex-1">
                  <TabsContent value={ALL_USERS_TAB} className="mt-0">
                    <div className="rounded-lg border border-slate-700/70 bg-slate-950/30 p-3">
                      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                        <h3 className="text-sm md:text-base font-semibold text-slate-50 flex items-center gap-2">
                          <Users className="h-4 w-4 text-cyan-400" />
                          All Users Activity
                        </h3>
                        <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/60 text-[10px] md:text-xs">
                          {allUsersData.logs.length} command{allUsersData.logs.length === 1 ? '' : 's'}
                        </Badge>
                      </div>

                      <div className="px-1 pt-1 pb-3 border-b border-slate-800/60">
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-xs text-slate-300 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-emerald-400" />
                            365 Days Activity Heatmap
                          </div>
                          <div className="text-[10px] text-slate-500">GitHub-style contribution view</div>
                        </div>
                        <div className="overflow-x-auto">
                          <div className="min-w-[860px]">
                            <div className="flex gap-2">
                              <div className="grid grid-rows-7 gap-1 pt-4 text-[10px] text-slate-500">
                                <span className="h-3" />
                                <span className="h-3">Mon</span>
                                <span className="h-3" />
                                <span className="h-3">Wed</span>
                                <span className="h-3" />
                                <span className="h-3">Fri</span>
                                <span className="h-3" />
                              </div>
                              <div className="space-y-1.5">
                                <div className="text-[10px] text-slate-500">
                                  Last 365 days
                                </div>
                                <div className="flex gap-1">
                                  {allUsersData.weeks.map((week, weekIndex) => (
                                    <div key={`all-users-week-${weekIndex}`} className="grid grid-rows-7 gap-1">
                                      {week.map((dayCell, dayIndex) => (
                                        <div
                                          key={`${dayCell.dateKey}-all-${dayIndex}`}
                                          className={`h-3 w-3 rounded-[2px] border ${getContributionCellClass(dayCell.count, allUsersData.maxCount)}`}
                                          title={
                                            dayCell.inRange
                                              ? `${dayCell.dateLabel} | ${dayCell.count ?? 0} command${(dayCell.count ?? 0) === 1 ? '' : 's'}`
                                              : ''
                                          }
                                        />
                                      ))}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <ScrollArea className="h-[360px] mt-3 rounded-md border border-slate-800/70">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-slate-800/70 hover:bg-transparent">
                              <TableHead className="text-slate-300">Time</TableHead>
                              <TableHead className="text-slate-300">Command & Tool</TableHead>
                              <TableHead className="text-slate-300">Client Path</TableHead>
                              <TableHead className="text-slate-300">Profile</TableHead>
                              <TableHead className="text-slate-300">Session / Host</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {allUsersData.logs.map((log) => (
                              <TableRow key={`all-${log._id}`} className="border-slate-800/60 hover:bg-slate-900/60">
                                <TableCell className="align-top">
                                  <div className="flex flex-col text-xs text-slate-300">
                                    <span className="font-medium">{new Date(log.executedAt).toLocaleTimeString()}</span>
                                    <span className="text-slate-400">{new Date(log.executedAt).toLocaleDateString()}</span>
                                  </div>
                                </TableCell>
                                <TableCell className="align-top">
                                  <div className="space-y-2 max-w-[460px] rounded-md border border-slate-700/70 bg-slate-900/50 p-2.5">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/60 text-[10px] rounded-md px-2.5 py-1">
                                        {log.tool || 'Unknown tool'}
                                      </Badge>
                                      {log.sessionName && (
                                        <Badge
                                          variant="outline"
                                          className="border-slate-600/80 text-slate-200 bg-slate-900/70 text-[10px] rounded-md px-2.5 py-1"
                                        >
                                          {log.sessionName}
                                        </Badge>
                                      )}
                                    </div>
                                    <code className="text-[11px] leading-5 text-slate-100 bg-[#0b122a] border border-blue-900/60 px-2.5 py-1.5 rounded-md font-mono block whitespace-pre-wrap break-all">
                                      {log.cmd}
                                    </code>
                                  </div>
                                </TableCell>
                                <TableCell className="align-top text-xs text-slate-200">
                                  {log.clientPath ? (
                                    <span className="break-all">{log.clientPath}</span>
                                  ) : (
                                    <span className="text-slate-500">Not mapped</span>
                                  )}
                                </TableCell>
                                <TableCell className="align-top">
                                  {log.profile ? (
                                    <div className="flex flex-col text-xs text-slate-200">
                                      <span className="font-semibold">{log.profile.name}</span>
                                      {log.profile.target && (
                                        <span className="text-slate-400 truncate max-w-[180px]">{log.profile.target}</span>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-xs text-slate-500">No profile</span>
                                  )}
                                </TableCell>
                                <TableCell className="align-top">
                                  <div className="flex flex-wrap gap-1.5 max-w-[320px]">
                                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-600/80 bg-slate-900/90 px-2 py-1 text-[11px] text-slate-100">
                                      <span className="text-slate-400">User</span>
                                      <span className="font-semibold text-cyan-200">{log.username || 'Unknown User'}</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1 rounded-md border border-blue-700/60 bg-blue-950/40 px-2 py-1 text-[11px] text-slate-100">
                                      <span className="text-blue-300">Host</span>
                                      <code className="font-mono text-slate-50">{log.systemIp || 'N/A'}</code>
                                    </span>
                                    <span className="inline-flex items-center gap-1 rounded-md border border-indigo-700/60 bg-indigo-950/40 px-2 py-1 text-[11px] text-slate-100 max-w-full">
                                      <span className="text-indigo-300">Session</span>
                                      <code className="font-mono text-slate-50 truncate max-w-[180px]">{log.sessionId}</code>
                                    </span>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </ScrollArea>
                    </div>
                  </TabsContent>

                  {groupedUsers.map(({ username, logs, weeks, maxCount }) => (
                    <TabsContent key={username} value={username} className="mt-0">
                      <div className="rounded-lg border border-slate-700/70 bg-slate-950/30 p-3">
                        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                          <h3 className="text-sm md:text-base font-semibold text-slate-50 flex items-center gap-2">
                            <User className="h-4 w-4 text-cyan-400" />
                            {username} Activity
                          </h3>
                          <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/60 text-[10px] md:text-xs">
                            {logs.length} command{logs.length === 1 ? '' : 's'}
                          </Badge>
                        </div>

                        <div className="px-1 pt-1 pb-3 border-b border-slate-800/60">
                          <div className="flex items-center justify-between mb-2">
                            <div className="text-xs text-slate-300 flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-emerald-400" />
                              365 Days Activity Heatmap
                            </div>
                            <div className="text-[10px] text-slate-500">GitHub-style contribution view</div>
                          </div>
                          <div className="overflow-x-auto">
                            <div className="min-w-[860px]">
                              <div className="flex gap-2">
                                <div className="grid grid-rows-7 gap-1 pt-4 text-[10px] text-slate-500">
                                  <span className="h-3" />
                                  <span className="h-3">Mon</span>
                                  <span className="h-3" />
                                  <span className="h-3">Wed</span>
                                  <span className="h-3" />
                                  <span className="h-3">Fri</span>
                                  <span className="h-3" />
                                </div>
                                <div className="space-y-1.5">
                                  <div className="text-[10px] text-slate-500">
                                    Last 365 days
                                  </div>
                                  <div className="flex gap-1">
                                    {weeks.map((week, weekIndex) => (
                                      <div key={`${username}-week-${weekIndex}`} className="grid grid-rows-7 gap-1">
                                        {week.map((dayCell, dayIndex) => (
                                          <div
                                            key={`${dayCell.dateKey}-${dayIndex}`}
                                            className={`h-3 w-3 rounded-[2px] border ${getContributionCellClass(dayCell.count, maxCount)}`}
                                            title={
                                              dayCell.inRange
                                                ? `${username} | ${dayCell.dateLabel} | ${dayCell.count ?? 0} command${(dayCell.count ?? 0) === 1 ? '' : 's'}`
                                                : ''
                                            }
                                          />
                                        ))}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <ScrollArea className="h-[360px] mt-3 rounded-md border border-slate-800/70">
                          <Table>
                            <TableHeader>
                              <TableRow className="border-slate-800/70 hover:bg-transparent">
                                <TableHead className="text-slate-300">Time</TableHead>
                                <TableHead className="text-slate-300">Command & Tool</TableHead>
                                <TableHead className="text-slate-300">Client Path</TableHead>
                                <TableHead className="text-slate-300">Profile</TableHead>
                                <TableHead className="text-slate-300">Session / Host</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {logs.map((log) => (
                                <TableRow key={log._id} className="border-slate-800/60 hover:bg-slate-900/60">
                                  <TableCell className="align-top">
                                    <div className="flex flex-col text-xs text-slate-300">
                                      <span className="font-medium">{new Date(log.executedAt).toLocaleTimeString()}</span>
                                      <span className="text-slate-400">{new Date(log.executedAt).toLocaleDateString()}</span>
                                    </div>
                                  </TableCell>
                                  <TableCell className="align-top">
                                    <div className="space-y-2 max-w-[460px] rounded-md border border-slate-700/70 bg-slate-900/50 p-2.5">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/60 text-[10px] rounded-md px-2.5 py-1">
                                          {log.tool || 'Unknown tool'}
                                        </Badge>
                                        {log.sessionName && (
                                          <Badge
                                            variant="outline"
                                            className="border-slate-600/80 text-slate-200 bg-slate-900/70 text-[10px] rounded-md px-2.5 py-1"
                                          >
                                            {log.sessionName}
                                          </Badge>
                                        )}
                                      </div>
                                      <code className="text-[11px] leading-5 text-slate-100 bg-[#0b122a] border border-blue-900/60 px-2.5 py-1.5 rounded-md font-mono block whitespace-pre-wrap break-all">
                                        {log.cmd}
                                      </code>
                                    </div>
                                  </TableCell>
                                  <TableCell className="align-top text-xs text-slate-200">
                                    {log.clientPath ? (
                                      <span className="break-all">{log.clientPath}</span>
                                    ) : (
                                      <span className="text-slate-500">Not mapped</span>
                                    )}
                                  </TableCell>
                                  <TableCell className="align-top">
                                    {log.profile ? (
                                      <div className="flex flex-col text-xs text-slate-200">
                                        <span className="font-semibold">{log.profile.name}</span>
                                        {log.profile.target && (
                                          <span className="text-slate-400 truncate max-w-[180px]">{log.profile.target}</span>
                                        )}
                                      </div>
                                    ) : (
                                      <span className="text-xs text-slate-500">No profile</span>
                                    )}
                                  </TableCell>
                                  <TableCell className="align-top">
                                    <div className="flex flex-wrap gap-1.5 max-w-[300px]">
                                      <span className="inline-flex items-center gap-1 rounded-md border border-blue-700/60 bg-blue-950/40 px-2 py-1 text-[11px] text-slate-100">
                                        <span className="text-blue-300">Host</span>
                                        <code className="font-mono text-slate-50">{log.systemIp || 'N/A'}</code>
                                      </span>
                                      <span className="inline-flex items-center gap-1 rounded-md border border-indigo-700/60 bg-indigo-950/40 px-2 py-1 text-[11px] text-slate-100 max-w-full">
                                        <span className="text-indigo-300">Session</span>
                                        <code className="font-mono text-slate-50 truncate max-w-[180px]">{log.sessionId}</code>
                                      </span>
                                    </div>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </ScrollArea>
                      </div>
                    </TabsContent>
                  ))}
                </div>
              </Tabs>
            </CardContent>
          </Card>
        )}

        <Card className="border border-slate-700/70 bg-[#111322]">
          <CardContent className="px-4 py-3 flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Page {currentPage} of {totalPages} • {total} total logs
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={loading || currentPage <= 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={loading || currentPage >= totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
