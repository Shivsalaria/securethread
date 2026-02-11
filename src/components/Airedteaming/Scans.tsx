import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  RedteamingConfig,
  RedteamingScan,
  RedteamingScanStatus,
} from '@/redux/types/Redteaming';

const statusBadgeClasses: Record<RedteamingScanStatus, string> = {
  queued: 'bg-amber-500/15 text-amber-300 border border-amber-500/40',
  running: 'bg-sky-500/15 text-sky-300 border border-sky-500/40',
  completed: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40',
  failed: 'bg-rose-500/15 text-rose-300 border border-rose-500/40',
};

interface ScansProps {
  configs: RedteamingConfig[];
  scans: RedteamingScan[];
  scanFilterConfig: string;
  scanConfigSelect: string;
  startingScan: boolean;
  loadingScans: boolean;
  onChangeFilter: (value: string) => void;
  onRefresh: () => void;
  onChangeScanConfigSelect: (value: string) => void;
  onStartScan: (e: React.FormEvent) => void;
  onDeleteScan: (id: string) => void;
}

const Scans: React.FC<ScansProps> = ({
  configs,
  scans,
  scanFilterConfig,
  scanConfigSelect,
  startingScan,
  loadingScans,
  onChangeFilter,
  onRefresh,
  onChangeScanConfigSelect,
  onStartScan,
  onDeleteScan,
}) => {
  const navigate = useNavigate();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Left: start new scan card */}
      <section className="rounded-md border border-slate-800 bg-slate-900/70 p-4 text-sm space-y-3">
        <h2 className="text-base font-semibold text-emerald-300 flex items-center gap-2">
          <i className="fa-solid fa-play text-emerald-400" />
          Start New Scan
        </h2>

        <form onSubmit={onStartScan} className="space-y-3">
          <div>
            <Label className="block text-sm font-medium text-slate-300 mb-1">
              Select Configuration *
            </Label>
            <Select
              value={scanConfigSelect || undefined}
              onValueChange={(value) => onChangeScanConfigSelect(value)}
            >
              <SelectTrigger className="w-full bg-slate-950 border-slate-700 text-sm text-slate-100">
                <SelectValue placeholder="-- Select Config --" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
                {configs.map((c: RedteamingConfig) => (
                  <SelectItem key={c.name} value={c.name}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={startingScan}
            className="w-full rounded-md bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-900/60 hover:-translate-y-0.5 hover:shadow-emerald-700/80 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {startingScan ? 'Starting...' : 'Start Scan'}
          </Button>
        </form>
      </section>

      {/* Right: recent scans card */}
      <section className="rounded-md border border-slate-800 bg-slate-900/80 p-4 text-sm flex flex-col h-[65vh]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <i className="fa-solid fa-microscope text-emerald-400" />
            Recent Scans
          </h2>
          <Button
            type="button"
            onClick={onRefresh}
            variant="outline"
            size="icon"
            className="h-8 w-8 border-slate-700 bg-slate-900 text-emerald-300 hover:border-emerald-500 hover:text-emerald-100"
          >
            <i className="fa-solid fa-rotate-right text-sm" />
          </Button>
        </div>

        <div className="mb-3">
          <Label className="block text-xs font-medium text-slate-300 mb-1">
            Filter by configuration
          </Label>
          <Select
            value={scanFilterConfig || 'all'}
            onValueChange={(value) => onChangeFilter(value === 'all' ? '' : value)}
          >
            <SelectTrigger className="w-full h-9 bg-slate-950 border-slate-700 text-xs text-slate-100">
              <SelectValue placeholder="All configurations" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
              <SelectItem value="all">All Configurations</SelectItem>
              {configs.map((c: RedteamingConfig) => (
                <SelectItem key={c.name} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <ScrollArea className="flex-1 pr-2">
          {loadingScans ? (
            <p className="text-sm text-slate-400">Loading scans...</p>
          ) : scans.length === 0 ? (
            <p className="text-sm text-slate-500">No scans yet</p>
          ) : (
            <div className="space-y-2 pb-1">
              {scans.map((scan: RedteamingScan) => (
                <div
                  key={scan._id}
                  className="rounded-md border border-slate-800 bg-slate-950/70 p-3 hover:border-emerald-500/60 hover:bg-slate-900/80 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-slate-50 truncate">
                          {scan.configName}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${statusBadgeClasses[scan.status]}`}
                        >
                          {scan.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 truncate">
                        ID: {scan._id}
                      </p>

                      {scan.progress && (
                        <div className="mt-2">
                          <div className="mb-1 flex justify-between text-[11px] text-slate-300">
                            <span>
                              {scan.progress.current}/{scan.progress.total}
                            </span>
                            <span>{scan.progress.percentage}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-1.5 rounded-full bg-emerald-500"
                              style={{
                                width: `${scan.progress.percentage}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}

                      {scan.metadata && (
                        <div className="mt-2 text-[11px] text-slate-300">
                          <span className="text-emerald-300">
                            ✓ {scan.metadata.passed}
                          </span>
                          <span className="ml-2 text-rose-300">
                            ✗ {scan.metadata.failed}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() =>
                          navigate(
                            `/mitreAtlas/atlasHome/automated-ai-red-teaming/scan-details?scanId=${scan._id}`,
                          )
                        }
                        className="h-7 w-7 border-slate-700 bg-slate-900 text-sky-300 hover:border-sky-500 hover:text-sky-200"
                      >
                        <i className="fa-solid fa-eye text-md" />
                      </Button>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => undefined}
                            className="h-7 w-7 border-slate-800 bg-slate-950 text-rose-300 hover:border-rose-500 hover:text-rose-200"
                          >
                            <i className="fa-solid fa-trash text-lg" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-slate-950 border border-slate-800 text-slate-100">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="flex items-center gap-2 text-sm">
                              <i className="fa-solid fa-triangle-exclamation text-rose-400" />
                              Delete scan?
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-xs text-slate-400">
                              This will permanently delete scan{" "}
                              <span className="font-mono text-slate-200">
                                {scan._id}
                              </span>
                              . This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-rose-600 hover:bg-rose-700 text-white"
                              onClick={() => onDeleteScan(scan._id)}
                            >
                              <i className="fa-solid fa-trash mr-2 text-md" />
                              Delete 
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </section>
    </div>
  );
};

export default Scans;

