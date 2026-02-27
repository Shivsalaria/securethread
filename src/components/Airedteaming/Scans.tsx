// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Label } from '@/components/ui/label';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Button } from '@/components/ui/button';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from '@/components/ui/alert-dialog';
// import {
//   RedteamingConfig,
//   RedteamingScan,
//   RedteamingScanStatus,
// } from '@/redux/types/Redteaming';

// const statusBadgeClasses: Record<RedteamingScanStatus, string> = {
//   queued: 'bg-amber-500/15 text-amber-300 border border-amber-500/40',
//   running: 'bg-sky-500/15 text-sky-300 border border-sky-500/40',
//   completed: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40',
//   failed: 'bg-rose-500/15 text-rose-300 border border-rose-500/40',
// };

// interface ScansProps {
//   configs: RedteamingConfig[];
//   scans: RedteamingScan[];
//   scanFilterConfig: string;
//   scanConfigSelect: string;
//   startingScan: boolean;
//   loadingScans: boolean;
//   onChangeFilter: (value: string) => void;
//   onRefresh: () => void;
//   onChangeScanConfigSelect: (value: string) => void;
//   onStartScan: (e: React.FormEvent) => void;
//   onDeleteScan: (id: string) => void;
// }

// const Scans: React.FC<ScansProps> = ({
//   configs,
//   scans,
//   scanFilterConfig,
//   scanConfigSelect,
//   startingScan,
//   loadingScans,
//   onChangeFilter,
//   onRefresh,
//   onChangeScanConfigSelect,
//   onStartScan,
//   onDeleteScan,
// }) => {
//   const navigate = useNavigate();

//   return (
//     <div className="grid gap-4 md:grid-cols-2">
//       {/* Left: start new scan card */}
//       <section className="rounded-md border border-slate-800 bg-slate-900/70 p-4 text-sm space-y-3">
//         <h2 className="text-base font-semibold text-emerald-300 flex items-center gap-2">
//           <i className="fa-solid fa-play text-emerald-400" />
//           Start New Scan
//         </h2>

//         <form onSubmit={onStartScan} className="space-y-3">
//           <div>
//             <Label className="block text-base font-medium text-slate-300 mb-1">
//               Select Configuration *
//             </Label>
//             <Select
//               value={scanConfigSelect || undefined}
//               onValueChange={(value) => onChangeScanConfigSelect(value)}
//             >
//               <SelectTrigger className="w-full bg-slate-950 border-slate-700 text-base text-slate-100">
//                 <SelectValue placeholder="-- Select Config --" />
//               </SelectTrigger>
//               <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
//                 {configs.map((c: RedteamingConfig) => (
//                   <SelectItem key={c.name} value={c.name}>
//                     {c.name}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           <Button
//             type="submit"
//             disabled={startingScan}
//             className="w-full rounded-md bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2 text-base font-semibold text-white shadow-md shadow-emerald-900/60 hover:-translate-y-0.5 hover:shadow-emerald-700/80 transition disabled:opacity-60 disabled:cursor-not-allowed"
//           >
//             {startingScan ? <span className="text-base">Starting...</span> : <span className="text-base">Start Scan</span>}
//           </Button>
//         </form>
//       </section>

//       {/* Right: recent scans card */}
//       <section className="rounded-md border border-slate-800 bg-slate-900/80 p-4 text-sm flex flex-col h-[65vh]">
//         <div className="flex items-center justify-between gap-2 mb-3">
//           <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
//             <i className="fa-solid fa-microscope text-emerald-400" />
//             Recent Scans
//           </h2>
//           <Button
//             type="button"
//             onClick={onRefresh}
//             variant="outline"
//             size="icon"
//             className="h-10 w-10 border-slate-700 bg-slate-900 text-emerald-300 hover:border-emerald-500 hover:text-emerald-100"
//           >
//             <i className="fa-solid fa-rotate-right text-sm" />
//           </Button>
//         </div>

