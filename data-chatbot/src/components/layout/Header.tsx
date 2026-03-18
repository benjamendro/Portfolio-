'use client';

interface HeaderProps {
  onToggleSidebar: () => void;
  onNewChat: () => void;
}

export function Header({ onToggleSidebar, onNewChat }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-950">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
          aria-label="תפריט"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 5h14M3 10h14M3 15h14" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold text-zinc-100">
          מרכז הידע - גליל מזרחי
        </h1>
      </div>
      <button
        onClick={onNewChat}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 3v10M3 8h10" />
        </svg>
        שיחה חדשה
      </button>
    </header>
  );
}
