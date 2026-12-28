import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { bitsOfUncertainty } from '../utils/csMath';

type Era = 'Before 1950' | '1950 or later';
type ItemType = 'Person' | 'Machine / Idea';
type FocusArea = 'Hardware & Math' | 'Software, Web & AI';

interface PioneerItem {
  id: string;
  name: string;
  year: string;
  era: Era;
  type: ItemType;
  focus: FocusArea;
  famousForBinaryOrLogic: boolean;
  summary: string;
}

type QuestionKey = 'era' | 'type' | 'focus' | 'binary';

interface BinaryQuestion {
  key: QuestionKey;
  label: string;
  prompt: string;
  predicate: (item: PioneerItem) => boolean;
  yesLabel: string;
  noLabel: string;
}

interface MoveRecord {
  step: number;
  kind: 'Binary Question' | 'Linear Guess';
  action: string;
  outcome: string;
  remainingAfter: number;
  bitsGained: number;
}

/**
 * 16 CS Pioneers & Artifacts covering every unique combination of the 4 binary attributes
 * (2^4 = 16 -> 4.00 bits of initial Shannon uncertainty).
 */
const PIONEER_DECK: readonly PioneerItem[] = [
  {
    id: 'boole',
    name: 'George Boole',
    year: '1854',
    era: 'Before 1950',
    type: 'Person',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: true,
    summary: 'Self-taught mathematician who turned True/False reasoning into Boolean algebra.',
  },
  {
    id: 'babbage',
    name: 'Charles Babbage',
    year: '1837',
    era: 'Before 1950',
    type: 'Person',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: false,
    summary: 'Designed mechanical gear-driven engines using base-10 decimal wheels.',
  },
  {
    id: 'turing',
    name: 'Alan Turing',
    year: '1936',
    era: 'Before 1950',
    type: 'Person',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: true,
    summary: 'Formalized universal computation logic and proposed the AI Imitation Game.',
  },
  {
    id: 'lovelace',
    name: 'Ada Lovelace',
    year: '1843',
    era: 'Before 1950',
    type: 'Person',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: false,
    summary: 'Published the first computer algorithm for a decimal machine and foresaw AI limits.',
  },
  {
    id: 'z3',
    name: 'Zuse Z3 Computer',
    year: '1941',
    era: 'Before 1950',
    type: 'Machine / Idea',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: true,
    summary: 'First working programmable, fully automatic electromechanical binary computer.',
  },
  {
    id: 'analytical-engine',
    name: 'Analytical Engine',
    year: '1837',
    era: 'Before 1950',
    type: 'Machine / Idea',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: false,
    summary: 'Proposed steam-era mechanical computer built around brass base-10 arithmetic gears.',
  },
  {
    id: 'utm',
    name: 'Universal Turing Machine',
    year: '1936',
    era: 'Before 1950',
    type: 'Machine / Idea',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: true,
    summary: 'Mathematical model showing formal symbol rules can simulate any algorithm.',
  },
  {
    id: 'memex',
    name: 'Vannevar Bush Memex',
    year: '1945',
    era: 'Before 1950',
    type: 'Machine / Idea',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: false,
    summary: 'Visionary microfilm hypertext desk linking associative trails of documents.',
  },
  {
    id: 'kilby',
    name: 'Jack Kilby',
    year: '1958',
    era: '1950 or later',
    type: 'Person',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: true,
    summary: 'Co-invented the integrated circuit, packing binary logic gates onto silicon.',
  },
  {
    id: 'johnson',
    name: 'Katherine Johnson',
    year: '1962',
    era: '1950 or later',
    type: 'Person',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: false,
    summary: 'NASA mathematician who verified orbital trajectories for Mercury and Apollo.',
  },
  {
    id: 'mccarthy',
    name: 'John McCarthy',
    year: '1958',
    era: '1950 or later',
    type: 'Person',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: true,
    summary: 'Coined "Artificial Intelligence" and created Lisp around symbolic logic.',
  },
  {
    id: 'berners-lee',
    name: 'Tim Berners-Lee',
    year: '1989',
    era: '1950 or later',
    type: 'Person',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: false,
    summary: 'Invented HTML, HTTP, and URLs to weave the World Wide Web at CERN.',
  },
  {
    id: 'intel-4004',
    name: 'Intel 4004 Microprocessor',
    year: '1971',
    era: '1950 or later',
    type: 'Machine / Idea',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: true,
    summary: 'First commercial single-chip CPU executing binary logic with 2,300 transistors.',
  },
  {
    id: 'gps',
    name: 'GPS Triangulation',
    year: '1978',
    era: '1950 or later',
    type: 'Machine / Idea',
    focus: 'Hardware & Math',
    famousForBinaryOrLogic: false,
    summary: 'Satellite atomic clocks and geometric distance math pinpointing location.',
  },
  {
    id: 'mycin',
    name: 'MYCIN Expert System',
    year: '1972',
    era: '1950 or later',
    type: 'Machine / Idea',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: true,
    summary: 'Early medical AI built from explicit IF-THEN Boolean logic rules.',
  },
  {
    id: 'transformer',
    name: 'Transformer Neural Net',
    year: '2017',
    era: '1950 or later',
    type: 'Machine / Idea',
    focus: 'Software, Web & AI',
    famousForBinaryOrLogic: false,
    summary: 'Modern AI architecture predicting tokens using weighted probabilities and attention.',
  },
];

