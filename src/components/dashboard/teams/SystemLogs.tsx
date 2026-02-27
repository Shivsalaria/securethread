
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import { fetchSystemLogs } from '@/redux/asyncthunk/SystemLogs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Terminal, Activity, Clock, RefreshCw } from 'lucide-react';

export const SystemLogs: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { systemLogs, systemLogsPagination, loading, error } = useSelector(
    (state: RootState) => state.admin
  );

  const total = systemLogsPagination?.totalItems ?? systemLogs.length;

  useEffect(() => {
    // initial fetch only
    dispatch(fetchSystemLogs({ page: 1, limit: 10 }));
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchSystemLogs({ page: 1, limit: 10 }));
  };

  return (
    <div className="w-full bg-transparent">
      <div className="w-full mx-auto p-2 md:p-4 space-y-4">
        {/* Header */}
        <div className="relative">
          <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg shadow-lg shadow-emerald-500/40">
                <Terminal className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge
                    variant="outline"
                    className="bg-emerald-500/20 text-emerald-300 border-emerald-500/50 px-2 py-1 text-[10px] md:text-xs"
                  >
                    System Telemetry
                  </Badge>
                  {total > 0 && (
                    <Badge className="bg-slate-800/70 text-slate-200 border-slate-700/80 text-[10px] md:text-xs px-2 py-1">
                      {total} entries
                    </Badge>
                  )}
                </div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-50 tracking-tight">
                  System Command Logs
                </h1>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  See every command executed from the integrated Kali terminal with rich context.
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
        
        <Card className="border border-slate-700/70 shadow-xl overflow-hidden bg-[#111322] h-[860px] flex flex-col">
          {/* Table header */}
          <div className="bg-slate-900/80 p-4 md:p-6 border-b border-slate-700/70 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-lg md:text-xl font-semibold text-slate-50 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                Recent Commands
              </h2>
              <p className="text-xs md:text-sm text-slate-300 mt-1">
                {total > 0
                  ? `Showing up to 10 of ${total} recent commands executed on this system.`
                  : 'No commands recorded yet. Run something in the terminal to see it here.'}
              </p>
            </div>
          </div>

          {/* Content */}
          <ScrollArea className="flex-1">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-800/70">
                <thead className="bg-slate-900/80 sticky top-0 z-10">
                  <tr>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-[10px] md:text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-[10px] md:text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Command & Tool
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-[10px] md:text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Client Path
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-[10px] md:text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Profile
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-[10px] md:text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Session / Host
                  </th>
                </tr>
                </thead>
                <tbody className="bg-[#111322] divide-y divide-slate-800/60">
                  {loading ? (
                  <tr>
                    <td colSpan={5} className="p-10">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                        <p className="text-slate-400 font-medium text-sm">
                          Loading system logs...
                        </p>
                      </div>
                    </td>
                  </tr>
                  ) : error ? (
                  <tr>
                    <td colSpan={5} className="p-8">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <span className="text-sm font-semibold text-red-400">
                          Failed to load system logs
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={handleRefresh}
                          className="mt-2 border-red-500/60 text-red-300 hover:bg-red-500/20"
                        >
                          Try Again
                        </Button>
                      </div>
                    </td>
                  </tr>
                  ) : systemLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-10">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="p-4 bg-slate-800/60 rounded-full border border-slate-700/70">
                          <Terminal className="w-6 h-6 md:w-8 md:h-8 text-slate-300" />
                        </div>
                        <p className="text-slate-200 font-medium text-sm">
                          No system commands recorded yet
                        </p>
                        <p className="text-xs text-slate-400 max-w-md text-center">
                          Execute commands from the integrated Kali terminal — they will appear
                          here along with their path, profile, and user context.
                        </p>
                      </div>
                    </td>
                  </tr>
                  ) : (
                    systemLogs.map((log) => (
                    <tr
                      key={log._id}
                      className="hover:bg-slate-900/70 transition-colors duration-150"
                    >
                      {/* Time */}
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap align-top">
                        <div className="flex flex-col text-[11px] md:text-xs text-slate-300">
                          <span className="font-medium">
                            {new Date(log.executedAt).toLocaleTimeString()}
                          </span>
                          <span className="text-slate-400">
                            {new Date(log.executedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </td>

                      {/* Command & Tool */}
                      <td className="px-4 md:px-6 py-3 md:py-4 align-top">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/60 text-[10px] md:text-xs">
                              {log.tool || 'Unknown'}
                            </Badge>
                            {log.sessionName && (
                              <Badge
                                variant="outline"
                                className="border-slate-600/80 text-slate-200 bg-slate-900/60 text-[10px] md:text-[11px]"
                              >
                                {log.sessionName}
                              </Badge>
                            )}
                          </div>
                          <code className="mt-1 text-[11px] md:text-xs text-slate-100 bg-slate-900/80 border border-slate-700/70 px-2 py-1 rounded font-mono block max-w-xl truncate">
                            {log.cmd}
                          </code>
                        </div>
                      </td>

                      {/* Client Path */}
                      <td className="px-4 md:px-6 py-3 md:py-4 align-top">
                        {log.clientPath ? (
                          <div className="flex flex-col gap-1 text-[11px] md:text-xs">
                            <span className="text-slate-200 font-medium break-all">
                              {log.clientPath}
                            </span>
                          </div>
                        ) : (
                          <span className="text-[11px] md:text-xs text-slate-500">
                            Not mapped
                          </span>
                        )}
                      </td>

                      {/* Profile */}
                      <td className="px-4 md:px-6 py-3 md:py-4 align-top">
                        {log.profile ? (
                          <div className="flex flex-col text-[11px] md:text-xs text-slate-200">
                            <span className="font-semibold">{log.profile.name}</span>
                            {log.profile.target && (
                              <span className="text-slate-400 truncate max-w-[180px]">
                                {log.profile.target}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[11px] md:text-xs text-slate-500">
                            No profile
                          </span>
                        )}
                      </td>

                      {/* Session / Host */}
                      <td className="px-4 md:px-6 py-3 md:py-4 align-top">
                        <div className="flex flex-col gap-1 text-[11px] md:text-xs text-slate-200">
                          <span className="flex items-center gap-1">
                            <span className="text-slate-400">User:</span>
                            <span className="font-medium">
                              {log.username || 'Unknown'}
                            </span>
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="text-slate-400">System IP:</span>
                            <code className="px-1.5 py-0.5 rounded bg-slate-900/80 border border-slate-700/70 font-mono">
                              {log.systemIp || 'N/A'}
                            </code>
                          </span>
                          <span className="flex items-center gap-1 text-slate-400">
                            <span>Session ID:</span>
                            <code className="truncate max-w-[180px] font-mono">
                              {log.sessionId}
                            </code>
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
};


