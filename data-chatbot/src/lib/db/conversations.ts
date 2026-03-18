import Database from 'better-sqlite3';
import path from 'path';
import { generateId } from '@/lib/utils/formatting';
import type { Conversation, ConversationWithMessages, Message } from '@/types/chat';

const DB_PATH = path.join(process.cwd(), 'data', 'chatbot.db');

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!db) {
    // Ensure data directory exists
    const fs = require('fs');
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initSchema(db);
  }
  return db;
}

function initSchema(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS conversations (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      conversation_id TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('user', 'assistant', 'system')),
      content TEXT NOT NULL,
      tool_calls TEXT,
      chart_data TEXT,
      sources TEXT,
      follow_ups TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_messages_conversation
      ON messages(conversation_id, created_at);
  `);
}

export function createConversation(title: string): Conversation {
  const db = getDb();
  const id = generateId();
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO conversations (id, title, created_at, updated_at) VALUES (?, ?, ?, ?)'
  ).run(id, title, now, now);

  return { id, title, createdAt: new Date(now), updatedAt: new Date(now) };
}

export function listConversations(): Conversation[] {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM conversations ORDER BY updated_at DESC')
    .all() as Array<{ id: string; title: string; created_at: string; updated_at: string }>;

  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    createdAt: new Date(r.created_at),
    updatedAt: new Date(r.updated_at),
  }));
}

export function getConversation(id: string): ConversationWithMessages | null {
  const db = getDb();
  const conv = db.prepare('SELECT * FROM conversations WHERE id = ?').get(id) as
    | { id: string; title: string; created_at: string; updated_at: string }
    | undefined;

  if (!conv) return null;

  const messages = db
    .prepare('SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ASC')
    .all(id) as Array<{
    id: string;
    conversation_id: string;
    role: string;
    content: string;
    tool_calls: string | null;
    chart_data: string | null;
    sources: string | null;
    follow_ups: string | null;
    created_at: string;
  }>;

  return {
    id: conv.id,
    title: conv.title,
    createdAt: new Date(conv.created_at),
    updatedAt: new Date(conv.updated_at),
    messages: messages.map((m) => ({
      id: m.id,
      role: m.role as Message['role'],
      content: m.content,
      toolCalls: m.tool_calls ? JSON.parse(m.tool_calls) : undefined,
      chartData: m.chart_data ? JSON.parse(m.chart_data) : undefined,
      sources: m.sources ? JSON.parse(m.sources) : undefined,
      followUps: m.follow_ups ? JSON.parse(m.follow_ups) : undefined,
      createdAt: new Date(m.created_at),
    })),
  };
}

export function addMessage(
  conversationId: string,
  message: Omit<Message, 'id' | 'createdAt'>
): Message {
  const db = getDb();
  const id = generateId();
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO messages (id, conversation_id, role, content, tool_calls, chart_data, sources, follow_ups, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    conversationId,
    message.role,
    message.content,
    message.toolCalls ? JSON.stringify(message.toolCalls) : null,
    message.chartData ? JSON.stringify(message.chartData) : null,
    message.sources ? JSON.stringify(message.sources) : null,
    message.followUps ? JSON.stringify(message.followUps) : null,
    now
  );

  // Update conversation timestamp
  db.prepare('UPDATE conversations SET updated_at = ? WHERE id = ?').run(now, conversationId);

  return { ...message, id, createdAt: new Date(now) };
}

export function deleteConversation(id: string): void {
  const db = getDb();
  db.prepare('DELETE FROM conversations WHERE id = ?').run(id);
}

export function updateConversationTitle(id: string, title: string): void {
  const db = getDb();
  db.prepare('UPDATE conversations SET title = ?, updated_at = datetime(?) WHERE id = ?').run(
    title,
    new Date().toISOString(),
    id
  );
}
