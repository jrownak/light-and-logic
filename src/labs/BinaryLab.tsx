import { useState } from 'react';
import {
  bitsToDecimal,
  byteToAsciiLabel,
  decimalToBits,
  decimalToHex,
  pixelGridToRows,
} from '../utils/csMath';

type BinaryLabMode = 'switchboard' | 'pixels' | 'challenges';

interface Challenge {
  id: string;
  title: string;
  prompt: string;
  target: number;
  hint: string;
}

const BIT_PLACES = [128, 64, 32, 16, 8, 4, 2, 1] as const;

const CHALLENGES: readonly Challenge[] = [
  {
    id: 'num-13',
    title: 'Challenge 1: Lucky 13',
    prompt: 'Build the number 13 using the 8-bit switches.',
    target: 13,
    hint: 'Break 13 into powers of two: 8 + 4 + 1.',
  },
  {
    id: 'num-42',
    title: 'Challenge 2: Answer 42',
    prompt: 'Build 42 on the switchboard.',
    target: 42,
    hint: 'Try turning on 32 + 8 + 2.',
  },
  {
    id: 'ascii-a',
    title: "Challenge 3: Letter 'A'",
    prompt: "Encode uppercase 'A' (ASCII 65).",
    target: 65,
    hint: '65 is just one power of two above 64: 64 + 1.',
  },
  {
    id: 'ascii-z',
    title: "Challenge 4: Letter 'Z'",
    prompt: "Encode uppercase 'Z' (ASCII 90).",
    target: 90,
    hint: 'Start with 64, then add 16 + 8 + 2 to reach 90.',
  },
  {
    id: 'max-255',
    title: 'Challenge 5: Maximum Byte',
    prompt: 'Build 255 — all switches on.',
    target: 255,
    hint: 'Flip every single switch from 128 down to 1 to ON.',
  },
];

