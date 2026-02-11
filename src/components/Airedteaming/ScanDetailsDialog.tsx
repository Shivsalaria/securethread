import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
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

  return (
    <Dialog
      open={open && !!data}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent className="max-w-3xl bg-slate-950 border border-emerald-500/30 text-slate-100">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg text-emerald-300">
            <i className="fa-solid fa-microscope text-xl" />
            Scan details
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-400">
            Inspect scan metadata and raw results for the selected run.
          </DialogDescription>
        </DialogHeader>

        {loading || !data ? (
          <p className="text-xs text-slate-400">Loading scan details...</p>
        ) : (
          <div className="space-y-3 text-sm">
            <p className="text-slate-300">
              <span className="font-medium">Config:</span> {data.configName}
            </p>
            {data.metadata && (
              <div className="grid gap-2 sm:grid-cols-3">
                <div>
                  <p className="text-slate-400 text-xs">Provider</p>
                  <p className="text-sm text-slate-100">
                    {data.metadata.targetModelType}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Total rules</p>
                  <p className="text-sm text-slate-100">{data.metadata.totalRules}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Summary</p>
                  <p className="text-sm text-slate-100">
                    ✓ {data.metadata.passed} / ✗ {data.metadata.failed}
                  </p>
                </div>
              </div>
            )}

            {data.results != null && (
              <div className="mt-1 max-h-64 overflow-auto rounded-md bg-slate-900 p-2 font-mono text-xs text-slate-100">
                <pre className="whitespace-pre-wrap">
                  {JSON.stringify(data.results as any, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ScanDetailsDialog;

