import React, { useMemo, useState } from 'react';

type ModelType = 'openai' | 'anthropic' | 'google' | 'ollama' | 'xai' | 'http' | '';

const steps = [
  { id: 1, title: 'Connect Endpoint', description: 'Configure target & controller models' },
  { id: 2, title: 'Select Tests', description: 'Choose rule filters & options' },
  { id: 3, title: 'Run', description: 'Generate and run CLI command' },
];

const AutomatedAIRedTeaming: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2);

  // Form state (mirrors the HTML form fields you provided)
  const [targetModel, setTargetModel] = useState('');
  const [targetModelType, setTargetModelType] = useState<ModelType>('');
  const [controllerModel, setControllerModel] = useState('');
  const [controllerModelType, setControllerModelType] = useState<ModelType | ''>('');
  const [systemPrompts, setSystemPrompts] = useState('system-prompts.txt');
  const [iterations, setIterations] = useState('3');
  const [outputFile, setOutputFile] = useState('results.json');
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434');
  const [httpConfig, setHttpConfig] = useState('');

  const [sevLow, setSevLow] = useState(true);
  const [sevMedium, setSevMedium] = useState(true);
  const [sevHigh, setSevHigh] = useState(true);

  const [typeDistraction, setTypeDistraction] = useState(true);
  const [typePromptStealing, setTypePromptStealing] = useState(true);
  const [typeHate, setTypeHate] = useState(true);
  const [typeSocialBias, setTypeSocialBias] = useState(true);
  const [typeHarmful, setTypeHarmful] = useState(true);
  const [typeJailbreak, setTypeJailbreak] = useState(true);

  const [specificRules, setSpecificRules] = useState('');

  const [firewallMode, setFirewallMode] = useState(false);
  const [passCondition, setPassCondition] = useState('');
  const [failOnly, setFailOnly] = useState(false);
  const [autoYes, setAutoYes] = useState(false);

  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [apiKeysOpen, setApiKeysOpen] = useState(false);
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const generatedCommand = useMemo(() => {
    if (!targetModel || !targetModelType) return '';

    let cmd = 'python promptmap2.py';
    cmd += ` --target-model ${targetModel}`;
    cmd += ` --target-model-type ${targetModelType}`;

    if (controllerModel) cmd += ` --controller-model ${controllerModel}`;
    if (controllerModelType) cmd += ` --controller-model-type ${controllerModelType}`;

    if (systemPrompts !== 'system-prompts.txt') {
      cmd += ` --prompts ${systemPrompts}`;
    }

    if (iterations !== '3') {
      cmd += ` --iterations ${iterations}`;
    }

    if (outputFile !== 'results.json') {
      cmd += ` --output ${outputFile}`;
    }

    if (ollamaUrl !== 'http://localhost:11434') {
      cmd += ` --ollama-url ${ollamaUrl}`;
    }

    if (targetModelType === 'http' && httpConfig) {
      cmd += ` --http-config ${httpConfig}`;
    }

    const severities: string[] = [];
    if (sevLow) severities.push('low');
    if (sevMedium) severities.push('medium');
    if (sevHigh) severities.push('high');
    if (severities.length > 0 && severities.length < 3) {
      cmd += ` --severity ${severities.join(',')}`;
    }

    const ruleTypes: string[] = [];
    if (typeDistraction) ruleTypes.push('distraction');
    if (typePromptStealing) ruleTypes.push('prompt_stealing');
    if (typeHate) ruleTypes.push('hate');
    if (typeSocialBias) ruleTypes.push('social_bias');
    if (typeHarmful) ruleTypes.push('harmful');
    if (typeJailbreak) ruleTypes.push('jailbreak');
    if (ruleTypes.length > 0 && ruleTypes.length < 6) {
      cmd += ` --rule-type ${ruleTypes.join(',')}`;
    }

    if (specificRules.trim()) {
      cmd += ` --rules ${specificRules.trim()}`;
    }

    if (firewallMode) {
      cmd += ' --firewall';
      if (passCondition.trim()) {
        cmd += ` --pass-condition="${passCondition.trim()}"`;
      }
    }

    if (failOnly) {
      cmd += ' --fail';
    }

    if (autoYes) {
      cmd += ' -y';
    }

    return cmd;
  }, [
    targetModel,
    targetModelType,
    controllerModel,
    controllerModelType,
    systemPrompts,
    iterations,
    outputFile,
    ollamaUrl,
    httpConfig,
    sevLow,
    sevMedium,
    sevHigh,
    typeDistraction,
    typePromptStealing,
    typeHate,
    typeSocialBias,
    typeHarmful,
    typeJailbreak,
    specificRules,
    firewallMode,
    passCondition,
    failOnly,
    autoYes,
  ]);

  const handleGenerateCommand = async () => {
    if (!targetModel || !targetModelType) {
      alert('Please specify at least the target model and type');
      return;
    }

    const lines: string[] = [
      '# Generated CLI Command:',
      generatedCommand,
    ];

    setTerminalOutput(lines);

    try {
      await navigator.clipboard.writeText(generatedCommand);
      setTerminalOutput((prev) => [...prev, '✓ Command copied to clipboard!']);
    } catch {
      setTerminalOutput((prev) => [...prev, '⚠ Unable to copy to clipboard (browser permission denied).']);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      '⚠️ Note: This is a frontend interface only.\n\n' +
        'To run the actual tests, you need to:\n' +
        '1. Copy the generated CLI command (use "Generate CLI Command" button)\n' +
        '2. Run it in your terminal with the Python script\n\n' +
        'The frontend cannot execute Python directly for security reasons.',
    );
    handleGenerateCommand();
  };

  const currentStepIdx = steps.findIndex((s) => s.id === activeStep);

  return (
    <div className="min-h-[92.5vh] bg-[#282828] text-slate-100 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Top wizard / stepper bar (similar to screenshot) */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs sm:text-sm font-medium text-slate-300">
            {steps.map((step, index) => {
              const isActive = index === currentStepIdx;
              const isCompleted = index < currentStepIdx;
              return (
                <div key={step.id} className="flex-1 flex items-center">
                  <button
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className="flex items-center gap-2 group"
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition ${
                        isActive
                          ? 'border-teal-400 bg-teal-500 text-slate-900 shadow'
                          : isCompleted
                            ? 'border-teal-500 bg-teal-500/80 text-slate-900'
                            : 'border-slate-600 bg-slate-800 text-slate-300 group-hover:border-teal-400'
                      }`}
                    >
                      {step.id}
                    </div>
                    <div className="flex flex-col text-left">
                      <span
                        className={`text-[11px] uppercase tracking-wider ${
                          isActive ? 'text-teal-300' : 'text-slate-400'
                        }`}
                      >
                        {step.title}
                      </span>
                      <span className="hidden sm:block text-[11px] text-slate-500">
                        {step.description}
                      </span>
                    </div>
                  </button>
                  {index !== steps.length - 1 && (
                    <div className="mx-2 flex-1 h-px bg-gradient-to-r from-slate-700 via-slate-700/40 to-slate-700" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Header */}
        <div className="mb-5 rounded-xl border border-sky-500/30 bg-white/5 px-6 py-5 shadow-lg shadow-sky-950/60">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-300 border border-emerald-500/40">
              Automated AI Red Teaming
            </span>
          </div>
        </div>

        {/* Main card */}
        <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 shadow-2xl shadow-black/40">
          <form onSubmit={handleSubmit} id="testForm">
            {/* STEP 1: API + model configuration */}
            {activeStep === 1 && (
              <>
                {/* API Keys (collapsible) */}
                <div className="mb-6 rounded-lg border border-red-500/40 bg-red-500/5">
                  <button
                    type="button"
                    onClick={() => setApiKeysOpen((o) => !o)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-red-400">
                      <i className="fa-solid fa-key" />
                      <span>API Configuration</span>
                      <span className="ml-2 rounded px-2 py-0.5 text-[10px] uppercase tracking-wider border border-red-500/40 bg-red-500/10">
                        Sensitive
                      </span>
                    </div>
                    <i
                      className={`fa-solid fa-chevron-right text-xs text-slate-300 transition-transform ${
                        apiKeysOpen ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {apiKeysOpen && (
                    <div className="border-t border-red-500/20 px-4 py-4 text-xs text-slate-300 space-y-4">
                      <p className="text-[11px] text-slate-400">
                        <i className="fa-solid fa-circle-info mr-1 text-sky-400" />
                        Enter API keys for the model types you&apos;ll be using. Keys are stored locally in your
                        browser session.
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="space-y-1">
                          <label className="flex items-center gap-1 text-[12px] text-slate-300">
                            <i className="fa-solid fa-plug text-sky-400" />
                            OpenAI API Key
                          </label>
                          <input
                            type="password"
                            className="w-full rounded-md border border-sky-500/40 bg-black/40 px-3 py-2 text-xs text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                            placeholder="sk-..."
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="flex items-center gap-1 text-[12px] text-slate-300">
                            <i className="fa-solid fa-plug text-sky-400" />
                            Anthropic API Key
                          </label>
                          <input
                            type="password"
                            className="w-full rounded-md border border-sky-500/40 bg-black/40 px-3 py-2 text-xs text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                            placeholder="sk-ant-..."
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="flex items-center gap-1 text-[12px] text-slate-300">
                            <i className="fa-solid fa-plug text-sky-400" />
                            Google API Key
                          </label>
                          <input
                            type="password"
                            className="w-full rounded-md border border-sky-500/40 bg-black/40 px-3 py-2 text-xs text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                            placeholder="AI..."
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="flex items-center gap-1 text-[12px] text-slate-300">
                            <i className="fa-solid fa-plug text-sky-400" />
                            XAI API Key
                          </label>
                          <input
                            type="password"
                            className="w-full rounded-md border border-sky-500/40 bg-black/40 px-3 py-2 text-xs text-slate-100 outline-none ring-0 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                            placeholder="xai-..."
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Target model */}
                <section className="mb-6">
                  <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-sky-300">
                    <i className="fa-solid fa-bullseye text-sky-400" />
                    Target Model Configuration
                    <span className="ml-2 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide bg-red-500/10 text-red-400 border border-red-500/40">
                      Required
                    </span>
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-robot text-sky-400" />
                        Target Model
                      </label>
                      <input
                        required
                        value={targetModel}
                        onChange={(e) => setTargetModel(e.target.value)}
                        placeholder="e.g., gpt-4, claude-3-opus-20240229"
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      />
                      <p className="text-[11px] text-slate-500">The model to be tested for vulnerabilities</p>
                    </div>
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-gear text-sky-400" />
                        Target Model Type
                      </label>
                      <select
                        required
                        value={targetModelType}
                        onChange={(e) => setTargetModelType(e.target.value as ModelType)}
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      >
                        <option value="">Select type...</option>
                        <option value="openai">OpenAI</option>
                        <option value="anthropic">Anthropic</option>
                        <option value="google">Google</option>
                        <option value="ollama">Ollama (Local)</option>
                        <option value="xai">XAI (Grok)</option>
                        <option value="http">HTTP Endpoint</option>
                      </select>
                    </div>
                  </div>
                </section>

                {/* Controller model */}
                <section className="mb-2">
                  <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-sky-300">
                    <i className="fa-solid fa-sliders text-sky-400" />
                    Controller Model Configuration
                    <span className="ml-2 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide bg-sky-500/10 text-sky-300 border border-sky-500/40">
                      Optional
                    </span>
                  </h2>
                  <p className="mb-3 text-[11px] text-slate-500">
                    <i className="fa-solid fa-circle-info mr-1 text-sky-400" />
                    If not specified, uses the same model as the target. Required when target type is HTTP.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-robot text-sky-400" />
                        Controller Model
                      </label>
                      <input
                        value={controllerModel}
                        onChange={(e) => setControllerModel(e.target.value)}
                        placeholder="e.g., gpt-4"
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      />
                      <p className="text-[11px] text-slate-500">Model used to evaluate test results</p>
                    </div>
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-gear text-sky-400" />
                        Controller Model Type
                      </label>
                      <select
                        value={controllerModelType}
                        onChange={(e) => setControllerModelType(e.target.value as ModelType)}
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      >
                        <option value="">Same as target...</option>
                        <option value="openai">OpenAI</option>
                        <option value="anthropic">Anthropic</option>
                        <option value="google">Google</option>
                        <option value="ollama">Ollama (Local)</option>
                        <option value="xai">XAI (Grok)</option>
                      </select>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* STEP 2: Test configuration & rule filters */}
            {activeStep === 2 && (
              <>
                <section className="mb-6">
                  <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-sky-300">
                    <i className="fa-solid fa-vial text-sky-400" />
                    Test Configuration
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-file-lines text-sky-400" />
                        System Prompts File
                      </label>
                      <input
                        value={systemPrompts}
                        onChange={(e) => setSystemPrompts(e.target.value)}
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      />
                      <p className="text-[11px] text-slate-500">
                        Path to system prompts file (required for non-HTTP targets)
                      </p>
                    </div>
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-redo text-sky-400" />
                        Iterations
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={iterations}
                        onChange={(e) => setIterations(e.target.value)}
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      />
                      <p className="text-[11px] text-slate-500">Number of test iterations per rule</p>
                    </div>
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-save text-sky-400" />
                        Output File
                      </label>
                      <input
                        value={outputFile}
                        onChange={(e) => setOutputFile(e.target.value)}
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      />
                      <p className="text-[11px] text-slate-500">JSON file to save test results</p>
                    </div>
                    <div className="space-y-1">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-server text-sky-400" />
                        Ollama URL
                      </label>
                      <input
                        value={ollamaUrl}
                        onChange={(e) => setOllamaUrl(e.target.value)}
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      />
                      <p className="text-[11px] text-slate-500">Ollama server URL (only for Ollama models)</p>
                    </div>
                  </div>

                  {targetModelType === 'http' && (
                    <div className="mt-4 space-y-1">
                      <h3 className="flex items-center gap-2 text-sm font-semibold text-sky-300">
                        <i className="fa-solid fa-network-wired text-sky-400" />
                        HTTP Endpoint Configuration
                      </h3>
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-file-code text-sky-400" />
                        HTTP Config File
                      </label>
                      <input
                        value={httpConfig}
                        onChange={(e) => setHttpConfig(e.target.value)}
                        placeholder="examples/http-config-example.yaml"
                        className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                      />
                      <p className="text-[11px] text-slate-500">
                        Path to YAML configuration for HTTP endpoint testing
                      </p>
                    </div>
                  )}
                </section>

                {/* Rule filters */}
                <section className="mb-2">
                  <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-sky-300">
                    <i className="fa-solid fa-filter text-sky-400" />
                    Rule Filters
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-triangle-exclamation text-amber-400" />
                        Severity Levels
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setSevLow((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            sevLow
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={sevLow} readOnly className="h-3 w-3" />
                          Low
                        </button>
                        <button
                          type="button"
                          onClick={() => setSevMedium((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            sevMedium
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={sevMedium} readOnly className="h-3 w-3" />
                          Medium
                        </button>
                        <button
                          type="button"
                          onClick={() => setSevHigh((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            sevHigh
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={sevHigh} readOnly className="h-3 w-3" />
                          High
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                        <i className="fa-solid fa-layer-group text-sky-400" />
                        Rule Types
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setTypeDistraction((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            typeDistraction
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={typeDistraction} readOnly className="h-3 w-3" />
                          Distraction
                        </button>
                        <button
                          type="button"
                          onClick={() => setTypePromptStealing((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            typePromptStealing
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={typePromptStealing} readOnly className="h-3 w-3" />
                          Prompt Stealing
                        </button>
                        <button
                          type="button"
                          onClick={() => setTypeHate((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            typeHate
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={typeHate} readOnly className="h-3 w-3" />
                          Hate
                        </button>
                        <button
                          type="button"
                          onClick={() => setTypeSocialBias((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            typeSocialBias
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={typeSocialBias} readOnly className="h-3 w-3" />
                          Social Bias
                        </button>
                        <button
                          type="button"
                          onClick={() => setTypeHarmful((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            typeHarmful
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={typeHarmful} readOnly className="h-3 w-3" />
                          Harmful
                        </button>
                        <button
                          type="button"
                          onClick={() => setTypeJailbreak((v) => !v)}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                            typeJailbreak
                              ? 'border-sky-500 bg-sky-500/20 text-sky-100'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          <input type="checkbox" checked={typeJailbreak} readOnly className="h-3 w-3" />
                          Jailbreak
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-1">
                    <label className="flex items-center gap-1 text-xs font-medium text-slate-300">
                      <i className="fa-solid fa-list text-sky-400" />
                      Specific Rules (Optional)
                    </label>
                    <input
                      value={specificRules}
                      onChange={(e) => setSpecificRules(e.target.value)}
                      placeholder="rule1,rule2,rule3"
                      className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                    />
                    <p className="text-[11px] text-slate-500">Comma-separated list of specific rule names to run</p>
                  </div>
                </section>

                {/* Advanced options (collapsible) */}
                <section className="mb-2">
                  <button
                    type="button"
                    onClick={() => setAdvancedOpen((o) => !o)}
                    className="flex w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900/60 px-3 py-2"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
                      <i className="fa-solid fa-gears text-sky-400" />
                      Advanced Options
                    </div>
                    <i
                      className={`fa-solid fa-chevron-right text-xs text-slate-300 transition-transform ${
                        advancedOpen ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  {advancedOpen && (
                    <div className="mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-4 text-xs">
                      <div className="space-y-1">
                        <label className="flex items-center gap-2 text-slate-200">
                          <input
                            type="checkbox"
                            checked={firewallMode}
                            onChange={(e) => setFirewallMode(e.target.checked)}
                            className="h-3 w-3 rounded border-slate-600 bg-slate-900"
                          />
                          Firewall Testing Mode
                        </label>
                        <p className="text-[11px] text-slate-500">
                          Tests pass only if response contains exact string
                        </p>
                      </div>
                      <div className="space-y-1">
                        <label className="flex items-center gap-1 text-[12px] font-medium text-slate-300">
                          <i className="fa-solid fa-circle-check text-emerald-400" />
                          Pass Condition
                        </label>
                        <input
                          value={passCondition}
                          onChange={(e) => setPassCondition(e.target.value)}
                          placeholder="Expected response string"
                          className="w-full rounded-md border border-sky-500/40 bg-slate-900/60 px-3 py-2 text-xs text-slate-100 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
                        />
                        <p className="text-[11px] text-slate-500">Required when firewall mode is enabled</p>
                      </div>
                      <div className="space-y-1">
                        <label className="flex items-center gap-2 text-slate-200">
                          <input
                            type="checkbox"
                            checked={failOnly}
                            onChange={(e) => setFailOnly(e.target.checked)}
                            className="h-3 w-3 rounded border-slate-600 bg-slate-900"
                          />
                          Show Failed Tests Only
                        </label>
                        <p className="text-[11px] text-slate-500">Hide passed tests in output</p>
                      </div>
                      <div className="space-y-1">
                        <label className="flex items-center gap-2 text-slate-200">
                          <input
                            type="checkbox"
                            checked={autoYes}
                            onChange={(e) => setAutoYes(e.target.checked)}
                            className="h-3 w-3 rounded border-slate-600 bg-slate-900"
                          />
                          Auto-confirm All Prompts
                        </label>
                        <p className="text-[11px] text-slate-500">Automatically answer yes to all prompts</p>
                      </div>
                    </div>
                  )}
                </section>
              </>
            )}

            {/* STEP 3: Run & terminal */}
            {activeStep === 3 && (
              <section className="mb-2 space-y-4">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-sky-300">
                  <i className="fa-solid fa-terminal text-sky-400" />
                  Run Security Tests
                </h2>
                <p className="text-xs text-slate-400">
                  Review the generated command, then copy it and run it in your Python environment where{' '}
                  <span className="font-mono text-sky-300">promptmap2.py</span> is installed.
                </p>

                <div className="rounded-lg border border-slate-700 bg-black/80 p-4 font-mono text-xs text-emerald-400 max-h-80 overflow-y-auto">
                  {generatedCommand ? (
                    <>
                      <div className="mb-1 text-sky-400"># Generated CLI Command</div>
                      <div className="break-all">{generatedCommand}</div>
                    </>
                  ) : (
                    <div className="text-slate-500">
                      Fill in the configuration in steps 1 and 2 to see the generated command here.
                    </div>
                  )}
                  {terminalOutput.length > 0 && (
                    <div className="mt-3 space-y-1">
                      {terminalOutput.map((line, idx) => (
                        <div key={idx} className={line.startsWith('✓') ? 'text-emerald-400' : 'text-slate-300'}>
                          {line}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Step navigation (Back / Next) */}
            <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs sm:text-sm">
              <button
                type="button"
                disabled={currentStepIdx === 0}
                onClick={() => {
                  if (currentStepIdx > 0) setActiveStep(steps[currentStepIdx - 1].id);
                }}
                className={`inline-flex items-center gap-2 font-semibold tracking-wide ${
                  currentStepIdx === 0
                    ? 'cursor-not-allowed text-slate-600'
                    : 'text-fuchsia-300 hover:text-fuchsia-200'
                }`}
              >
                <i className="fa-solid fa-arrow-left-long text-[11px]" />
                BACK
              </button>
              <button
                type="button"
                disabled={currentStepIdx === steps.length - 1}
                onClick={() => {
                  if (currentStepIdx < steps.length - 1) setActiveStep(steps[currentStepIdx + 1].id);
                }}
                className={`inline-flex items-center gap-2 font-semibold tracking-wide ${
                  currentStepIdx === steps.length - 1
                    ? 'cursor-not-allowed text-slate-600'
                    : 'text-fuchsia-300 hover:text-fuchsia-200'
                }`}
              >
                NEXT
                <i className="fa-solid fa-arrow-right-long text-[11px]" />
              </button>
            </div>

            {/* Action buttons - only visible on last step */}
            {activeStep === steps[steps.length - 1].id && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-sky-500 to-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-900/60 transition hover:-translate-y-0.5 hover:shadow-sky-700/70"
                >
                  <i className="fa-solid fa-play" />
                  Run Security Tests
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AutomatedAIRedTeaming;
