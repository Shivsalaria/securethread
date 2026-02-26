// import React from 'react';
// import { Label } from '@/components/ui/label';
// import { Input } from '@/components/ui/input';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Button } from '@/components/ui/button';
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent as AlertContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from '@/components/ui/alert-dialog';
// import { RedteamingHttpConfig } from '@/redux/types/Redteaming';

// interface HttpConfigurationProps {
//   httpConfigName: string;
//   httpConfigDescription: string;
//   httpConfigYaml: string;
//   httpConfigs: RedteamingHttpConfig[];
//   loadingHttpConfigs: boolean;
//   onChangeName: (value: string) => void;
//   onChangeDescription: (value: string) => void;
//   onChangeYaml: (value: string) => void;
//   onSubmit: (e: React.FormEvent) => void;
//   onRefresh: () => void;
//   onDelete: (name: string) => void;
// }

// const HttpConfiguration: React.FC<HttpConfigurationProps> = ({
//   httpConfigName,
//   httpConfigDescription,
//   httpConfigYaml,
//   httpConfigs,
//   loadingHttpConfigs,
//   onChangeName,
//   onChangeDescription,
//   onChangeYaml,
//   onSubmit,
//   onRefresh,
//   onDelete,
// }) => {
//   return (
//     <div className="space-y-3">
//       <div className="grid gap-4 lg:grid-cols-[minmax(0,3.5fr)_minmax(0,2.5fr)] md:grid-cols-2 items-start">
//         {/* Left: HTTP config form (60%) */}
//         <section>
//           <div className="space-y-3 rounded-md border border-slate-800 bg-slate-900/70 p-3 text-sm">
//             <div className="flex items-center justify-between">
//               <h2 className="text-base font-semibold text-sky-300">HTTP Configurations</h2>
//               <Button
//                 type="button"
//                 onClick={onRefresh}
//                 variant="outline"
//                 size="icon"
//                 className="h-10 w-10 border-slate-700 bg-slate-900 text-sky-300 hover:border-sky-500 hover:text-sky-200"
//               >
//                 <i className="fa-solid fa-rotate-right text-sm" />
//               </Button>
//             </div>

//             <form onSubmit={onSubmit} className="space-y-2">
//               <div className="grid gap-3 md:grid-cols-2">
//                 <div>
//                   <Label className="block text-base font-medium text-slate-300 mb-1">
//                     Config Name *
//                   </Label>
//                   <Input
//                     required
//                     value={httpConfigName}
//                     onChange={(e) => onChangeName(e.target.value)}
//                     className="bg-slate-900 border-slate-700 text-slate-100"
//                   />
//                 </div>
//                 <div>
//                   <Label className="block text-base font-medium text-slate-300 mb-1">
//                     Description
//                   </Label>
//                   <Input
//                     value={httpConfigDescription}
//                     onChange={(e) => onChangeDescription(e.target.value)}
//                     className="bg-slate-900 border-slate-700 text-slate-100"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <Label className="block text-base font-medium text-slate-300 mb-1">
//                   YAML Content *
//                 </Label>
//                 <textarea
//                   required
//                   value={httpConfigYaml}
//                   onChange={(e) => onChangeYaml(e.target.value)}
//                   rows={16}
//                   className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-mono text-slate-100"
//                   placeholder={`name: My API
// method: POST
// url: https://api.example.com/chat
// headers:
//   Content-Type: application/json
//   Authorization: Bearer YOUR_API_KEY (As application support)
// json:
//   prompt: "{PAYLOAD_POSITION}"
// answer_focus_hint: '"response": "{ANSWER_POSITION}"'
// timeout: 30000
// verify_ssl: true`}
//                 />
//               </div>
//               <Button
//                 type="submit"
//                 className="mt-1 w-full bg-gradient-to-r from-sky-500 to-sky-600 px-4 py-2 text-base font-semibold text-white shadow-md shadow-sky-900/60 hover:-translate-y-0.5 hover:shadow-sky-700/80 transition"
//               >
//                 <i className="fa-solid fa-floppy-disk mr-2 text-base" />
//                 Save HTTP Config
//               </Button>
//             </form>
//           </div>
//         </section>

