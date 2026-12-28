import { useState, useEffect } from 'react';
import { Palette, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { contrastRatio } from '../utils/csMath';

interface TokenOverride {
  bgCanvas: string;
  textPrimary: string;
  accentPrimary: string;
  accentSecondary: string;
}

const THEME_DEFAULTS: Record<string, TokenOverride> = {
  atelier: {
    bgCanvas: '#faf7f2',
    textPrimary: '#1a2430',
    accentPrimary: '#1e3a5f',
    accentSecondary: '#b68023',
  },
  blueprint: {
    bgCanvas: '#f2f6fb',
    textPrimary: '#0f213a',
    accentPrimary: '#1754a8',
    accentSecondary: '#c96a16',
  },
  nocturne: {
    bgCanvas: '#101720',
    textPrimary: '#eef2f6',
    accentPrimary: '#e0b054',
    accentSecondary: '#5cc4cf',
  },
  meadow: {
    bgCanvas: '#f5f7f2',
    textPrimary: '#1a2b22',
    accentPrimary: '#265c42',
    accentSecondary: '#b85d38',
  },
};

export function ThemeLabPage() {
  const { theme, setTheme, themes } = useTheme();
  const [custom, setCustom] = useState<TokenOverride>(THEME_DEFAULTS[theme]);
  const [isCustom, setIsCustom] = useState(false);

  useEffect(() => {
    setCustom(THEME_DEFAULTS[theme]);
    setIsCustom(false);
    const root = document.documentElement;
    root.style.removeProperty('--bg-canvas');
    root.style.removeProperty('--text-primary');
    root.style.removeProperty('--accent-primary');
    root.style.removeProperty('--accent-secondary');
  }, [theme]);

  const updateToken = (key: keyof TokenOverride, cssVar: string, value: string) => {
    setCustom((prev) => ({ ...prev, [key]: value }));
    setIsCustom(true);
    document.documentElement.style.setProperty(cssVar, value);
  };

  const resetOverrides = () => {
    const root = document.documentElement;
    root.style.removeProperty('--bg-canvas');
    root.style.removeProperty('--text-primary');
    root.style.removeProperty('--accent-primary');
    root.style.removeProperty('--accent-secondary');
    setCustom(THEME_DEFAULTS[theme]);
    setIsCustom(false);
  };

  const textContrast = contrastRatio(custom.textPrimary, custom.bgCanvas);
  const accentContrast = contrastRatio(custom.accentPrimary, custom.bgCanvas);
  const passesAA = textContrast >= 4.5;

  const cssSnippet = `:root[data-theme="${theme}"] {
  --bg-canvas: ${custom.bgCanvas};
  --text-primary: ${custom.textPrimary};
  --accent-primary: ${custom.accentPrimary};
  --accent-secondary: ${custom.accentSecondary};
}`;

  return (
    <div className="stack-lg">
      <section className="stack-sm">
        <span className="eyebrow">Modular Architecture · Teaching Tool</span>
        <h1>Theme &amp; Design Token Lab</h1>
        <p style={{ maxWidth: '72ch' }}>
          Notice how switching themes transforms the entire website without changing a single line
          of HTML. That&apos;s the power of <strong>separation of concerns</strong> and{' '}
          <strong>CSS Custom Properties (Design Tokens)</strong> — a timeless software engineering
          habit we&apos;ll study in Unit 2.
        </p>
      </section>

      <section className="grid-4" aria-label="Preset themes">
        {themes.map((t) => {
          const active = t.id === theme;
          return (
            <button
              key={t.id}
              type="button"
              className="card stack-sm"
              onClick={() => setTheme(t.id)}
              aria-pressed={active}
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                borderWidth: active ? '2px' : '1px',
              }}
            >
              <div className="row-wrap" style={{ justifyContent: 'space-between', width: '100%' }}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                  {t.name}
                </strong>
                <span className="badge">{t.scheme}</span>
              </div>
              <p className="small" style={{ margin: 0 }}>
                {t.tagline}
              </p>
              <div className="row-wrap" style={{ marginTop: '0.35rem' }}>
                {t.swatches.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: hex,
                      border: '1px solid var(--border-strong)',
                    }}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </section>

      <section className="grid-2">
        <article className="card stack-md">
          <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
            <div className="row-wrap">
              <Palette size={20} color="var(--accent-secondary)" aria-hidden="true" />
              <h2 style={{ margin: 0, fontSize: 'var(--text-xl)' }}>Live Token Inspector</h2>
            </div>
            {isCustom && (
              <button type="button" className="btn btn-sm" onClick={resetOverrides}>
                <RotateCcw size={14} />
                <span>Reset Theme</span>
              </button>
            )}
          </div>
          <p className="small">
            Pick any color below to mutate this page&apos;s live CSS variables in real time, then
            check whether your text still meets WCAG AA readability (4.5:1 contrast ratio).
          </p>

          <div className="grid-2">
            <div className="field-group">
              <label htmlFor="tok-bg">--bg-canvas (Page Background)</label>
              <div className="row-wrap">
                <input
                  id="tok-bg"
                  type="color"
                  value={custom.bgCanvas}
                  onChange={(e) => updateToken('bgCanvas', '--bg-canvas', e.target.value)}
                  style={{ width: 48, height: 40, border: 'none', cursor: 'pointer' }}
                />
                <code className="small">{custom.bgCanvas}</code>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="tok-text">--text-primary (Main Ink)</label>
              <div className="row-wrap">
                <input
                  id="tok-text"
                  type="color"
                  value={custom.textPrimary}
                  onChange={(e) => updateToken('textPrimary', '--text-primary', e.target.value)}
                  style={{ width: 48, height: 40, border: 'none', cursor: 'pointer' }}
                />
                <code className="small">{custom.textPrimary}</code>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="tok-accent1">--accent-primary (Primary Action)</label>
              <div className="row-wrap">
                <input
                  id="tok-accent1"
                  type="color"
                  value={custom.accentPrimary}
                  onChange={(e) => updateToken('accentPrimary', '--accent-primary', e.target.value)}
                  style={{ width: 48, height: 40, border: 'none', cursor: 'pointer' }}
                />
                <code className="small">{custom.accentPrimary}</code>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="tok-accent2">--accent-secondary (Highlight)</label>
              <div className="row-wrap">
                <input
                  id="tok-accent2"
                  type="color"
                  value={custom.accentSecondary}
                  onChange={(e) =>
                    updateToken('accentSecondary', '--accent-secondary', e.target.value)
                  }
                  style={{ width: 48, height: 40, border: 'none', cursor: 'pointer' }}
                />
                <code className="small">{custom.accentSecondary}</code>
              </div>
            </div>
          </div>
        </article>

        <article className="card stack-md">
          <h2 style={{ margin: 0, fontSize: 'var(--text-xl)' }}>
            Accessibility &amp; Generated CSS
          </h2>
          <div className="card-elevated stack-sm">
            <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
              <span>
                <strong>Body Text Contrast:</strong> {textContrast.toFixed(2)}:1
              </span>
              <span
                className="badge"
                style={{
                  color: passesAA ? 'var(--status-success)' : 'var(--status-danger)',
                }}
              >
                {passesAA ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                <span>{passesAA ? 'Passes WCAG AA (≥ 4.5:1)' : 'Low Contrast (< 4.5:1)'}</span>
              </span>
            </div>
            <div className="small muted">
              Primary Accent vs. Canvas: <strong>{accentContrast.toFixed(2)}:1</strong> (aim for ≥
              3.0:1 for buttons &amp; large UI).
            </div>
          </div>

          <pre className="code-output">{cssSnippet}</pre>
          <p className="small muted" style={{ margin: 0 }}>
            <strong>Why teach this?</strong> Good software separates <em>meaning</em> (HTML) from{' '}
            <em>appearance</em> (CSS tokens) and <em>behavior</em> (JS). When one design decision
            lives in one place, a whole system becomes calm, accessible, and easy to evolve.
          </p>
        </article>
      </section>
    </div>
  );
}