//         <div className="mb-3">
//           <Label className="block text-base font-medium text-slate-300 mb-1">
//             Filter by configuration
//           </Label>
//           <Select
//             value={scanFilterConfig || 'all'}
//             onValueChange={(value) => onChangeFilter(value === 'all' ? '' : value)}
//           >
//             <SelectTrigger className="w-full h-10 bg-slate-950 border-slate-700 text-base text-slate-100">
//               <SelectValue placeholder="All configurations" />
//             </SelectTrigger>
//             <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
//               <SelectItem value="all">All Configurations</SelectItem>
//               {configs.map((c: RedteamingConfig) => (
//                 <SelectItem key={c.name} value={c.name}>
//                   {c.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>

//         <ScrollArea className="flex-1 pr-2">
//           {loadingScans ? (
//             <p className="text-base text-slate-400">Loading scans...</p>
//           ) : scans.length === 0 ? (
//             <p className="text-base text-slate-500">No scans yet</p>
//           ) : (
//             <div className="space-y-2 pb-1">
//               {scans.map((scan: RedteamingScan) => (
//                 <div
//                   key={scan._id}
//                   className="rounded-md border border-slate-800 bg-slate-950/70 p-3 hover:border-emerald-500/60 hover:bg-slate-900/80 transition"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex-1 min-w-0">
//                       <div className="flex items-center gap-2">
//                         <h3 className="text-base font-semibold text-slate-50 truncate">
//                           {scan.configName}
//                         </h3>
//                         <span
//                           className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${statusBadgeClasses[scan.status]}`}
//                         >
//                           {scan.status}
//                         </span>
//                       </div>
//                       <p className="mt-0.5 text-base text-slate-500 truncate">
//                         ID: {scan._id}
//                       </p>

//                       {scan.progress && (
//                         <div className="mt-2">
//                           <div className="mb-1 flex justify-between text-base text-slate-300">
//                             <span>
//                               {scan.progress.current}/{scan.progress.total}
//                             </span>
//                             <span>{scan.progress.percentage}%</span>
//                           </div>
//                           <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
//                             <div
//                               className="h-1.5 rounded-full bg-emerald-500"
//                               style={{
//                                 width: `${scan.progress.percentage}%`,
//                               }}
//                             />
//                           </div>
//                         </div>
//                       )}

//                       {scan.metadata && (
//                         <div className="mt-2 text-base text-slate-300">
//                           <span className="text-emerald-300">
//                             ✓ {scan.metadata.passed}
//                           </span>
//                           <span className="ml-2 text-rose-300">
//                             ✗ {scan.metadata.failed}
//                           </span>
//                         </div>
//                       )}
//                     </div>
//                     <div className="flex flex-col items-end gap-1.5 shrink-0">
//                       <Button
//                         type="button"
//                         variant="outline"
//                         size="icon"
//                         onClick={() =>
//                           navigate(
//                             `/mitreAtlas/atlasHome/ai-red-teaming/scan-details?scanId=${scan._id}`,
//                           )
//                         }
//                         className="h-10 w-10 border-slate-700 bg-slate-900 text-sky-300 "
//                       >
//                         <i className="fa-solid fa-eye text-base" />
//                       </Button>
//                       <AlertDialog>
//                         <AlertDialogTrigger asChild>
//                           <Button
//                             type="button"
//                             variant="outline"
//                             size="icon"
//                             onClick={() => undefined}
//                             className="h-10 w-10 border-slate-800 bg-slate-950 text-rose-300"
//                           >
//                             <i className="fa-solid fa-trash text-base" />
//                           </Button>
//                         </AlertDialogTrigger>
//                         <AlertDialogContent className="bg-slate-950 border border-slate-800 text-slate-100">
//                           <AlertDialogHeader>
//                             <AlertDialogTitle className="flex items-center gap-2 text-base">
//                               <i className="fa-solid fa-triangle-exclamation text-rose-400" />
//                               Delete scan?
//                             </AlertDialogTitle>
//                             <AlertDialogDescription className="text-base text-slate-400">
//                               This will permanently delete scan{" "}
//                               <span className="font-mono text-slate-200 text-base">
//                                 {scan._id}
//                               </span>
//                               . This action cannot be undone.
//                             </AlertDialogDescription>
//                           </AlertDialogHeader>
//                           <AlertDialogFooter>
//                             <AlertDialogCancel className="bg-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">Cancel</AlertDialogCancel>
//                             <AlertDialogAction
//                               className="bg-red-600 hover:bg-red-700 text-white"
//                               onClick={() => onDeleteScan(scan._id)}
//                             >
//                               <i className="fa-solid fa-trash mr-2 text-md" />
//                               Delete 
//                             </AlertDialogAction>
//                           </AlertDialogFooter>
//                         </AlertDialogContent>
//                       </AlertDialog>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </ScrollArea>
//       </section>
//     </div>
//   );
// };

