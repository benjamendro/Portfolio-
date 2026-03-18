'use client';

import { createContext, useContext, type ReactNode } from 'react';

const RTLContext = createContext({ direction: 'rtl' as const });

export function useRTL() {
  return useContext(RTLContext);
}

export function RTLProvider({ children }: { children: ReactNode }) {
  return (
    <RTLContext.Provider value={{ direction: 'rtl' }}>
      <div dir="rtl" className="h-full">
        {children}
      </div>
    </RTLContext.Provider>
  );
}
