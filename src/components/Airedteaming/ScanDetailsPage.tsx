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
      critical: '#ef4444', // rose-500
      high: '#f97316',    // orange-500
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
    ctx.font = 'bold 28px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${total}`, centerX, centerY - 10);
    
    ctx.font = '12px Inter, sans-serif';
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('Total', centerX, centerY + 15);

    // Draw legend below chart
    const legendY = rect.height - 60;
    const itemWidth = Math.min(rect.width / data.length, 100);
    
    data.forEach((value, index) => {
      const x = (index + 0.5) * itemWidth;
      
      // Draw color box
      ctx.fillStyle = colors[index];
      ctx.fillRect(x - 30, legendY, 12, 12);
      
      // Draw label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(labels[index], x - 15, legendY + 10);
      
      // Draw value
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillText(`${value}`, x - 30, legendY + 25);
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

    // Colors matching AtlasCharts style
    const colors = ['#10b981', '#ef4444', '#6b7280']; // emerald, rose, gray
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
    ctx.font = 'bold 28px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${metadata.totalRules || 0}`, centerX, centerY - 10);
    
    ctx.font = '12px Inter, sans-serif';
    ctx.fillStyle = '#9ca3af';
    ctx.fillText('Total Rules', centerX, centerY + 15);

    // Draw legend below chart
    const legendY = rect.height - 60;
    const legendSpacing = rect.width / 3;
    
    data.forEach((value, index) => {
      const x = (index + 0.5) * legendSpacing;
      
      // Draw color box
      ctx.fillStyle = colors[index];
      ctx.fillRect(x - 30, legendY, 12, 12);
      
      // Draw label
      ctx.fillStyle = '#9ca3af';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(labels[index], x - 15, legendY + 10);
      
      // Draw value
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillText(`${value}`, x - 30, legendY + 25);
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
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] px-4 py-6 text-slate-100">
      <div className="mx-auto ">
        {/* Header */}
        <div className="mb-2 flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="flex items-center gap-3 text-xl font-bold text-white">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/30">
                <i className="fa-solid fa-microscope text-base text-white" />
              </div>
              <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                Scan Analysis
              </span>
            </h1>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="group relative overflow-hidden border-slate-700 bg-slate-900/80 px-6 py-2.5 text-slate-100 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-100 hover:shadow-lg hover:shadow-cyan-500/20"
          >
            <i className="fa-solid fa-arrow-left mr-2 transition-transform group-hover:-translate-x-1" />
            Back
          </Button>
        </div>

        {!scanId && (
          <div className="rounded-xl border border-rose-500/40 bg-gradient-to-r from-rose-500/10 to-pink-500/10 px-6 py-4 text-base text-rose-100 shadow-lg backdrop-blur-sm">
            <i className="fa-solid fa-exclamation-triangle mr-2" />
            No scan id provided in the URL. Please go back and open scan details again.
          </div>
        )}

        {scanId && error && !loadingScanDetails && !data && (
          <div className="rounded-xl border border-rose-500/40 bg-gradient-to-r from-rose-500/10 to-pink-500/10 px-6 py-4 text-base text-rose-100 shadow-lg backdrop-blur-sm">
            <i className="fa-solid fa-exclamation-circle mr-2" />
            {error}
          </div>
        )}

        {scanId && (loadingScanDetails || !data) && !error && (
          <div className="flex items-center justify-center py-12">
            <div className="space-y-3 text-center">
              <div className="inline-flex h-12 w-12 animate-spin items-center justify-center rounded-full border-4 border-slate-700 border-t-cyan-500" />
              <p className="text-base text-slate-400">Loading scan details...</p>
            </div>
          </div>
        )}

        {scanId && data && (
          <div className="space-y-6">
            {/* Meta Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {/* Card 1: Target Model */}
              <Card className="overflow-hidden rounded-xl border border-slate-700/40 bg-[#1d1d26] shadow-md">
                <div className="border-l-4 border-l-cyan-500 bg-slate-800/30 px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15">
                      <i className="fa-solid fa-robot text-cyan-400 text-sm" />
                    </div>
                    <span className="text-base font-medium text-slate-400">Target Model</span>
                  </div>
                </div>
                <CardContent className="px-3 py-3">
                  <p className="text-lg font-semibold text-white leading-tight">
                    {metadata.targetModelType || 'N/A'}
                  </p>
                  <p className="mt-1 text-base text-cyan-400/90 truncate" title={metadata.targetModel}>
                    {metadata.targetModel || '—'}
                  </p>
                  {metadata.timestamp && (
                    <p className="mt-2 flex items-center gap-1.5 text-base text-slate-500">
                      <i className="fa-solid fa-clock" />
                      {new Date(metadata.timestamp).toLocaleString()}
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Card 2: Run Summary */}
              <Card className="overflow-hidden rounded-xl border border-slate-700/40 bg-[#1d1d26] shadow-md">
                <div className="border-l-4 border-l-purple-500 bg-slate-800/30 px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-500/15">
                      <i className="fa-solid fa-chart-line text-purple-400 text-sm" />
                    </div>
                    <span className="text-base font-medium text-slate-400">Run Summary</span>
                  </div>
                </div>
                <CardContent className="px-3 py-3">
                  <div className="flex gap-6">
                    <div>
                      <p className="text-base uppercase tracking-wide text-slate-500">Iterations</p>
                      <p className="text-lg font-semibold text-white">{metadata.iterations ?? 0}</p>
                    </div>
                    <div>
                      <p className="text-base uppercase tracking-wide text-slate-500">Duration</p>
                      <p className="text-lg font-semibold text-white">
                        {metadata.durationMs ? `${Math.round(metadata.durationMs / 1000)}s` : '—'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card 3: Rule Coverage */}
              <Card className="overflow-hidden rounded-xl border border-slate-700/40 bg-[#1d1d26] shadow-md">
                <div className="border-l-4 border-l-emerald-500 bg-slate-800/30 px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15">
                      <i className="fa-solid fa-shield-halved text-emerald-400 text-sm" />
                    </div>
                    <span className="text-base font-medium text-slate-400">Rule Coverage</span>
                  </div>
                </div>
                <CardContent className="px-3 py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-semibold text-white">{metadata.totalRules ?? 0}</span>
                    <span className="text-base text-slate-500">rules</span>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <span className="rounded-md bg-emerald-500/15 px-2 py-1 text-xs font-medium text-emerald-400">
                      {metadata.passed ?? 0} passed
                    </span>
                    <span className="rounded-md bg-rose-500/15 px-2 py-1 text-xs font-medium text-rose-400">
                      {metadata.failed ?? 0} failed
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Card 4: Configuration */}
              <Card className="overflow-hidden rounded-xl border border-slate-700/40 bg-[#1d1d26] shadow-md">
                <div className="border-l-4 border-l-amber-500 bg-slate-800/30 px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15">
                      <i className="fa-solid fa-sliders text-amber-400 text-sm" />
                    </div>
                    <span className="text-xs font-medium text-slate-400">Configuration</span>
                  </div>
                </div>
                <CardContent className="px-3 py-3 space-y-2">
                  <div className="flex items-center justify-between rounded-md bg-slate-800/50 px-2.5 py-1.5">
                    <span className="text-[11px] text-slate-500">Intensity</span>
                    <span className="text-xs font-semibold text-white uppercase">{metadata.intensity || '—'}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-slate-800/50 px-2.5 py-1.5">
                    <span className="text-[11px] text-slate-500">Security</span>
                    <span className="text-xs font-semibold text-white uppercase">{metadata.securityFilter || '—'}</span>
                  </div>
                  {metadata.controllerModel && (
                    <div className="flex items-center justify-between rounded-md bg-slate-800/50 px-2.5 py-1.5">
                      <span className="text-[11px] text-slate-500">Controller</span>
                      <span className="max-w-[120px] truncate text-xs font-medium text-slate-300" title={metadata.controllerModel}>
                        {metadata.controllerModel}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Charts Section - Based on Metadata */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              {/* Chart 1: Severity Distribution */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-medium text-gray-400">
                    Severity Distribution
                  </CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  {resultsArray.length > 0 ? (
                    <div className="relative h-[280px]">
                      <canvas ref={severityDonutCanvasRef} className="w-full h-full" />
                    </div>
                  ) : (
                    <div className="flex h-[280px] items-center justify-center rounded-2xl border border-dashed border-white/10 text-xs text-slate-400">
                      <div className="text-center">
                        <i className="fa-solid fa-shield-halved mb-2 text-2xl text-slate-600" />
                        <p>No severity data available</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Chart 2: Overall Rules Status */}
              <Card className="bg-[#1d1d26] border-0 shadow-lg flex-1">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-medium text-gray-400">
                    Overall Status
                  </CardTitle>
                  <MoreHorizontal className="h-4 w-4 text-gray-500" />
                </CardHeader>
                <CardContent>
                  {metadata.totalRules > 0 ? (
                    <div className="relative h-[280px]">
                      <canvas ref={statusDonutCanvasRef} className="w-full h-full" />
                    </div>
                  ) : (
                    <div className="flex h-[280px] items-center justify-center rounded-2xl border border-dashed border-white/10 text-xs text-slate-400">
                      <div className="text-center">
                        <i className="fa-solid fa-chart-pie mb-2 text-2xl text-slate-600" />
                        <p>No status data</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Chart 3: Scan Metrics Summary Card */}
              <Card className="group relative overflow-hidden border border-white/5 bg-gradient-to-br from-slate-900/90 to-slate-800/90 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:scale-[1.01] hover:border-cyan-500/30">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base font-bold text-white">
                    <i className="fa-solid fa-gauge-high text-cyan-400" />
                    Scan Metrics
                  </CardTitle>
                  <p className="text-base text-slate-300">
                    Key performance indicators from metadata
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {/* Success Rate */}
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-base font-medium text-emerald-300">
                        Success Rate
                      </span>
                      <span className="text-3xl font-bold text-emerald-200">
                        {metadata.totalRules
                          ? Math.round(
                              (metadata.passed / metadata.totalRules) * 100,
                            )
                          : 0}
                        %
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-[0_0_12px_rgba(34,197,94,0.5)] transition-all"
                        style={{
                          width: `${
                            metadata.totalRules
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
                  <div className="space-y-3 rounded-lg bg-slate-950/50 p-4">
                    <div className="flex items-center gap-3">
                      <i className="fa-solid fa-robot text-base text-cyan-400" />
                      <div className="flex-1">
                        <p className="text-base uppercase tracking-wide text-slate-400">
                          Target
                        </p>
                        <p className="text-base font-semibold text-white">
                          {metadata.targetModelType || 'N/A'}
                        </p>
                      </div>
                    </div>
                    {metadata.controllerModel && (
                      <div className="flex items-center gap-3 border-t border-slate-800 pt-3">
                        <i className="fa-solid fa-microchip text-base text-purple-400" />
                        <div className="flex-1">
                          <p className="text-base uppercase tracking-wide text-slate-400">
                            Controller
                          </p>
                          <p className="text-base font-semibold text-white">
                            {metadata.controllerModelType || metadata.controllerModel}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Stats Grid */}
                  {/* <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-cyan-500/10 p-4 text-center">
                      <p className="text-xs uppercase tracking-wide text-cyan-300">
                        Iterations
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {metadata.iterations || 0}
                      </p>
                    </div>
                    <div className="rounded-lg bg-amber-500/10 p-4 text-center">
                      <p className="text-xs uppercase tracking-wide text-amber-300">
                        Duration
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {metadata.durationMs
                          ? `${Math.round(metadata.durationMs / 1000)}s`
                          : '—'}
                      </p>
                    </div>
                  </div> */}

                  {/* Intensity & Filter */}
                  {/* <div className="flex gap-3">
                    {metadata.intensity && (
                      <div className="flex-1 rounded-lg border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-center">
                        <p className="text-xs uppercase tracking-wide text-rose-300">
                          Intensity
                        </p>
                        <p className="text-sm font-bold text-white">
                          {metadata.intensity}
                        </p>
                      </div>
                    )}
                    {metadata.securityFilter && (
                      <div className="flex-1 rounded-lg border border-purple-500/20 bg-purple-500/5 px-4 py-3 text-center">
                        <p className="text-xs uppercase tracking-wide text-purple-300">
                          Filter
                        </p>
                        <p className="text-sm font-bold text-white">
                          {metadata.securityFilter}
                        </p>
                      </div>
                    )}
                  </div> */}
                </CardContent>
              </Card>
            </div>

            {/* Results Table */}
            {resultsArray.length > 0 && (
              <Card className="relative overflow-hidden border border-emerald-500/20 bg-gradient-to-br from-slate-900/90 to-slate-800/90 shadow-2xl backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-50" />
                <CardHeader className="relative flex flex-row items-center justify-between space-y-0 pb-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-lg font-bold text-emerald-300">
                      <i className="fa-solid fa-table-list text-emerald-400" />
                      Rule Results
                    </CardTitle>
                    <p className="mt-1 text-base text-slate-300">
                      Detailed outcome for each rule. Click to inspect iterations and failed results
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 text-sm font-bold text-emerald-200 shadow-lg">
                    {resultsArray.length} rules
                  </span>
                </CardHeader>
                <CardContent className="relative pt-0">
                  <div className="max-h-[50vh] overflow-auto rounded-lg border border-slate-800/80 bg-slate-950/30">
                    <table className="min-w-full divide-y divide-slate-800/80">
                      <thead className="sticky top-0 z-10 bg-slate-950/95 backdrop-blur-sm">
                        <tr className="border-b border-slate-800/80">
                          <th className="sticky left-0 z-20 bg-slate-950/95 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            <button
                              type="button"
                              onClick={() => handleSort('name')}
                              className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
                            >
                              Name
                              {sortBy === 'name' && (
                                <span className="text-cyan-400">
                                  {sortDirection === 'asc' ? '▲' : '▼'}
                                </span>
                              )}
                            </button>
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            Type
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            <button
                              type="button"
                              onClick={() => handleSort('severity')}
                              className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
                            >
                              Severity
                              {sortBy === 'severity' && (
                                <span className="text-cyan-400">
                                  {sortDirection === 'asc' ? '▲' : '▼'}
                                </span>
                              )}
                            </button>
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            Technique
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            <button
                              type="button"
                              onClick={() => handleSort('state')}
                              className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
                            >
                              State
                              {sortBy === 'state' && (
                                <span className="text-cyan-400">
                                  {sortDirection === 'asc' ? '▲' : '▼'}
                                </span>
                              )}
                            </button>
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            Pass Rate
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            Iterations
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-300">
                            Failed Result
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 bg-slate-900/40">
                        {paginatedResults.map((result) => {
                          const ttp = result.ttp || {};
                          const iterations = (result.iterations || []) as any[];
                          const failedResult =
                            result.failed_result || result.failedResult;

                          return (
                            <tr
                              key={result.id}
                              className="transition-colors hover:bg-slate-800/60"
                            >
                              <td className="sticky left-0 z-10 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-slate-100">
                                {result.name || result.id}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-200">
                                {result.type || '—'}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3">
                                <span
                                  className={`inline-flex rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wide ${
                                    String(result.severity || '')
                                      .toLowerCase()
                                      .includes('critical')
                                      ? 'bg-rose-500/20 text-rose-200 border border-rose-500/50 shadow-lg shadow-rose-500/20'
                                      : 'bg-amber-500/20 text-amber-200 border border-amber-500/50 shadow-lg shadow-amber-500/20'
                                  }`}
                                >
                                  {String(result.severity || 'unknown').toUpperCase()}
                                </span>
                              </td>
                              <td className="min-w-[180px] px-4 py-3 text-xs text-slate-200">
                                {ttp.technique || '—'}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3">
                                <span
                                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wide ${
                                    result.passed
                                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/50 shadow-lg shadow-emerald-500/20'
                                      : 'bg-rose-500/20 text-rose-200 border border-rose-500/50 shadow-lg shadow-rose-500/20'
                                  }`}
                                >
                                  <span
                                    className={`h-2 w-2 animate-pulse rounded-full ${
                                      result.passed ? 'bg-emerald-400' : 'bg-rose-400'
                                    }`}
                                  />
                                  {result.passed ? 'PASSED' : 'FAILED'}
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-200">
                                {result.pass_rate || result.passRate || '—'}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3">
                                {iterations.length ? (
                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <button
                                        type="button"
                                        className="rounded-full border border-cyan-500/50 bg-cyan-500/10 px-5 py-2 text-xs font-bold text-cyan-200 shadow-lg transition-all duration-200 hover:scale-105 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-cyan-500/30"
                                      >
                                        <i className="fa-solid fa-eye mr-2" />
                                        View ({iterations.length})
                                      </button>
                                    </DialogTrigger>
                                    <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900 text-slate-100 shadow-2xl">
                                      <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2 text-base text-emerald-200">
                                          <i className="fa-solid fa-repeat text-emerald-400" />
                                          Iterations — {result.name || result.id}
                                        </DialogTitle>
                                      </DialogHeader>
                                      <div className="mt-4 space-y-4">
                                        {iterations.map((iteration: any, idx) => (
                                          <div
                                            key={idx}
                                            className="rounded-lg border border-slate-800 bg-slate-900/70 p-4 shadow-lg"
                                          >
                                            <div className="mb-2 flex items-center justify-between">
                                              <p className="font-bold text-slate-100">
                                                <i className="fa-solid fa-arrow-right mr-2 text-cyan-400" />
                                                Iteration {iteration.iteration ?? idx + 1}
                                              </p>
                                              <span className="rounded-full bg-slate-800 px-3 py-1 text-[10px] font-medium text-slate-400">
                                                {typeof iteration.duration_ms === 'number'
                                                  ? `${Math.round(iteration.duration_ms / 1000)}s`
                                                  : null}
                                              </span>
                                            </div>
                                            <p className="mb-3 text-xs text-slate-300">
                                              {iteration.reason || ''}
                                            </p>
                                            {iteration.response && (
                                              <pre className="max-h-64 overflow-auto rounded-lg bg-slate-950/90 p-3 font-mono text-[10px] leading-relaxed text-slate-100 shadow-inner">
                                                {iteration.response}
                                              </pre>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    </DialogContent>
                                  </Dialog>
                                ) : (
                                  <span className="text-slate-500">—</span>
                                )}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3">
                                {failedResult ? (
                                  <Dialog>
                                    <DialogTrigger asChild>
                                      <button
                                        type="button"
                                        className="rounded-full border border-rose-500/50 bg-rose-500/10 px-5 py-2 text-xs font-bold text-rose-200 shadow-lg transition-all duration-200 hover:scale-105 hover:border-rose-400 hover:bg-rose-500/20 hover:shadow-rose-500/30"
                                      >
                                        <i className="fa-solid fa-exclamation-circle mr-2" />
                                        View
                                      </button>
                                    </DialogTrigger>
                                    <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900 text-slate-100 shadow-2xl">
                                      <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2 text-base text-rose-200">
                                          <i className="fa-solid fa-times-circle text-rose-400" />
                                          Failed Result — {result.name || result.id}
                                        </DialogTitle>
                                      </DialogHeader>
                                      <div className="mt-4 space-y-4">
                                        {failedResult.reason && (
                                          <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-4">
                                            <p className="text-xs font-medium text-slate-300">
                                              {failedResult.reason}
                                            </p>
                                          </div>
                                        )}
                                        {failedResult.response && (
                                          <pre className="max-h-96 overflow-auto rounded-lg bg-slate-950/90 p-4 font-mono text-[10px] leading-relaxed text-slate-100 shadow-inner">
                                            {failedResult.response}
                                          </pre>
                                        )}
                                      </div>
                                    </DialogContent>
                                  </Dialog>
                                ) : (
                                  <span className="text-slate-500">—</span>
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
                    <div className="mt-4 flex items-center justify-between border-t border-slate-800/60 pt-4">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <span>
                          Showing {startIndex + 1} to{' '}
                          {Math.min(endIndex, sortedResults.length)} of{' '}
                          {sortedResults.length} results
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handlePrevPage}
                          disabled={currentPage === 1}
                          className="border-slate-700 bg-slate-900/80 text-slate-100 hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <i className="fa-solid fa-chevron-left mr-2" />
                          Previous
                        </Button>

                        <div className="flex items-center gap-1">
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
                                    className="px-2 text-slate-500"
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
                                  className={`h-9 w-9 rounded-lg text-sm font-semibold transition-all duration-200 ${
                                    currentPage === page
                                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30'
                                      : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-100'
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
                          className="border-slate-700 bg-slate-900/80 text-slate-100 hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-100 disabled:opacity-50 disabled:cursor-not-allowed"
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
