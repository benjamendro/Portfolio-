export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  toolCalls?: ToolCallInfo[];
  chartData?: ChartConfig;
  sources?: DataSource[];
  followUps?: string[];
  createdAt: Date;
}

export interface ToolCallInfo {
  id: string;
  toolName: string;
  status: 'loading' | 'success' | 'error';
  source: 'data.gov.il' | 'cbs' | 'internal';
  args?: Record<string, unknown>;
  result?: unknown;
  error?: string;
  durationMs?: number;
}

export interface ChartConfig {
  type: 'bar' | 'line' | 'pie';
  title: string;
  data: Record<string, unknown>[];
  xKey?: string;
  yKey?: string;
  yKeys?: string[];
  nameKey?: string;
  valueKey?: string;
  hebrewLabels?: Record<string, string>;
}

export interface DataSource {
  name: string;
  url: string;
  provider: 'data.gov.il' | 'cbs';
  datasetId?: string;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ConversationWithMessages extends Conversation {
  messages: Message[];
}
