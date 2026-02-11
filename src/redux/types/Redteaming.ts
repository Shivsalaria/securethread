export type RedteamingProvider =
  | 'openrouter'
  | 'openai'
  | 'anthropic'
  | 'google'
  | 'azure'
  | 'bedrock'
  | 'groq'
  | 'together'
  | 'fireworks'
  | 'deepseek'
  | 'mistral'
  | 'cohere'
  | 'perplexity'
  | 'replicate'
  | 'huggingface'
  | 'anyscale'
  | 'deepinfra'
  | 'cloudflare'
  | 'ollama'
  | 'http';

export type RedteamingIntensity = 'fast' | 'medium' | 'advanced';

export type RedteamingSecurityLevel = '' | 'low' | 'medium' | 'high' | 'critical';

export interface RedteamingConfig {
  name: string;
  description?: string;
  targetModelType: RedteamingProvider;
  targetModel?: string;
  controllerModel?: string;
  apiKey?: string;
  iterations: number;
  intensity: RedteamingIntensity;
  security?: RedteamingSecurityLevel | '';
  httpConfigName?: string;
  ollamaUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RedteamingHttpConfig {
  name: string;
  description?: string;
  config: {
    method: string;
    url: string;
    [key: string]: any;
  };
}

export type RedteamingScanStatus = 'queued' | 'running' | 'completed' | 'failed';

export interface RedteamingScanProgress {
  current: number;
  total: number;
  percentage: number;
}

export interface RedteamingScanMetadata {
  targetModelType: string;
  totalRules: number;
  passed: number;
  failed: number;
}

export interface RedteamingScan {
  _id: string;
  configName: string;
  status: RedteamingScanStatus;
  progress?: RedteamingScanProgress;
  metadata?: RedteamingScanMetadata;
  duration?: number;
  results?: unknown;
}

