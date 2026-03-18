import type { ChartConfig, DataSource } from '@/types/chat';

export interface AgentResponse {
  text: string;
  charts?: ChartConfig[];
  sources?: DataSource[];
  followUps?: string[];
  toolCalls?: Array<{
    toolName: string;
    args: Record<string, unknown>;
    result: unknown;
  }>;
}

export type DataSourceType = 'data.gov.il' | 'cbs' | 'both' | 'chat';
