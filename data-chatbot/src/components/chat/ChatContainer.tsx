'use client';

import { useChat } from '@ai-sdk/react';
import { useRef, useEffect, useState, useCallback } from 'react';
import { MessageBubble } from './MessageBubble';
import { InputBar } from './InputBar';
import { StreamingIndicator } from './StreamingIndicator';
import { SuggestedQuestions } from '../sidebar/SuggestedQuestions';

function getMessageText(parts: Array<{ type: string; text?: string }>): string {
  return parts
    .filter((p) => p.type === 'text')
    .map((p) => p.text || '')
    .join('');
}

function getToolInvocations(parts: Array<{ type: string; [key: string]: unknown }>) {
  return parts.filter((p) => p.type === 'tool-invocation') as Array<{
    type: 'tool-invocation';
    toolCallId: string;
    toolName: string;
    args: Record<string, unknown>;
    state: 'call' | 'result' | 'partial-call';
    result?: unknown;
  }>;
}

export function ChatContainer() {
  const { messages, status, sendMessage } = useChat();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hasMessages, setHasMessages] = useState(false);
  const isLoading = status === 'streaming' || status === 'submitted';

  useEffect(() => {
    setHasMessages(messages.length > 0);
  }, [messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(
    (text: string) => {
      sendMessage({ role: 'user', parts: [{ type: 'text' as const, text }] });
    },
    [sendMessage]
  );

  if (!hasMessages) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex-1 flex items-center justify-center">
          <SuggestedQuestions onSelect={handleSend} />
        </div>
        <InputBar onSend={handleSend} isLoading={isLoading} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              role={message.role as 'user' | 'assistant'}
              content={getMessageText(message.parts as Array<{ type: string; text?: string }>)}
              toolInvocations={getToolInvocations(message.parts as Array<{ type: string }>)}
              onFollowUpClick={handleSend}
            />
          ))}
          {isLoading && <StreamingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <InputBar onSend={handleSend} isLoading={isLoading} />
    </div>
  );
}
