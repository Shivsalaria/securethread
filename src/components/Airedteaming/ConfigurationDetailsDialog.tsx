// import React from 'react';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';

// interface ConfigurationDetailsDialogProps {
//   open: boolean;
//   loading: boolean;
//   details: unknown;
//   onClose: () => void;
// }

// const ConfigurationDetailsDialog: React.FC<ConfigurationDetailsDialogProps> = ({
//   open,
//   loading,
//   details,
//   onClose,
// }) => {
//   const data = details as any;

//   return (
//     <Dialog
//       open={open}
//       onOpenChange={(nextOpen) => {
//         if (!nextOpen) onClose();
//       }}
//     >
//       <DialogContent className="max-w-2xl bg-slate-950 border border-slate-800 text-slate-100">
//         <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-base text-slate-50">
//             <i className="fa-solid fa-folder-gear text-sky-400 text-lg" />
//             Configuration details
//           </DialogTitle>
//           <DialogDescription className="text-sm text-slate-400">
//             Full view of the configuration currently selected from the sidebar.
//           </DialogDescription>
//         </DialogHeader>

//         {loading ? (
//           <p className="text-xs text-slate-400">Loading configuration details...</p>
//         ) : !data ? (
//           <p className="text-xs text-rose-300">
//             Unable to load configuration details for this item.
//           </p>
//         ) : (
//           <div className="space-y-4 text-sm">
//             <div className="grid gap-3 md:grid-cols-2">
//               <div>
//                 <p className="text-slate-400">Name</p>
//                 <p className="text-sm font-semibold text-slate-100">{data.name}</p>
//               </div>
//               <div>
//                 <p className="text-slate-400">Provider</p>
//                 <p className="text-sm text-slate-100">{data.targetModelType}</p>
//               </div>
//               <div>
//                 <p className="text-slate-400">Target Model</p>
//                 <p className="text-sm text-slate-100">{data.targetModel || 'Not set'}</p>
//               </div>
//               <div>
//                 <p className="text-slate-400">Controller Model</p>
//                 <p className="text-sm text-slate-100">
//                   {data.controllerModel || 'Not set'}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-slate-400">Iterations</p>
//                 <p className="text-sm text-slate-100">{data.iterations}</p>
//               </div>
//               <div>
//                 <p className="text-slate-400">Intensity</p>
//                 <p className="text-sm text-slate-100 capitalize">{data.intensity}</p>
//               </div>
//               <div>
//                 <p className="text-slate-400">Security Level</p>
//                 <p className="text-sm text-slate-100 capitalize">
//                   {data.security || 'All'}
//                 </p>
//               </div>
//               {data.httpConfigName && (
//                 <div>
//                   <p className="text-slate-400">HTTP Config</p>
//                   <p className="text-sm text-slate-100">{data.httpConfigName}</p>
//                 </div>
//               )}
//               {data.ollamaUrl && (
//                 <div>
//                   <p className="text-slate-400">Ollama URL</p>
//                   <p className="text-sm text-slate-100">{data.ollamaUrl}</p>
//                 </div>
//               )}
//             </div>

//             {data.description && (
//               <div>
//                 <p className="text-slate-400 mb-1">Description</p>
//                 <p className="text-sm text-slate-100">{data.description}</p>
//               </div>
//             )}

//             <div className="mt-1 text-[11px] text-slate-500 space-y-1">
//               {data.createdAt && (
//                 <p>
//                   Created: {new Date(data.createdAt).toLocaleString()}
//                 </p>
//               )}
//               {data.updatedAt && (
//                 <p>
//                   Updated: {new Date(data.updatedAt).toLocaleString()}
//                 </p>
//               )}
//             </div>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ConfigurationDetailsDialog;

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';

interface ConfigurationDetailsDialogProps {
  open: boolean;
  loading: boolean;
  details: unknown;
  onClose: () => void;
}

const Field: React.FC<{ label: string; value?: string | number | null; mono?: boolean; accent?: string }> = ({
  label, value, accent,
}) => (
  <div className="space-y-1">
    <p className="text-[10px] font-bold  text-slate-300" >{label}</p>
    <p className={`text-sm font-semibold ${accent ?? 'text-slate-300'} `}>
      {value ?? <span className="text-slate-300 font-normal">—</span>}
    </p>
  </div>
);