const BINARY_QUESTIONS: readonly BinaryQuestion[] = [
  {
    key: 'era',
    label: 'Era',
    prompt: 'Was it created or active before 1950?',
    predicate: (item) => item.era === 'Before 1950',
    yesLabel: 'Yes — Before 1950',
    noLabel: 'No — 1950 or later',
  },
  {
    key: 'type',
    label: 'Category',
    prompt: 'Is it a Person (not a Machine / Idea)?',
    predicate: (item) => item.type === 'Person',
    yesLabel: 'Yes — Person',
    noLabel: 'No — Machine / Idea',
  },
  {
    key: 'focus',
    label: 'Domain',
    prompt: 'Is its primary focus Hardware & Math?',
    predicate: (item) => item.focus === 'Hardware & Math',
    yesLabel: 'Yes — Hardware & Math',
    noLabel: 'No — Software, Web & AI',
  },
  {
    key: 'binary',
    label: 'Core Mechanism',
    prompt: 'Is it famous specifically for Binary or Formal Logic?',
    predicate: (item) => item.famousForBinaryOrLogic,
    yesLabel: 'Yes — Binary / Logic',
    noLabel: 'No — Decimal / Web / Probability / Math',
  },
];

function pickRandomTargetId(excludeId?: string): string {
  const pool = excludeId
    ? PIONEER_DECK.filter((item) => item.id !== excludeId)
    : PIONEER_DECK;
  const index = Math.floor(Math.random() * pool.length);
  return pool[index].id;
}

