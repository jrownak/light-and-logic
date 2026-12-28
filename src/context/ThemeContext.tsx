import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeId = 'atelier' | 'blueprint' | 'nocturne' | 'meadow';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  tagline: string;
  scheme: 'light' | 'dark';
  swatches: [string, string, string];
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'atelier',
    name: 'Atelier',
    tagline: 'Warm editorial parchment, slate navy & brass',
    scheme: 'light',
    swatches: ['#faf7f2', '#1e3a5f', '#b68023'],
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    tagline: 'Technical drafting paper, cobalt & amber',
    scheme: 'light',
    swatches: ['#f2f6fb', '#1754a8', '#c96a16'],
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    tagline: 'Calm low-glare dark lab with gold & cyan',
    scheme: 'dark',
    swatches: ['#101720', '#e0b054', '#5cc4cf'],
  },
  {
    id: 'meadow',
    name: 'Meadow',
    tagline: 'Creation & stewardship — botanical cream & forest',
    scheme: 'light',
    swatches: ['#f5f7f2', '#265c42', '#b85d38'],
  },
];

const STORAGE_KEY = 'll-theme';

function isValidTheme(value: string | null): value is ThemeId {
  return value === 'atelier' || value === 'blueprint' || value === 'nocturne' || value === 'meadow';
}

function getInitialTheme(): ThemeId {
  const attr = document.documentElement.getAttribute('data-theme');
  if (isValidTheme(attr)) return attr;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isValidTheme(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'atelier';
}

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (next: ThemeId) => void;
  themes: ThemeMeta[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(getInitialTheme);

  const applyTheme = (next: ThemeId) => {
    const meta = THEMES.find((t) => t.id === next) ?? THEMES[0];
    document.documentElement.setAttribute('data-theme', meta.id);
    const schemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (schemeMeta) {
      schemeMeta.setAttribute('content', meta.scheme);
    }
  };

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isValidTheme(event.newValue)) {
        setThemeState(event.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setTheme = (next: ThemeId) => {
    setThemeState(next);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Theme still applies even if storage is blocked
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
