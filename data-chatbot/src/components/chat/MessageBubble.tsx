'use client';

import { ToolCallChip, getToolSource } from './ToolCallChip';
import { ChartRenderer } from '../charts/ChartRenderer';
import type { ChartConfig } from '@/types/chat';

interface ToolInvocation {
  type: 'tool-invocation';
  toolCallId: string;
  toolName: string;
  args: Record<string, unknown>;
  state: 'call' | 'result' | 'partial-call';
  result?: unknown;
}

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  toolInvocations?: ToolInvocation[];
  followUps?: string[];
  onFollowUpClick?: (question: string) => void;
}

function extractCharts(toolInvocations?: ToolInvocation[]): ChartConfig[] {
  if (!toolInvocations) return [];

  return toolInvocations
    .filter(
      (t) =>
        t.state === 'result' &&
        ['displayBarChart', 'displayLineChart', 'displayPieChart'].includes(t.toolName)
    )
    .map((t) => {
      const result = t.result as { chartType: string; config: Record<string, unknown> };
      return {
        type: result.chartType as ChartConfig['type'],
        ...result.config,
      } as ChartConfig;
    });
}

function extractFollowUps(toolInvocations?: ToolInvocation[]): string[] {
  if (!toolInvocations) return [];

  const followUpResult = toolInvocations.find(
    (t) => t.state === 'result' && t.toolName === 'suggestFollowUps'
  );

  if (followUpResult?.result) {
    return (followUpResult.result as { followUps: string[] }).followUps || [];
  }
  return [];
}

export function MessageBubble({
  role,
  content,
  toolInvocations,
  followUps: propFollowUps,
  onFollowUpClick,
}: MessageBubbleProps) {
  const isUser = role === 'user';
  const charts = extractCharts(toolInvocations);
  const followUps = propFollowUps?.length ? propFollowUps : extractFollowUps(toolInvocations);

  const toolChips = toolInvocations?.filter(
    (t) =>
      !['displayBarChart', 'displayLineChart', 'displayPieChart', 'suggestFollowUps'].includes(
        t.toolName
      )
  );

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-zinc-800 text-zinc-100'
        }`}
      >
        {toolChips && toolChips.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {toolChips.map((t) => (
              <ToolCallChip
                key={t.toolCallId}
                toolName={t.toolName}
                status={t.state === 'result' ? 'success' : 'loading'}
                source={getToolSource(t.toolName)}
              />
            ))}
          </div>
        )}

        {content && (
          <div className="whitespace-pre-wrap text-sm leading-relaxed">
            {content}
          </div>
        )}

        {charts.length > 0 && (
          <div className="mt-4 space-y-4">
            {charts.map((chart, i) => (
              <div key={i} className="bg-zinc-900 rounded-xl p-4">
                <ChartRenderer config={chart} />
              </div>
            ))}
          </div>
        )}

        {followUps.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {followUps.map((q, i) => (
              <button
                key={i}
                onClick={() => onFollowUpClick?.(q)}
                className="text-xs px-3 py-1.5 rounded-full border border-zinc-600 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors text-right"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