//         {/* Right: HTTP configuration list (40%) */}
//         <section>
//           <div className="space-y-2 rounded-md border border-slate-800 bg-slate-950/70 p-3 text-base">
//             <div className="flex items-center justify-between">
//               <h2 className="flex items-center gap-2 text-base font-semibold text-slate-100">
//                 <i className="fa-solid fa-list text-sky-400" />
//                 HTTP Configuration list
//               </h2>
//             </div>

//             <ScrollArea className="mt-2 max-h-80 pr-2">
//               {loadingHttpConfigs ? (
//                 <p className="text-base text-slate-400">Loading HTTP configurations...</p>
//               ) : httpConfigs.length === 0 ? (
//                 <p className="text-base text-white">No HTTP configurations yet</p>
//               ) : (
//                 <div className="space-y-2">
//                   {httpConfigs.map((config: RedteamingHttpConfig) => (
//                     <div
//                       key={config.name}
//                       className="rounded-md border border-slate-800 bg-slate-950/70 p-3 hover:border-sky-500/60 hover:bg-slate-900/80 transition"
//                     >
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="flex-1">
//                           <h3 className="text-base font-semibold text-slate-50 truncate">
//                             {config.name}
//                           </h3>
//                           <p className="mt-0.5 text-base text-slate-400 truncate">
//                             {config.description || 'No description'}
//                           </p>
//                           <div className="mt-1 flex flex-wrap gap-1.5 text-base text-slate-300">
//                             <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-200 text-sm">
//                               {config.config.method}
//                             </span>
//                             <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300 max-w-[260px] truncate text-sm">
//                               {config.config.url}
//                             </span>
//                           </div>
//                         </div>
//                         <AlertDialog>
//                           <AlertDialogTrigger asChild>
//                             <Button
//                               type="button"
//                               variant="outline"
//                               size="icon"
//                               onClick={() => undefined}
//                               className="h-10 w-10 border-slate-800 bg-slate-950 text-rose-300 h"
//                             >
//                               <i className="fa-solid fa-trash text-lg" />
//                             </Button>
//                           </AlertDialogTrigger>
//                           <AlertContent className="bg-slate-950 border border-slate-800 text-slate-100">
//                             <AlertDialogHeader>
//                               <AlertDialogTitle className="flex items-center gap-2 text-sm">
//                                 <i className="fa-solid fa-triangle-exclamation text-rose-400" />
//                                 Delete HTTP configuration?
//                               </AlertDialogTitle>
//                               <AlertDialogDescription className="text-sm text-slate-400">
//                                 This will permanently delete{" "}
//                                 <span className="font-semibold text-slate-200">
//                                   {config.name}
//                                 </span>
//                                 . This action cannot be undone.
//                               </AlertDialogDescription>
//                             </AlertDialogHeader>
//                             <AlertDialogFooter>
//                               <AlertDialogCancel className="bg-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">Cancel</AlertDialogCancel>
//                               <AlertDialogAction
//                                 className="bg-red-600 hover:bg-red-700 text-white"
//                                 onClick={() => onDelete(config.name)}
//                               >
//                                 <i className="fa-solid fa-trash mr-2 text-xs" />
//                                 Delete
//                               </AlertDialogAction>
//                             </AlertDialogFooter>
//                           </AlertContent>
//                         </AlertDialog>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </ScrollArea>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default HttpConfiguration;

import React from 'react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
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
import { RedteamingHttpConfig } from '@/redux/types/Redteaming';
import { toast } from '@/components/ui/use-toast';

interface HttpConfigurationProps {
  httpConfigName: string;
  httpConfigDescription: string;
  httpConfigYaml: string;
  httpConfigs: RedteamingHttpConfig[];
  loadingHttpConfigs: boolean;
  onChangeName: (value: string) => void;
  onChangeDescription: (value: string) => void;
  onChangeYaml: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onRefresh: () => void;
  onDelete: (name: string) => void;
}

