import React from 'react';
import { BookOpen, Compass, Cpu, Palette, Map, Home, Sparkles } from 'lucide-react';
import { useTheme, ThemeId } from '../context/ThemeContext';
import { useCfm } from '../context/CfmContext';

export type PageRoute = 'home' | 'roadmap' | 'labs' | 'framework' | 'theme-lab' | 'guide';

interface LayoutProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home size={16} aria-hidden="true" /> },
  { id: 'roadmap', label: '16-Week Map', icon: <Map size={16} aria-hidden="true" /> },
  { id: 'labs', label: 'Interactive Labs', icon: <Cpu size={16} aria-hidden="true" /> },
  { id: 'framework', label: 'AI Framework', icon: <Compass size={16} aria-hidden="true" /> },
  { id: 'theme-lab', label: 'Theme Lab', icon: <Palette size={16} aria-hidden="true" /> },
  { id: 'guide', label: 'Teacher Guide', icon: <BookOpen size={16} aria-hidden="true" /> },
];

export function Layout({ currentPage, onNavigate, children }: LayoutProps) {
  const { theme, setTheme, themes } = useTheme();
  const { showCfmBonus, toggleCfmBonus } = useCfm();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#home"
            className="brand-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            <span className="brand-mark" aria-hidden="true">
              L&amp;L
            </span>
            <span>
              <span className="brand-title">Light &amp; Logic</span>
              <span className="brand-sub">CS, History &amp; Discernment · ZION outSchool</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-btn"
                aria-current={currentPage === item.id ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="cfm-toggle"
              aria-pressed={showCfmBonus}
              onClick={toggleCfmBonus}
              title="Toggle optional 2027 New Testament Come, Follow Me bonus connections"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>CFM 2027 {showCfmBonus ? 'On' : 'Off'}</span>
            </button>

            <label className="sr-only" htmlFor="theme-select">
              Choose visual theme
            </label>
            <select
              id="theme-select"
              className="control-select"
              value={theme}
              onChange={(e) => setTheme(e.target.value as ThemeId)}
              aria-label="Visual theme"
            >
              {themes.map((t) => (
                <option key={t.id} value={t.id}>
                  Theme: {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-main">
        <div className="container">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>Light &amp; Logic</strong> — Open-access interactive Computer Science curriculum
            (grades 7–9). Taught at ZION outSchool · Zero logins · Offline-ready.
          </div>
          <div className="row-wrap">
            <span className="small muted">
              Guided by D&amp;C 93:36 &amp; Elder Gerrit W. Gong&apos;s AI Principles
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