export function EntropyLab() {
  const [targetId, setTargetId] = useState<string>(() => pickRandomTargetId());
  const [eliminatedIds, setEliminatedIds] = useState<string[]>([]);
  const [askedAnswers, setAskedAnswers] = useState<Partial<Record<QuestionKey, boolean>>>({});
  const [questionsAsked, setQuestionsAsked] = useState<number>(0);
  const [linearGuesses, setLinearGuesses] = useState<number>(0);
  const [lastBitsGained, setLastBitsGained] = useState<number | null>(null);
  const [solvedByLinearGuess, setSolvedByLinearGuess] = useState<boolean>(false);
  const [moves, setMoves] = useState<MoveRecord[]>([]);
  const [announcement, setAnnouncement] = useState<string>(
    'New secret target selected from 16 candidates. Initial uncertainty is 4.00 bits.'
  );

  const targetItem = useMemo(
    () => PIONEER_DECK.find((item) => item.id === targetId) ?? PIONEER_DECK[0],
    [targetId]
  );

  const eliminatedSet = useMemo(() => new Set(eliminatedIds), [eliminatedIds]);

  const remainingItems = useMemo(
    () => PIONEER_DECK.filter((item) => !eliminatedSet.has(item.id)),
    [eliminatedSet]
  );

  const remainingCount = remainingItems.length;
  const remainingBits = bitsOfUncertainty(remainingCount);
  const initialBits = bitsOfUncertainty(PIONEER_DECK.length);
  const bitsResolved = Math.max(0, initialBits - remainingBits);
  const isSolved = remainingCount === 1 || solvedByLinearGuess;

  const handleNewTarget = () => {
    const nextId = pickRandomTargetId(targetId);
    setTargetId(nextId);
    setEliminatedIds([]);
    setAskedAnswers({});
    setQuestionsAsked(0);
    setLinearGuesses(0);
    setLastBitsGained(null);
    setSolvedByLinearGuess(false);
    setMoves([]);
    setAnnouncement(
      'Picked a fresh secret target. 16 candidates active, 4.00 bits of uncertainty.'
    );
  };

  const handleAskQuestion = (question: BinaryQuestion) => {
    if (isSolved || askedAnswers[question.key] !== undefined) return;

    const targetMatches = question.predicate(targetItem);
    const newlyEliminated = remainingItems
      .filter((item) => question.predicate(item) !== targetMatches)
      .map((item) => item.id);

    const nextRemainingCount = remainingCount - newlyEliminated.length;
    const bitsBefore = bitsOfUncertainty(remainingCount);
    const bitsAfter = bitsOfUncertainty(nextRemainingCount);
    const gained = Math.max(0, bitsBefore - bitsAfter);

    const outcomeText = targetMatches ? question.yesLabel : question.noLabel;

    setEliminatedIds((prev) => [...prev, ...newlyEliminated]);
    setAskedAnswers((prev) => ({ ...prev, [question.key]: targetMatches }));
    setQuestionsAsked((prev) => prev + 1);
    setLastBitsGained(gained);
    setMoves((prev) => [
      ...prev,
      {
        step: prev.length + 1,
        kind: 'Binary Question',
        action: question.prompt,
        outcome: outcomeText,
        remainingAfter: nextRemainingCount,
        bitsGained: gained,
      },
    ]);

    if (nextRemainingCount === 1) {
      setAnnouncement(
        `${outcomeText}. Gained ${gained.toFixed(2)} bits. Target deduced: ${targetItem.name} (${targetItem.year})!`
      );
    } else {
      setAnnouncement(
        `${outcomeText}. Eliminated ${newlyEliminated.length} candidates, gained ${gained.toFixed(
          2
        )} bits. ${nextRemainingCount} candidates remain.`
      );
    }
  };

  const handleLinearGuess = (item: PioneerItem) => {
    if (isSolved || eliminatedSet.has(item.id)) return;

    const bitsBefore = bitsOfUncertainty(remainingCount);

    if (item.id === targetItem.id) {
      const gained = bitsBefore;
      const otherIds = remainingItems
        .filter((candidate) => candidate.id !== item.id)
        .map((candidate) => candidate.id);
      setEliminatedIds((prev) => [...prev, ...otherIds]);
      setLinearGuesses((prev) => prev + 1);
      setLastBitsGained(gained);
      setSolvedByLinearGuess(true);
      setMoves((prev) => [
        ...prev,
        {
          step: prev.length + 1,
          kind: 'Linear Guess',
          action: `Guessed "${item.name}"`,
          outcome: 'Direct hit!',
          remainingAfter: 1,
          bitsGained: gained,
        },
      ]);
      setAnnouncement(
        `Direct hit! ${item.name} (${item.year}) is the secret target. Gained ${gained.toFixed(
          2
        )} bits.`
      );
      return;
    }

    const nextRemainingCount = remainingCount - 1;
    const bitsAfter = bitsOfUncertainty(nextRemainingCount);
    const gained = Math.max(0, bitsBefore - bitsAfter);

    setEliminatedIds((prev) => [...prev, item.id]);
    setLinearGuesses((prev) => prev + 1);
    setLastBitsGained(gained);
    setMoves((prev) => [
      ...prev,
      {
        step: prev.length + 1,
        kind: 'Linear Guess',
        action: `Guessed "${item.name}"`,
        outcome: 'Not the target',
        remainingAfter: nextRemainingCount,
        bitsGained: gained,
      },
    ]);

    if (nextRemainingCount === 1) {
      setAnnouncement(
        `Not ${item.name}. Only 1 candidate remains: ${targetItem.name} (${targetItem.year})!`
      );
    } else {
      setAnnouncement(
        `Not ${item.name}. Only ${gained.toFixed(
          2
        )} bits gained — ${nextRemainingCount} candidates remain.`
      );
    }
  };

  return (
    <div className="lab-shell">
      {/* Header & Controls */}
      <section className="lab-panel stack-md" aria-labelledby="entropy-lab-title">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Claude Shannon&apos;s Information Lab</span>
            <h2 id="entropy-lab-title" style={{ marginBottom: '0.35rem' }}>
              Bits, Surprise &amp; Smart Questions
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNewTarget}
          >
            <RotateCcw size={16} aria-hidden="true" />
            New Secret Target
          </button>
        </div>

        <p style={{ marginBottom: 0 }}>
          One of these <strong>16 CS pioneers &amp; artifacts</strong> is the hidden secret target
          (<span className="mono">2⁴ = 16</span> possibilities, or{' '}
          <strong>{initialBits.toFixed(2)} bits</strong> of initial uncertainty). Ask the{' '}
          <strong>4 binary-splitting questions</strong> to cut uncertainty cleanly in half every
          step—or click cards one by one to feel how slow linear guessing is.
        </p>

        {/* Live Announcement Banner */}
        <div
          role="status"
          aria-live="polite"
          className="card-elevated row-wrap"
          style={{
            borderLeft: `4px solid ${
              isSolved ? 'var(--status-success)' : 'var(--accent-secondary)'
            }`,
            padding: '0.85rem 1rem',
            justifyContent: 'space-between',
          }}
        >
          <span className="small" style={{ fontWeight: 600 }}>
            {isSolved ? (
              <CheckCircle2
                size={16}
                aria-hidden="true"
                style={{
                  verticalAlign: 'text-bottom',
                  marginRight: '0.45rem',
                  color: 'var(--status-success)',
                }}
              />
            ) : (
              <Target
                size={16}
                aria-hidden="true"
                style={{
                  verticalAlign: 'text-bottom',
                  marginRight: '0.45rem',
                  color: 'var(--accent-secondary)',
                }}
              />
            )}
            {announcement}
          </span>
          {isSolved && (
            <span
              className="badge"
              style={{
                background: 'var(--status-success)',
                color: '#ffffff',
                borderColor: 'transparent',
              }}
            >
              Solved in {questionsAsked} questions
              {linearGuesses > 0 ? ` + ${linearGuesses} linear guesses` : ''}
            </span>
          )}
        </div>
      </section>

      {/* Live Shannon Uncertainty Meter */}
      <section className="lab-panel stack-md" aria-labelledby="shannon-meter-title">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <h3 id="shannon-meter-title" style={{ marginBottom: 0 }}>
            Live Shannon Uncertainty Meter
          </h3>
          <span className="badge mono">
            Resolved: {bitsResolved.toFixed(2)} / {initialBits.toFixed(2)} bits
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.85rem',
          }}
        >
          <div className="card-elevated stack-sm" style={{ padding: '0.9rem 1rem' }}>
            <span className="muted small">Remaining Candidates (N)</span>
            <strong className="mono" style={{ fontSize: '1.45rem' }}>
              {remainingCount}{' '}
              <span className="muted small" style={{ fontWeight: 500 }}>
                / {PIONEER_DECK.length}
              </span>
            </strong>
          </div>

          <div className="card-elevated stack-sm" style={{ padding: '0.9rem 1rem' }}>
            <span className="muted small">Remaining Uncertainty: log₂(N)</span>
            <strong
              className="mono"
              style={{
                fontSize: '1.45rem',
                color:
                  remainingBits === 0 ? 'var(--status-success)' : 'var(--accent-primary)',
              }}
            >
              {remainingBits.toFixed(2)} bits
            </strong>
          </div>

          <div className="card-elevated stack-sm" style={{ padding: '0.9rem 1rem' }}>
            <span className="muted small">Questions Asked</span>
            <strong className="mono" style={{ fontSize: '1.45rem' }}>
              {questionsAsked}
              {linearGuesses > 0 && (
                <span className="muted small" style={{ fontWeight: 500, marginLeft: '0.4rem' }}>
                  (+{linearGuesses} guess{linearGuesses === 1 ? '' : 'es'})
                </span>
              )}
            </strong>
          </div>

          <div className="card-elevated stack-sm" style={{ padding: '0.9rem 1rem' }}>
            <span className="muted small">Bits Gained on Last Question</span>
            <strong
              className="mono"
              style={{
                fontSize: '1.45rem',
                color:
                  lastBitsGained !== null && lastBitsGained >= 0.99
                    ? 'var(--status-success)'
                    : lastBitsGained !== null && lastBitsGained < 0.5
                    ? 'var(--status-warning)'
                    : 'inherit',
              }}
            >
              {lastBitsGained === null ? '—' : `+${lastBitsGained.toFixed(2)} bits`}
            </strong>
          </div>
        </div>

        {/* Visual Bit-Reduction Progress Bar */}
        <div className="stack-sm">
          <div className="row-wrap small muted" style={{ justifyContent: 'space-between' }}>
            <span>Uncertainty Eliminated</span>
            <span className="mono">
              {Math.round((bitsResolved / initialBits) * 100)}% signal locked in
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Shannon uncertainty resolved in bits"
            aria-valuemin={0}
            aria-valuemax={initialBits}
            aria-valuenow={Number(bitsResolved.toFixed(2))}
            style={{
              height: '12px',
              borderRadius: '999px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${(bitsResolved / initialBits) * 100}%`,
                background:
                  remainingBits === 0 ? 'var(--status-success)' : 'var(--accent-primary)',
                transition: 'width 200ms ease',
              }}
            />
          </div>
        </div>
      </section>

      {/* 4 Binary-Splitting Questions */}
      <section className="lab-panel stack-md" aria-labelledby="binary-questions-title">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <h3 id="binary-questions-title" style={{ marginBottom: '0.2rem' }}>
              Strategy A: 4 Binary-Splitting Questions (~1.00 bit each)
            </h3>
            <p className="small muted" style={{ marginBottom: 0 }}>
              Every card in this deck has a unique 4-bit combination, so these 4 yes/no questions
              always isolate the secret target in 4 steps.
            </p>
          </div>
        </div>

        <div className="grid-2">
          {BINARY_QUESTIONS.map((q) => {
            const answer = askedAnswers[q.key];
            const alreadyAsked = answer !== undefined;
            return (
              <button
                key={q.key}
                type="button"
                className={`btn ${alreadyAsked ? 'btn-secondary' : ''}`}
                disabled={alreadyAsked || isSolved}
                onClick={() => handleAskQuestion(q)}
                style={{
                  justifyContent: 'space-between',
                  textAlign: 'left',
                  padding: '0.8rem 1rem',
                  minHeight: '58px',
                  borderColor: alreadyAsked ? 'var(--accent-secondary)' : undefined,
                  opacity: isSolved && !alreadyAsked ? 0.6 : 1,
                }}
              >
                <span className="stack-sm" style={{ gap: '0.15rem' }}>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>
                    {q.label}
                  </span>
                  <span>{q.prompt}</span>
                </span>
                <span
                  className="badge"
                  style={{
                    flexShrink: 0,
                    background: alreadyAsked ? 'var(--accent-primary)' : undefined,
                    color: alreadyAsked ? '#ffffff' : undefined,
                  }}
                >
                  {alreadyAsked ? (
                    answer ? (
                      'YES'
                    ) : (
                      'NO'
                    )
                  ) : (
                    <>
                      <HelpCircle size={14} aria-hidden="true" />
                      Ask
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 16-Card Curated Deck (Supports Linear Guessing) */}
      <section className="lab-panel stack-md" aria-labelledby="deck-title">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <h3 id="deck-title" style={{ marginBottom: '0.2rem' }}>
              Strategy B: Curated 16-Card Deck (Tap Any Card for Linear Guess)
            </h3>
            <p className="small muted" style={{ marginBottom: 0 }}>
              Tapping a specific card checks only 1 possibility at a time (e.g., 16 → 15 gives just{' '}
              <span className="mono">+0.09 bits</span>).
            </p>
          </div>
          <span className="badge mono">{remainingCount} active</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 1fr))',
            gap: '0.75rem',
          }}
        >
          {PIONEER_DECK.map((item) => {
            const isEliminated = eliminatedSet.has(item.id);
            const isWinningCard = isSolved && item.id === targetItem.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isEliminated || isSolved}
                onClick={() => handleLinearGuess(item)}
                aria-label={`${item.name} (${item.year}), ${item.era}, ${item.type}, ${item.focus}, ${
                  item.famousForBinaryOrLogic ? 'Famous for binary or logic' : 'Not binary/logic'
                }. ${isWinningCard ? 'Secret target found!' : isEliminated ? 'Eliminated.' : 'Active candidate — tap to guess.'}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  textAlign: 'left',
                  padding: '0.85rem 0.95rem',
                  minHeight: '44px',
                  borderRadius: 'var(--radius-md)',
                  border: isWinningCard
                    ? '2px solid var(--status-success)'
                    : '1px solid var(--border-subtle)',
                  background: isWinningCard
                    ? 'color-mix(in srgb, var(--status-success) 12%, var(--bg-elevated))'
                    : isEliminated
                    ? 'var(--bg-elevated)'
                    : 'var(--bg-surface)',
                  opacity: isEliminated ? 0.45 : 1,
                  cursor: isEliminated || isSolved ? 'default' : 'pointer',
                  transition: 'transform 140ms ease, border-color 140ms ease, opacity 160ms ease',
                }}
              >
                <div style={{ width: '100%' }}>
                  <div
                    className="row-wrap"
                    style={{ justifyContent: 'space-between', gap: '0.35rem', marginBottom: '0.25rem' }}
                  >
                    <strong
                      style={{
                        fontSize: '0.95rem',
                        textDecoration: isEliminated ? 'line-through' : 'none',
                      }}
                    >
                      {item.name}
                    </strong>
                    <span className="badge mono" style={{ fontSize: '0.72rem' }}>
                      {item.year}
                    </span>
                  </div>
                  <p className="small muted" style={{ marginBottom: '0.45rem', lineHeight: 1.4 }}>
                    {item.summary}
                  </p>
                </div>

                <div className="row-wrap" style={{ gap: '0.3rem', width: '100%' }}>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>
                    {item.era}
                  </span>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>
                    {item.type}
                  </span>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>
                    {item.focus}
                  </span>
                  <span className="badge" style={{ fontSize: '0.7rem' }}>
                    {item.famousForBinaryOrLogic ? 'Binary / Logic' : 'Non-Binary / Other'}
                  </span>
                  {isWinningCard && (
                    <span
                      className="badge"
                      style={{
                        fontSize: '0.7rem',
                        background: 'var(--status-success)',
                        color: '#ffffff',
                        borderColor: 'transparent',
                      }}
                    >
                      <Sparkles size={12} aria-hidden="true" />
                      Target Found
                    </span>
                  )}
                  {isEliminated && (
                    <span className="badge" style={{ fontSize: '0.7rem' }}>
                      <XCircle size={12} aria-hidden="true" />
                      Eliminated
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step-by-Step Information Gain Table */}
      {moves.length > 0 && (
        <section className="lab-panel stack-md" aria-labelledby="move-log-title">
          <h3 id="move-log-title" style={{ marginBottom: 0 }}>
            Information Gain Log
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Step</th>
                  <th scope="col">Strategy</th>
                  <th scope="col">Action &amp; Result</th>
                  <th scope="col">Remaining (N)</th>
                  <th scope="col">Bits Gained</th>
                </tr>
              </thead>
              <tbody>
                {moves.map((move, idx) => (
                  <tr
                    key={move.step}
                    className={idx === moves.length - 1 ? 'row-active' : undefined}
                  >
                    <td className="mono">{move.step}</td>
                    <td>{move.kind}</td>
                    <td>
                      <div>{move.action}</div>
                      <div className="small muted">{move.outcome}</div>
                    </td>
                    <td className="mono">{move.remainingAfter}</td>
                    <td
                      className="mono"
                      style={{
                        color:
                          move.bitsGained >= 0.99
                            ? 'var(--status-success)'
                            : move.bitsGained < 0.5
                            ? 'var(--status-warning)'
                            : 'inherit',
                      }}
                    >
                      +{move.bitsGained.toFixed(2)} bits
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Socratic Debrief Card */}
      <section
        className="card-elevated stack-md"
        aria-labelledby="shannon-debrief-title"
        style={{ borderLeft: '4px solid var(--accent-secondary)' }}
      >
        <div className="row-wrap" style={{ gap: '0.5rem' }}>
          <Compass size={20} aria-hidden="true" style={{ color: 'var(--accent-secondary)' }} />
          <span className="eyebrow" style={{ marginBottom: 0 }}>
            Socratic Debrief · Signal vs. Noise
          </span>
        </div>
        <h3 id="shannon-debrief-title" style={{ marginBottom: 0 }}>
          From Claude Shannon (1948) to Seeking Trusted Signal
        </h3>
        <p style={{ marginBottom: 0 }}>
          In his landmark 1948 paper <em>A Mathematical Theory of Communication</em>, Claude Shannon
          defined information as the <strong>reduction of uncertainty</strong>. Every crisp yes/no
          binary question removed half the ambiguity—delivering <strong>1.00 bit of signal</strong>
          —while guessing blindly in the dark barely moved the needle.
        </p>
        <p style={{ marginBottom: 0 }}>
          Modern feeds, rumors, and fluent AI outputs flood us with <strong>noise</strong> that
          feels loud without actually reducing uncertainty. Elder Gerrit W. Gong has counseled us to
          seek clarity and truth by relying on the Spirit, practicing wisdom, and choosing trusted
          sources. Like Shannon&apos;s sharp questions, wise verification cuts through digital noise
          so authentic light and truth can come through clearly.
        </p>
        <div className="card stack-sm" style={{ padding: '0.9rem 1rem' }}>
          <strong className="small">Discuss in Class:</strong>
          <ul className="small muted" style={{ margin: 0, paddingLeft: '1.2rem' }}>
            <li>
              Why did 4 well-chosen questions always find the answer among 16 items, while linear
              guessing could take up to 16 tries?
            </li>
            <li>
              Where in your daily life do high-volume feeds give you lots of words (&ldquo;noise&rdquo;)
              with almost zero verified information (&ldquo;signal&rdquo;)?
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
