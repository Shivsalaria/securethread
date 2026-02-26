// import React from 'react';
// import { RedteamingConfig } from '@/redux/types/Redteaming';
// import { ScrollArea } from '@/components/ui/scroll-area';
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

// interface ConfigurationsProps {
//   configs: RedteamingConfig[];
//   loadingConfigs: boolean;
//   activeConfigName: string | null;
//   onRefresh: () => void;
//   onSelect: (cfg: RedteamingConfig) => void;
//   onViewDetails: (name: string) => void;
//   onDelete: (name: string) => void;
// }

// const Configurations: React.FC<ConfigurationsProps> = ({
//   configs,
//   loadingConfigs,
//   activeConfigName,
//   onRefresh,
//   onSelect,
//   onViewDetails,
//   onDelete,
// }) => {
//   return (
//     <aside className="w-full rounded-md border border-slate-800  p-3  shadow-black/40 flex flex-col overflow-hidden">
//       <div className="mb-3 flex items-center justify-between gap-2">
//         <div>
//           <h2 className="text-base font-semibold tracking-wide text-slate-300 uppercase mb-1 flex items-center gap-2">
//             <i className="fa-solid fa-list-ul text-sky-400 text-base" />
//             Configurations
//           </h2>
//           <p className="text-base text-white">
//             Select a config to load into the form.
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={onRefresh}
//           className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-sky-300 hover:border-sky-500 hover:text-sky-200"
//         >
//           <i className="fa-solid fa-rotate-right text-base" />
//         </button>
//       </div>
//       <ScrollArea className="flex-1 pr-2">
//         <div className="space-y-2">
//           {loadingConfigs ? (
//             <div className="rounded-md border border-slate-700 bg-slate-900/60 px-3 py-3 text-base text-slate-400">
//               Loading configurations...
//             </div>
//           ) : configs.length === 0 ? (
//             <div className="rounded-md border border-dashed border-slate-700 bg-slate-900/60 px-3 py-3 text-base text-slate-400">
//               No configs yet. Fill the form on the right and click{' '}
//               <span className="font-semibold text-sky-300">Save Configuration</span>.
//             </div>
//           ) : (
//             configs.map((cfg: RedteamingConfig) => (
//               <button
//                 key={cfg.name}
//                 type="button"
//                 onClick={() => onSelect(cfg)}
//                 className={`w-full rounded-md border px-3 py-2 text-left transition text-base ${
//                   activeConfigName === cfg.name
//                     ? 'border-sky-500 bg-sky-600/20 text-sky-100 shadow-[0_0_0_1px_rgba(56,189,248,0.35)]'
//                     : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-sky-400/70 hover:bg-slate-900'
//                 }`}
//               >
//                 <div className="flex items-start justify-between gap-2">
//                   <div className="flex-1">
//                     <div className="font-semibold text-base truncate">{cfg.name}</div>
//                     {cfg.description && (
//                       <div className="mt-0.5 text-base text-slate-400 line-clamp-2">
//                         {cfg.description}
//                       </div>
//                     )}
//                     <div className="mt-1 flex flex-wrap gap-1.5 text-base">
//                       <span className="rounded bg-sky-500/10 px-2 py-0.5 text-sky-300 text-sm">
//                         {cfg.targetModelType}
//                       </span>
//                       {cfg.security && (
//                         <span className="rounded bg-rose-500/10 px-2 py-0.5 text-rose-200 text-base">
//                           {cfg.security}
//                         </span>
//                       )}
//                     </div>
//                   </div>
//                   <div className="flex flex-col items-end gap-1">
//                     <button
//                       type="button"
//                       onClick={(ev) => {
//                         ev.stopPropagation();
//                         onViewDetails(cfg.name);
//                       }}
//                       className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-sky-300 hover:border-sky-500 hover:text-sky-200"
//                     >
//                       <i className="fa-solid fa-eye text-base" />
//                     </button>

//                     <AlertDialog>
//                       <AlertDialogTrigger asChild>
//                         <button
//                           type="button"
//                           onClick={(ev) => {
//                             ev.stopPropagation();
//                           }}
//                           className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-800 bg-slate-950 text-rose-300 hover:border-rose-500 hover:text-rose-200"
//                         >
//                           <i className="fa-solid fa-trash text-base" />
//                         </button>
//                       </AlertDialogTrigger>
//                       <AlertDialogContent className="bg-slate-950 border border-slate-800 text-slate-100">
//                         <AlertDialogHeader>
//                           <AlertDialogTitle className="flex items-center gap-2 text-base">
//                             <i className="fa-solid fa-triangle-exclamation text-rose-400" />
//                             Delete configuration?
//                           </AlertDialogTitle>
//                           <AlertDialogDescription className="text-base text-slate-400">
//                             This will permanently delete{" "}
//                             <span className="font-semibold text-slate-200">
//                               {cfg.name}
//                             </span>{" "}
//                             and its settings. This action cannot be undone.
//                           </AlertDialogDescription>
//                         </AlertDialogHeader>
//                         <AlertDialogFooter>
//                           <AlertDialogCancel
//                             className="bg-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
//                           >Cancel</AlertDialogCancel>
//                           <AlertDialogAction
//                             className="bg-red-600 hover:bg-red-700 text-white"
//                             onClick={() => onDelete(cfg.name)}
//                           >
//                             <i className="fa-solid fa-trash mr-2 text-base" />
//                             Delete
//                           </AlertDialogAction>
//                         </AlertDialogFooter>
//                       </AlertDialogContent>
//                     </AlertDialog>
//                   </div>
//                 </div>
//               </button>
//             ))
//           )}
//         </div>
//       </ScrollArea>
//     </aside>
//   );
// };