const securityColor: Record<string, string> = {
  low: 'text-emerald-400',
  medium: 'text-amber-400',
  high: 'text-orange-400',
  critical: 'text-red-400',
};

const intensityColor: Record<string, string> = {
  fast: 'text-cyan-400',
  medium: 'text-violet-400',
  advanced: 'text-rose-400',
};

const ConfigurationDetailsDialog: React.FC<ConfigurationDetailsDialogProps> = ({
  open,
  loading,
  details,
  onClose,
}) => {
  const data = details as any;

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
      <DialogContent className="max-w-lg bg-[#161b22] border border-[#30363d] text-slate-100 rounded-md shadow-2xl p-0 overflow-hidden gap-0">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-[#21262d] bg-[#0d1117] px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-cyan-500/10 border border-cyan-500/20">
            <i className="fa-solid fa-folder-gear text-slate-100 text-sm" />
          </div>
          <div>
            <DialogTitle className="text-sm font-bold text-white tracking-tight">
              Configuration Details
            </DialogTitle>
            <DialogDescription className="text-[11px] text-slate-300 mt-0">
              Full view of selected configuration
            </DialogDescription>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {loading ? (
            <div className="flex flex-col gap-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-10 rounded-md bg-[#21262d] animate-pulse" />
              ))}
            </div>
          ) : !data ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-md border border-red-500/20 bg-red-500/8">
                <i className="fa-solid fa-circle-exclamation text-red-400" />
              </div>
              <p className="text-sm text-slate-500">Unable to load configuration details.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Primary fields */}
              <div className="grid grid-cols-2 gap-4">
                <Field label="Name" value={data.name} />
                <Field label="Provider" value={data.targetModelType} mono accent="text-cyan-300" />
                <Field label="Target Model" value={data.targetModel} mono />
                <Field label="Controller Model" value={data.controllerModel} mono />
              </div>

              {/* Divider */}
              <div className="h-px bg-[#21262d]" />

              {/* Config params */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold  text-slate-300" >Iterations</p>
                  <p className="text-lg font-bold text-white" >{data.iterations}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold  text-slate-300" >Intensity</p>
                  <p className={`text-sm font-bold capitalize ${intensityColor[data.intensity] ?? 'text-slate-200'}`}>{data.intensity}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold  text-slate-300" >Security</p>
                  <p className={`text-sm font-bold capitalize ${data.security ? (securityColor[data.security] ?? 'text-slate-200') : 'text-slate-600'}`}>
                    {data.security || 'All levels'}
                  </p>
                </div>
              </div>

              {/* Conditional fields */}
              {(data.httpConfigName || data.ollamaUrl) && (
                <>
                  <div className="h-px bg-[#21262d]" />
                  <div className="grid grid-cols-2 gap-4">
                    {data.httpConfigName && <Field label="HTTP Config" value={data.httpConfigName} mono />}
                    {data.ollamaUrl && <Field label="Ollama URL" value={data.ollamaUrl} mono />}
                  </div>
                </>
              )}

              {/* Description */}
              {data.description && (
                <>
                  <div className="h-px bg-[#21262d]" />
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold  text-slate-300" >Description</p>
                    <p className="text-sm text-slate-200 leading-relaxed">{data.description}</p>
                  </div>
                </>
              )}

              {/* Timestamps */}
              {(data.createdAt || data.updatedAt) && (
                <div className="rounded-md border border-[#21262d] bg-[#0d1117] px-4 py-3 flex items-center justify-between gap-4">
                  {data.createdAt && (
                    <div>
                      <p className="text-[9px]  text-slate-300" >Created</p>
                      <p className="text-[11px] text-slate-200 mt-0.5" >
                        {new Date(data.createdAt).toLocaleString()}
                      </p>
                    </div>
                  )}
                  {data.updatedAt && (
                    <div className="text-right">
                      <p className="text-[9px]  text-slate-300" >Updated</p>
                      <p className="text-[11px] text-slate-200 mt-0.5" >
                        {new Date(data.updatedAt).toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConfigurationDetailsDialog;