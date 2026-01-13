export interface ToolSuggestionRequestPayload {
  profile: string;
  path: string;
  technique_id?: string;
  technique_name?: string;
  target_context?: string;
  displayPath?: string;
}

export interface ToolSuggestionResponse {
  cached?: boolean;
  path: string;
  success?: boolean;
  suggestions: string;
  technique?: string;
  technique_id?: string;
  technique_name?: string;
  tokens_used?: Record<string, number>;
}

export interface ToolSuggestionRecord extends ToolSuggestionResponse {
  receivedAt: string;
  displayPath?: string;
}

export interface ToolSuggestionHistoryRequestPayload {
  profileId: string;
  path: string;
  page?: number;
  limit?: number;
}

export interface ToolSuggestionHistoryRefinement {
  _id?: string;
  feedback?: string;
  refinedContent?: string;
  refinedAt?: string;
  tokensUsed?: Record<string, number>;
}

export interface ToolSuggestionHistoryEntry {
  _id?: string;
  profileId?: string;
  path?: string;
  content?: string;
  technique?: string;
  modelName?: string;
  model?: string;
  version?: number | string;
  targetDescription?: string;
  tokensUsed?: Record<string, number>;
  refinementHistory?: ToolSuggestionHistoryRefinement[];
  createdAt?: string;
  updatedAt?: string;
  generatedAt?: string;
  lastRefinedAt?: string;
  status?: string;
}

