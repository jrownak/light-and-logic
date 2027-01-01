import { useState } from 'react';
import { Cpu, Sparkles } from 'lucide-react';
import { UNITS, WEEKS, UnitId, LabId } from '../data/curriculum';
import { CFM_2027_OVERLAY } from '../data/cfm2027';
import { useCfm } from '../context/CfmContext';
import type { PageRoute } from '../components/Layout';

interface RoadmapPageProps {
  onNavigate: (page: PageRoute, labId?: LabId) => void;
}

export function RoadmapPage({ onNavigate }: RoadmapPageProps) {
  const [selectedUnit, setSelectedUnit] = useState<UnitId | 'all'>('all');
  const { showCfmBonus } = useCfm();

  const visibleWeeks =
    selectedUnit === 'all' ? WEEKS : WEEKS.filter((w) => w.unitId === selectedUnit);

  const unitById = Object.fromEntries(UNITS.map((u) => [u.id, u]));

  return (
    <div className="stack-lg">
      <section className="stack-sm">
        <span className="eyebrow">16-Week Standalone Semester · Tue/Wed 11:50–1:05 PM + Independent Quest</span>
        <h1>Semester Curriculum Map</h1>
        <p style={{ maxWidth: '72ch' }}>
          Starting <strong>Tue Jan 5 &amp; Wed Jan 6, 2027</strong>. Every Tuesday explores CS
          history and core concepts through discovery; every Wednesday shifts into hands-on
          building and Socratic debrief; each week also includes a 30–45 minute out-of-class
          independent quest.
        </p>

        <div className="row-wrap" role="group" aria-label="Filter weeks by unit">
          <button
            type="button"
            className={selectedUnit === 'all' ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
            onClick={() => setSelectedUnit('all')}
          >
            All 16 Weeks
          </button>
          {UNITS.map((u) => (
            <button
              key={u.id}
              type="button"
              className={selectedUnit === u.id ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
              onClick={() => setSelectedUnit(u.id)}
            >
              Unit {u.number}: {u.relationship.split(' / ')[1]} — {u.title}
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Weekly lesson schedule">
        {visibleWeeks.map((week) => {
          const unit = unitById[week.unitId];
          const cfm = CFM_2027_OVERLAY[week.week];
          const hasLiveLab = Boolean(week.tuesday.labId || week.wednesday.labId);

          return (
            <details
              key={week.week}
              className="accordion-item"
              open={week.week <= 2}
            >
              <summary>
                <span className="badge badge-accent">Week {week.week}</span>
                <span>
                  {week.title}{' '}
                  <span className="small muted" style={{ fontWeight: 400 }}>
                    · {week.dateRange}
                  </span>
                </span>
                <span
                  className="row-wrap"
                  style={{ marginLeft: 'auto', gap: '0.35rem' }}
                >
                  {hasLiveLab && <span className="badge">Interactive Labs Ready</span>}
                  <span className="badge">Unit {unit.number}</span>
                </span>
              </summary>

              <div className="accordion-body stack-md">
                <div className="row-wrap">
                  <span className="badge">{unit.relationship}</span>
                  <span className="badge">Guidepost: {week.guidepost}</span>
                  <span className="badge">
                    Scripture: {week.scriptureAnchor.ref}
                  </span>
                </div>

                <p style={{ margin: 0, fontStyle: 'italic', color: 'var(--text-primary)' }}>
                  <strong>Essential Question:</strong> {week.essentialQuestion}
                </p>

                <div className="grid-2">
                  <div className="card-elevated stack-sm">
                    <span className="eyebrow" style={{ marginBottom: 0 }}>
                      CS History Anchor
                    </span>
                    <p className="small" style={{ margin: 0 }}>
                      {week.historyAnchor}
                    </p>
                  </div>
                  <div className="card-elevated stack-sm">
                    <span className="eyebrow" style={{ marginBottom: 0 }}>
                      Timeless Skill
                    </span>
                    <p className="small" style={{ margin: 0 }}>
                      {week.timelessSkill}
                    </p>
                  </div>
                </div>

                <div className="grid-3">
                  <div className="card stack-sm">
                    <span className="eyebrow" style={{ marginBottom: 0 }}>
                      Tuesday · Story &amp; Concept Lab
                    </span>
                    <strong>{week.tuesday.title}</strong>
                    <p className="small" style={{ margin: 0 }}>
                      {week.tuesday.summary}
                    </p>
                    {week.tuesday.labId && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
                        onClick={() => onNavigate('labs', week.tuesday.labId)}
                      >
                        <Cpu size={14} />
                        <span>Launch Interactive Lab</span>
                      </button>
                    )}
                  </div>

                  <div className="card stack-sm">
                    <span className="eyebrow" style={{ marginBottom: 0 }}>
                      Wednesday · Builder Studio &amp; Debrief
                    </span>
                    <strong>{week.wednesday.title}</strong>
                    <p className="small" style={{ margin: 0 }}>
                      {week.wednesday.summary}
                    </p>
                    {week.wednesday.labId && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
                        onClick={() => onNavigate('labs', week.wednesday.labId)}
                      >
                        <Cpu size={14} />
                        <span>Launch Interactive Lab</span>
                      </button>
                    )}
                  </div>

                  <div className="card stack-sm">
                    <span className="eyebrow" style={{ marginBottom: 0 }}>
                      Independent Quest (30–45m · Out of Class)
                    </span>
                    <p className="small" style={{ margin: 0 }}>
                      {week.independentQuest}
                    </p>
                    <p className="small muted" style={{ margin: 0 }}>
                      <strong>Evergreen Anchor:</strong> {week.scriptureAnchor.theme}
                    </p>
                  </div>
                </div>

                {showCfmBonus && cfm && (
                  <div className="cfm-box stack-sm">
                    <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                      <strong className="small">
                        <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                        CFM 2027 Bonus ({cfm.dateRange}) · {cfm.reading} — &ldquo;{cfm.lessonTitle}&rdquo;
                      </strong>
                      <span className="badge badge-cfm">Removable Yearly Overlay</span>
                    </div>
                    <p className="small" style={{ margin: 0 }}>
                      <strong>CS Bridge:</strong> {cfm.csBridge}
                    </p>
                    <p className="small muted" style={{ margin: 0 }}>
                      <strong>Discussion Prompt:</strong> {cfm.discussionPrompt}
                    </p>
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </section>
    </div>
  );
}
