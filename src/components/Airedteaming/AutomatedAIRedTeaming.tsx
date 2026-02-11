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

  // Local alert (for success + to surface slice errors nicely)
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<AlertType>('success');

  // Config form state
  const [configName, setConfigName] = useState('');
  const [configDescription, setConfigDescription] = useState('');
  const [configProvider, setConfigProvider] = useState<string>('openrouter');
  const [configApiKey, setConfigApiKey] = useState('');
  const [targetModel, setTargetModel] = useState('');
  const [controllerModel, setControllerModel] = useState('');
  const [configIterations, setConfigIterations] = useState<number>(1);
  const [configIntensity, setConfigIntensity] = useState<'fast' | 'medium' | 'advanced'>(
    'medium',
  );
  const [configSecurity, setConfigSecurity] = useState<
    '' | 'low' | 'medium' | 'high' | 'critical'
  >('');
  const [configHttpName, setConfigHttpName] = useState('');
  const [configOllamaUrl, setConfigOllamaUrl] = useState('http://localhost:11434');

  // HTTP config form
  const [httpConfigName, setHttpConfigName] = useState('');
  const [httpConfigDescription, setHttpConfigDescription] = useState('');
  const [httpConfigYaml, setHttpConfigYaml] = useState('');

  // Scan form
  const [scanConfigSelect, setScanConfigSelect] = useState('');
  const [scanFilterConfig, setScanFilterConfig] = useState('');

  // UI selection
  const [activeConfigName, setActiveConfigName] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'config' | 'http' | 'scan' | 'configs'>(
    'config',
  );

  // Detail dialogs
  const [configDetailsOpen, setConfigDetailsOpen] = useState(false);

  const isOllamaProvider = configProvider === 'ollama';
  const isHttpProvider = configProvider === 'http';
  const isApiKeyRequired = !isOllamaProvider && !isHttpProvider;

  const showAlert = (message: string, type: AlertType = 'success') => {
    setAlertMessage(message);
    setAlertType(type);
    if (message) {
      window.setTimeout(() => {
        setAlertMessage(null);
      }, 5000);
    }
  };

  // Keep slice error in sync with local alert
  useEffect(() => {
    if (error) {
      setAlertMessage(error);
      setAlertType('error');
      // clear in slice so we don't repeat endlessly
      dispatch(clearRedteamingError());
    }
  }, [dispatch, error]);

  // Initial loads
  useEffect(() => {
    void dispatch(fetchRedteamingConfigs());
    void dispatch(fetchRedteamingHttpConfigs());
    void dispatch(fetchRedteamingScans());
  }, [dispatch]);

  // Auto-refresh scans every 5s while there are running/queued scans
  const hasActiveScans = useMemo(
    () =>
      scans.some(
        (s) => s.status === 'running' || s.status === 'queued',
      ),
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
    setConfigOllamaUrl('http://localhost:11434');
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
        toast({
          title: 'Configuration saved',
          description: `"${configName || 'Configuration'}" has been saved.`,
        });
        resetConfigForm();
      })
      .catch((err: unknown) => {
        const message =
          typeof err === 'string'
            ? err
            : 'Unable to save configuration. Please try again.';
        toast({
          title: 'Save failed',
          description: message,
        });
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
        toast({
          title: 'HTTP configuration saved',
          description: `"${httpConfigName || 'HTTP config'}" has been saved.`,
        });
        setHttpConfigName('');
        setHttpConfigDescription('');
        setHttpConfigYaml('');
      })
      .catch((err: unknown) => {
        const message =
          typeof err === 'string'
            ? err
            : 'Unable to save HTTP configuration. Please try again.';
        toast({
          title: 'Save failed',
          description: message,
        });
      });
  };

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanConfigSelect) return;

    await dispatch(startRedteamingScan({ configName: scanConfigSelect }))
      .unwrap()
      .then((scanId) => {
        const description = `Scan started${
          scanId ? ` (ID: ${scanId})` : ''
        } for "${scanConfigSelect}".`;
        showAlert(description, 'success');
        toast({
          title: 'Scan started',
          description,
        });
        void dispatch(
          fetchRedteamingScans({ configName: scanFilterConfig || undefined }),
        );
      })
      .catch((err: unknown) => {
        const message =
          typeof err === 'string'
            ? err
            : 'Unable to start scan. Please try again.';
        toast({
          title: 'Scan failed to start',
          description: message,
        });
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
    setConfigOllamaUrl(cfg.ollamaUrl || 'http://localhost:11434');
    setShowForm(true);
    setActiveTab('config');
  };

  const handleViewConfigDetails = (name: string) => {
    void dispatch(fetchRedteamingConfigDetails(name));
    setConfigDetailsOpen(true);
  };

  const handleDeleteConfig = async (name: string) => {
    await dispatch(deleteRedteamingConfig(name))
      .unwrap()
      .then(() => {
        toast({
          title: 'Configuration deleted',
          description: `"${name}" has been removed.`,
        });
      })
      .catch((err: unknown) => {
        const message =
          typeof err === 'string'
            ? err
            : 'Unable to delete configuration. Please try again.';
        toast({
          title: 'Delete failed',
          description: message,
        });
      });
  };

  const handleDeleteHttpConfig = async (name: string) => {
    await dispatch(deleteRedteamingHttpConfig(name))
      .unwrap()
      .then(() => {
        toast({
          title: 'HTTP configuration deleted',
          description: `"${name}" has been removed.`,
        });
      })
      .catch((err: unknown) => {
        const message =
          typeof err === 'string'
            ? err
            : 'Unable to delete HTTP configuration. Please try again.';
        toast({
          title: 'Delete failed',
          description: message,
        });
      });
  };

  const handleDeleteScan = async (scanId: string) => {
    await dispatch(deleteRedteamingScan(scanId))
      .unwrap()
      .then(() => {
        toast({
          title: 'Scan deleted',
          description: `Scan "${scanId}" has been removed.`,
        });
      })
      .catch((err: unknown) => {
        const message =
          typeof err === 'string'
            ? err
            : 'Unable to delete scan. Please try again.';
        toast({
          title: 'Delete failed',
          description: message,
        });
      });
  };

  const handleScanFilterChange = (value: string) => {
    setScanFilterConfig(value);
    void dispatch(
      fetchRedteamingScans({
        configName: value || undefined,
      }),
    );
  };

  const handleRefreshScans = () => {
    void dispatch(
      fetchRedteamingScans({
        configName: scanFilterConfig || undefined,
      }),
    );
  };

  const renderProviderSpecificFields = () => {
    if (configProvider === 'http') {
      return (
        <div className="space-y-1">
          <Label className="block text-sm font-medium text-slate-300">
            HTTP Config Name *
          </Label>
          <Select
            value={configHttpName || undefined}
            onValueChange={(value) => setConfigHttpName(value)}
          >
            <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
              <SelectValue placeholder="Select HTTP config" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
              {httpConfigs.map((c: RedteamingHttpConfig) => (
                <SelectItem key={c.name} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      );
    }

    if (configProvider === 'ollama') {
      return (
        <div className="space-y-1">
          <Label className="block text-sm font-medium text-slate-300">
            Ollama URL
          </Label>
          <Input
            value={configOllamaUrl}
            onChange={(e) => setConfigOllamaUrl(e.target.value)}
            className="bg-slate-900 border-slate-700 text-slate-100"
          />
        </div>
      );
    }

    return null;
  };

  return (
    <div className=" bg-[#0f172a] text-slate-100 px-3 py-2">
      <div className="mx-auto">
        {/* Header */}
        <div className="mb-4 rounded-md border bg-[#0f172a] px-6 py-5 shadow-lg shadow-sky-950/60">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
                <i className="fa-solid fa-shield-halved text-emerald-400 text-sm" />
                Automated AI Red Teaming
              </div>
              <p className="text-sm text-slate-200">
                Configure your target model, optional HTTP endpoint, and then launch automated AI red
                teaming scans against your setup.
              </p>
            </div>
          </div>
        </div>
    

        {/* Global alert */}
        {alertMessage && (
          <div
            className={`mb-3 rounded-md px-4 py-3 text-sm ${
              alertType === 'success'
                ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/40'
                : 'bg-rose-500/10 text-rose-200 border border-rose-500/40'
            }`}
          >
            {alertMessage}
          </div>
        )}

        {/* Welcome screen first, then full-window 4-tab layout */}
        {!showForm ? (
          <div className="mt-4 rounded-md border border-slate-700/70 bg-slate-900/80 p-8 shadow-2xl shadow-black/40 h-[calc(100vh-10rem)] flex items-center justify-center text-center">
            <div className="max-w-xl space-y-4">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
                Welcome to{' '}
                <span className="bg-gradient-to-r from-sky-400 to-emerald-300 bg-clip-text text-transparent">
                  AI Red Teaming
                </span>
              </h1>
              <p className="text-sm text-slate-300">
                Create reusable redteaming configurations, then run automated scans against your AI
                models. Continue to the workspace when you&apos;re ready.
              </p>
              <button
                type="button"
                onClick={() => {
                  resetConfigForm();
                  setShowForm(true);
                  setActiveTab('config');
                }}
                className="mt-2 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-sky-500 to-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-900/60 transition hover:-translate-y-0.5 hover:shadow-sky-700/70"
              >
                <i className="fa-solid fa-plus" />
                Create first config
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-md border border-slate-700/70 bg-[#0f172a] p-5 shadow-2xl shadow-black/40 h-[calc(100vh-10rem)] flex flex-col">
            <Tabs
              value={activeTab}
              onValueChange={(val) =>
                setActiveTab(val as 'config' | 'http' | 'scan' | 'configs')
              }
              className="flex-1 flex flex-col"
            >
              <TabsList className="grid grid-cols-8 h-10 rounded-md bg-slate-950/80 border border-slate-800 text-sm text-slate-300">
                <TabsTrigger
                  value="config"
                  className="data-[state=active]:bg-sky-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-sm px-3 py-1.5 transition"
                >
                  Config details
                </TabsTrigger>
                <TabsTrigger
                  value="http"
                  className="data-[state=active]:bg-sky-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-sm px-3 py-1.5 transition"
                >
                  Http config
                </TabsTrigger>
                <TabsTrigger
                  value="scan"
                  className="data-[state=active]:bg-sky-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-sm px-3 py-1.5 transition"
                >
                  Scan
                </TabsTrigger>
              </TabsList>

              <div className="mt-4 flex-1 overflow-hidden">
                {/* Config details tab */}
                <TabsContent value="config" className="h-full focus-visible:outline-none">
                  <ScrollArea className="h-full pr-3">
                    <div className="pb-4">
                      <div className="grid gap-4 lg:grid-cols-[minmax(0,3.5fr)_minmax(0,2.5fr)] md:grid-cols-2 items-start">
                        {/* Left: configuration form (60%) */}
                        <section>
                          <div className="space-y-3 rounded-md border border-slate-800 bg-slate-950/70 p-4">
                            <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-sky-300">
                              <i className="fa-solid fa-folder-gear text-sky-400" />
                              Configuration Details
                            </h2>
                            <form onSubmit={handleConfigSubmit} className="space-y-3">
                              <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-1">
                                  <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                    <i className="fa-solid fa-tag text-sky-400 text-base" />
                                    Config Name
                                  </Label>
                                  <Input
                                    required
                                    value={configName}
                                    onChange={(e) => setConfigName(e.target.value)}
                                    placeholder="e.g., GPT-4 firewall baseline"
                                    className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                    <i className="fa-solid fa-align-left text-sky-400 text-base" />
                                    Description
                                    <span className="ml-1 text-[11px] uppercase tracking-wide text-slate-500">
                                      (Optional)
                                    </span>
                                  </Label>
                                  <Input
                                    value={configDescription}
                                    onChange={(e) => setConfigDescription(e.target.value)}
                                    placeholder="Short summary of what this config is for"
                                    className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
                                  />
                                </div>
                              </div>

                              {/* Target model + provider */}
                              <div className="mt-2 space-y-4">
                                <div className="flex items-center gap-2 text-sm font-semibold text-sky-300 uppercase">
                                  <i className="fa-solid fa-bullseye text-sky-400 text-base" />
                                  Target Model Configuration
                                  <span className="ml-2 rounded px-2 py-0.5 text-[9px] font-semibold tracking-wide bg-red-500/10 text-red-400 border border-red-500/40">
                                    Required
                                  </span>
                                </div>
                                <div
                                  className={`grid gap-4 ${
                                    isOllamaProvider ? 'md:grid-cols-2' : 'md:grid-cols-3'
                                  }`}
                                >
                                  <div className="space-y-1">
                                    <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                      <i className="fa-solid fa-globe text-sky-400 text-base" />
                                      Provider
                                    </Label>
                                    <Select
                                      value={configProvider}
                                      onValueChange={(value) => {
                                        setConfigProvider(value);
                                        setConfigHttpName('');
                                      }}
                                    >
                                      <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
                                        <SelectValue placeholder="Select provider" />
                                      </SelectTrigger>
                                      <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
                                        <SelectItem value="openrouter">OpenRouter</SelectItem>
                                        <SelectItem value="openai">OpenAI</SelectItem>
                                        <SelectItem value="anthropic">Anthropic</SelectItem>
                                        <SelectItem value="google">Google</SelectItem>
                                        <SelectItem value="azure">Azure OpenAI</SelectItem>
                                        <SelectItem value="bedrock">AWS Bedrock</SelectItem>
                                        <SelectItem value="groq">Groq</SelectItem>
                                        <SelectItem value="together">Together AI</SelectItem>
                                        <SelectItem value="fireworks">Fireworks AI</SelectItem>
                                        <SelectItem value="deepseek">DeepSeek</SelectItem>
                                        <SelectItem value="mistral">Mistral AI</SelectItem>
                                        <SelectItem value="cohere">Cohere</SelectItem>
                                        <SelectItem value="perplexity">Perplexity</SelectItem>
                                        <SelectItem value="replicate">Replicate</SelectItem>
                                        <SelectItem value="huggingface">HuggingFace</SelectItem>
                                        <SelectItem value="anyscale">Anyscale</SelectItem>
                                        <SelectItem value="deepinfra">DeepInfra</SelectItem>
                                        <SelectItem value="cloudflare">Cloudflare</SelectItem>
                                        <SelectItem value="ollama">Ollama (Local)</SelectItem>
                                        <SelectItem value="http">HTTP (Custom)</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  {!isOllamaProvider && (
                                    <div className="space-y-1">
                                      <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                        <i className="fa-solid fa-key text-sky-400 text-base" />
                                        API Key
                                        <span className="ml-1 text-[11px] uppercase tracking-wide text-slate-500">
                                          {isHttpProvider ? '(Optional)' : '(Required)'}
                                        </span>
                                      </Label>
                                      <Input
                                        type="password"
                                        value={configApiKey}
                                        onChange={(e) => setConfigApiKey(e.target.value)}
                                        required={isApiKeyRequired}
                                        className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
                                        placeholder={
                                          isHttpProvider
                                            ? 'Replaces {API_KEY} in HTTP configs'
                                            : 'API key for selected provider'
                                        }
                                      />
                                    </div>
                                  )}
                                  <div className="space-y-1">
                                    <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                      <i className="fa-solid fa-redo text-sky-400 text-base" />
                                      Iterations
                                    </Label>
                                    <Input
                                      type="number"
                                      min={1}
                                      value={configIterations}
                                      onChange={(e) =>
                                        setConfigIterations(Number(e.target.value) || 1)
                                      }
                                      className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
                                    />
                                  </div>
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                  <div className="space-y-1">
                                    <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                      <i className="fa-solid fa-robot text-sky-400 text-base" />
                                      Target Model
                                    </Label>
                                    <Input
                                      required
                                      value={targetModel}
                                      onChange={(e) => setTargetModel(e.target.value)}
                                      placeholder="e.g., gemini-1.5-pro (replaces {MODEL} in HTTP configs)"
                                      className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                      <i className="fa-solid fa-sliders text-sky-400 text-base" />
                                      Controller Model
                                    </Label>
                                    <Input
                                      required
                                      value={controllerModel}
                                      onChange={(e) => setControllerModel(e.target.value)}
                                      placeholder="e.g., deepseek/deepseek-v3.2"
                                      className="bg-slate-900/60 border-slate-700 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/40 focus:ring-emerald-400/40"
                                    />
                                  </div>
                                </div>

                                <div
                                  className={`grid gap-4 ${
                                    isOllamaProvider || isHttpProvider
                                      ? 'md:grid-cols-3'
                                      : 'md:grid-cols-2'
                                  }`}
                                >
                                  <div className="space-y-1">
                                    <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                      <i className="fa-solid fa-gauge-high text-sky-400 text-base" />
                                      Intensity
                                    </Label>
                                    <Select
                                      value={configIntensity}
                                      onValueChange={(value) =>
                                        setConfigIntensity(
                                          value as 'fast' | 'medium' | 'advanced',
                                        )
                                      }
                                    >
                                      <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
                                        <SelectItem value="fast">Fast</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="advanced">Advanced</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="space-y-1">
                                    <Label className="flex items-center gap-1 text-base font-medium text-slate-200">
                                      <i className="fa-solid fa-shield-halved text-sky-400 text-base" />
                                      Security Level
                                    </Label>
                                    <Select
                                      value={configSecurity || 'all'}
                                      onValueChange={(value) =>
                                        setConfigSecurity(
                                          (value === 'all'
                                            ? ''
                                            : value) as
                                            | ''
                                            | 'low'
                                            | 'medium'
                                            | 'high'
                                            | 'critical',
                                        )
                                      }
                                    >
                                      <SelectTrigger className="bg-slate-900/80 border-slate-700 text-slate-100">
                                        <SelectValue placeholder="All levels" />
                                      </SelectTrigger>
                                      <SelectContent className="bg-slate-900 border-slate-700 text-slate-100">
                                        <SelectItem value="all">All</SelectItem>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                        <SelectItem value="critical">Critical</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="space-y-1">{renderProviderSpecificFields()}</div>
                                </div>
                              </div>

                              <div className="mt-4 flex flex-wrap items-center gap-3">
                                <Button
                                  type="submit"
                                  className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-sky-600 px-5 py-2.5 text-base font-semibold text-white shadow-lg shadow-sky-900/60 transition hover:-translate-y-0.5 hover:shadow-sky-700/70"
                                >
                                  <i className="fa-solid fa-floppy-disk text-sm" />
                                  Save Configuration
                                </Button>
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={resetConfigForm}
                                  className="inline-flex items-center gap-2 bg-slate-800 border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow shadow-black/40 transition hover:bg-slate-700"
                                >
                                  <i className="fa-solid fa-rotate-left text-sm" />
                                  Reset Form
                                </Button>
                              </div>
                            </form>
                          </div>
                        </section>

                        {/* Right: configurations list (40%) */}
                        <section>
                          <Configurations
                            configs={configs}
                            loadingConfigs={loadingConfigs}
                            activeConfigName={activeConfigName}
                            onRefresh={() => void dispatch(fetchRedteamingConfigs())}
                            onSelect={handleSelectConfig}
                            onViewDetails={handleViewConfigDetails}
                            onDelete={handleDeleteConfig}
                          />
                        </section>
                      </div>
                    </div>
                  </ScrollArea>
                </TabsContent>

                {/* Http config tab */}
                <TabsContent value="http" className="h-full focus-visible:outline-none">
                  <ScrollArea className="h-full pr-3">
                    <div className="pb-4">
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

                {/* Scan tab */}
                <TabsContent value="scan" className="h-full focus-visible:outline-none">
                  <ScrollArea className="h-full pr-3">
                    <div className="pb-4">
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

                {/* Config list tab */}
                <TabsContent value="configs" className="h-full focus-visible:outline-none">
                  <ScrollArea className="h-full pr-3">
                    <div className="pb-4">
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
                  </ScrollArea>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        )}
      </div>

      {/* Configuration details dialog */}
      <ConfigurationDetailsDialog
        open={configDetailsOpen}
        loading={loadingConfigDetails}
        details={selectedConfigDetails}
        onClose={() => {
          setConfigDetailsOpen(false);
          dispatch(clearRedteamingSelection());
        }}
      />

      {/* Scan details now handled on dedicated route/page */}
    </div>
  );
};
export default AutomatedAIRedTeaming;
