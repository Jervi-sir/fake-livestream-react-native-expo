import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import type { LiveConfig, LiveSummary } from '@/types/live';

type LiveSessionContextValue = {
  config: LiveConfig | null;
  summary: LiveSummary | null;
  setConfig: (config: LiveConfig | null) => void;
  setSummary: (summary: LiveSummary | null) => void;
  resetSession: () => void;
};

const LiveSessionContext = createContext<LiveSessionContextValue | null>(null);

export function LiveSessionProvider({ children }: PropsWithChildren) {
  const [config, setConfig] = useState<LiveConfig | null>(null);
  const [summary, setSummary] = useState<LiveSummary | null>(null);

  const value = useMemo(
    () => ({
      config,
      summary,
      setConfig,
      setSummary,
      resetSession: () => {
        setConfig(null);
        setSummary(null);
      },
    }),
    [config, summary],
  );

  return <LiveSessionContext.Provider value={value}>{children}</LiveSessionContext.Provider>;
}

export function useLiveSession() {
  const context = useContext(LiveSessionContext);

  if (!context) {
    throw new Error('useLiveSession must be used within LiveSessionProvider');
  }

  return context;
}
