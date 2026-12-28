import React, { createContext, useContext, useState } from 'react';

const CFM_STORAGE_KEY = 'll-cfm-2027';

function getInitialCfm(): boolean {
  try {
    return localStorage.getItem(CFM_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

interface CfmContextValue {
  showCfmBonus: boolean;
  toggleCfmBonus: () => void;
}

const CfmContext = createContext<CfmContextValue | null>(null);

export function CfmProvider({ children }: { children: React.ReactNode }) {
  const [showCfmBonus, setShowCfmBonus] = useState<boolean>(getInitialCfm);

  const toggleCfmBonus = () => {
    setShowCfmBonus((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(CFM_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <CfmContext.Provider value={{ showCfmBonus, toggleCfmBonus }}>
      {children}
    </CfmContext.Provider>
  );
}

export function useCfm(): CfmContextValue {
  const ctx = useContext(CfmContext);
  if (!ctx) throw new Error('useCfm must be used inside CfmProvider');
  return ctx;
}
