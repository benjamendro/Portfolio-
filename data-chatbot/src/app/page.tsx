'use client';

import { useState, useCallback, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { ChatContainer } from '@/components/chat/ChatContainer';
import { ConversationList } from '@/components/sidebar/ConversationList';
import type { Conversation } from '@/types/chat';

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string>();

  useEffect(() => {
    fetch('/api/conversations')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setConversations(data);
        }
      })
      .catch(() => {
        // Silently fail - conversations are optional for v1
      });
  }, []);

  const handleNewChat = useCallback(() => {
    setActiveConversationId(undefined);
    // Force re-render of ChatContainer by using key
    window.location.reload();
  }, []);

  const handleSelectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setSidebarOpen(false);
  }, []);

  const handleDeleteConversation = useCallback((id: string) => {
    fetch(`/api/conversations?id=${id}`, { method: 'DELETE' })
      .then(() => {
        setConversations((prev) => prev.filter((c) => c.id !== id));
        if (activeConversationId === id) {
          setActiveConversationId(undefined);
        }
      })
      .catch(console.error);
  }, [activeConversationId]);

  return (
    <div className="flex flex-col h-screen">
      <Header
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onNewChat={handleNewChat}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`${
            sidebarOpen ? 'w-72' : 'w-0'
          } transition-all duration-300 overflow-hidden bg-zinc-900 border-l border-zinc-800 flex-shrink-0`}
        >
          <div className="w-72 h-full overflow-y-auto">
            <div className="p-3 border-b border-zinc-800">
              <h2 className="text-sm font-medium text-zinc-400">שיחות קודמות</h2>
            </div>
            <ConversationList
              conversations={conversations}
              activeId={activeConversationId}
              onSelect={handleSelectConversation}
              onDelete={handleDeleteConversation}
            />
          </div>
        </div>

        {/* Main chat area */}
        <div className="flex-1 overflow-hidden">
          <ChatContainer />
        </div>
      </div>
    </div>
  );
}