const YAML_PLACEHOLDER = `name: My Custom API
method: POST
url: https://api.example.com/chat
headers:
  Content-Type: application/json
  Authorization: Bearer {API_KEY}
json:
  model: "{MODEL}"
  messages:
    - role: user
      content: "{PAYLOAD_POSITION}"
answer_focus_hint: '"message": "{ANSWER_POSITION}"'
timeout: 30000
verify_ssl: true`;

const HttpConfiguration: React.FC<HttpConfigurationProps> = ({
  httpConfigName,
  httpConfigDescription,
  httpConfigYaml,
  httpConfigs,
  loadingHttpConfigs,
  onChangeName,
  onChangeDescription,
  onChangeYaml,
  onSubmit,
  onRefresh,
  onDelete,
}) => {
  const lineCount = httpConfigYaml.split('\n').length;
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleYamlFile = (file: File | undefined) => {
    if (!file) return;
    const name = file.name.toLowerCase();
    if (!name.endsWith('.yml')) {
      toast({
        title: 'Invalid file type',
        description: 'Please upload a .yml file only.',
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeYaml(reader.result);
        toast({
          title: 'YAML loaded',
          description: `Configuration loaded from ${file.name}.`,
        });
      }
    };
    reader.readAsText(file);
  };

  const handleYamlInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    handleYamlFile(file);
    // allow re-upload of same file
    event.target.value = '';
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    handleYamlFile(file);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_460px]">
      {/* ── Left: Form ──────────────────────────────────────── */}
      <div className="rounded-md border border-[#21262d] bg-[#080c12] overflow-hidden">
        <div className="flex items-center gap-3 border-b border-[#21262d] bg-[#0d1117] px-5 py-3.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/20">
            <i className="fa-solid fa-network-wired text-violet-400 text-xs" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-white">HTTP Configuration</h2>
            <p className="text-[10px] text-slate-200" >Custom endpoint definition</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="p-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white" >
                Config Name <span className="text-red-400">*</span>
              </label>
              <Input
                required
                value={httpConfigName}
                onChange={(e) => onChangeName(e.target.value)}
                placeholder="e.g., my-api-endpoint"
                className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg placeholder:text-slate-600 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/20 transition-all text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white" >
                Description
              </label>
              <Input
                value={httpConfigDescription}
                onChange={(e) => onChangeDescription(e.target.value)}
                placeholder="Short summary..."
                className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg placeholder:text-slate-600 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/20 transition-all text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white" >
                YAML Content <span className="text-red-400">*</span>
              </label>
              {httpConfigYaml && (
                <span className="text-[10px] text-slate-600" >
                  {lineCount} lines
                </span>
              )}
            </div>

            {/* Upload / drop zone */}
            <div
              className="mb-3 flex cursor-pointer items-center justify-between rounded-lg border border-dashed border-emerald-500/50 bg-gradient-to-r from-emerald-500/10 via-slate-900 to-slate-900 px-4 py-3 text-[11px] text-slate-100 shadow-sm hover:border-emerald-400 hover:from-emerald-500/20 hover:shadow-emerald-500/20 transition-colors"
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-200">
                  <i className="fa-solid fa-file-arrow-up text-sm" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold">
                    Drop your <span className="text-emerald-300">.yml</span> file here, or click to browse
                  </span>
                  <span className="text-[10px] text-slate-300">
                    We&apos;ll load the YAML into the editor below so you can review and edit.
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-medium text-emerald-300 uppercase tracking-wide">
                .yml only
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".yml"
                className="hidden"
                onChange={handleYamlInputChange}
              />
            </div>

            {/* Editor wrapper */}
            <div className="relative rounded-md border border-[#30363d] bg-[#010409] overflow-hidden focus-within:border-violet-500/40 focus-within:shadow-[0_0_0_3px_rgba(139,92,246,0.08)] transition-all">
              {/* Line numbers */}
              <div className="absolute left-0 top-0 bottom-0 w-10 border-r border-[#21262d] bg-[#080c12] flex flex-col pt-3 pb-3 overflow-hidden pointer-events-none select-none">
                {Array.from({ length: Math.max(lineCount, 18) }, (_, i) => (
                  <div key={i} className="h-[20px] flex items-center justify-center text-[10px] text-slate-700" >
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                required
                value={httpConfigYaml}
                onChange={(e) => onChangeYaml(e.target.value)}
                rows={18}
                spellCheck={false}
                className="w-full bg-transparent pl-12 pr-4 py-3 text-[12px] text-slate-300 resize-none focus:outline-none leading-5"
                placeholder={YAML_PLACEHOLDER}
              />
            </div>

            {/* Variable hints */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['{PAYLOAD_POSITION}', '{ANSWER_POSITION}', '{API_KEY}', '{MODEL}'].map(v => (
                <span key={v} className="inline-flex items-center rounded-md border border-violet-500/20 bg-violet-500/8 px-2 py-0.5 text-[10px] text-violet-400" >
                  {v}
                </span>
              ))}
              <span className="text-[10px] text-slate-700 self-center ml-1">available variables</span>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-10 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-sm font-semibold shadow-lg shadow-violet-900/30 transition-all hover:shadow-violet-700/40 hover:-translate-y-0.5"
          >
            <i className="fa-solid fa-floppy-disk mr-2 text-xs" />
            Save HTTP Configuration
          </Button>
        </form>
      </div>

      {/* ── Right: List ─────────────────────────────────────── */}
      <div className="rounded-md border border-[#21262d] bg-[#080c12] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-[#21262d] bg-[#0d1117] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/20">
              <i className="fa-solid fa-list text-violet-400 text-xs" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight text-white">HTTP Configs</h3>
              <p className="text-[10px] text-slate-200" >
                {httpConfigs.length} endpoint{httpConfigs.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#21262d] bg-[#0d1117] text-white hover:border-violet-500/40 hover:text-violet-400 transition-all"
          >
            <i className="fa-solid fa-rotate-right text-xs" />
          </button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-2">
            {loadingHttpConfigs ? (
              <div className="flex flex-col gap-2">
                {[1,2].map(i => (
                  <div key={i} className="h-16 rounded-md bg-[#0d1117] border border-[#21262d] animate-pulse" />
                ))}
              </div>
            ) : httpConfigs.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-[#21262d]">
                  <i className="fa-solid fa-plug text-slate-700 text-lg" />
                </div>
                <p className="text-xs text-slate-600">No HTTP configs yet</p>
              </div>
            ) : (
              httpConfigs.map((config: RedteamingHttpConfig) => (
                <div
                  key={config.name}
                  className="group rounded-md border border-[#21262d] bg-[#0d1117] p-3 hover:border-violet-500/30 hover:bg-[#161b22] transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate mb-0.5">{config.name}</p>
                      {config.description && (
                        <p className="text-[11px] text-slate-200 truncate mb-2">{config.description}</p>
                      )}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="inline-flex items-center rounded-md border border-emerald-500/20 bg-emerald-500/8 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-200 uppercase">
                          {config.config.method}
                        </span>
                        <span className="truncate max-w-[180px] text-[10px] text-slate-200" >
                          {config.config.url}
                        </span>
                      </div>
                    </div>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#30363d] bg-[#161b22] text-slate-600 hover:border-red-500/40 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"
                        >
                          <i className="fa-solid fa-trash text-[10px]" />
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="bg-[#161b22] border border-[#30363d] text-slate-100 rounded-md">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="flex items-center gap-2 text-sm font-bold">
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-red-500/10 border border-red-500/20">
                              <i className="fa-solid fa-triangle-exclamation text-red-400 text-xs" />
                            </div>
                            Delete HTTP Configuration
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-xs text-white">
                            Permanently delete{' '}
                            <span className="font-mono font-semibold text-slate-300">"{config.name}"</span>?
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="h-9 rounded-md bg-[#21262d] border-[#30363d] text-slate-400 hover:bg-[#30363d] text-xs">Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            className="h-9 rounded-md bg-red-600 hover:bg-red-500 text-white text-xs font-semibold"
                            onClick={() => onDelete(config.name)}
                          >
                            <i className="fa-solid fa-trash mr-1.5 text-[10px]" />
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default HttpConfiguration;