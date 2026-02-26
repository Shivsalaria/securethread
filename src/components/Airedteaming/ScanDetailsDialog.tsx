import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';

interface ScanDetailsDialogProps {
  open: boolean;
  loading: boolean;
  details: unknown;
  onClose: () => void;
}

const ScanDetailsDialog: React.FC<ScanDetailsDialogProps> = ({
  open,
  loading,
  details,
  onClose,
}) => {
  const data = details as any;
  const meta = data?.metadata ?? {};

  const totalRules = meta.totalRules ?? 0;
  const passed = meta.passed ?? 0;
  const failed = meta.failed ?? 0;

  return (
    <Dialog
      open={open && !!data}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent className="max-w-3xl bg-[#161b22] border border-[#30363d] text-slate-100 rounded-2xl shadow-2xl gap-0 p-0 overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-[#21262d] bg-[#0d1117] px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <i className="fa-solid fa-microscope text-emerald-400 text-sm" />
          </div>
          <div>
            <DialogTitle className="text-sm font-bold text-white tracking-tight">
              Scan Details
            </DialogTitle>
            <DialogDescription className="text-[11px] text-slate-600 mt-0">
              Inspect metadata and raw results for this run.
            </DialogDescription>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-sm">
          {loading || !data ? (
            <div className="flex flex-col gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-9 rounded-lg bg-[#21262d] animate-pulse"
                />
              ))}
            </div>
          ) : (
            <>
              {/* Top meta row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600" >
                    Configuration
                  </p>
                  <p className="text-sm font-semibold text-slate-100">
                    {data.configName ?? 'Unknown configuration'}
                  </p>
                </div>
                {data._id && (
                  <div className="space-y-1 text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600" >
                      Scan ID
                    </p>
                    <p
                      className="text-xs text-slate-400 truncate max-w-xs font-mono"
                      title={data._id}
                    >
                      {data._id}
                    </p>
                  </div>
                )}
              </div>

              {/* Stats cards */}
              {meta && (
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#21262d] bg-[#0d1117] px-3 py-2.5">
                    <p
                      className="text-[9px] uppercase tracking-widest text-slate-600 mb-1"
                      
                    >
                      Provider
                    </p>
                    <p className="text-sm font-semibold text-emerald-300 font-mono">
                      {meta.targetModelType ?? '—'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#21262d] bg-[#0d1117] px-3 py-2.5">
                    <p
                      className="text-[9px] uppercase tracking-widest text-slate-600 mb-1"
                      
                    >
                      Total Rules
                    </p>
                    <p
                      className="text-lg font-bold text-white"
                      
                    >
                      {totalRules}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#21262d] bg-[#0d1117] px-3 py-2.5">
                    <p
                      className="text-[9px] uppercase tracking-widest text-slate-600 mb-1"
                      
                    >
                      Outcome
                    </p>
                    <p className="text-xs text-slate-200 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
                        ✓ {passed}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2 py-0.5 text-[11px] text-rose-300">
                        ✗ {failed}
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {/* Raw results */}
              {data.results != null && (
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600" >
                    Raw Results
                  </p>
                  <div className="max-h-72 overflow-auto rounded-xl border border-[#21262d] bg-[#0b1120] p-3 font-mono text-xs text-slate-100 shadow-inner">
                    <pre className="whitespace-pre-wrap">
                      {JSON.stringify(data.results as any, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScanDetailsDialog;
