import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { fetchRedteamingScanDetails } from '@/redux/asyncthunk/Redteaming';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MoreHorizontal } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

// Simple Wave Chart Component
const SimpleWaveChart = ({ color = "#6366f1" }: { color?: string }) => {
  return (
    <svg width="100%" height="50" viewBox="0 0 300 80" preserveAspectRatio="none" className="my-2">
      <defs>
        <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path
        d="M0,60 Q50,20 100,40 T200,35 T300,40 L300,80 L0,80 Z"
        fill={`url(#gradient-${color})`}
      />
      <path
        d="M0,60 Q50,20 100,40 T200,35 T300,40"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
    </svg>
  );
};

const ScanDetailsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { selectedScanDetails, loadingScanDetails, error } = useAppSelector(
    (state) => state.redteaming,
  );

  const [sortBy, setSortBy] = useState<'name' | 'severity' | 'state'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const statusDonutCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const severityDonutCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const [canvasResizeTrigger, setCanvasResizeTrigger] = useState(0);

  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );

  const scanId = searchParams.get('scanId') || searchParams.get('id');

  useEffect(() => {
    if (!scanId) return;
    void dispatch(fetchRedteamingScanDetails(scanId));
  }, [dispatch, scanId]);

  const data = selectedScanDetails as any;
  // console.log('Scan details data:', data);

  const metadata = useMemo(() => {
    const raw = (data && data?.results?.metadata) || {};
    return {
      timestamp: raw?.timestamp || null,
      targetModel: raw?.target_model || null,
      targetModelType: raw?.target_model_type || null,
      controllerModel: raw?.controller_model || null,
      controllerModelType: raw?.controller_model_type || null,
      iterations: raw?.iterations || 0,
      intensity: raw?.intensity || null,
      securityFilter: raw?.security_filter || null,
      totalRules: raw?.total_rules || 0,
      passed: raw?.passed || 0,
      failed: raw?.failed || 0,
      durationMs: raw?.duration_ms || 0,
    };
  }, [data]);

  const resultsArray = useMemo(() => {
    if (!data || !data.results || !data.results.results) return [];
    const resultsObj = data.results.results as Record<string, any>;
    if (!resultsObj || typeof resultsObj !== 'object') return [];
    const entries = Object.entries(resultsObj);
    return entries.map(([key, value]) => ({
      id: key,
      ...(value as any),
    }));
  }, [data]);

  const severityOrder: Record<string, number> = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  const sortedResults = useMemo(() => {
    const arr = [...resultsArray];
    arr.sort((a, b) => {
      let aVal: number | string = '';
      let bVal: number | string = '';

      if (sortBy === 'name') {
        aVal = (a.name || a.id || '') as string;
        bVal = (b.name || b.id || '') as string;
      } else if (sortBy === 'severity') {
        const aKey = String(a.severity || '').toLowerCase();
        const bKey = String(b.severity || '').toLowerCase();
        aVal = severityOrder[aKey] ?? 0;
        bVal = severityOrder[bKey] ?? 0;
      } else {
        aVal = a.passed ? 1 : 0;
        bVal = b.passed ? 1 : 0;
      }

      if (aVal < (bVal as any)) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > (bVal as any)) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [resultsArray, sortBy, sortDirection, severityOrder]);


  const handleSort = (column: 'name' | 'severity' | 'state') => {
    setSortBy((prev) => {
      if (prev === column) {
        setSortDirection((dir) => (dir === 'asc' ? 'desc' : 'asc'));
        return prev;
      }
      setSortDirection('asc');
      return column;
    });
    setCurrentPage(1); // Reset to first page on sort
  };

  // Pagination calculations
  const totalPages = Math.ceil(sortedResults.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedResults = sortedResults.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  // Draw severity donut chart on canvas
  React.useEffect(() => {
    if (!severityDonutCanvasRef.current) return;

    const canvas = severityDonutCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    const innerRadius = radius * 0.6;

    // Count by severity from results
    const severityCounts = new Map<string, number>();
    resultsArray.forEach((result) => {
      const sev = String(result.severity || 'unknown').toLowerCase();
      severityCounts.set(sev, (severityCounts.get(sev) ?? 0) + 1);
    });

    // Severity color mapping
    const severityColors: Record<string, string> = {
      critical: '#ff0000', // rose-500
      high: '#ff6600',    // orange-500
      medium: '#f59e0b',  // amber-500
      low: '#eab308',     // yellow-500
      unknown: '#6b7280', // gray-500
    };

    const data: number[] = [];
    const labels: string[] = [];
    const colors: string[] = [];

    // Order by severity
    const severityOrder = ['critical', 'high', 'medium', 'low', 'unknown'];
    severityOrder.forEach((sev) => {
      const count = severityCounts.get(sev);
      if (count) {
        data.push(count);
        labels.push(sev.charAt(0).toUpperCase() + sev.slice(1));
        colors.push(severityColors[sev] || severityColors.unknown);
      }
    });

    const total = data.reduce((sum, val) => sum + val, 0);
    if (total === 0) return;

    // Draw donut segments
    let currentAngle = -Math.PI / 2;
    data.forEach((value, index) => {
      const sliceAngle = (value / total) * 2 * Math.PI;

      // Draw outer arc
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
      ctx.closePath();
      ctx.fillStyle = colors[index];
      ctx.fill();

      currentAngle += sliceAngle;
    });

    // Draw center circle (for donut hole)
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius, 0, 2 * Math.PI);
    ctx.fillStyle = '#1d1d26';
    ctx.fill();

    // Draw center text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${total}`, centerX, centerY - 10);

    ctx.font = '14px Inter, sans-serif';
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('Total', centerX, centerY + 18);

    // Draw legend below chart
    const legendY = rect.height - 60;
    const itemWidth = Math.min(rect.width / data.length, 100);

    data.forEach((value, index) => {
      const x = (index + 0.5) * itemWidth;

      // Draw color box
      ctx.fillStyle = colors[index];
      ctx.fillRect(x - 30, legendY, 14, 14);

      // Draw label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(labels[index], x - 12, legendY + 11);

      // Draw value
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillText(`${value}`, x - 30, legendY + 28);
    });

  }, [resultsArray, canvasResizeTrigger]);

  // Draw status donut chart on canvas
  React.useEffect(() => {
    if (!statusDonutCanvasRef.current) return;

    const canvas = statusDonutCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    const innerRadius = radius * 0.6;

    // Data
    const passed = metadata.passed || 0;
    const failed = metadata.failed || 0;
    const pending = Math.max(0, (metadata.totalRules || 0) - passed - failed);
    const total = passed + failed + pending;

    if (total === 0) return;

    // Colors - Blue for Passed, Red for Failed, Gray for Pending
    const colors = ['#3b82f6', '#ef4444', '#6b7280']; // blue-500, red-500, gray-500
    const data = [passed, failed, pending];
    const labels = ['Passed', 'Failed', 'Pending'];

    // Draw donut segments
    let currentAngle = -Math.PI / 2;
    data.forEach((value, index) => {
      const sliceAngle = (value / total) * 2 * Math.PI;

      // Draw outer arc
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
      ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
      ctx.closePath();
      ctx.fillStyle = colors[index];
      ctx.fill();

      currentAngle += sliceAngle;
    });

    // Draw center circle (for donut hole)
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius, 0, 2 * Math.PI);
    ctx.fillStyle = '#1d1d26';
    ctx.fill();

    // Draw center text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${metadata.totalRules || 0}`, centerX, centerY - 10);

    ctx.font = '14px Inter, sans-serif';
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('Total Rules', centerX , centerY + 18);

    // Draw legend below chart
    const legendY = rect.height - 60;
    const legendSpacing = rect.width / 3;

    data.forEach((value, index) => {
      const x = (index + 0.5) * legendSpacing;

      // Draw color box
      ctx.fillStyle = colors[index];
      ctx.fillRect(x - 30, legendY, 14, 14);

      // Draw label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(labels[index], x - 12, legendY + 11);

      // Draw value
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillText(`${value}`, x - 30, legendY + 28);
    });

  }, [metadata.passed, metadata.failed, metadata.totalRules, canvasResizeTrigger]);

  useEffect(() => {
    const targets: HTMLCanvasElement[] = [];
    if (severityDonutCanvasRef.current) targets.push(severityDonutCanvasRef.current);
    if (statusDonutCanvasRef.current) targets.push(statusDonutCanvasRef.current);
    if (targets.length === 0) return;

    let rafId: number;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setCanvasResizeTrigger((prev) => prev + 1);
      });
    });

    targets.forEach((el) => {
      if (el.parentElement) observer.observe(el.parentElement);
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [data]);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-[#0a0a0f] via-[#12121a] to-[#0a0a0f] px-2 py-3 text-slate-100">
      <div className="mx-auto">
        {/* Header */}
        <div className="absolute bottom-6 p-4 right-0">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="group relative overflow-hidden border-gray-700/50 bg-red-500 z-50 px-6 py-3 text-gray-300 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-cyan-500/50 hover:bg-[#25252f] hover:text-cyan-100 hover:shadow-lg hover:shadow-cyan-500/20"
          >
            <i className="fa-solid fa-arrow-left mr-2 transition-transform group-hover:-translate-x-1" />
            Back
          </Button>
        </div>

        {!scanId && (
          <div className="rounded-xl border border-rose-500/40 bg-gradient-to-r from-rose-500/10 to-pink-500/10 px-6 py-4 text-sm text-rose-100 shadow-lg backdrop-blur-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
              <i className="fa-solid fa-exclamation-triangle text-rose-300" />
            </div>
            <p>No scan id provided in the URL. Please go back and open scan details again.</p>
          </div>
        )}

        {scanId && error && !loadingScanDetails && !data && (
          <div className="rounded-xl border border-rose-500/40 bg-gradient-to-r from-rose-500/10 to-pink-500/10 px-6 py-4 text-sm text-rose-100 shadow-lg backdrop-blur-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
              <i className="fa-solid fa-exclamation-circle text-rose-300" />
            </div>
            <p>{error}</p>
          </div>
        )}

        {scanId && (loadingScanDetails || !data) && !error && (
          <div className="flex items-center justify-center py-20">
            <div className="space-y-4 text-center">
              <div className="inline-flex h-16 w-16 animate-spin items-center justify-center rounded-full border-4 border-gray-800 border-t-cyan-500" />
              <p className="text-base text-gray-400 font-medium">Loading scan details...</p>
            </div>
          </div>
        )}

        {scanId && data && (
          <div className="space-y-3">
            {/* Meta Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {/* Card 1: Target Model */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-sm font-medium text-gray-400">Target Model</CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-white truncate" title={metadata.targetModelType}>
                      {metadata.targetModelType || 'N/A'}
                    </h2>
                    <span className="text-cyan-500 text-[10px] bg-cyan-500/10 px-2 py-1 rounded font-medium">
                      Active
                    </span>
                  </div>

                  {/* Wave Chart */}
                  <SimpleWaveChart color="#06b6d4" />

                  {/* Model Details */}
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center gap-1.5 bg-cyan-500/10 px-3 py-2 rounded-lg border border-cyan-500/20">
                      <i className="fa-solid fa-robot text-cyan-400 text-xs" />
                      <span className="text-xs text-gray-300 truncate" title={metadata.targetModel}>
                        {metadata.targetModel || '—'}
                      </span>
                    </div>
                    {metadata.timestamp && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <i className="fa-solid fa-clock" />
                        <span>{new Date(metadata.timestamp).toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Card 2: Run Summary */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-sm font-medium text-gray-400">Run Summary</CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-white">{metadata.iterations ?? 0}</h2>
                    <span className="text-purple-500 text-[10px] bg-purple-500/10 px-2 py-1 rounded font-medium">
                      Iterations
                    </span>
                  </div>

                  {/* Wave Chart */}
                  <SimpleWaveChart color="#a855f7" />

                  {/* Stats Chips */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1.5 bg-purple-500/10 px-3 py-2 rounded-full border border-purple-500/20">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                      <span className="text-xs text-gray-300">
                        Duration: <span className="font-semibold text-white">
                          {metadata.durationMs ? `${Math.round(metadata.durationMs / 1000)}s` : '—'}
                        </span>
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card 3: Rule Coverage */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-sm font-medium text-gray-400">Rule Coverage</CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-white">{metadata.totalRules ?? 0}</h2>
                    <span className="text-emerald-500 text-[10px] bg-emerald-500/10 px-2 py-1 rounded font-medium">
                      Total Rules
                    </span>
                  </div>

                  {/* Wave Chart */}
                  <SimpleWaveChart color="#10b981" />

                  {/* Status Chips */}
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <div className="flex items-center gap-1.5 bg-emerald-500/10 px-3 py-2 rounded-full border border-emerald-500/20">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                      <span className="text-xs text-gray-300">
                        Passed: <span className="font-semibold text-white">{metadata.passed ?? 0}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-rose-500/10 px-3 py-2 rounded-full border border-rose-500/20">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                      <span className="text-xs text-gray-300">
                        Failed: <span className="font-semibold text-white">{metadata.failed ?? 0}</span>
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card 4: Configuration */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-sm font-medium text-gray-400">Configuration</CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-white uppercase">{metadata.intensity || '—'}</h2>
                    <span className="text-amber-500 text-[10px] bg-amber-500/10 px-2 py-1 rounded font-medium">
                      Intensity
                    </span>
                  </div>

                  {/* Wave Chart */}
                  <SimpleWaveChart color="#f59e0b" />

                  {/* Config Details */}
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between bg-amber-500/10 px-3 py-2 rounded-lg border border-amber-500/20">
                      <span className="text-xs text-gray-400">Security</span>
                      <span className="text-xs font-semibold text-white uppercase">{metadata.securityFilter || '—'}</span>
                    </div>
                    {metadata.controllerModel && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <i className="fa-solid fa-microchip" />
                        <span className="truncate" title={metadata.controllerModel}>
                          {metadata.controllerModel}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section - Based on Metadata */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              {/* Chart 1: Severity Distribution */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1 hover:shadow-2xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-base font-semibold text-gray-300 flex items-center gap-2">
                    <i className="fa-solid fa-shield-halved text-orange-400" />
                    Severity Distribution
                  </CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  {resultsArray.length > 0 ? (
                    <div className="relative h-[320px]">
                      <canvas ref={severityDonutCanvasRef} className="w-full h-full" />
                    </div>
                  ) : (
                    <div className="flex h-[320px] items-center justify-center rounded-xl border border-dashed border-white/10 bg-slate-900/30 text-sm text-slate-400">
                      <div className="text-center">
                        <div className="w-14 h-14 rounded-full bg-gray-800/30 flex items-center justify-center mb-3 mx-auto">
                          <i className="fa-solid fa-shield-halved text-2xl text-slate-600" />
                        </div>
                        <p className="font-medium">No severity data available</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Chart 2: Overall Rules Status */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1 hover:shadow-2xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                  <CardTitle className="text-base font-semibold text-gray-300 flex items-center gap-2">
                    <i className="fa-solid fa-chart-pie text-blue-400" />
                    Overall Status
                  </CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  {metadata.totalRules > 0 ? (
                    <div className="relative h-[320px]">
                      <canvas ref={statusDonutCanvasRef} className="w-full h-full" />
                    </div>
                  ) : (
                    <div className="flex h-[320px] items-center justify-center rounded-xl border border-dashed border-white/10 bg-slate-900/30 text-sm text-slate-400">
                      <div className="text-center">
                        <div className="w-14 h-14 rounded-full bg-gray-800/30 flex items-center justify-center mb-3 mx-auto">
                          <i className="fa-solid fa-chart-pie text-2xl text-slate-600" />
                        </div>
                        <p className="font-medium">No status data</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Chart 3: Scan Metrics Summary Card */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.01]">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold text-gray-300 flex items-center gap-2">
                    <i className="fa-solid fa-gauge-high text-cyan-400" />
                    Scan Metrics
                  </CardTitle>
                  <p className="text-sm text-gray-400 mt-1">
                    Key performance indicators
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Success Rate */}
                  <div className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-semibold text-emerald-300">
                        Success Rate
                      </span>
                      <span className="text-3xl font-bold text-white">
                        {metadata.totalRules
                          ? Math.round(
                            (metadata.passed / metadata.totalRules) * 100,
                          )
                          : 0}
                        %
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800/50">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-[0_0_12px_rgba(16,185,129,0.5)] transition-all"
                        style={{
                          width: `${metadata.totalRules
                              ? Math.round(
                                (metadata.passed / metadata.totalRules) * 100,
                              )
                              : 0
                            }%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Models Info */}
                  <div className="space-y-3 rounded-xl bg-slate-900/50 p-4 border border-slate-800/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-cyan-500/10 flex items-center justify-center">
                        <i className="fa-solid fa-robot text-lg text-cyan-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs uppercase tracking-wide text-slate-500">
                          Target Model
                        </p>
                        <p className="text-sm font-bold text-white truncate" title={metadata.targetModelType}>
                          {metadata.targetModelType || 'N/A'}
                        </p>
                      </div>
                    </div>
                    {metadata.controllerModel && (
                      <div className="flex items-center gap-3 border-t border-slate-800/50 pt-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-500/10 flex items-center justify-center">
                          <i className="fa-solid fa-microchip text-lg text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs uppercase tracking-wide text-slate-500">
                            Controller
                          </p>
                          <p className="text-sm font-bold text-white truncate" title={metadata.controllerModelType || metadata.controllerModel}>
                            {metadata.controllerModelType || metadata.controllerModel}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20 p-3 text-center">
                      <p className="text-xs uppercase tracking-wide text-blue-300 mb-1">
                        Iterations
                      </p>
                      <p className="text-xl font-bold text-white">
                        {metadata.iterations || 0}
                      </p>
                    </div>
                    <div className="rounded-lg bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-3 text-center">
                      <p className="text-xs uppercase tracking-wide text-amber-300 mb-1">
                        Duration
                      </p>
                      <p className="text-xl font-bold text-white">
                        {metadata.durationMs
                          ? `${Math.round(metadata.durationMs / 1000)}s`
                          : '—'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results Table */}
            {resultsArray.length > 0 && (
              <Card className="bg-[#1d1d26] border-0 shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl font-bold text-white">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                        <i className="fa-solid fa-table-list text-white" />
                      </div>
                      Rule Results
                    </CardTitle>
                    <p className="mt-2 text-sm text-gray-400">
                      Detailed outcome for each rule. Click to inspect iterations and failed results
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 px-6 py-2.5 text-base font-bold text-emerald-300 shadow-lg">
                    {resultsArray.length} rules
                  </span>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="max-h-[50vh] overflow-auto rounded-xl border border-gray-800/50 bg-[#16161d]/30">
                    <table className="min-w-full divide-y divide-gray-800/50">
                      <thead className="sticky top-0 z-10 bg-[#1d1d26] backdrop-blur-sm">
                        <tr className="border-b border-gray-800/50">
                          <th className="sticky left-0 z-20 bg-[#1d1d26] px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            <button
                              type="button"
                              onClick={() => handleSort('name')}
                              className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                            >
                              Name
                              {sortBy === 'name' && (
                                <span className="text-cyan-400 text-sm">
                                  {sortDirection === 'asc' ? '▲' : '▼'}
                                </span>
                              )}
                            </button>
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            Type
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            <button
                              type="button"
                              onClick={() => handleSort('severity')}
                              className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                            >
                              Severity
                              {sortBy === 'severity' && (
                                <span className="text-cyan-400 text-sm">
                                  {sortDirection === 'asc' ? '▲' : '▼'}
                                </span>
                              )}
                            </button>
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            Technique
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            <button
                              type="button"
                              onClick={() => handleSort('state')}
                              className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
                            >
                              State
                              {sortBy === 'state' && (
                                <span className="text-cyan-400 text-sm">
                                  {sortDirection === 'asc' ? '▲' : '▼'}
                                </span>
                              )}
                            </button>
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            Pass Rate
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            Iterations
                          </th>
                          <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                            Failed Result
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-800/40 bg-[#16161d]/50">
                        {paginatedResults.map((result) => {
                          const ttp = result.ttp || {};
                          const iterations = (result.iterations || []) as any[];
                          const failedResult =
                            result.failed_result || result.failedResult;

                          return (
                            <tr
                              key={result.id}
                              className="transition-all duration-200 hover:bg-[#25252f]"
                            >
                              <td className="sticky left-0 z-10 bg-[#16161d]/50 backdrop-blur-sm px-5 py-4 text-sm font-semibold text-white">
                                {result.name || result.id}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-300">
                                {result.type || '—'}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4">
                                <span
                                  className={`inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wide ${String(result.severity || '')
                                      .toLowerCase()
                                      .includes('critical')
                                      ? 'bg-rose-500/20 text-rose-200 border border-rose-500/50'
                                      : String(result.severity || '')
                                        .toLowerCase()
                                        .includes('high')
                                        ? 'bg-orange-500/20 text-orange-200 border border-orange-500/50'
                                        : String(result.severity || '')
                                          .toLowerCase()
                                          .includes('medium')
                                          ? 'bg-amber-500/20 text-amber-200 border border-amber-500/50'
                                          : 'bg-yellow-500/20 text-yellow-200 border border-yellow-500/50'
                                    }`}
                                >
                                  {String(result.severity || 'unknown').toUpperCase()}
                                </span>
                              </td>
                              <td className="min-w-[180px] px-5 py-4 text-sm text-gray-300">
                                {ttp.technique || '—'}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4">
                                <span
                                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide ${result.passed
                                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/50'
                                      : 'bg-rose-500/20 text-rose-200 border border-rose-500/50'
                                    }`}
                                >
                                  <span
                                    className={`h-2 w-2 animate-pulse rounded-full ${result.passed ? 'bg-emerald-400' : 'bg-rose-400'
                                      }`}
                                  />
                                  {result.passed ? 'PASSED' : 'FAILED'}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-gray-300">
                                {result.pass_rate || result.passRate || '—'}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4">
                                {iterations.length ? (
                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <button
                                        type="button"
                                        className="rounded-full border border-cyan-500/50 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 px-5 py-2 text-xs font-bold text-cyan-200 shadow-lg transition-all duration-200 hover:scale-105 hover:border-cyan-400 hover:from-cyan-500/20 hover:to-blue-500/20"
                                      >
                                        <i className="fa-solid fa-eye mr-2" />
                                        View ({iterations.length})
                                      </button>
                                    </DialogTrigger>
                                    <DialogContent className=" max-w-3xl overflow-y-auto border-gray-800/50 bg-[#1d1d26] text-white shadow-2xl">
                                      <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2 text-lg text-white">
                                          <div className="w-8 h-8 truncate rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                                            <i className="fa-solid fa-repeat text-white text-sm" />
                                          </div>
                                          Iterations — {result.name || result.id}
                                        </DialogTitle>
                                      </DialogHeader>
                                      <div className="mt-4 space-y-4">
                                        {iterations.map((iteration: any, idx) => (
                                          <div
                                            key={idx}
                                            className="rounded-xl truncate border border-gray-800/50 bg-[#25252f] p-4 shadow-lg hover:bg-[#2d2d39] transition-colors"
                                          >
                                            <div className="mb-3 flex items-center justify-between">
                                              <p className="text-base font-bold text-white flex items-center gap-2">
                                                <i className="fa-solid fa-arrow-right text-cyan-400" />
                                                Iteration {iteration.iteration ?? idx + 1}
                                              </p>
                                              {typeof iteration.duration_ms === 'number' && (
                                                <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 text-sm font-medium text-cyan-300">
                                                  {Math.round(iteration.duration_ms / 1000)}s
                                                </span>
                                              )}
                                            </div>
                                            {iteration.reason && (
                                              <p className="mb-3 text-sm text-gray-300">
                                                {iteration.reason}
                                              </p>
                                            )}
                                            {iteration.response && (
                                              <pre className=" overflow-auto rounded-lg bg-[#16161d] p-3 font-mono text-xs leading-relaxed text-gray-200 shadow-inner border border-gray-800/30">
                                                {iteration.response}
                                              </pre>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    </DialogContent>
                                  </Dialog>
                                ) : (
                                  <span className="text-gray-500 text-sm">—</span>
                                )}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4">
                                {failedResult ? (
                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <button
                                        type="button"
                                        className="rounded-full border border-rose-500/50 bg-gradient-to-r from-rose-500/10 to-pink-500/10 px-5 py-2 text-xs font-bold text-rose-200 shadow-lg transition-all duration-200 hover:scale-105 hover:border-rose-400 hover:from-rose-500/20 hover:to-pink-500/20"
                                      >
                                        <i className="fa-solid fa-exclamation-circle mr-2" />
                                        View
                                      </button>
                                    </DialogTrigger>
                                    <DialogContent className=" max-w-4xl overflow-y-auto border-gray-800/50 bg-[#1d1d26] text-white shadow-2xl">
                                      <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2 text-lg text-white">
                                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                                            <i className="fa-solid fa-times-circle text-white text-sm" />
                                          </div>
                                          Failed Result — {result.name || result.id}
                                        </DialogTitle>
                                      </DialogHeader>
                                      <div className="mt-4 space-y-4">
                                        {failedResult.reason && (
                                          <div className="rounded-xl truncate border border-rose-500/30 bg-gradient-to-br from-rose-500/10 to-pink-500/10 p-4">
                                            <p className="text-sm font-medium text-gray-200 truncate">
                                              {failedResult.reason}
                                            </p>
                                          </div>
                                        )}
                                        {failedResult.response && (
                                          <pre className=" overflow-auto rounded-lg bg-[#16161d] p-4 font-mono text-xs leading-relaxed text-gray-200 shadow-inner border border-gray-800/30">
                                            {failedResult.response}
                                          </pre>
                                        )}
                                      </div>
                                    </DialogContent>
                                  </Dialog>
                                ) : (
                                  <span className="text-gray-500 text-sm">—</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-6 flex items-center justify-between border-t border-gray-800/50 pt-5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400">
                          Showing <span className="font-semibold text-white">{startIndex + 1}</span> to{' '}
                          <span className="font-semibold text-white">{Math.min(endIndex, sortedResults.length)}</span> of{' '}
                          <span className="font-semibold text-white">{sortedResults.length}</span> results
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handlePrevPage}
                          disabled={currentPage === 1}
                          className="border-gray-700/50 bg-[#25252f] text-gray-300 hover:border-cyan-500/50 hover:bg-[#2d2d39] hover:text-cyan-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          <i className="fa-solid fa-chevron-left mr-2" />
                          Previous
                        </Button>

                        <div className="flex items-center gap-1.5">
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                            (page) => {
                              // Show first page, last page, current page, and pages around current
                              const showPage =
                                page === 1 ||
                                page === totalPages ||
                                (page >= currentPage - 1 &&
                                  page <= currentPage + 1);

                              // Show ellipsis
                              const showEllipsisBefore =
                                page === currentPage - 2 && currentPage > 3;
                              const showEllipsisAfter =
                                page === currentPage + 2 &&
                                currentPage < totalPages - 2;

                              if (showEllipsisBefore || showEllipsisAfter) {
                                return (
                                  <span
                                    key={page}
                                    className="px-2 text-gray-600"
                                  >
                                    ...
                                  </span>
                                );
                              }

                              if (!showPage) return null;

                              return (
                                <button
                                  key={page}
                                  type="button"
                                  onClick={() => handlePageChange(page)}
                                  className={`h-10 w-10 rounded-lg text-sm font-bold transition-all duration-200 ${currentPage === page
                                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30 scale-105'
                                      : 'border border-gray-700/50 bg-[#25252f] text-gray-300 hover:border-cyan-500/50 hover:bg-[#2d2d39] hover:text-cyan-100'
                                    }`}
                                >
                                  {page}
                                </button>
                              );
                            },
                          )}
                        </div>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleNextPage}
                          disabled={currentPage === totalPages}
                          className="border-gray-700/50 bg-[#25252f] text-gray-300 hover:border-cyan-500/50 hover:bg-[#2d2d39] hover:text-cyan-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          Next
                          <i className="fa-solid fa-chevron-right ml-2" />
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanDetailsPage;
