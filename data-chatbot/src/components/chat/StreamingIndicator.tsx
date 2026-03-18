'use client';

export function StreamingIndicator() {
  return (
    <div className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400">
      <div className="flex gap-1">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0ms]" />
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:150ms]" />
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:300ms]" />
      </div>
      <span>חושב...</span>
    </div>
  );
}
