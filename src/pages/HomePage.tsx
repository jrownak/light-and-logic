import { ArrowRight, Sparkles, Cpu, Compass, Calendar, BookOpen } from 'lucide-react';
import { UNITS, LabId } from '../data/curriculum';
import { GUIDEPOSTS } from '../data/framework';
import { CFM_2027_OVERLAY } from '../data/cfm2027';
import { useCfm } from '../context/CfmContext';
import { useTheme } from '../context/ThemeContext';
import type { PageRoute } from '../components/Layout';

interface HomePageProps {
  onNavigate: (page: PageRoute, labId?: LabId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { showCfmBonus, toggleCfmBonus } = useCfm();
  const { theme, setTheme, themes } = useTheme();
  const week1Cfm = CFM_2027_OVERLAY[1];

  return (
    <div className="stack-lg">
      {/* Editorial Hero */}
      <section className="card" style={{ padding: 'clamp(1.75rem, 4vw, 3.25rem)' }}>
        <div className="stack-md" style={{ maxWidth: '72ch' }}>
          <span className="eyebrow">Open-Access CS Curriculum · Grades 7–9 · ZION outSchool</span>
          <h1 style={{ marginBottom: '0.25rem' }}>
            Light &amp; Logic: Timeless Computer Science in an Age of AI
          </h1>
          <p style={{ fontSize: 'var(--text-lg)', marginBottom: 0 }}>
            A 16-week seminar exploring the real human history of computing, foundational skills
            that outlast any tool, and gospel-centered discernment—grounded in Elder Gerrit W.
            Gong&apos;s principles for human flourishing.
          </p>

          <div className="row-wrap" style={{ marginTop: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('labs', 'binary')}
            >
              <Cpu size={18} aria-hidden="true" />
              <span>Launch Week 1 Lab (Jan 5)</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('roadmap')}
            >
              <Calendar size={18} aria-hidden="true" />
              <span>Explore 16-Week Map</span>
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => onNavigate('framework')}
            >
              <Compass size={18} aria-hidden="true" />
              <span>Elder Gong&apos;s AI Framework</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quick Launch Week 1–2 Banner */}
      <section className="card-elevated stack-md" aria-labelledby="day-one-heading">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Ready for Class · Starts Tue Jan 5 &amp; Wed Jan 6, 2027</span>
            <h2 id="day-one-heading" style={{ marginBottom: 0 }}>
              Week 1 &amp; Week 2 Interactive Labs
            </h2>
          </div>
          <span className="badge">Zero Logins · Works Offline · Touch-Friendly</span>
        </div>

        <div className="grid-4">
          <button
            type="button"
            className="card stack-sm"
            style={{ textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onNavigate('labs', 'binary')}
          >
            <span className="badge badge-accent">Wk 1 · Tue Jan 5</span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
              Counting &amp; Binary Lab
            </strong>
            <span className="small muted">
              8-bit tactile switches, ASCII encoder, 5×5 pixel painter &amp; target puzzles.
            </span>
          </button>

          <button
            type="button"
            className="card stack-sm"
            style={{ textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onNavigate('labs', 'logic')}
          >
            <span className="badge badge-accent">Wk 1 · Wed Jan 6</span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
              Logic Gates &amp; Truth
            </strong>
            <span className="small muted">
              AND, OR, NOT, XOR, NAND sandbox, live truth tables &amp; 1-bit Half-Adder.
            </span>
          </button>

          <button
            type="button"
            className="card stack-sm"
            style={{ textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onNavigate('labs', 'entropy')}
          >
            <span className="badge">Wk 2 · Tue Jan 12</span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
              Shannon Bits &amp; Signal
            </strong>
            <span className="small muted">
              Interactive 16-item binary-halving game measuring log₂(N) bits of information.
            </span>
          </button>

          <button
            type="button"
            className="card stack-sm"
            style={{ textAlign: 'left', cursor: 'pointer' }}
            onClick={() => onNavigate('labs', 'truth-audit')}
          >
            <span className="badge">Wk 2 · Wed Jan 13</span>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
              Math vs. Truth Audit
            </strong>
            <span className="small muted">
              Zero-account AI hallucination case study with primary sources &amp; Classroom export.
            </span>
          </button>
        </div>

        {showCfmBonus && week1Cfm && (
          <div className="cfm-box">
            <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
              <strong className="small">
                <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                CFM 2027 Bonus · Week 1 ({week1Cfm.dateRange}): {week1Cfm.reading}
              </strong>
              <span className="badge badge-cfm">Optional Yearly Layer</span>
            </div>
            <p className="small" style={{ marginTop: '0.4rem', marginBottom: 0 }}>
              {week1Cfm.csBridge}
            </p>
          </div>
        )}
      </section>

      {/* 4 Units Arc */}
      <section className="stack-md" aria-labelledby="four-units-heading">
        <div>
          <span className="eyebrow">Four Units · Four Core Relationships</span>
          <h2 id="four-units-heading">Semester Arc: History → Foundations → Age of AI</h2>
        </div>
        <div className="grid-2">
          {UNITS.map((unit) => (
            <article key={unit.id} className="card stack-sm">
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <span className="badge badge-accent">
                  Unit {unit.number} · {unit.weeksRange}
                </span>
                <span className="badge">{unit.relationship}</span>
              </div>
              <h3 style={{ marginTop: '0.25rem' }}>{unit.title}</h3>
              <p className="small" style={{ marginBottom: '0.35rem' }}>
                {unit.summary}
              </p>
              <p className="small muted" style={{ fontStyle: 'italic', marginBottom: 0 }}>
                &ldquo;{unit.guidingQuestion}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Elder Gong 3 Guideposts */}
      <section className="stack-md" aria-labelledby="guideposts-heading">
        <div>
          <span className="eyebrow">Gospel-Centered Discernment</span>
          <h2 id="guideposts-heading">Three Guideposts for Every Lab</h2>
        </div>
        <div className="grid-3">
          {GUIDEPOSTS.map((gp) => (
            <article key={gp.id} className="card stack-sm">
              <span className="badge">Guidepost {gp.number}</span>
              <h3>{gp.title}</h3>
              <p className="small" style={{ marginBottom: 0 }}>
                {gp.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Modular Features Footer Callout (Themes + CFM Toggle) */}
      <section className="grid-2">
        <article className="card stack-sm">
          <span className="eyebrow">Modular Design System</span>
          <h3>4 Switchable Themes (Built to Teach CSS)</h3>
          <p className="small">
            Every theme swaps pure CSS custom properties without touching HTML structure. Try a
            theme right here or open the live Token Inspector:
          </p>
          <div className="row-wrap">
            {themes.map((t) => (
              <button
                key={t.id}
                type="button"
                className={theme === t.id ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                onClick={() => setTheme(t.id)}
              >
                {t.name}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('theme-lab')}
            >
              Open Theme Lab
            </button>
          </div>
        </article>

        <article className="card stack-sm">
          <span className="eyebrow">Evergreen + Optional Yearly Layer</span>
          <h3>Modular Come, Follow Me 2027 Overlay</h3>
          <p className="small">
            The core curriculum is anchored in evergreen scriptural principles so it stays timeless
            for any family or year. Toggle the optional 2027 New Testament bonus layer anytime:
          </p>
          <div className="row-wrap">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={toggleCfmBonus}
            >
              <Sparkles size={14} />
              <span>{showCfmBonus ? 'Hide CFM 2027 Bonus' : 'Show CFM 2027 Bonus'}</span>
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onNavigate('guide')}
            >
              <BookOpen size={14} />
              <span>Read Teacher Guide</span>
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}
