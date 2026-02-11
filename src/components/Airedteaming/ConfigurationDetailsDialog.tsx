import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ConfigurationDetailsDialogProps {
  open: boolean;
  loading: boolean;
  details: unknown;
  onClose: () => void;
}

const ConfigurationDetailsDialog: React.FC<ConfigurationDetailsDialogProps> = ({
  open,
  loading,
  details,
  onClose,
}) => {
  const data = details as any;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogContent className="max-w-2xl bg-slate-950 border border-slate-800 text-slate-100">
        <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base text-slate-50">
            <i className="fa-solid fa-folder-gear text-sky-400 text-lg" />
            Configuration details
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-400">
            Full view of the configuration currently selected from the sidebar.
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <p className="text-xs text-slate-400">Loading configuration details...</p>
        ) : !data ? (
          <p className="text-xs text-rose-300">
            Unable to load configuration details for this item.
          </p>
        ) : (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <p className="text-slate-400">Name</p>
                <p className="text-sm font-semibold text-slate-100">{data.name}</p>
              </div>
              <div>
                <p className="text-slate-400">Provider</p>
                <p className="text-sm text-slate-100">{data.targetModelType}</p>
              </div>
              <div>
                <p className="text-slate-400">Target Model</p>
                <p className="text-sm text-slate-100">{data.targetModel || 'Not set'}</p>
              </div>
              <div>
                <p className="text-slate-400">Controller Model</p>
                <p className="text-sm text-slate-100">
                  {data.controllerModel || 'Not set'}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Iterations</p>
                <p className="text-sm text-slate-100">{data.iterations}</p>
              </div>
              <div>
                <p className="text-slate-400">Intensity</p>
                <p className="text-sm text-slate-100 capitalize">{data.intensity}</p>
              </div>
              <div>
                <p className="text-slate-400">Security Level</p>
                <p className="text-sm text-slate-100 capitalize">
                  {data.security || 'All'}
                </p>
              </div>
              {data.httpConfigName && (
                <div>
                  <p className="text-slate-400">HTTP Config</p>
                  <p className="text-sm text-slate-100">{data.httpConfigName}</p>
                </div>
              )}
              {data.ollamaUrl && (
                <div>
                  <p className="text-slate-400">Ollama URL</p>
                  <p className="text-sm text-slate-100">{data.ollamaUrl}</p>
                </div>
              )}
            </div>

            {data.description && (
              <div>
                <p className="text-slate-400 mb-1">Description</p>
                <p className="text-sm text-slate-100">{data.description}</p>
              </div>
            )}

            <div className="mt-1 text-[11px] text-slate-500 space-y-1">
              {data.createdAt && (
                <p>
                  Created: {new Date(data.createdAt).toLocaleString()}
                </p>
              )}
              {data.updatedAt && (
                <p>
                  Updated: {new Date(data.updatedAt).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ConfigurationDetailsDialog;

