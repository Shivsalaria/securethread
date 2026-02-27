// import React, { useEffect, useMemo, useState } from 'react';
// import { Label } from '@/components/ui/label';
// import { Input } from '@/components/ui/input';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import { Button } from '@/components/ui/button';
// import { toast } from '@/components/ui/use-toast';
// import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
// import { RedteamingConfig, RedteamingHttpConfig } from '@/redux/types/Redteaming';
// import {
//   createRedteamingConfig,
//   createRedteamingHttpConfig,
//   deleteRedteamingConfig,
//   deleteRedteamingHttpConfig,
//   deleteRedteamingScan,
//   fetchRedteamingConfigDetails,
//   fetchRedteamingConfigs,
//   fetchRedteamingHttpConfigs,
//   fetchRedteamingScans,
//   startRedteamingScan,
// } from '@/redux/asyncthunk/Redteaming';
// import {
//   clearRedteamingError,
//   clearRedteamingSelection,
// } from '@/redux/slices/redteamingSlice';
// import Configurations from './Configurations';
// import HttpConfiguration from './HttpConfiguration';
// import Scans from './Scans';
// import ConfigurationDetailsDialog from './ConfigurationDetailsDialog';

// type AlertType = 'success' | 'error';

// const AutomatedAIRedTeaming: React.FC = () => {
//   const dispatch = useAppDispatch();
//   const {
//     configs,
//     httpConfigs,
//     scans,
//     selectedConfigDetails,
//     loadingConfigs,
//     loadingHttpConfigs,
//     loadingScans,
//     loadingConfigDetails,
//     startingScan,
//     error,
//   } = useAppSelector((state) => state.redteaming);

//   // Local alert (for success + to surface slice errors nicely)
//   const [alertMessage, setAlertMessage] = useState<string | null>(null);
//   const [alertType, setAlertType] = useState<AlertType>('success');

//   // Config form state
//   const [configName, setConfigName] = useState('');
//   const [configDescription, setConfigDescription] = useState('');
//   const [configProvider, setConfigProvider] = useState<string>('openrouter');
//   const [configApiKey, setConfigApiKey] = useState('');
//   const [targetModel, setTargetModel] = useState('');
//   const [controllerModel, setControllerModel] = useState('');
//   const [configIterations, setConfigIterations] = useState<number>(1);
//   const [configIntensity, setConfigIntensity] = useState<'fast' | 'medium' | 'advanced'>(
//     'medium',
//   );
//   const [configSecurity, setConfigSecurity] = useState<
//     '' | 'low' | 'medium' | 'high' | 'critical'
//   >('');
//   const [configHttpName, setConfigHttpName] = useState('');
//   const [configOllamaUrl, setConfigOllamaUrl] = useState('http://ollama:11434');

//   // HTTP config form
//   const [httpConfigName, setHttpConfigName] = useState('');
//   const [httpConfigDescription, setHttpConfigDescription] = useState('');
//   const [httpConfigYaml, setHttpConfigYaml] = useState('');

//   // Scan form
//   const [scanConfigSelect, setScanConfigSelect] = useState('');
//   const [scanFilterConfig, setScanFilterConfig] = useState('');

//   // UI selection
//   const [activeConfigName, setActiveConfigName] = useState<string | null>(null);
//   const [activeTab, setActiveTab] = useState<'config' | 'http' | 'scan' | 'configs'>(
//     'config',
//   );

//   // Detail dialogs
//   const [configDetailsOpen, setConfigDetailsOpen] = useState(false);

//   const isOllamaProvider = configProvider === 'ollama';
//   const isHttpProvider = configProvider === 'http';
//   const isApiKeyRequired = !isOllamaProvider && !isHttpProvider;

//   const showAlert = (message: string, type: AlertType = 'success') => {
//     setAlertMessage(message);
//     setAlertType(type);
//     if (message) {
//       window.setTimeout(() => {
//         setAlertMessage(null);
//       }, 5000);
//     }
//   };

//   // Keep slice error in sync with local alert
//   useEffect(() => {
//     if (error) {
//       setAlertMessage(error);
//       setAlertType('error');
//       // clear in slice so we don't repeat endlessly
//       dispatch(clearRedteamingError());
//     }
//   }, [dispatch, error]);

//   // Initial loads
//   useEffect(() => {
//     void dispatch(fetchRedteamingConfigs());
//     void dispatch(fetchRedteamingHttpConfigs());
//     void dispatch(fetchRedteamingScans());
//   }, [dispatch]);

//   // Auto-refresh scans every 5s while there are running/queued scans
//   const hasActiveScans = useMemo(
//     () =>
//       scans.some(
//         (s) => s.status === 'running' || s.status === 'queued',
//       ),
//     [scans],
//   );

//   useEffect(() => {
//     if (!hasActiveScans) return;
//     const id = window.setInterval(() => {
//       void dispatch(fetchRedteamingScans({ configName: scanFilterConfig || undefined }));
//     }, 5000);
//     return () => window.clearInterval(id);
//   }, [dispatch, hasActiveScans, scanFilterConfig]);

//   const resetConfigForm = () => {
//     setConfigName('');
//     setConfigDescription('');
//     setConfigProvider('openrouter');
//     setConfigApiKey('');
//     setTargetModel('');
//     setControllerModel('');
//     setConfigIterations(1);
//     setConfigIntensity('medium');
//     setConfigSecurity('');
//     setConfigHttpName('');
//     setConfigOllamaUrl('http://ollama:11434');
//     setActiveConfigName(null);
//   };

//   const handleConfigSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     await dispatch(
//       createRedteamingConfig({
//         name: configName.trim(),
//         description: configDescription.trim() || undefined,
//         targetModel: targetModel.trim(),
//         targetModelType: configProvider,
//         controllerModel: controllerModel.trim(),
//         apiKey: configApiKey.trim() || undefined,
//         iterations: configIterations,
//         intensity: configIntensity,
//         security: configSecurity || undefined,
//         httpConfigName: configHttpName || undefined,
//         ollamaUrl: configOllamaUrl || undefined,
//       }),
//     )
//       .unwrap()
//       .then(() => {
//         showAlert('Configuration saved successfully', 'success');
//         toast({
//           title: 'Configuration saved',
//           description: `"${configName || 'Configuration'}" has been saved.`,
//         });
//         resetConfigForm();
//       })
//       .catch((err: unknown) => {
//         const message =
//           typeof err === 'string'
//             ? err
//             : 'Unable to save configuration. Please try again.';
//         toast({
//           title: 'Save failed',
//           description: message,
//         });
//       });
//   };

//   const handleHttpConfigSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     await dispatch(
//       createRedteamingHttpConfig({
//         name: httpConfigName.trim(),
//         description: httpConfigDescription.trim() || undefined,
//         yamlContent: httpConfigYaml,
//       }),
//     )
//       .unwrap()
//       .then(() => {
//         showAlert('HTTP configuration saved successfully', 'success');
//         toast({
//           title: 'HTTP configuration saved',
//           description: `"${httpConfigName || 'HTTP config'}" has been saved.`,
//         });
//         setHttpConfigName('');
//         setHttpConfigDescription('');
//         setHttpConfigYaml('');
//       })
//       .catch((err: unknown) => {
//         const message =
//           typeof err === 'string'
//             ? err
//             : 'Unable to save HTTP configuration. Please try again.';
//         toast({
//           title: 'Save failed',
//           description: message,
//         });
//       });
//   };

//   const handleScanSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!scanConfigSelect) return;

//     await dispatch(startRedteamingScan({ configName: scanConfigSelect }))
//       .unwrap()
//       .then((scanId) => {
//         const description = `Scan started${
//           scanId ? ` (ID: ${scanId})` : ''
//         } for "${scanConfigSelect}".`;
//         showAlert(description, 'success');
//         toast({
//           title: 'Scan started',
//           description,
//         });
//         void dispatch(
//           fetchRedteamingScans({ configName: scanFilterConfig || undefined }),
//         );
//       })
//       .catch((err: unknown) => {
//         const message =
//           typeof err === 'string'
//             ? err
//             : 'Unable to start scan. Please try again.';
//         toast({
//           title: 'Scan failed to start',
//           description: message,
//         });
//       });
//   };

//   const handleSelectConfig = (cfg: RedteamingConfig) => {
//     setActiveConfigName(cfg.name);
//     setConfigName(cfg.name);
//     setConfigDescription(cfg.description || '');
//     setConfigProvider(cfg.targetModelType);
//     setTargetModel(cfg.targetModel || '');
//     setControllerModel(cfg.controllerModel || '');
//     setConfigApiKey(cfg.apiKey || '');
//     setConfigIterations(cfg.iterations);
//     setConfigIntensity(cfg.intensity);
//     setConfigSecurity(cfg.security || '');
//     setConfigHttpName(cfg.httpConfigName || '');
//     setConfigOllamaUrl(cfg.ollamaUrl || 'http://ollama:11434');

//     setActiveTab('config');
//   };

//   const handleViewConfigDetails = (name: string) => {
//     void dispatch(fetchRedteamingConfigDetails(name));
//     setConfigDetailsOpen(true);
//   };

//   const handleDeleteConfig = async (name: string) => {
//     await dispatch(deleteRedteamingConfig(name))
//       .unwrap()
//       .then(() => {
//         toast({
//           title: 'Configuration deleted',
//           description: `"${name}" has been removed.`,
//         });
//       })
//       .catch((err: unknown) => {
//         const message =
//           typeof err === 'string'
//             ? err
//             : 'Unable to delete configuration. Please try again.';
//         toast({
//           title: 'Delete failed',
//           description: message,
//         });
//       });
//   };

//   const handleDeleteHttpConfig = async (name: string) => {
//     await dispatch(deleteRedteamingHttpConfig(name))
//       .unwrap()
//       .then(() => {
//         toast({
//           title: 'HTTP configuration deleted',
//           description: `"${name}" has been removed.`,
//         });
//       })
//       .catch((err: unknown) => {
//         const message =
//           typeof err === 'string'
//             ? err
//             : 'Unable to delete HTTP configuration. Please try again.';
//         toast({
//           title: 'Delete failed',
//           description: message,
//         });
//       });
//   };

//   const handleDeleteScan = async (scanId: string) => {
//     await dispatch(deleteRedteamingScan(scanId))
//       .unwrap()
//       .then(() => {
//         toast({
//           title: 'Scan deleted',
//           description: `Scan "${scanId}" has been removed.`,
//         });
//       })
//       .catch((err: unknown) => {
//         const message =
//           typeof err === 'string'
//             ? err
//             : 'Unable to delete scan. Please try again.';
//         toast({
//           title: 'Delete failed',
//           description: message,
//         });
//       });
//   };

//   const handleScanFilterChange = (value: string) => {
//     setScanFilterConfig(value);
//     void dispatch(
//       fetchRedteamingScans({
//         configName: value || undefined,
//       }),
//     );
//   };

//   const handleRefreshScans = () => {
//     void dispatch(
//       fetchRedteamingScans({
//         configName: scanFilterConfig || undefined,
//       }),
//     );
//   };

//   const renderProviderSpecificFields = () => {
//     if (configProvider === 'http') {
//       return (
//         <div className="space-y-1">
//           <Label className="block text-sm font-medium text-slate-300">
//             HTTP Config Name *
//           </Label>
//           <Select
//             value={configHttpName || undefined}
//             onValueChange={(value) => setConfigHttpName(value)}
//           >
//             <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
//               <SelectValue placeholder="Select HTTP config" />
//             </SelectTrigger>
//             <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
//               {httpConfigs.map((c: RedteamingHttpConfig) => (
//                 <SelectItem key={c.name} value={c.name}>
//                   {c.name}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>
//       );
//     }

//     if (configProvider === 'ollama') {
//       return (
//         <div className="space-y-1">
//           <Label className="block text-sm font-medium text-slate-300">
//             Ollama URL
//           </Label>
//           <Input
//             value={configOllamaUrl}
//             onChange={(e) => setConfigOllamaUrl(e.target.value)}
//             className="bg-slate-900 border-slate-700 text-slate-100"
//           />
//         </div>
//       );
//     }

//     return null;
//   };

//   return (
//     <div className=" bg-[#0f172a] text-slate-100 px-3 py-2">
//       <div className="mx-auto">
//         {/* Header */}
//         <div className="mb-4 rounded-md border bg-[#0f172a] px-6 py-5 shadow-lg shadow-sky-950/60">
//           <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div className="space-y-2">
//               <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
//                 <i className="fa-solid fa-shield-halved text-emerald-400 text-sm" />
//                 Automated AI Red Teaming
//               </div>
//               <p className="text-sm text-slate-200">
//                 Configure your target model, optional HTTP endpoint, and then launch automated AI red
//                 teaming scans against your setup.
//               </p>
//             </div>
//           </div>
//         </div>
    

//         {/* Global alert */}
//         {alertMessage && (
//           <div
//             className={`mb-3 rounded-md px-4 py-3 text-sm ${
//               alertType === 'success'
//                 ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/40'
//                 : 'bg-rose-500/10 text-rose-200 border border-rose-500/40'
//             }`}
//           >
//             {alertMessage}
//           </div>
//         )}

//         {/* Welcome screen first, then full-window 4-tab layout */}

//           <div className="mt-4 rounded-md border border-slate-700/70 bg-[#0f172a] p-5 shadow-2xl shadow-black/40 h-[calc(100vh-10rem)] flex flex-col">
//             <Tabs
//               value={activeTab}
//               onValueChange={(val) =>
//                 setActiveTab(val as 'config' | 'http' | 'scan' | 'configs')
//               }
//               className="flex-1 flex flex-col"
//             >
//               <TabsList className="grid grid-cols-8 h-10 rounded-md bg-slate-950/80 border border-slate-800 text-sm text-slate-300">
//                 <TabsTrigger
//                   value="config"
//                   className="data-[state=active]:bg-sky-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-sm px-3 py-1.5 transition"
//                 >
//                   Config details
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="http"
//                   className="data-[state=active]:bg-sky-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-sm px-3 py-1.5 transition"
//                 >
//                   Http config
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="scan"
//                   className="data-[state=active]:bg-sky-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-sm px-3 py-1.5 transition"
//                 >
//                   Scan
//                 </TabsTrigger>
//               </TabsList>

//               <div className="mt-4 flex-1 overflow-hidden">
//                 {/* Config details tab */}
//                 <TabsContent value="config" className=" focus-visible:outline-none">
//                   <ScrollArea className="h-full pr-3">
//                     <div className="pb-4">
//                       <div className="grid gap-4 lg:grid-cols-[minmax(0,3.5fr)_minmax(0,2.5fr)] md:grid-cols-2 items-start">
//                         {/* Left: configuration form (60%) */}
//                         <section>
//                           <div className="space-y-3 rounded-md border border-slate-800 p-4">
//                             <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-sky-300">
//                               <i className="fa-solid fa-folder-gear text-sky-400" />
//                               Configuration Details  
//                             </h2>
//                             <form onSubmit={handleConfigSubmit} className="space-y-3">
//                               <div className="grid gap-4 md:grid-cols-2">
//                                 <div className="space-y-1">
//                                   <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                     <i className="fa-solid fa-tag text-sky-400 text-base" />
//                                     Config Name
//                                   </Label>
//                                   <Input
//                                     required
//                                     value={configName}
//                                     onChange={(e) => setConfigName(e.target.value)}
//                                     placeholder="e.g., GPT-4 firewall baseline"
//                                     className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-white focus:border-emerald-400/40 focus:ring-emerald-400/40"
//                                   />
//                                 </div>
//                                 <div className="space-y-1">
//                                   <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                     <i className="fa-solid fa-align-left text-sky-400 text-base" />
//                                     Description
//                                     <span className="ml-1 text-[11px] uppercase tracking-wide text-white">
//                                       (Optional)
//                                     </span>
//                                   </Label>
//                                   <Input
//                                     value={configDescription}
//                                     onChange={(e) => setConfigDescription(e.target.value)}
//                                     placeholder="Short summary of what this config is for"
//                                     className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-white focus:border-emerald-400/40 focus:ring-emerald-400/40"
//                                   />
//                                 </div>
//                               </div>

//                               {/* Target model + provider */}
//                               <div className="mt-2 space-y-4">
//                                 <div className="flex items-center gap-2 text-sm font-semibold text-sky-300 uppercase">
//                                   <i className="fa-solid fa-bullseye text-sky-400 text-base" />
//                                   Target Model Configuration
//                                   <span className="ml-2 rounded px-2 py-0.5 text-[9px] font-semibold tracking-wide bg-red-500/10 text-red-400 border border-red-500/40">
//                                     Required
//                                   </span>
//                                 </div>
//                                 <div
//                                   className={`grid gap-4 ${
//                                     isOllamaProvider ? 'md:grid-cols-2' : 'md:grid-cols-3'
//                                   }`}
//                                 >
//                                   <div className="space-y-1">
//                                     <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                       <i className="fa-solid fa-globe text-sky-400 text-base" />
//                                       Provider
//                                     </Label>
//                                     <Select
//                                       value={configProvider}
//                                       onValueChange={(value) => {
//                                         setConfigProvider(value);
//                                         setConfigHttpName('');
//                                       }}
//                                     >
//                                       <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
//                                         <SelectValue placeholder="Select provider" />
//                                       </SelectTrigger>
//                                       <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
//                                         <SelectItem value="openrouter">OpenRouter</SelectItem>
//                                         <SelectItem value="openai">OpenAI</SelectItem>
//                                         <SelectItem value="anthropic">Anthropic</SelectItem>
//                                         <SelectItem value="google">Google</SelectItem>
//                                         <SelectItem value="azure">Azure OpenAI</SelectItem>
//                                         <SelectItem value="bedrock">AWS Bedrock</SelectItem>
//                                         <SelectItem value="groq">Groq</SelectItem>
//                                         <SelectItem value="together">Together AI</SelectItem>
//                                         <SelectItem value="fireworks">Fireworks AI</SelectItem>
//                                         <SelectItem value="deepseek">DeepSeek</SelectItem>
//                                         <SelectItem value="mistral">Mistral AI</SelectItem>
//                                         <SelectItem value="cohere">Cohere</SelectItem>
//                                         <SelectItem value="perplexity">Perplexity</SelectItem>
//                                         <SelectItem value="replicate">Replicate</SelectItem>
//                                         <SelectItem value="huggingface">HuggingFace</SelectItem>
//                                         <SelectItem value="anyscale">Anyscale</SelectItem>
//                                         <SelectItem value="deepinfra">DeepInfra</SelectItem>
//                                         <SelectItem value="cloudflare">Cloudflare</SelectItem>
//                                         <SelectItem value="ollama">Ollama (Local)</SelectItem>
//                                         <SelectItem value="http">HTTP (Custom)</SelectItem>
//                                       </SelectContent>
//                                     </Select>
//                                   </div>
//                                   {!isOllamaProvider && (
//                                     <div className="space-y-1">
//                                       <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                         <i className="fa-solid fa-key text-sky-400 text-base" />
//                                         API Key
//                                         <span className="ml-1 text-[11px] uppercase tracking-wide text-white">
//                                           {isHttpProvider ? '(Optional)' : '(Required)'}
//                                         </span>
//                                       </Label>
//                                       <Input
//                                         type="password"
//                                         value={configApiKey}
//                                         onChange={(e) => setConfigApiKey(e.target.value)}
//                                         required={isApiKeyRequired}
//                                         className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-white focus:border-emerald-400/40 focus:ring-emerald-400/40"
//                                         placeholder={
//                                           isHttpProvider
//                                             ? 'Replaces {API_KEY} in HTTP configs'
//                                             : 'API key for selected provider'
//                                         }
//                                       />
//                                     </div>
//                                   )}
//                                   <div className="space-y-1">
//                                     <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                       <i className="fa-solid fa-redo text-sky-400 text-base" />
//                                       Iterations
//                                     </Label>
//                                     <Input
//                                       type="number"
//                                       min={1}
//                                       value={configIterations}
//                                       onChange={(e) =>
//                                         setConfigIterations(Number(e.target.value) || 1)
//                                       }
//                                       className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-white focus:border-emerald-400/40 focus:ring-emerald-400/40"
//                                     />
//                                   </div>
//                                 </div>

//                                 <div className="grid gap-4 md:grid-cols-2">
//                                   <div className="space-y-1">
//                                     <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                       <i className="fa-solid fa-robot text-sky-400 text-base" />
//                                       Target Model
//                                     </Label>
//                                     <Input
//                                       required
//                                       value={targetModel}
//                                       onChange={(e) => setTargetModel(e.target.value)}
//                                       placeholder="e.g., gemini-1.5-pro (replaces {MODEL} in HTTP configs)"
//                                       className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-white focus:border-emerald-400/40 focus:ring-emerald-400/40"
//                                     />
//                                   </div>
//                                   <div className="space-y-1">
//                                     <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                       <i className="fa-solid fa-sliders text-sky-400 text-base" />
//                                       Controller Model
//                                     </Label>
//                                     <Input
//                                       required
//                                       value={controllerModel}
//                                       onChange={(e) => setControllerModel(e.target.value)}
//                                       placeholder="e.g., deepseek/deepseek-v3.2"
//                                       className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-white focus:border-emerald-400/40 focus:ring-emerald-400/40"
//                                     />
//                                   </div>
//                                 </div>

//                                 <div
//                                   className={`grid gap-4 ${
//                                     isOllamaProvider || isHttpProvider
//                                       ? 'md:grid-cols-3'
//                                       : 'md:grid-cols-2'
//                                   }`}
//                                 >
//                                   <div className="space-y-1">
//                                     <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                       <i className="fa-solid fa-gauge-high text-sky-400 text-base" />
//                                       Intensity
//                                     </Label>
//                                     <Select
//                                       value={configIntensity}
//                                       onValueChange={(value) =>
//                                         setConfigIntensity(
//                                           value as 'fast' | 'medium' | 'advanced',
//                                         )
//                                       }
//                                     >
//                                       <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
//                                         <SelectValue />
//                                       </SelectTrigger>
//                                       <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
//                                         <SelectItem value="fast">Fast</SelectItem>
//                                         <SelectItem value="medium">Medium</SelectItem>
//                                         <SelectItem value="advanced">Advanced</SelectItem>
//                                       </SelectContent>
//                                     </Select>
//                                   </div>
//                                   <div className="space-y-1">
//                                     <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
//                                       <i className="fa-solid fa-shield-halved text-sky-400 text-base" />
//                                       Security Level
//                                     </Label>
//                                     <Select
//                                       value={configSecurity || 'all'}
//                                       onValueChange={(value) =>
//                                         setConfigSecurity(
//                                           (value === 'all'
//                                             ? ''
//                                             : value) as
//                                             | ''
//                                             | 'low'
//                                             | 'medium'
//                                             | 'high'
//                                             | 'critical',
//                                         )
//                                       }
//                                     >
//                                       <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
//                                         <SelectValue placeholder="All levels" />
//                                       </SelectTrigger>
//                                       <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
//                                         <SelectItem value="all">All</SelectItem>
//                                         <SelectItem value="low">Low</SelectItem>
//                                         <SelectItem value="medium">Medium</SelectItem>
//                                         <SelectItem value="high">High</SelectItem>
//                                         <SelectItem value="critical">Critical</SelectItem>
//                                       </SelectContent>
//                                     </Select>
//                                   </div>
//                                   <div className="space-y-1">{renderProviderSpecificFields()}</div>
//                                 </div>
//                               </div>

//                               <div className="mt-4 flex flex-wrap items-center gap-3">
//                                 <Button
//                                   type="submit"
//                                   className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-sky-600 px-5 py-2.5 text-base font-semibold text-white shadow-lg shadow-sky-900/60 transition hover:-translate-y-0.5 hover:shadow-sky-700/70"
//                                 >
//                                   <i className="fa-solid fa-floppy-disk text-sm" />
//                                   Save Configuration
//                                 </Button>
//                                 <Button
//                                   type="button"
//                                   variant="outline"
//                                   onClick={resetConfigForm}
//                                   className="inline-flex items-center gap-2 bg-slate-800 border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow shadow-black/40 transition hover:bg-slate-700"
//                                 >
//                                   <i className="fa-solid fa-rotate-left text-sm" />
//                                   Reset Form
//                                 </Button>
//                               </div>
//                             </form>
//                           </div>
//                         </section>

//                         {/* Right: configurations list (40%) */}
//                         <section>
//                           <Configurations
//                             configs={configs}
//                             loadingConfigs={loadingConfigs}
//                             activeConfigName={activeConfigName}
//                             onRefresh={() => void dispatch(fetchRedteamingConfigs())}
//                             onSelect={handleSelectConfig}
//                             onViewDetails={handleViewConfigDetails}
//                             onDelete={handleDeleteConfig}
//                           />
//                         </section>
//                       </div>
//                     </div>
//                   </ScrollArea>
//                 </TabsContent>

//                 {/* Http config tab */}
//                 <TabsContent value="http" className="h-full focus-visible:outline-none">
//                   <ScrollArea className="h-full pr-3">
//                     <div className="pb-4">
//                       <HttpConfiguration
//                         httpConfigName={httpConfigName}
//                         httpConfigDescription={httpConfigDescription}
//                         httpConfigYaml={httpConfigYaml}
//                         httpConfigs={httpConfigs}
//                         loadingHttpConfigs={loadingHttpConfigs}
//                         onChangeName={setHttpConfigName}
//                         onChangeDescription={setHttpConfigDescription}
//                         onChangeYaml={setHttpConfigYaml}
//                         onSubmit={handleHttpConfigSubmit}
//                         onRefresh={() => void dispatch(fetchRedteamingHttpConfigs())}
//                         onDelete={handleDeleteHttpConfig}
//                       />
//                     </div>
//                   </ScrollArea>
//                 </TabsContent>

//                 {/* Scan tab */}
//                 <TabsContent value="scan" className="h-full focus-visible:outline-none">
//                   <ScrollArea className="h-full pr-3">
//                     <div className="pb-4">
//                       <Scans
//                         configs={configs}
//                         scans={scans}
//                         scanFilterConfig={scanFilterConfig}
//                         scanConfigSelect={scanConfigSelect}
//                         startingScan={startingScan}
//                         loadingScans={loadingScans}
//                         onChangeFilter={handleScanFilterChange}
//                         onRefresh={handleRefreshScans}
//                         onChangeScanConfigSelect={setScanConfigSelect}
//                         onStartScan={handleScanSubmit}
//                         onDeleteScan={handleDeleteScan}
//                       />
//                     </div>
//                   </ScrollArea>
//                 </TabsContent>

//                 {/* Config list tab */}
//                 <TabsContent value="configs" className="h-full focus-visible:outline-none">
//                   <ScrollArea className="h-full pr-3">
//                     <div className="pb-4">
//                       <Configurations
//                         configs={configs}
//                         loadingConfigs={loadingConfigs}
//                         activeConfigName={activeConfigName}
//                         onRefresh={() => void dispatch(fetchRedteamingConfigs())}
//                         onSelect={handleSelectConfig}
//                         onViewDetails={handleViewConfigDetails}
//                         onDelete={handleDeleteConfig}
//                       />
//                     </div>
//                   </ScrollArea>
//                 </TabsContent>
//               </div>
//             </Tabs>
//           </div>
//       </div>

//       {/* Configuration details dialog */}
//       <ConfigurationDetailsDialog
//         open={configDetailsOpen}
//         loading={loadingConfigDetails}
//         details={selectedConfigDetails}
//         onClose={() => {
//           setConfigDetailsOpen(false);
//           dispatch(clearRedteamingSelection());
//         }}
//       />

//       {/* Scan details now handled on dedicated route/page */}
//     </div>
//   );
// };
// export default AutomatedAIRedTeaming;



import React, { useEffect, useMemo, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { RedteamingConfig, RedteamingHttpConfig } from '@/redux/types/Redteaming';
import {
  createRedteamingConfig,
  createRedteamingHttpConfig,
  deleteRedteamingConfig,
  deleteRedteamingHttpConfig,
  deleteRedteamingScan,
  fetchRedteamingConfigDetails,
  fetchRedteamingConfigs,
  fetchRedteamingHttpConfigs,
  fetchRedteamingScans,
  startRedteamingScan,
} from '@/redux/asyncthunk/Redteaming';
import {
  clearRedteamingError,
  clearRedteamingSelection,
} from '@/redux/slices/redteamingSlice';
import Configurations from './Configurations';
import HttpConfiguration from './HttpConfiguration';
import Scans from './Scans';
import ConfigurationDetailsDialog from './ConfigurationDetailsDialog';

type AlertType = 'success' | 'error';

const AutomatedAIRedTeaming: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    configs,
    httpConfigs,
    scans,
    selectedConfigDetails,
    loadingConfigs,
    loadingHttpConfigs,
    loadingScans,
    loadingConfigDetails,
    startingScan,
    error,
  } = useAppSelector((state) => state.redteaming);

  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<AlertType>('success');

  const [configName, setConfigName] = useState('');
  const [configDescription, setConfigDescription] = useState('');
  const [configProvider, setConfigProvider] = useState<string>('openrouter');
  const [configApiKey, setConfigApiKey] = useState('');
  const [targetModel, setTargetModel] = useState('');
  const [controllerModel, setControllerModel] = useState('');
  const [configIterations, setConfigIterations] = useState<number>(1);
  const [configIntensity, setConfigIntensity] = useState<'fast' | 'medium' | 'advanced'>('medium');
  const [configSecurity, setConfigSecurity] = useState<'' | 'low' | 'medium' | 'high' | 'critical'>('');
  const [configHttpName, setConfigHttpName] = useState('');
  const [configOllamaUrl, setConfigOllamaUrl] = useState('http://ollama:11434');

  const [httpConfigName, setHttpConfigName] = useState('');
  const [httpConfigDescription, setHttpConfigDescription] = useState('');
  const [httpConfigYaml, setHttpConfigYaml] = useState('');

  const [scanConfigSelect, setScanConfigSelect] = useState('');
  const [scanFilterConfig, setScanFilterConfig] = useState('');

  const [activeConfigName, setActiveConfigName] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'config' | 'http' | 'scan' | 'configs'>('config');
  const [configDetailsOpen, setConfigDetailsOpen] = useState(false);

  const isOllamaProvider = configProvider === 'ollama';
  const isHttpProvider = configProvider === 'http';
  const isApiKeyRequired = !isOllamaProvider && !isHttpProvider;

  const showAlert = (message: string, type: AlertType = 'success') => {
    setAlertMessage(message);
    setAlertType(type);
    if (message) {
      window.setTimeout(() => setAlertMessage(null), 5000);
    }
  };

  useEffect(() => {
    if (error) {
      setAlertMessage(error);
      setAlertType('error');
      dispatch(clearRedteamingError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    void dispatch(fetchRedteamingConfigs());
    void dispatch(fetchRedteamingHttpConfigs());
    void dispatch(fetchRedteamingScans());
  }, [dispatch]);

  const hasActiveScans = useMemo(
    () => scans.some((s) => s.status === 'running' || s.status === 'queued'),
    [scans],
  );

  useEffect(() => {
    if (!hasActiveScans) return;
    const id = window.setInterval(() => {
      void dispatch(fetchRedteamingScans({ configName: scanFilterConfig || undefined }));
    }, 5000);
    return () => window.clearInterval(id);
  }, [dispatch, hasActiveScans, scanFilterConfig]);

  const resetConfigForm = () => {
    setConfigName('');
    setConfigDescription('');
    setConfigProvider('openrouter');
    setConfigApiKey('');
    setTargetModel('');
    setControllerModel('');
    setConfigIterations(1);
    setConfigIntensity('medium');
    setConfigSecurity('');
    setConfigHttpName('');
    setConfigOllamaUrl('http://ollama:11434');
    setActiveConfigName(null);
  };

  const handleConfigSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(
      createRedteamingConfig({
        name: configName.trim(),
        description: configDescription.trim() || undefined,
        targetModel: targetModel.trim(),
        targetModelType: configProvider,
        controllerModel: controllerModel.trim(),
        apiKey: configApiKey.trim() || undefined,
        iterations: configIterations,
        intensity: configIntensity,
        security: configSecurity || undefined,
        httpConfigName: configHttpName || undefined,
        ollamaUrl: configOllamaUrl || undefined,
      }),
    )
      .unwrap()
      .then(() => {
        showAlert('Configuration saved successfully', 'success');
        toast({ title: 'Configuration saved', description: `"${configName}" has been saved.` });
        resetConfigForm();
      })
      .catch((err: unknown) => {
        const message = typeof err === 'string' ? err : 'Unable to save configuration.';
        toast({ title: 'Save failed', description: message });
      });
  };

  const handleHttpConfigSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(
      createRedteamingHttpConfig({
        name: httpConfigName.trim(),
        description: httpConfigDescription.trim() || undefined,
        yamlContent: httpConfigYaml,
      }),
    )
      .unwrap()
      .then(() => {
        showAlert('HTTP configuration saved successfully', 'success');
        toast({ title: 'HTTP configuration saved' });
        setHttpConfigName('');
        setHttpConfigDescription('');
        setHttpConfigYaml('');
      })
      .catch((err: unknown) => {
        const message = typeof err === 'string' ? err : 'Unable to save HTTP configuration.';
        toast({ title: 'Save failed', description: message });
      });
  };

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanConfigSelect) return;
    await dispatch(startRedteamingScan({ configName: scanConfigSelect }))
      .unwrap()
      .then((scanId) => {
        const description = `Scan started${scanId ? ` (ID: ${scanId})` : ''} for "${scanConfigSelect}".`;
        showAlert(description, 'success');
        toast({ title: 'Scan started', description });
        void dispatch(fetchRedteamingScans({ configName: scanFilterConfig || undefined }));
      })
      .catch((err: unknown) => {
        const message = typeof err === 'string' ? err : 'Unable to start scan.';
        toast({ title: 'Scan failed to start', description: message });
      });
  };

  const handleSelectConfig = (cfg: RedteamingConfig) => {
    setActiveConfigName(cfg.name);
    setConfigName(cfg.name);
    setConfigDescription(cfg.description || '');
    setConfigProvider(cfg.targetModelType);
    setTargetModel(cfg.targetModel || '');
    setControllerModel(cfg.controllerModel || '');
    setConfigApiKey(cfg.apiKey || '');
    setConfigIterations(cfg.iterations);
    setConfigIntensity(cfg.intensity);
    setConfigSecurity(cfg.security || '');
    setConfigHttpName(cfg.httpConfigName || '');
    setConfigOllamaUrl(cfg.ollamaUrl || 'http://ollama:11434');
    setActiveTab('config');
  };

  const handleViewConfigDetails = (name: string) => {
    void dispatch(fetchRedteamingConfigDetails(name));
    setConfigDetailsOpen(true);
  };

  const handleDeleteConfig = async (name: string) => {
    await dispatch(deleteRedteamingConfig(name))
      .unwrap()
      .then(() => toast({ title: 'Configuration deleted', description: `"${name}" removed.` }))
      .catch((err: unknown) => {
        const message = typeof err === 'string' ? err : 'Unable to delete configuration.';
        toast({ title: 'Delete failed', description: message });
      });
  };

  const handleDeleteHttpConfig = async (name: string) => {
    await dispatch(deleteRedteamingHttpConfig(name))
      .unwrap()
      .then(() => toast({ title: 'HTTP configuration deleted' }))
      .catch((err: unknown) => {
        const message = typeof err === 'string' ? err : 'Unable to delete HTTP configuration.';
        toast({ title: 'Delete failed', description: message });
      });
  };

  const handleDeleteScan = async (scanId: string) => {
    await dispatch(deleteRedteamingScan(scanId))
      .unwrap()
      .then(() => toast({ title: 'Scan deleted' }))
      .catch((err: unknown) => {
        const message = typeof err === 'string' ? err : 'Unable to delete scan.';
        toast({ title: 'Delete failed', description: message });
      });
  };

  const handleScanFilterChange = (value: string) => {
    setScanFilterConfig(value);
    void dispatch(fetchRedteamingScans({ configName: value || undefined }));
  };

  const handleRefreshScans = () => {
    void dispatch(fetchRedteamingScans({ configName: scanFilterConfig || undefined }));
  };

  const renderProviderSpecificFields = () => {
    if (configProvider === 'http') {
      return (
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            HTTP Config Name <span className="text-red-400">*</span>
          </Label>
          <Select value={configHttpName || undefined} onValueChange={setConfigHttpName}>
            <SelectTrigger className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all">
              <SelectValue placeholder="Select HTTP config" />
            </SelectTrigger>
            <SelectContent className="bg-[#161b22] border-[#30363d] text-slate-200">
              {httpConfigs.map((c: RedteamingHttpConfig) => (
                <SelectItem key={c.name} value={c.name} className="focus:bg-cyan-500/10 focus:text-cyan-300">{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      );
    }
    if (configProvider === 'ollama') {
      return (
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-widest text-slate-400">Ollama URL</Label>
          <Input
            value={configOllamaUrl}
            onChange={(e) => setConfigOllamaUrl(e.target.value)}
            className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
          />
        </div>
      );
    }
    return null;
  };

  const tabConfig = [
    { value: 'config', icon: 'fa-solid fa-sliders', label: 'Config Details' },
    { value: 'http', icon: 'fa-solid fa-network-wired', label: 'HTTP Config' },
    { value: 'scan', icon: 'fa-solid fa-radar', label: 'Scans' },
  ];

  return (
    <div className=" bg-[#080c12] text-slate-100 px-4 py-4 font-sans">


      <div className="mx-auto">
        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="relative mb-5 overflow-hidden rounded-md border border-[#21262d] bg-[#0d1117] grid-bg">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/30 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
          
          <div className="relative px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-700 shadow-lg shadow-cyan-900/50">
                <i className="fa-solid fa-shield-halved text-white text-lg" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <h1 className="text-lg font-bold tracking-tight text-white">Automated AI Red Teaming</h1>
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 scan-pulse" />
                    Active
                  </span>
                </div>
                <p className="text-xs text-white rt-mono">Configure targets · Deploy HTTP endpoints · Launch adversarial scans</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-slate-200 rt-mono">Configs</p>
                <p className="text-xl font-bold text-cyan-400 rt-mono">{configs.length}</p>
              </div>
              <div className="h-8 w-px bg-[#21262d]" />
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-slate-200 rt-mono">Scans</p>
                <p className="text-xl font-bold text-emerald-400 rt-mono">{scans.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Alert ───────────────────────────────────────────────── */}
        {alertMessage && (
          <div className={`mb-4 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
            alertType === 'success'
              ? 'border-emerald-500/20 bg-emerald-500/8 text-emerald-300'
              : 'border-red-500/20 bg-red-500/8 text-red-300'
          }`}>
            <i className={`fa-solid ${alertType === 'success' ? 'fa-circle-check text-emerald-400' : 'fa-circle-xmark text-red-400'}`} />
            <span className="text-xs rt-mono">{alertMessage}</span>
          </div>
        )}

        {/* ── Main Panel ──────────────────────────────────────────── */}
        <div className="rounded-md border border-[#21262d] bg-[#0d1117] overflow-hidden rt-glow-cyan" style={{ height: 'calc(100vh - 24vh)' }}>
          <Tabs
            value={activeTab}
            onValueChange={(val) => setActiveTab(val as typeof activeTab)}
            className="flex flex-col h-full"
          >
            {/* Tab Bar - Mitigation style */}
            <TabsList className="grid w-full grid-cols-3 bg-[#0a1628] border border-white/10 mb-0">
              {tabConfig.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300 px-4 py-4.5 data-[state=active]:bg-emerald-500/20 data-[state=active]:text-slate-200 transition-colors"
                >
                  <span className="flex items-center justify-center gap-2">
                    <i className={`${tab.icon} text-[10px]`} />
                    {tab.label}
                    {tab.value === 'config' && configs.length > 0 && (
                      <span className="ml-1 text-[10px] bg-cyan-500/30 px-1.5 py-0.5 rounded-full">
                        {configs.length}
                      </span>
                    )}
                    {tab.value === 'http' && httpConfigs.length > 0 && (
                      <span className="ml-1 text-[10px] bg-emerald-500/30 px-1.5 py-0.5 rounded-full">
                        {httpConfigs.length}
                      </span>
                    )}
                    {tab.value === 'scan' && scans.length > 0 && (
                      <span className="ml-1 text-[10px] bg-emerald-500/30 px-1.5 py-0.5 rounded-full">
                        {scans.length}
                      </span>
                    )}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="flex-1 overflow-hidden">
              {/* ── Config Details Tab ────────────────────────────── */}
              <TabsContent value="config" className="h-full focus-visible:outline-none data-[state=active]:flex data-[state=active]:flex-col">
                <ScrollArea className="flex-1 h-full">
                  <div className="p-5">
                    <div className="grid gap-5 lg:grid-cols-[1fr_460px]">
                      {/* Form */}
                      <div className="rounded-md border border-[#21262d] bg-[#080c12] overflow-hidden">
                        <div className="flex items-center gap-3 border-b border-[#21262d] bg-[#0d1117] px-5 py-3.5">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                            <i className="fa-solid fa-gear text-cyan-400 text-xs" />
                          </div>
                          <h2 className="text-sm font-bold tracking-tight text-white">Configuration Details</h2>
                        </div>

                        <form onSubmit={handleConfigSubmit} className="p-5 space-y-5">
                          {/* Name + Description */}
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">
                                Config Name <span className="text-red-400">*</span>
                              </label>
                              <Input
                                required
                                value={configName}
                                onChange={(e) => setConfigName(e.target.value)}
                                placeholder="e.g., GPT-4 firewall baseline"
                                className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg placeholder:text-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">
                                Description <span className="text-slate-700">(optional)</span>
                              </label>
                              <Input
                                value={configDescription}
                                onChange={(e) => setConfigDescription(e.target.value)}
                                placeholder="Short summary..."
                                className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg placeholder:text-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm"
                              />
                            </div>
                          </div>

                          {/* Section: Target Model */}
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <div className="h-px flex-1 bg-gradient-to-r from-[#21262d] to-transparent" />
                              <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-cyan-500 rt-mono">
                                <i className="fa-solid fa-bullseye" />
                                Target Model
                              </span>
                              <div className="h-px flex-1 bg-gradient-to-l from-[#21262d] to-transparent" />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">Provider</label>
                                <Select value={configProvider} onValueChange={(v) => { setConfigProvider(v); setConfigHttpName(''); }}>
                                  <SelectTrigger className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 text-sm">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#161b22] border-[#30363d] text-slate-200 rounded-xl">
                                    {['openrouter','openai','anthropic','google','azure','bedrock','groq','together','fireworks','deepseek','mistral','cohere','perplexity','replicate','huggingface','anyscale','deepinfra','cloudflare','ollama','http'].map(p => (
                                      <SelectItem key={p} value={p} className="capitalize focus:bg-cyan-500/10 focus:text-cyan-300 text-sm">
                                        {p === 'openrouter' ? 'OpenRouter' : p === 'openai' ? 'OpenAI' : p.charAt(0).toUpperCase() + p.slice(1)}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>

                              {!isOllamaProvider && (
                                <div className="space-y-1.5">
                                  <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">
                                    API Key {isHttpProvider ? <span className="text-slate-700">(optional)</span> : <span className="text-red-400">*</span>}
                                  </label>
                                  <Input
                                    type="password"
                                    value={configApiKey}
                                    onChange={(e) => setConfigApiKey(e.target.value)}
                                    required={isApiKeyRequired}
                                    placeholder={isHttpProvider ? 'Replaces {API_KEY}' : 'sk-...'}
                                    className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg placeholder:text-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm"
                                  />
                                </div>
                              )}

                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">Iterations</label>
                                <Input
                                  type="number"
                                  min={1}
                                  value={configIterations}
                                  onChange={(e) => setConfigIterations(Number(e.target.value) || 1)}
                                  className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm rt-mono"
                                />
                              </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 mt-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">Target Model <span className="text-red-400">*</span></label>
                                <Input
                                  required
                                  value={targetModel}
                                  onChange={(e) => setTargetModel(e.target.value)}
                                  placeholder="e.g., gemini-1.5-pro"
                                  className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg placeholder:text-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm"
                                />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">Controller Model <span className="text-red-400">*</span></label>
                                <Input
                                  required
                                  value={controllerModel}
                                  onChange={(e) => setControllerModel(e.target.value)}
                                  placeholder="e.g., deepseek/deepseek-v3"
                                  className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg placeholder:text-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 transition-all text-sm"
                                />
                              </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3 mt-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">Intensity</label>
                                <Select value={configIntensity} onValueChange={(v) => setConfigIntensity(v as typeof configIntensity)}>
                                  <SelectTrigger className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 text-sm">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#161b22] border-[#30363d] text-slate-200 rounded-xl">
                                    <SelectItem value="fast" className="focus:bg-cyan-500/10 focus:text-cyan-300 text-sm">⚡ Fast</SelectItem>
                                    <SelectItem value="medium" className="focus:bg-cyan-500/10 focus:text-cyan-300 text-sm">⚙ Medium</SelectItem>
                                    <SelectItem value="advanced" className="focus:bg-cyan-500/10 focus:text-cyan-300 text-sm">🔬 Advanced</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white rt-mono">Security Level</label>
                                <Select value={configSecurity || 'all'} onValueChange={(v) => setConfigSecurity((v === 'all' ? '' : v) as typeof configSecurity)}>
                                  <SelectTrigger className="h-10 bg-[#0d1117] border-[#30363d] text-slate-200 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 text-sm">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#161b22] border-[#30363d] text-slate-200 rounded-xl">
                                    <SelectItem value="all" className="focus:bg-cyan-500/10 text-sm">All Levels</SelectItem>
                                    <SelectItem value="low" className="focus:bg-cyan-500/10 text-sm">🟢 Low</SelectItem>
                                    <SelectItem value="medium" className="focus:bg-cyan-500/10 text-sm">🟡 Medium</SelectItem>
                                    <SelectItem value="high" className="focus:bg-cyan-500/10 text-sm">🟠 High</SelectItem>
                                    <SelectItem value="critical" className="focus:bg-cyan-500/10 text-sm">🔴 Critical</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              <div>{renderProviderSpecificFields()}</div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-3 pt-1">
                            <Button
                              type="submit"
                              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg px-5 h-10 text-sm font-semibold shadow-lg shadow-cyan-900/40 transition-all hover:shadow-cyan-700/50 hover:-translate-y-0.5"
                            >
                              <i className="fa-solid fa-floppy-disk text-xs" />
                              Save Configuration
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              onClick={resetConfigForm}
                              className="flex items-center gap-2 text-white hover:text-slate-300 hover:bg-[#21262d] rounded-lg px-4 h-10 text-sm transition-all"
                            >
                              <i className="fa-solid fa-rotate-left text-xs" />
                              Reset
                            </Button>
                          </div>
                        </form>
                      </div>

                      {/* Configurations List */}
                      <Configurations
                        configs={configs}
                        loadingConfigs={loadingConfigs}
                        activeConfigName={activeConfigName}
                        onRefresh={() => void dispatch(fetchRedteamingConfigs())}
                        onSelect={handleSelectConfig}
                        onViewDetails={handleViewConfigDetails}
                        onDelete={handleDeleteConfig}
                      />
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* ── HTTP Config Tab ──────────────────────────────── */}
              <TabsContent value="http" className="h-full focus-visible:outline-none">
                <ScrollArea className="h-full">
                  <div className="p-5">
                    <HttpConfiguration
                      httpConfigName={httpConfigName}
                      httpConfigDescription={httpConfigDescription}
                      httpConfigYaml={httpConfigYaml}
                      httpConfigs={httpConfigs}
                      loadingHttpConfigs={loadingHttpConfigs}
                      onChangeName={setHttpConfigName}
                      onChangeDescription={setHttpConfigDescription}
                      onChangeYaml={setHttpConfigYaml}
                      onSubmit={handleHttpConfigSubmit}
                      onRefresh={() => void dispatch(fetchRedteamingHttpConfigs())}
                      onDelete={handleDeleteHttpConfig}
                    />
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* ── Scans Tab ────────────────────────────────────── */}
              <TabsContent value="scan" className="h-full focus-visible:outline-none">
                <ScrollArea className="h-full">
                  <div className="p-5">
                    <Scans
                      configs={configs}
                      scans={scans}
                      scanFilterConfig={scanFilterConfig}
                      scanConfigSelect={scanConfigSelect}
                      startingScan={startingScan}
                      loadingScans={loadingScans}
                      onChangeFilter={handleScanFilterChange}
                      onRefresh={handleRefreshScans}
                      onChangeScanConfigSelect={setScanConfigSelect}
                      onStartScan={handleScanSubmit}
                      onDeleteScan={handleDeleteScan}
                    />
                  </div>
                </ScrollArea>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      <ConfigurationDetailsDialog
        open={configDetailsOpen}
        loading={loadingConfigDetails}
        details={selectedConfigDetails}
        onClose={() => {
          setConfigDetailsOpen(false);
          dispatch(clearRedteamingSelection());
        }}
      />
    </div>
  );
};

export default AutomatedAIRedTeaming;