// export default Configurations;



import React from 'react';
import { RedteamingConfig } from '@/redux/types/Redteaming';
import { ScrollArea } from '@/components/ui/scroll-area';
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

interface ConfigurationsProps {
  configs: RedteamingConfig[];
  loadingConfigs: boolean;
  activeConfigName: string | null;
  onRefresh: () => void;
  onSelect: (cfg: RedteamingConfig) => void;
  onViewDetails: (name: string) => void;
  onDelete: (name: string) => void;
}

const securityColors: Record<string, { bg: string; text: string; dot: string }> = {
  low:      { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  medium:   { bg: 'bg-amber-500/10',   text: 'text-amber-400',   dot: 'bg-amber-400'   },
  high:     { bg: 'bg-orange-500/10',  text: 'text-orange-400',  dot: 'bg-orange-400'  },
  critical: { bg: 'bg-red-500/10',     text: 'text-red-400',     dot: 'bg-red-400'     },
};

const Configurations: React.FC<ConfigurationsProps> = ({
  configs,
  loadingConfigs,
  activeConfigName,
  onRefresh,
  onSelect,
  onViewDetails,
  onDelete,
}) => {
  return (
    <aside className="flex flex-col rounded-md border border-[#21262d] bg-[#080c12] overflow-hidden h-full">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#21262d] bg-[#0d1117] px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <i className="fa-solid fa-list-ul text-cyan-400 text-xs" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-white">Saved Configs</h2>
            <p className="text-[10px] text-slate-200">
              {configs.length} configuration{configs.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#21262d] bg-[#0d1117] text-white hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
          title="Refresh"
        >
          <i className="fa-solid fa-rotate-right text-xs" />
        </button>
      </div>

      {/* List */}
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {loadingConfigs ? (
            <div className="flex flex-col gap-2">
              {[1,2,3].map(i => (
                <div key={i} className="h-20 rounded-md bg-[#0d1117] border border-[#21262d] animate-pulse" />
              ))}
            </div>
          ) : configs.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-md border border-dashed border-[#21262d] bg-[#0d1117]">
                <i className="fa-solid fa-folder-open text-slate-700 text-xl" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">No configs yet</p>
                <p className="text-xs text-slate-700 mt-0.5">Fill the form and save</p>
              </div>
            </div>
          ) : (
            configs.map((cfg: RedteamingConfig) => {
              const isActive = activeConfigName === cfg.name;
              const sec = cfg.security ? securityColors[cfg.security] : null;

              return (
                <button
                  key={cfg.name}
                  type="button"
                  onClick={() => onSelect(cfg)}
                  className={`group w-full rounded-md border p-3 text-left transition-all duration-200 ${
                    isActive
                      ? 'border-cyan-500/40 bg-cyan-500/8 shadow-[0_0_0_1px_rgba(6,182,212,0.2),0_4px_16px_rgba(6,182,212,0.1)]'
                      : 'border-[#21262d] bg-[#0d1117] hover:border-[#30363d] hover:bg-[#161b22]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 flex-shrink-0" />}
                        <span className="text-sm font-semibold text-white truncate">{cfg.name}</span>
                      </div>

                      {cfg.description && (
                        <p className="text-[11px] text-slate-200 line-clamp-1 mb-2">{cfg.description}</p>
                      )}

                      <div className="flex flex-wrap gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-md border border-cyan-500/20 bg-cyan-500/8 px-2 py-0.5 text-[10px] font-mono font-semibold text-cyan-400 uppercase tracking-wide">
                          {cfg.targetModelType}
                        </span>
                        {sec && (
                          <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide border ${sec.bg} ${sec.text} border-current/20`}>
                            <span className={`h-1 w-1 rounded-full ${sec.dot}`} />
                            {cfg.security}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={(ev) => { ev.stopPropagation(); onViewDetails(cfg.name); }}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#30363d] bg-[#161b22] text-white hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
                        title="View details"
                      >
                        <i className="fa-solid fa-eye text-[10px]" />
                      </button>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button
                            type="button"
                            onClick={(ev) => ev.stopPropagation()}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#30363d] bg-[#161b22] text-slate-200 hover:border-red-500/40 hover:text-red-400 transition-all"
                            title="Delete"
                          >
                            <i className="fa-solid fa-trash text-[10px]" />
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-[#161b22] border border-[#30363d] text-slate-100 rounded-md shadow-2xl">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="flex items-center gap-2 text-sm font-bold">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 border border-red-500/20">
                                <i className="fa-solid fa-triangle-exclamation text-red-400 text-xs" />
                              </div>
                              Delete Configuration
                            </AlertDialogTitle>
                            <AlertDialogDescription className="text-xs text-white leading-relaxed">
                              This will permanently delete{' '}
                              <span className="font-mono font-semibold text-slate-300">"{cfg.name}"</span>{' '}
                              and all associated settings. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="h-9 rounded-lg bg-[#21262d] border-[#30363d] text-slate-400 hover:bg-[#30363d] hover:text-white text-xs">
                              Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                              className="h-9 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-lg shadow-red-900/30"
                              onClick={() => onDelete(cfg.name)}
                            >
                              <i className="fa-solid fa-trash mr-1.5 text-[10px]" />
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </ScrollArea>
    </aside>
  );
};

export default Configurations;