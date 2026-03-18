'use client';

import type { Conversation } from '@/types/chat';

interface ConversationListProps {
  conversations: Conversation[];
  activeId?: string;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  onDelete,
}: ConversationListProps) {
  if (conversations.length === 0) {
    return (
      <div className="p-4 text-sm text-zinc-500 text-center">
        אין שיחות קודמות
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 p-2">
      {conversations.map((conv) => (
        <div
          key={conv.id}
          className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${
            activeId === conv.id
              ? 'bg-zinc-700 text-zinc-100'
              : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
          }`}
          onClick={() => onSelect(conv.id)}
        >
          <span className="text-sm truncate flex-1">{conv.title}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(conv.id);
            }}
            className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-600 transition-all"
            aria-label="מחק שיחה"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 3l8 8M11 3l-8 8" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
