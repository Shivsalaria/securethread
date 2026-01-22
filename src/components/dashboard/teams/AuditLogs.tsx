import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/redux/store/store';
import { fetchAuditLogs } from '@/modules/auth/redux/asyncthunk/admin';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { TabType } from './TeamsSidebar';

interface AuditLogsProps {
  activeTab?: TabType;
  onTabChange?: (tab: TabType) => void;
}

export const AuditLogs: React.FC<AuditLogsProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { auditLogs, auditLogsPagination, loading } = useSelector((state: RootState) => state.admin);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // Only fetch if logs are not already in Redux (caching), OR if page changes
    if (auditLogs.length === 0 || currentPage !== auditLogsPagination?.page) {
      dispatch(fetchAuditLogs({ page: currentPage, limit: 10 }));
    }
  }, [dispatch, currentPage, auditLogs.length, auditLogsPagination?.page]);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (auditLogsPagination && currentPage < auditLogsPagination.totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="w-full bg-transparent">
      <div className="w-full mx-auto p-2 md:p-4 space-y-4">
        {/* Header */}
        <div className="relative">
          <div className="relative">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg shadow-lg shadow-amber-500/30">
                <FileText className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
              <Badge variant="outline" className="bg-amber-500/30 text-amber-300 border-amber-500/50 px-2 py-1 text-xs">
                Admin Access
              </Badge>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-50 tracking-tight">
              Audit Logs
            </h1>
            <p className="text-xs md:text-sm text-slate-300 mt-1">
              Track and monitor all security events and user activities in real-time.
            </p>
          </div>
        </div>

        {/* Audit Logs Table */}
        <Card className="border border-slate-700/70 shadow-xl overflow-hidden bg-[#1d1d26]">
          <div className="bg-slate-900/60 p-4 md:p-6 border-b border-slate-700/70">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg md:text-xl font-bold text-slate-50">Activity Log</h2>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  {auditLogsPagination ? `Total ${auditLogsPagination.totalItems} events` : 'All events'}
                </p>
              </div>
              {auditLogsPagination && auditLogsPagination.totalPages > 1 && (
                <Badge className="text-xs md:text-sm bg-slate-800/50 text-slate-300 border-slate-700/70 px-3 py-1.5">
                  Page {auditLogsPagination.page} of {auditLogsPagination.totalPages}
                </Badge>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700/50">
              <thead className="bg-slate-900/40">
                <tr>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Action
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-left text-xs font-bold text-slate-300 uppercase tracking-wider">
                    IP Address
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[#1d1d26] divide-y divide-slate-700/50">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="p-8 md:p-16">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin"></div>
                        <p className="text-slate-400 font-medium text-sm">Loading audit logs...</p>
                      </div>
                    </td>
                  </tr>
                ) : auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 md:p-16">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="p-4 bg-slate-800/50 rounded-full border border-slate-700/50">
                          <FileText className="w-6 h-6 md:w-8 md:h-8 text-slate-400" />
                        </div>
                        <p className="text-slate-300 font-medium text-sm">No audit logs found</p>
                        <p className="text-xs text-slate-400">Events will appear here once activities are recorded</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log, index) => (
                    <tr 
                      key={log.id} 
                      className="hover:bg-slate-800/50 transition-all duration-200 group border-b border-slate-700/50"
                    >
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${index === 0 ? 'bg-amber-500 animate-pulse' : 'bg-slate-500'}`}></div>
                          <span className="text-xs md:text-sm text-slate-300 font-medium">
                            {new Date(log.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 md:px-6 py-3 md:py-4">
                        <span className="text-xs md:text-sm font-semibold text-slate-50 group-hover:text-amber-400 transition-colors">
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <Badge
                          variant={log.success ? 'default' : 'destructive'}
                          className={
                            log.success
                              ? 'bg-green-500/30 text-green-300 border-green-500/50 hover:bg-green-500/40 text-xs'
                              : 'bg-red-500/30 text-red-300 border-red-500/50 hover:bg-red-500/40 text-xs'
                          }
                        >
                          {log.success ? '✓ Success' : '✗ Failed'}
                        </Badge>
                      </td>
                      <td className="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <code className="text-xs md:text-sm text-slate-300 bg-slate-800/50 border border-slate-700/50 px-2 py-1 rounded font-mono">
                          {log.ipAddress || 'N/A'}
                        </code>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          {auditLogsPagination && auditLogsPagination.totalPages > 1 && (
            <div className="bg-slate-900/60 px-4 md:px-6 py-3 md:py-4 border-t border-slate-700/70">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="text-xs md:text-sm text-slate-300">
                  Showing <span className="font-semibold text-slate-50">{auditLogs.length}</span> of{' '}
                  <span className="font-semibold text-slate-50">{auditLogsPagination.totalItems}</span> events
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="gap-1.5 md:gap-2 disabled:opacity-50 hover:bg-amber-500/20 hover:border-amber-500/50 hover:text-amber-300 transition-all border-slate-700/70 text-slate-300 bg-slate-800/50 text-xs h-8 md:h-9"
                  >
                    <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleNextPage}
                    disabled={currentPage === auditLogsPagination.totalPages}
                    className="gap-1.5 md:gap-2 disabled:opacity-50 hover:bg-amber-500/20 hover:border-amber-500/50 hover:text-amber-300 transition-all border-slate-700/70 text-slate-300 bg-slate-800/50 text-xs h-8 md:h-9"
                  >
                    Next
                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