// export default Scans;

import React from 'react';
import { useNavigate } from 'react-router-dom';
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

const statusConfig: Record<RedteamingScanStatus, { label: string; dot: string; badge: string; icon: string }> = {
  queued:    { label: 'Queued',    dot: 'bg-amber-400',   badge: 'border-amber-500/20 bg-amber-500/8 text-amber-300',   icon: 'fa-clock' },
  running:   { label: 'Running',   dot: 'bg-cyan-400 animate-pulse', badge: 'border-cyan-500/20 bg-cyan-500/8 text-cyan-300',     icon: 'fa-spinner fa-spin' },
  completed: { label: 'Completed', dot: 'bg-emerald-400', badge: 'border-emerald-500/20 bg-emerald-500/8 text-emerald-300', icon: 'fa-check' }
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

  const runningCount = scans.filter(s => s.status === 'running').length;
  const completedCount = scans.filter(s => s.status === 'completed').length;

  return (
    <div className="grid gap-5 lg:grid-cols-[460px_1fr]">
      {/* ── Left: Launch Panel ──────────────────────────────── */}
      <div className="flex flex-col gap-4">
        {/* Launch card */}
        <div className="rounded-md border border-[#21262d] bg-[#080c12] overflow-hidden">
          <div className="border-b border-[#21262d] bg-[#0d1117] px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <i className="fa-solid fa-play text-emerald-400 text-xs" />
              </div>
              <h2 className="text-sm font-bold tracking-tight text-white">Launch Scan</h2>
            </div>
          </div>

          <form onSubmit={onStartScan} className="p-5 space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-200" >
                Select Configuration <span className="text-red-400">*</span>
              </label>
              <Select value={scanConfigSelect || undefined} onValueChange={onChangeScanConfigSelect}>
                <SelectTrigger className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-sm">
                  <SelectValue placeholder="Choose a config..." />
                </SelectTrigger>
                <SelectContent className="bg-[#161b22] border-[#30363d] text-slate-200 rounded-xl">
                  {configs.map((c: RedteamingConfig) => (
                    <SelectItem key={c.name} value={c.name} className="focus:bg-emerald-500/10 focus:text-emerald-300 text-sm">
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              disabled={startingScan || !scanConfigSelect}
              className="w-full h-11 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-900/40 transition-all hover:shadow-emerald-700/50 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {startingScan ? (
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-spinner fa-spin text-xs" />
                  Initializing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-bolt text-xs" />
                  Start Scan
                </span>
              )}
            </Button>
          </form>
        </div>

        {/* Stats card */}
        <div className="rounded-md border border-[#21262d] bg-[#080c12] p-4 grid grid-cols-2 gap-3">
          <div className="text-center">
            <p className="text-lg font-bold text-cyan-400" >{runningCount}</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-200">Running</p>
          </div>
          <div className="text-center border-l border-[#21262d]">
            <p className="text-lg font-bold text-emerald-200" >{completedCount}</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-200">Done</p>
          </div>
        </div>
      </div>

      {/* ── Right: Scans List ────────────────────────────────── */}
      <div className="rounded-md border border-[#21262d] bg-[#080c12] overflow-hidden flex flex-col" style={{ minHeight: '60vh' }}>
        <div className="flex items-center justify-between gap-3 border-b border-[#21262d] bg-[#0d1117] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <i className="fa-solid fa-microscope text-emerald-400 text-xs" />
            </div>
            <h2 className="text-sm font-bold tracking-tight text-white">Recent Scans</h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter */}
            <Select value={scanFilterConfig || 'all'} onValueChange={(v) => onChangeFilter(v === 'all' ? '' : v)}>
              <SelectTrigger className="h-8 w-44 bg-[#0d1117] border-[#30363d] text-slate-400 rounded-lg text-xs focus:border-emerald-500/40">
                <SelectValue placeholder="All configs" />
              </SelectTrigger>
              <SelectContent className="bg-[#161b22] border-[#30363d] text-slate-200 rounded-xl">
                <SelectItem value="all" className="text-xs focus:bg-emerald-500/10">All Configurations</SelectItem>
                {configs.map((c: RedteamingConfig) => (
                  <SelectItem key={c.name} value={c.name} className="text-xs focus:bg-emerald-500/10">{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <button
              type="button"
              onClick={onRefresh}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#21262d] bg-[#0d1117] text-slate-500 hover:border-emerald-500/40 hover:text-emerald-400 transition-all"
            >
              <i className="fa-solid fa-rotate-right text-xs" />
            </button>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-2">
            {loadingScans ? (
              <div className="flex flex-col gap-2">
                {[1,2,3].map(i => (
                  <div key={i} className="h-24 rounded-md bg-[#0d1117] border border-[#21262d] animate-pulse" />
                ))}
              </div>
            ) : scans.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-[#21262d]">
                  <i className="fa-solid fa-radar text-slate-700 text-xl" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">No scans yet</p>
                  <p className="text-xs text-slate-700 mt-0.5">Launch your first scan →</p>
                </div>
              </div>
            ) : (
              scans.map((scan: RedteamingScan) => {
                const st = statusConfig[scan.status];
                return (
                  <div
                    key={scan._id}
                    className="group rounded-md border border-[#21262d] bg-[#0d1117] p-4 hover:border-emerald-500/20 hover:bg-[#161b22] transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        {/* Name + status */}
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="text-sm font-bold text-white truncate">{scan.configName}</span>
                          <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest ${st.badge}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                            {st.label}
                          </span>
                        </div>

                        {/* ID */}
                        <p className="text-[10px] text-slate-200 truncate mb-2" >
                          {scan._id}
                        </p>

                        {/* Progress bar */}
                        {scan.progress && (
                          <div className="mb-2">
                            <div className="flex justify-between text-[10px] text-slate-200 mb-1" >
                              <span>{scan.progress.current}/{scan.progress.total} tests</span>
                              <span>{scan.progress.percentage}%</span>
                            </div>
                            <div className="h-1 w-full overflow-hidden rounded-full bg-[#21262d]">
                              <div
                                className="h-1 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
                                style={{ width: `${scan.progress.percentage}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Results summary */}
                        {scan.metadata && (
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400" >
                              <i className="fa-solid fa-check text-[9px]" />
                              {scan.metadata.passed} passed
                            </span>
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-red-400" >
                              <i className="fa-solid fa-xmark text-[9px]" />
                              {scan.metadata.failed} failed
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => navigate(`/mitreAtlas/atlasHome/ai-red-teaming/scan-details?scanId=${scan._id}`)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#30363d] bg-[#161b22] text-slate-500 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
                          title="View scan details"
                        >
                          <i className="fa-solid fa-eye text-[10px]" />
                        </button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <button
                              type="button"
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#30363d] bg-[#161b22] text-slate-600 hover:border-red-500/40 hover:text-red-400 transition-all"
                              title="Delete scan"
                            >
                              <i className="fa-solid fa-trash text-[10px]" />
                            </button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-[#161b22] border border-[#30363d] text-slate-100 rounded-2xl">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="flex items-center gap-2 text-sm font-bold">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20">
                                  <i className="fa-solid fa-triangle-exclamation text-red-400 text-xs" />
                                </div>
                                Delete Scan
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-xs text-slate-500 leading-relaxed">
                                Permanently delete scan{' '}
                                <span className="font-mono font-semibold text-slate-300">{scan._id}</span>?
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="h-9 rounded-lg bg-[#21262d] border-[#30363d] text-slate-400 hover:bg-[#30363d] text-xs">Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                className="h-9 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold"
                                onClick={() => onDeleteScan(scan._id)}
                              >
                                <i className="fa-solid fa-trash mr-1.5 text-[10px]" />
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default Scans;