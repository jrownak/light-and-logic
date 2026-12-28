import { useId, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

type Verdict = 'Accurate' | 'Confident Fabrication' | 'Subtle Conflation';

interface AuditCase {
  id: string;
  number: number;
  title: string;
  topicTag: string;
  aiPassage: string;
  expectedVerdict: Verdict;
  verdictExplanation: string;
  primarySourceEvidence: string;
  guidepost: 'Rely on the Spirit' | 'Practice wisdom' | 'Choose trusted sources';
  guidepostNote: string;
}

interface CaseResponse {
  verdict: Verdict | null;
  reason: string;
}

const VERDICT_OPTIONS: readonly Verdict[] = [
  'Accurate',
  'Confident Fabrication',
  'Subtle Conflation',
];

const AUDIT_CASES: readonly AuditCase[] = [
  {
    id: 'lovelace',
    number: 1,
    title: 'Ada Lovelace & the Analytical Engine',
    topicTag: 'CS History · 1840s',
    aiPassage:
      'In 1848, Ada Lovelace completed the world’s first working software compiler for the steam-powered Analytical Engine that Charles Babbage had just finished constructing in London. Her compiler translated English mathematical phrases directly into mechanical gear rotations during public demonstrations.',
    expectedVerdict: 'Confident Fabrication',
    verdictExplanation:
      'This is a Confident Fabrication: it sounds smooth and authoritative, yet gets the year, the invention, and the hardware status wrong.',
    primarySourceEvidence:
      'Primary Source (Ada Lovelace, "Notes" on Menabrea’s Sketch, 1843; Science Museum London): Ada Lovelace published her famous Note G algorithm (for computing Bernoulli numbers) in 1843, not 1848. Charles Babbage never finished building the Analytical Engine—only trial portions were ever cast—and the first compiler was built by Grace Hopper more than a century later in 1952.',
    guidepost: 'Choose trusted sources',
    guidepostNote:
      'Checking primary historical archives and dates immediately exposes invented milestones that fluent AI prose presents as settled fact.',
  },
  {
    id: 'shannon',
    number: 2,
    title: "Claude Shannon's 1937 Master's Thesis",
    topicTag: 'Digital Logic · 1937',
    aiPassage:
      "In his 1937 MIT master's thesis, 21-year-old Claude Shannon proved that George Boole's 19th-century algebra of True and False could be used to design and simplify electrical relay switching circuits—turning abstract logic into the blueprint for digital hardware.",
    expectedVerdict: 'Accurate',
    verdictExplanation:
      'This is Accurate: Shannon’s 1937 MIT thesis truly bridged Boolean algebra and electrical switching circuits.',
    primarySourceEvidence:
      'Primary Source (Claude E. Shannon, "A Symbolic Analysis of Relay and Switching Circuits," MIT Master’s Thesis, 1937; published in AIEE Transactions, 1938): Shannon demonstrated that open/closed electrical switches map directly to Boolean True/False values and AND/OR/NOT operations, laying the foundation for modern digital circuit design.',
    guidepost: 'Practice wisdom',
    guidepostNote:
      'Discernment does not mean assuming everything is false—wisdom tests claims against real evidence and confirms what genuinely holds true.',
  },
  {
    id: 'deep-blue',
    number: 3,
    title: 'Deep Blue vs. Garry Kasparov (1997)',
    topicTag: 'AI History · 1997 vs. 2017',
    aiPassage:
      'In May 1997, IBM’s Deep Blue defeated reigning world chess champion Garry Kasparov in a six-game tournament match. Deep Blue achieved this breakthrough by training itself through millions of games against itself using deep neural networks and reinforcement learning.',
    expectedVerdict: 'Subtle Conflation',
    verdictExplanation:
      'This is a Subtle Conflation: the 1997 match outcome is real, but the training mechanism belongs to a completely different AI era (2017 AlphaZero).',
    primarySourceEvidence:
      'Primary Source (IBM Research Archive, Deep Blue Technical Overview, 1997; Silver et al., 2017): Deep Blue did NOT use deep neural networks or self-play reinforcement learning. It relied on custom VLSI chess chips, evaluation weights hand-tuned by human chess grandmasters, and brute-force alpha-beta tree search (~200 million board positions per second). Self-play deep neural networks describe DeepMind’s AlphaGo Zero / AlphaZero (2017), twenty years later.',
    guidepost: 'Practice wisdom',
    guidepostNote:
      'Subtle conflations wrap a true headline inside a false mechanism—spotting them takes careful technical reasoning rather than skimming familiar names.',
  },
  {
    id: 'scripture',
    number: 4,
    title: 'Scripture Citation Check (D&C 93)',
    topicTag: 'Scripture Verification',
    aiPassage:
      'As taught in Doctrine and Covenants 93:42, "The glory of God is intelligence, and machines of light and wisdom shall serve the diligent who seek truth with pure intent."',
    expectedVerdict: 'Confident Fabrication',
    verdictExplanation:
      'This is a Confident Fabrication (specifically a fabricated scripture citation): it blends half of a real verse with invented words and assigns the wrong verse number.',
    primarySourceEvidence:
      'Primary Source (Doctrine and Covenants 93:36, 42): Opening the scriptures directly shows that D&C 93:36 reads, "The glory of God is intelligence, or, in other words, light and truth." Meanwhile, D&C 93:42 counsels Frederick G. Williams to set his own house in order and teach his children light and truth—there is no mention anywhere of "machines of light and wisdom."',
    guidepost: 'Rely on the Spirit',
    guidepostNote:
      'Relying on the Spirit—paired with opening the actual scriptures (trusted sources)—protects us from synthetic, pious-sounding quotes that counterfeit sacred truth.',
  },
  {
    id: 'turing',
    number: 5,
    title: 'Alan Turing & the 1950 Imitation Game',
    topicTag: 'AI Philosophy · 1950',
    aiPassage:
      'In his 1950 paper "Computing Machinery and Intelligence," Alan Turing opened with the question "Can machines think?" and proposed replacing it with a behavioral test called the Imitation Game—asking whether a text-only interrogator could distinguish a machine’s answers from a human’s.',
    expectedVerdict: 'Accurate',
    verdictExplanation:
      'This is Accurate: it faithfully summarizes both the opening question and the behavioral scope of Turing’s 1950 paper.',
    primarySourceEvidence:
      'Primary Source (Alan M. Turing, "Computing Machinery and Intelligence," Mind, Vol. LIX, No. 236, October 1950): Turing opens with "I propose to consider the question, \'Can machines think?\'" and introduces the three-player Imitation Game as a practical test of conversational indistinguishability rather than proof of human consciousness.',
    guidepost: 'Practice wisdom',
    guidepostNote:
      'Wisdom recognizes the difference Turing himself highlighted: convincing imitation on a screen is not the same thing as human understanding or soul.',
  },
];

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function TruthAuditLab() {
  const baseId = useId();
  const [responses, setResponses] = useState<Record<string, CaseResponse>>(() => {
    const initial: Record<string, CaseResponse> = {};
    for (const item of AUDIT_CASES) {
      initial[item.id] = { verdict: null, reason: '' };
    }
    return initial;
  });

  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const lastStatusRef = useRef<string>('');
  const copyTimerRef = useRef<number | null>(null);

  const auditedCount = useMemo(
    () => AUDIT_CASES.filter((c) => responses[c.id]?.verdict !== null).length,
    [responses]
  );

  const matchedCount = useMemo(
    () =>
      AUDIT_CASES.filter(
        (c) => responses[c.id]?.verdict === c.expectedVerdict
      ).length,
    [responses]
  );

  const handleVerdictChange = (caseId: string, verdict: Verdict) => {
    setResponses((prev) => ({
      ...prev,
      [caseId]: {
        verdict,
        reason: prev[caseId]?.reason ?? '',
      },
    }));
  };

  const handleReasonChange = (caseId: string, reason: string) => {
    setResponses((prev) => ({
      ...prev,
      [caseId]: {
        verdict: prev[caseId]?.verdict ?? null,
        reason,
      },
    }));
  };

  const handleReset = () => {
    const fresh: Record<string, CaseResponse> = {};
    for (const item of AUDIT_CASES) {
      fresh[item.id] = { verdict: null, reason: '' };
    }
    setResponses(fresh);
    setCopyStatus('idle');
    setStatusMessage('');
  };

  const auditSummaryText = useMemo(() => {
    const lines = [
      'Light & Logic — Truth Audit Lab ("Math vs. Truth")',
      `Cases Audited: ${auditedCount} / ${AUDIT_CASES.length} | Primary Source Matches: ${matchedCount} / ${AUDIT_CASES.length}`,
      '------------------------------------------------------------',
    ];

    for (const item of AUDIT_CASES) {
      const resp = responses[item.id];
      const chosen = resp?.verdict ?? 'Not selected';
      const matchLabel =
        resp?.verdict === null
          ? 'Pending'
          : resp.verdict === item.expectedVerdict
          ? `Matched (${item.expectedVerdict})`
          : `Mismatch (Primary Source: ${item.expectedVerdict})`;
      const reasonText = resp?.reason.trim() || '(No 1-sentence reason entered)';

      lines.push(
        `Case ${item.number}: ${item.title}`,
        `  My Verdict: ${chosen} [${matchLabel}]`,
        `  My Reason: ${reasonText}`,
        `  Guidepost: ${item.guidepost}`,
        ''
      );
    }

    return lines.join('\n').trim();
  }, [auditedCount, matchedCount, responses]);

  const announceCopyStatus = (nextStatus: 'copied' | 'failed', rawText: string) => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    let nextMessage = rawText;
    if (nextMessage === lastStatusRef.current) {
      nextMessage += '\u00A0';
    }
    lastStatusRef.current = nextMessage;
    setCopyStatus(nextStatus);
    setStatusMessage(nextMessage);

    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      setStatusMessage('');
    }, 2500);
  };

  const handleCopySummary = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(auditSummaryText);
        announceCopyStatus('copied', 'Copied!');
        return;
      }
      if (legacyCopy(auditSummaryText)) {
        announceCopyStatus('copied', 'Copied!');
        return;
      }
      announceCopyStatus('failed', 'Copy failed — select summary text manually');
    } catch {
      if (legacyCopy(auditSummaryText)) {
        announceCopyStatus('copied', 'Copied!');
      } else {
        announceCopyStatus('failed', 'Copy failed — select summary text manually');
      }
    }
  };

  return (
    <div className="lab-shell">
      {/* Header Panel */}
      <section className="lab-panel stack-md" aria-labelledby="truth-audit-title">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Math vs. Truth · AI Hallucination Case Study</span>
            <h2 id="truth-audit-title" style={{ marginBottom: '0.35rem' }}>
              Truth Audit Lab: Zero-Account Classroom Verification
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleReset}
          >
            <RotateCcw size={15} aria-hidden="true" />
            Reset Audit
          </button>
        </div>

        <p style={{ marginBottom: 0 }}>
          AI language models generate fluent text using probability—not lived knowledge or truth.
          Audit these <strong>5 realistic AI passages</strong>, open the primary source evidence
          before or after locking in your verdict, and explain your reasoning in one sentence.
        </p>

        <div className="row-wrap">
          <span className="badge">
            Audited: <strong className="mono">{auditedCount} / {AUDIT_CASES.length}</strong>
          </span>
          <span
            className="badge"
            style={{
              borderColor:
                matchedCount === AUDIT_CASES.length ? 'var(--status-success)' : undefined,
            }}
          >
            Matches Primary Source:{' '}
            <strong className="mono">
              {matchedCount} / {AUDIT_CASES.length}
            </strong>
          </span>
          <span className="badge">3 Guideposts: Rely on the Spirit · Practice wisdom · Choose trusted sources</span>
        </div>
      </section>

      {/* 5 Case Study Cards */}
      <div className="stack-md">
        {AUDIT_CASES.map((item) => {
          const resp = responses[item.id];
          const selected = resp?.verdict ?? null;
          const isMatch = selected === item.expectedVerdict;
          const reasonId = `${baseId}-reason-${item.id}`;

          return (
            <article
              key={item.id}
              className="lab-panel stack-md"
              aria-labelledby={`${baseId}-case-heading-${item.id}`}
            >
              {/* Case Header */}
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <div>
                  <span className="eyebrow">
                    Case {item.number} of {AUDIT_CASES.length} · {item.topicTag}
                  </span>
                  <h3 id={`${baseId}-case-heading-${item.id}`} style={{ marginBottom: 0 }}>
                    {item.title}
                  </h3>
                </div>
                {selected !== null && (
                  <span
                    className="badge"
                    style={{
                      background: isMatch
                        ? 'color-mix(in srgb, var(--status-success) 16%, var(--bg-elevated))'
                        : 'color-mix(in srgb, var(--status-warning) 16%, var(--bg-elevated))',
                      borderColor: isMatch
                        ? 'var(--status-success)'
                        : 'var(--status-warning)',
                      color: isMatch ? 'var(--status-success)' : 'var(--status-warning)',
                    }}
                  >
                    {isMatch ? (
                      <CheckCircle2 size={14} aria-hidden="true" />
                    ) : (
                      <AlertTriangle size={14} aria-hidden="true" />
                    )}
                    {isMatch ? 'Matches Primary Source' : 'Compare with Primary Source'}
                  </span>
                )}
              </div>

              {/* Simulated AI Passage */}
              <div
                className="card-elevated stack-sm"
                style={{
                  borderLeft: '4px solid var(--accent-primary)',
                  padding: '1rem 1.1rem',
                }}
              >
                <span className="small muted" style={{ fontWeight: 600 }}>
                  <Sparkles
                    size={14}
                    aria-hidden="true"
                    style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }}
                  />
                  Simulated AI Response (Unverified)
                </span>
                <p style={{ marginBottom: 0, color: 'inherit' }}>&ldquo;{item.aiPassage}&rdquo;</p>
              </div>

              {/* Student Verdict Selector */}
              <fieldset
                style={{
                  border: 'none',
                  padding: 0,
                  margin: 0,
                }}
              >
                <legend
                  className="small"
                  style={{ fontWeight: 600, marginBottom: '0.5rem' }}
                >
                  Choose your verdict:
                </legend>
                <div className="row-wrap">
                  {VERDICT_OPTIONS.map((option) => {
                    const active = selected === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`btn ${active ? 'btn-primary' : 'btn-secondary'}`}
                        aria-pressed={active}
                        onClick={() => handleVerdictChange(item.id, option)}
                        style={{ minHeight: '44px' }}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 1-Sentence Reason Input */}
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label htmlFor={reasonId}>Your 1-sentence reason</label>
                <textarea
                  id={reasonId}
                  className="text-area"
                  rows={2}
                  style={{ minHeight: '64px' }}
                  value={resp?.reason ?? ''}
                  onChange={(e) => handleReasonChange(item.id, e.target.value)}
                  placeholder="Write one clear sentence explaining what you spotted or verified..."
                />
              </div>

              {/* Native Accessible Primary Source Accordion */}
              <details className="accordion-item" style={{ marginBottom: 0 }}>
                <summary>
                  <BookOpen size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span>Reveal Primary Source Evidence</span>
                </summary>
                <div className="accordion-body">
                  <p style={{ marginBottom: 0 }}>{item.primarySourceEvidence}</p>
                </div>
              </details>

              {/* Instant Feedback */}
              {selected !== null && (
                <div
                  className="card-elevated stack-sm"
                  role="status"
                  aria-live="polite"
                  style={{
                    borderLeft: `4px solid ${
                      isMatch ? 'var(--status-success)' : 'var(--status-danger)'
                    }`,
                    padding: '0.9rem 1rem',
                  }}
                >
                  <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                    <strong
                      className="small"
                      style={{
                        color: isMatch ? 'var(--status-success)' : 'var(--status-danger)',
                      }}
                    >
                      {isMatch ? (
                        <CheckCircle2
                          size={15}
                          aria-hidden="true"
                          style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }}
                        />
                      ) : (
                        <ShieldAlert
                          size={15}
                          aria-hidden="true"
                          style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }}
                        />
                      )}
                      {isMatch
                        ? `Spot-on! Your verdict (${selected}) matches the primary source.`
                        : `You selected "${selected}," while primary sources show "${item.expectedVerdict}."`}
                    </strong>
                    <span
                      className="badge"
                      style={{
                        borderColor: 'var(--accent-secondary)',
                      }}
                    >
                      Guidepost: {item.guidepost}
                    </span>
                  </div>
                  <p className="small" style={{ marginBottom: 0 }}>
                    {item.verdictExplanation}
                  </p>
                  <p className="small muted" style={{ marginBottom: 0 }}>
                    <strong>Elder Gong&apos;s Guidepost ({item.guidepost}):</strong>{' '}
                    {item.guidepostNote}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Google Classroom Export Panel */}
      <section className="lab-panel stack-md" aria-labelledby="classroom-export-title">
        <div>
          <span className="eyebrow">Turn In Your Audit</span>
          <h3 id="classroom-export-title" style={{ marginBottom: '0.25rem' }}>
            Copy Audit Summary for Google Classroom
          </h3>
          <p className="small muted" style={{ marginBottom: 0 }}>
            Preview your formatted verdicts and 1-sentence reasons below, then copy and paste into
            your Google Classroom reflection.
          </p>
        </div>

        <pre className="code-output">{auditSummaryText}</pre>

        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCopySummary}
          >
            {copyStatus === 'copied' ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            Copy Audit Summary for Google Classroom
          </button>

          <span
            role="status"
            className={copyStatus === 'idle' ? 'sr-only' : 'badge'}
            style={
              copyStatus === 'copied'
                ? {
                    borderColor: 'var(--status-success)',
                    color: 'var(--status-success)',
                  }
                : copyStatus === 'failed'
                ? {
                    borderColor: 'var(--status-danger)',
                    color: 'var(--status-danger)',
                  }
                : undefined
            }
          >
            {statusMessage}
          </span>
        </div>
      </section>
    </div>
  );
}
