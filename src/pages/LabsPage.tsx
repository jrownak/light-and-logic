import { Sparkles } from 'lucide-react';
import type { LabId } from '../data/curriculum';
import { CFM_2027_OVERLAY } from '../data/cfm2027';
import { useCfm } from '../context/CfmContext';
import { BinaryLab } from '../labs/BinaryLab';
import { LogicGatesLab } from '../labs/LogicGatesLab';
import { EntropyLab } from '../labs/EntropyLab';
import { TruthAuditLab } from '../labs/TruthAuditLab';

interface LabsPageProps {
  activeLab: LabId;
  onSelectLab: (labId: LabId) => void;
}

const LAB_META: {
  id: LabId;
  week: number;
  session: string;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'binary',
    week: 1,
    session: 'Week 1 · Tue Jan 5',
    title: 'Counting & Binary Lab',
    subtitle: '8-bit switches, ASCII, 5×5 pixels & computing history',
  },
  {
    id: 'logic',
    week: 1,
    session: 'Week 1 · Wed Jan 6',
    title: 'Logic Gates & Truth',
    subtitle: 'Boolean gates, live truth tables & 1-bit Half-Adder',
  },
  {
    id: 'entropy',
    week: 2,
    session: 'Week 2 · Tue Jan 12',
    title: 'Shannon Bits & Signal',
    subtitle: 'Information theory, binary halving & log₂(N) uncertainty',
  },
  {
    id: 'truth-audit',
    week: 2,
    session: 'Week 2 · Wed Jan 13',
    title: 'Math vs. Truth Audit',
    subtitle: 'AI hallucination case study & Elder Gong’s 3 Guideposts',
  },
];

export function LabsPage({ activeLab, onSelectLab }: LabsPageProps) {
  const { showCfmBonus } = useCfm();
  const currentMeta = LAB_META.find((l) => l.id === activeLab) ?? LAB_META[0];
  const cfm = CFM_2027_OVERLAY[currentMeta.week];

  return (
    <div className="stack-lg">
      <section className="stack-sm">
        <span className="eyebrow">Unit 1 · Thou (God): Light, Logic &amp; Truth</span>
        <h1>Interactive Labs (Weeks 1 &amp; 2)</h1>
        <p style={{ maxWidth: '72ch' }}>
          Touch-friendly, zero-install labs designed for iPads, Chromebooks, Windows, macOS, and
          Raspberry Pi. Earn the mental model first by experimenting directly.
        </p>

        <div className="grid-4" role="tablist" aria-label="Choose an interactive lab">
          {LAB_META.map((lab) => {
            const isSelected = lab.id === activeLab;
            return (
              <button
                key={lab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className="card stack-sm"
                onClick={() => onSelectLab(lab.id)}
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  borderWidth: isSelected ? '2px' : '1px',
                  background: isSelected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                }}
              >
                <span className={isSelected ? 'badge badge-accent' : 'badge'}>{lab.session}</span>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                  {lab.title}
                </strong>
                <span className="small muted">{lab.subtitle}</span>
              </button>
            );
          })}
        </div>
      </section>

      {showCfmBonus && cfm && (
        <aside className="cfm-box stack-sm" aria-label="Come Follow Me 2027 Bonus Connection">
          <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
            <strong className="small">
              <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              CFM 2027 Bonus · Week {currentMeta.week} ({cfm.dateRange}): {cfm.reading}
            </strong>
            <span className="badge badge-cfm">Optional Yearly Layer</span>
          </div>
          <p className="small" style={{ margin: 0 }}>
            <strong>Bridge:</strong> {cfm.csBridge}
          </p>
          <p className="small muted" style={{ margin: 0 }}>
            <strong>Prompt:</strong> {cfm.discussionPrompt}
          </p>
        </aside>
      )}

      <section aria-label={currentMeta.title}>
        {activeLab === 'binary' && <BinaryLab />}
        {activeLab === 'logic' && <LogicGatesLab />}
        {activeLab === 'entropy' && <EntropyLab />}
        {activeLab === 'truth-audit' && <TruthAuditLab />}
      </section>
    </div>
  );
}