const PIXEL_PRESETS: Record<'heart' | 'arrow' | 'smile' | 'clear', number[][]> = {
  heart: [
    [0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  arrow: [
    [0, 0, 1, 0, 0],
    [0, 0, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  smile: [
    [0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  clear: [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ],
};

const HISTORY_TIMELINE = [
  {
    era: '~20,000 BCE',
    title: 'Tally Bones',
    detail: 'Notches carved into bone recorded discrete quantities—the earliest physical memory.',
  },
  {
    era: 'Antiquity',
    title: 'Abacus',
    detail: 'Beads on rods turned place value into fast, tactile base-10 calculation.',
  },
  {
    era: '1703',
    title: 'Gottfried Leibniz',
    detail: 'Formalized base-2 arithmetic using only 0 and 1, inspired by logic and the I Ching.',
  },
  {
    era: '1937',
    title: 'Claude Shannon',
    detail: 'Proved Boolean algebra maps directly onto electrical switches—launching digital circuits.',
  },
] as const;

export function BinaryLab() {
  const [mode, setMode] = useState<BinaryLabMode>('switchboard');
  const [bits, setBits] = useState<number[]>(() => decimalToBits(42));
  const [pixelGrid, setPixelGrid] = useState<number[][]>(() =>
    PIXEL_PRESETS.heart.map((row) => [...row]),
  );
  const [challengeIndex, setChallengeIndex] = useState<number>(0);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [showHint, setShowHint] = useState<boolean>(false);

  const decimalValue = bitsToDecimal(bits);
  const binaryString = bits.join('');
  const hexValue = decimalToHex(decimalValue);
  const asciiLabel = byteToAsciiLabel(decimalValue);

  const activePlaces = BIT_PLACES.filter((_, index) => bits[index] === 1);
  const sumBreakdown = activePlaces.length > 0 ? `${activePlaces.join(' + ')} = ${decimalValue}` : '0 (all switches off)';

  const currentChallenge = CHALLENGES[challengeIndex];
  const isCurrentSolved = decimalValue === currentChallenge.target;

  const toggleBit = (index: number) => {
    setBits((prev) => {
      const next = prev.map((bit, i) => (i === index ? (bit ? 0 : 1) : bit));
      const nextVal = bitsToDecimal(next);
      if (mode === 'challenges' && nextVal === currentChallenge.target) {
        setSolvedIds((prevSolved) =>
          prevSolved.includes(currentChallenge.id)
            ? prevSolved
            : [...prevSolved, currentChallenge.id],
        );
      }
      return next;
    });
  };

  const applyDecimalValue = (value: number) => {
    const next = decimalToBits(value);
    setBits(next);
    if (mode === 'challenges' && value === currentChallenge.target) {
      setSolvedIds((prevSolved) =>
        prevSolved.includes(currentChallenge.id)
          ? prevSolved
          : [...prevSolved, currentChallenge.id],
      );
    }
  };

  const handleSelectMode = (nextMode: BinaryLabMode) => {
    setMode(nextMode);
    if (nextMode === 'challenges') {
      const currentVal = bitsToDecimal(bits);
      if (currentVal === currentChallenge.target) {
        setSolvedIds((prevSolved) =>
          prevSolved.includes(currentChallenge.id)
            ? prevSolved
            : [...prevSolved, currentChallenge.id],
        );
      }
    }
  };

  const handleSelectChallenge = (index: number) => {
    setChallengeIndex(index);
    setShowHint(false);
    const chosen = CHALLENGES[index];
    if (decimalValue === chosen.target) {
      setSolvedIds((prevSolved) =>
        prevSolved.includes(chosen.id) ? prevSolved : [...prevSolved, chosen.id],
      );
    }
  };

  const togglePixel = (rowIndex: number, colIndex: number) => {
    setPixelGrid((prev) =>
      prev.map((row, r) =>
        r === rowIndex
          ? row.map((cell, c) => (c === colIndex ? (cell ? 0 : 1) : cell))
          : row,
      ),
    );
  };

  const applyPixelPreset = (presetKey: keyof typeof PIXEL_PRESETS) => {
    setPixelGrid(PIXEL_PRESETS[presetKey].map((row) => [...row]));
  };

  const pixelRows = pixelGridToRows(pixelGrid);
  const litPixelCount = pixelGrid.reduce(
    (total, row) => total + row.reduce((rowSum, cell) => rowSum + (cell ? 1 : 0), 0),
    0,
  );

  const renderSwitchboard = () => (
    <div className="stack-md">
      <div className="bit-grid" role="group" aria-label="8-bit binary switchboard">
        {bits.map((bit, index) => {
          const place = BIT_PLACES[index];
          return (
            <button
              key={place}
              type="button"
              className="bit-switch"
              aria-pressed={bit === 1}
              aria-label={`Place value ${place}, bit is ${bit}`}
              onClick={() => toggleBit(index)}
            >
              <span className="bit-digit">{bit}</span>
              <span className="bit-place">{place}</span>
            </button>
          );
        })}
      </div>

      <p className="small muted" style={{ margin: 0 }}>
        Active sum: <span className="mono">{sumBreakdown}</span>
      </p>
    </div>
  );

  return (
    <section className="lab-shell" aria-label="Binary Representation Lab">
      <div className="lab-panel stack-md">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Interactive Lab 01</span>
            <h2 style={{ marginBottom: 0 }}>Binary &amp; Representation</h2>
          </div>

          <div
            className="row-wrap"
            role="tablist"
            aria-label="Binary Lab modes"
          >
            <button
              type="button"
              role="tab"
              id="tab-switchboard"
              aria-selected={mode === 'switchboard'}
              aria-controls="panel-switchboard"
              className={`btn btn-sm ${mode === 'switchboard' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleSelectMode('switchboard')}
            >
              8-Bit Switchboard
            </button>
            <button
              type="button"
              role="tab"
              id="tab-pixels"
              aria-selected={mode === 'pixels'}
              aria-controls="panel-pixels"
              className={`btn btn-sm ${mode === 'pixels' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleSelectMode('pixels')}
            >
              5×5 Pixel Painter
            </button>
            <button
              type="button"
              role="tab"
              id="tab-challenges"
              aria-selected={mode === 'challenges'}
              aria-controls="panel-challenges"
              className={`btn btn-sm ${mode === 'challenges' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleSelectMode('challenges')}
            >
              Target Challenges ({solvedIds.length}/{CHALLENGES.length})
            </button>
          </div>
        </div>

        {mode === 'switchboard' && (
          <div
            id="panel-switchboard"
            role="tabpanel"
            aria-labelledby="tab-switchboard"
            className="stack-md"
          >
            <p className="small" style={{ margin: 0 }}>
              Toggle any of the 8 bit switches below. Each switch multiplies its bit (0 or 1) by a power of two to form one byte.
            </p>

            {renderSwitchboard()}

            <div className="grid-2">
              <div className="card-elevated stack-sm">
                <span className="eyebrow" style={{ marginBottom: 0 }}>Live Byte Readout</span>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(120px, 1fr))',
                    gap: 'var(--space-3)',
                  }}
                >
                  <div>
                    <div className="small muted">Decimal</div>
                    <div className="mono" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                      {decimalValue}
                    </div>
                  </div>
                  <div>
                    <div className="small muted">Binary (8 bits)</div>
                    <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                      {binaryString}
                    </div>
                  </div>
                  <div>
                    <div className="small muted">Hexadecimal</div>
                    <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                      {hexValue}
                    </div>
                  </div>
                  <div>
                    <div className="small muted">ASCII Meaning</div>
                    <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                      {asciiLabel}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-elevated stack-sm">
                <span className="eyebrow" style={{ marginBottom: 0 }}>Quick Presets</span>
                <p className="small muted" style={{ margin: 0 }}>
                  Notice how the same 8 switches represent a count, a color channel, or an ASCII character.
                </p>
                <div className="row-wrap">
                  <button type="button" className="btn btn-sm" onClick={() => applyDecimalValue(0)}>
                    0
                  </button>
                  <button type="button" className="btn btn-sm" onClick={() => applyDecimalValue(42)}>
                    42
                  </button>
                  <button type="button" className="btn btn-sm" onClick={() => applyDecimalValue(65)}>
                    &apos;A&apos; (65)
                  </button>
                  <button type="button" className="btn btn-sm" onClick={() => applyDecimalValue(255)}>
                    255
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => applyDecimalValue(Math.floor(Math.random() * 256))}
                  >
                    Random
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'pixels' && (
          <div
            id="panel-pixels"
            role="tabpanel"
            aria-labelledby="tab-pixels"
            className="stack-md"
          >
            <p className="small" style={{ margin: 0 }}>
              Click or tap squares to toggle pixels on (<code>1</code>) or off (<code>0</code>). Every digital image is a grid of bits.
            </p>

            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="card-elevated stack-md" style={{ alignItems: 'center' }}>
                <div className="pixel-grid" role="group" aria-label="5 by 5 pixel painter grid">
                  {pixelGrid.map((row, rIdx) =>
                    row.map((cell, cIdx) => (
                      <button
                        key={`${rIdx}-${cIdx}`}
                        type="button"
                        className="pixel-cell"
                        aria-pressed={cell === 1}
                        aria-label={`Row ${rIdx + 1}, Column ${cIdx + 1}, ${cell ? 'on' : 'off'}`}
                        onClick={() => togglePixel(rIdx, cIdx)}
                      />
                    )),
                  )}
                </div>

                <div className="row-wrap" style={{ justifyContent: 'center' }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => applyPixelPreset('heart')}
                  >
                    Heart
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => applyPixelPreset('arrow')}
                  >
                    Arrow
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => applyPixelPreset('smile')}
                  >
                    Smile
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => applyPixelPreset('clear')}
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="card-elevated stack-sm">
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>5-Row Binary Encoding</span>
                  <span className="badge">25 bits total</span>
                </div>
                <pre className="code-output" aria-label="5-row binary pixel encoding">
                  {pixelRows.map((rowBits, idx) => `Row ${idx + 1}: ${rowBits}`).join('\n')}
                </pre>
                <p className="small muted" style={{ margin: 0 }}>
                  Grid size: 5 × 5 = <strong>25 bits</strong> ({litPixelCount} on, {25 - litPixelCount} off). Packed stream:{' '}
                  <span className="mono">{pixelRows.join('')}</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {mode === 'challenges' && (
          <div
            id="panel-challenges"
            role="tabpanel"
            aria-labelledby="tab-challenges"
            className="stack-md"
          >
            <div className="row-wrap" aria-label="Challenge list">
              {CHALLENGES.map((challenge, idx) => {
                const solved = solvedIds.includes(challenge.id);
                const isSelected = idx === challengeIndex;
                return (
                  <button
                    key={challenge.id}
                    type="button"
                    className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => handleSelectChallenge(idx)}
                  >
                    <span>#{idx + 1}</span>
                    {solved && <span aria-label="Solved">✓</span>}
                  </button>
                );
              })}
            </div>

            <div
              className="card-elevated stack-sm"
              style={{
                borderColor: isCurrentSolved ? 'var(--status-success)' : 'var(--border-subtle)',
                borderWidth: isCurrentSolved ? '2px' : '1px',
              }}
            >
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <div>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>
                    {currentChallenge.title}
                  </span>
                  <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>
                    {currentChallenge.prompt}
                  </p>
                </div>
                <div className="row-wrap">
                  <span className="badge">Target: {currentChallenge.target}</span>
                  <span className="badge">Current: {decimalValue}</span>
                </div>
              </div>

              <div aria-live="polite">
                {isCurrentSolved ? (
                  <div
                    style={{
                      padding: 'var(--space-3) var(--space-4)',
                      borderRadius: 'var(--radius-sm)',
                      background: 'color-mix(in srgb, var(--status-success) 14%, var(--bg-surface))',
                      border: '1px solid var(--status-success)',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 'var(--space-3)',
                    }}
                  >
                    <span>
                      <strong>Matched!</strong>{' '}
                      <span className="mono">{binaryString}</span> equals{' '}
                      <strong>{currentChallenge.target}</strong> ({asciiLabel}).
                    </span>
                    {challengeIndex < CHALLENGES.length - 1 && (
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => handleSelectChallenge(challengeIndex + 1)}
                      >
                        Next Challenge
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="small muted" style={{ margin: 0 }}>
                    Flip switches on the 8-bit board below until your total matches{' '}
                    <strong>{currentChallenge.target}</strong>.
                  </p>
                )}
              </div>

              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setShowHint((prev) => !prev)}
                >
                  {showHint ? 'Hide Hint' : 'Show Hint'}
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => applyDecimalValue(0)}
                >
                  Reset Switches to 0
                </button>
              </div>

              {showHint && (
                <p className="small" style={{ margin: 0, color: 'var(--accent-secondary)' }}>
                  Hint: {currentChallenge.hint}
                </p>
              )}
            </div>

            {renderSwitchboard()}
          </div>
        )}
      </div>

      <div className="lab-panel stack-md" aria-label="History and core principle">
        <div>
          <span className="eyebrow">History &amp; Principle</span>
          <h3 style={{ marginBottom: 0 }}>From Carved Bones to Digital Switches</h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--space-3)',
          }}
        >
          {HISTORY_TIMELINE.map((item) => (
            <article key={item.title} className="card-elevated stack-sm" style={{ padding: 'var(--space-4)' }}>
              <span className="badge" style={{ alignSelf: 'flex-start' }}>
                {item.era}
              </span>
              <h4 style={{ marginBottom: 0, fontSize: 'var(--text-base)' }}>{item.title}</h4>
              <p className="small muted" style={{ margin: 0 }}>
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <blockquote
          className="card-elevated"
          style={{
            margin: 0,
            borderLeft: '4px solid var(--accent-secondary)',
            fontWeight: 500,
            color: 'var(--text-primary)',
          }}
        >
          &ldquo;Everything digital — numbers, letters, pictures, and AI weights — is built from simple binary switches.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
