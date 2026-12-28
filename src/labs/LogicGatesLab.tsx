import { useState } from 'react';
import { evaluateGate, evaluateHalfAdder, type GateType } from '../utils/csMath';

type LogicLabMode = 'explorer' | 'half-adder';

interface GateMetadata {
  label: string;
  rule: string;
  example: string;
}

const GATE_TYPES: readonly GateType[] = ['AND', 'OR', 'NOT', 'XOR', 'NAND'];

const GATE_INFO: Record<GateType, GateMetadata> = {
  AND: {
    label: 'AND Gate',
    rule: 'Outputs 1 only when BOTH Input A and Input B are 1.',
    example: 'Like two switches in series: both must be closed to light the bulb.',
  },
  OR: {
    label: 'OR Gate',
    rule: 'Outputs 1 when AT LEAST ONE of Input A or Input B is 1.',
    example: 'Like two switches in parallel: either switch completes the circuit.',
  },
  NOT: {
    label: 'NOT Gate (Inverter)',
    rule: 'Flips a single input: 1 becomes 0, and 0 becomes 1.',
    example: 'Whatever signal enters, the exact opposite signal exits.',
  },
  XOR: {
    label: 'XOR Gate (Exclusive OR)',
    rule: 'Outputs 1 when Input A and Input B are DIFFERENT.',
    example: 'True if one or the other is 1, but false if both are the same.',
  },
  NAND: {
    label: 'NAND Gate (NOT-AND)',
    rule: 'Outputs 0 only when BOTH inputs are 1; otherwise outputs 1.',
    example: 'A universal gate—every digital computer can be built from NAND gates alone.',
  },
};

const TWO_INPUT_ROWS: readonly (readonly [boolean, boolean])[] = [
  [false, false],
  [false, true],
  [true, false],
  [true, true],
];

const ONE_INPUT_ROWS: readonly boolean[] = [false, true];

function wireColor(active: boolean): string {
  return active ? 'var(--accent-secondary)' : 'var(--border-strong)';
}

function bitNum(value: boolean): number {
  return value ? 1 : 0;
}

export function LogicGatesLab() {
  const [mode, setMode] = useState<LogicLabMode>('explorer');
  const [selectedGate, setSelectedGate] = useState<GateType>('AND');
  const [inputA, setInputA] = useState<boolean>(true);
  const [inputB, setInputB] = useState<boolean>(false);

  const gateOutput = evaluateGate(selectedGate, inputA, inputB);
  const halfAdder = evaluateHalfAdder(inputA, inputB);
  const decimalSum = bitNum(inputA) + bitNum(inputB);
  const binarySumString = `${bitNum(halfAdder.carry)}${bitNum(halfAdder.sum)}`;
  const gateMeta = GATE_INFO[selectedGate];

  const renderInputControls = (hideB: boolean) => (
    <div className="row-wrap" role="group" aria-label="Logic circuit inputs">
      <button
        type="button"
        className="bit-switch"
        aria-pressed={inputA}
        aria-label={`Input A, currently ${bitNum(inputA)}`}
        onClick={() => setInputA((prev) => !prev)}
        style={{ minWidth: '124px', padding: 'var(--space-3) var(--space-4)' }}
      >
        <span className="bit-digit">{bitNum(inputA)}</span>
        <span className="bit-place">Input A ({inputA ? 'ON' : 'OFF'})</span>
      </button>

      {!hideB && (
        <button
          type="button"
          className="bit-switch"
          aria-pressed={inputB}
          aria-label={`Input B, currently ${bitNum(inputB)}`}
          onClick={() => setInputB((prev) => !prev)}
          style={{ minWidth: '124px', padding: 'var(--space-3) var(--space-4)' }}
        >
          <span className="bit-digit">{bitNum(inputB)}</span>
          <span className="bit-place">Input B ({inputB ? 'ON' : 'OFF'})</span>
        </button>
      )}
    </div>
  );

  const renderGateSchematic = () => {
    const isUnary = selectedGate === 'NOT';
    const inAXEnd =
      selectedGate === 'XOR' ? 107 : selectedGate === 'OR' ? 120 : selectedGate === 'NOT' ? 122 : 115;
    const inBXEnd =
      selectedGate === 'XOR' ? 107 : selectedGate === 'OR' ? 120 : 115;
    const outXStart =
      selectedGate === 'NAND'
        ? 237
        : selectedGate === 'NOT'
          ? 225
          : selectedGate === 'OR'
            ? 226
            : selectedGate === 'XOR'
              ? 228
              : 220;

    return (
      <svg
        viewBox="0 0 360 160"
        role="img"
        aria-label={`${selectedGate} gate schematic: Input A is ${bitNum(inputA)}${
          isUnary ? '' : `, Input B is ${bitNum(inputB)}`
        }, Output is ${bitNum(gateOutput)}`}
        style={{
          width: '100%',
          maxWidth: '420px',
          height: 'auto',
          display: 'block',
        }}
      >
        {/* Input A Wire */}
        <line
          x1="36"
          y1={isUnary ? 80 : 55}
          x2={inAXEnd}
          y2={isUnary ? 80 : 55}
          stroke={wireColor(inputA)}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="36" cy={isUnary ? 80 : 55} r="7" fill={wireColor(inputA)} />
        <text
          x="16"
          y={isUnary ? 85 : 60}
          fill="var(--text-primary)"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          A
        </text>
        <text
          x="52"
          y={isUnary ? 70 : 45}
          fill={wireColor(inputA)}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          {bitNum(inputA)}
        </text>

        {/* Input B Wire */}
        {!isUnary && (
          <>
            <line
              x1="36"
              y1="105"
              x2={inBXEnd}
              y2="105"
              stroke={wireColor(inputB)}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="36" cy="105" r="7" fill={wireColor(inputB)} />
            <text
              x="16"
              y="110"
              fill="var(--text-primary)"
              fontSize="14"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              B
            </text>
            <text
              x="52"
              y="95"
              fill={wireColor(inputB)}
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {bitNum(inputB)}
            </text>
          </>
        )}

        {/* Output Wire */}
        <line
          x1={outXStart}
          y1="80"
          x2="318"
          y2="80"
          stroke={wireColor(gateOutput)}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="318" cy="80" r="8" fill={wireColor(gateOutput)} />
        <text
          x="294"
          y="67"
          fill={wireColor(gateOutput)}
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          {bitNum(gateOutput)}
        </text>
        <text
          x="332"
          y="85"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          OUT
        </text>

        {/* Gate Body */}
        {(selectedGate === 'AND' || selectedGate === 'NAND') && (
          <path
            d="M 115 30 H 170 A 50 50 0 0 1 170 130 H 115 Z"
            fill="var(--bg-elevated)"
            stroke="var(--text-primary)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        )}

        {selectedGate === 'OR' && (
          <path
            d="M 110 30 Q 135 80 110 130 H 158 Q 202 130 226 80 Q 202 30 158 30 Z"
            fill="var(--bg-elevated)"
            stroke="var(--text-primary)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        )}

        {selectedGate === 'XOR' && (
          <>
            <path
              d="M 98 30 Q 123 80 98 130"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 114 30 Q 139 80 114 130 H 160 Q 204 130 228 80 Q 204 30 160 30 Z"
              fill="var(--bg-elevated)"
              stroke="var(--text-primary)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </>
        )}

        {selectedGate === 'NOT' && (
          <path
            d="M 122 36 L 208 80 L 122 124 Z"
            fill="var(--bg-elevated)"
            stroke="var(--text-primary)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        )}

        {/* Inversion bubble for NOT and NAND */}
        {(selectedGate === 'NOT' || selectedGate === 'NAND') && (
          <circle
            cx={selectedGate === 'NOT' ? 217 : 229}
            cy="80"
            r="8"
            fill="var(--bg-elevated)"
            stroke="var(--text-primary)"
            strokeWidth="3.5"
          />
        )}

        {/* Gate Label */}
        <text
          x={selectedGate === 'NOT' ? 154 : 162}
          y="85"
          textAnchor="middle"
          fill="var(--text-primary)"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          {selectedGate}
        </text>
      </svg>
    );
  };

  const renderHalfAdderSchematic = () => (
    <svg
      viewBox="0 0 420 210"
      role="img"
      aria-label={`1-Bit Half-Adder schematic: Input A=${bitNum(inputA)}, Input B=${bitNum(
        inputB,
      )}, Carry=${bitNum(halfAdder.carry)}, Sum=${bitNum(halfAdder.sum)}`}
      style={{
        width: '100%',
        maxWidth: '480px',
        height: 'auto',
        display: 'block',
      }}
    >
      {/* Input A primary wire to XOR top input */}
      <line
        x1="36"
        y1="50"
        x2="170"
        y2="50"
        stroke={wireColor(inputA)}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Input A branch down to AND top input */}
      <polyline
        points="92,50 92,134 176,134"
        fill="none"
        stroke={wireColor(inputA)}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="92" cy="50" r="5" fill={wireColor(inputA)} />
      <circle cx="36" cy="50" r="7" fill={wireColor(inputA)} />
      <text
        x="14"
        y="55"
        fill="var(--text-primary)"
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        A
      </text>
      <text
        x="52"
        y="40"
        fill={wireColor(inputA)}
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        {bitNum(inputA)}
      </text>

      {/* Input B primary wire to AND bottom input */}
      <line
        x1="36"
        y1="164"
        x2="176"
        y2="164"
        stroke={wireColor(inputB)}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Input B branch up to XOR bottom input */}
      <polyline
        points="126,164 126,80 170,80"
        fill="none"
        stroke={wireColor(inputB)}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="126" cy="164" r="5" fill={wireColor(inputB)} />
      <circle cx="36" cy="164" r="7" fill={wireColor(inputB)} />
      <text
        x="14"
        y="169"
        fill="var(--text-primary)"
        fontSize="14"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        B
      </text>
      <text
        x="52"
        y="154"
        fill={wireColor(inputB)}
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        {bitNum(inputB)}
      </text>

      {/* SUM output wire from XOR */}
      <line
        x1="266"
        y1="65"
        x2="350"
        y2="65"
        stroke={wireColor(halfAdder.sum)}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="350" cy="65" r="7" fill={wireColor(halfAdder.sum)} />
      <text
        x="332"
        y="52"
        fill={wireColor(halfAdder.sum)}
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        {bitNum(halfAdder.sum)}
      </text>
      <text
        x="364"
        y="70"
        fill="var(--text-primary)"
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        SUM
      </text>

      {/* CARRY output wire from AND */}
      <line
        x1="253"
        y1="149"
        x2="350"
        y2="149"
        stroke={wireColor(halfAdder.carry)}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="350" cy="149" r="7" fill={wireColor(halfAdder.carry)} />
      <text
        x="332"
        y="136"
        fill={wireColor(halfAdder.carry)}
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        {bitNum(halfAdder.carry)}
      </text>
      <text
        x="364"
        y="154"
        fill="var(--text-primary)"
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        CARRY
      </text>

      {/* XOR Gate */}
      <path
        d="M 164 36 Q 182 65 164 94"
        fill="none"
        stroke="var(--text-primary)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M 176 36 Q 194 65 176 94 H 214 Q 248 94 266 65 Q 248 36 214 36 Z"
        fill="var(--bg-elevated)"
        stroke="var(--text-primary)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text
        x="218"
        y="70"
        textAnchor="middle"
        fill="var(--text-primary)"
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        XOR
      </text>

      {/* AND Gate */}
      <path
        d="M 176 118 H 222 A 31 31 0 0 1 222 180 H 176 Z"
        fill="var(--bg-elevated)"
        stroke="var(--text-primary)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text
        x="212"
        y="154"
        textAnchor="middle"
        fill="var(--text-primary)"
        fontSize="13"
        fontWeight="700"
        fontFamily="var(--font-mono)"
      >
        AND
      </text>
    </svg>
  );

  return (
    <section className="lab-shell" aria-label="Logic Gates and Half-Adder Lab">
      <div className="lab-panel stack-md">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Interactive Lab 02</span>
            <h2 style={{ marginBottom: 0 }}>Boolean Logic &amp; Arithmetic</h2>
          </div>

          <div className="row-wrap" role="tablist" aria-label="Logic Gates Lab modes">
            <button
              type="button"
              role="tab"
              id="tab-gate-explorer"
              aria-selected={mode === 'explorer'}
              aria-controls="panel-gate-explorer"
              className={`btn btn-sm ${mode === 'explorer' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setMode('explorer')}
            >
              Gate Explorer
            </button>
            <button
              type="button"
              role="tab"
              id="tab-half-adder"
              aria-selected={mode === 'half-adder'}
              aria-controls="panel-half-adder"
              className={`btn btn-sm ${mode === 'half-adder' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setMode('half-adder')}
            >
              1-Bit Half-Adder
            </button>
          </div>
        </div>

        {mode === 'explorer' && (
          <div
            id="panel-gate-explorer"
            role="tabpanel"
            aria-labelledby="tab-gate-explorer"
            className="stack-md"
          >
            <div className="row-wrap" role="group" aria-label="Select a logic gate">
              {GATE_TYPES.map((gate) => (
                <button
                  key={gate}
                  type="button"
                  className={`btn btn-sm ${selectedGate === gate ? 'btn-primary' : ''}`}
                  aria-pressed={selectedGate === gate}
                  onClick={() => setSelectedGate(gate)}
                >
                  {gate}
                </button>
              ))}
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="card-elevated stack-md">
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>
                    {gateMeta.label}
                  </span>
                  <span
                    className="badge"
                    aria-live="polite"
                    style={{
                      background: gateOutput ? 'var(--accent-secondary)' : 'var(--accent-soft)',
                      color: gateOutput ? '#ffffff' : 'var(--text-primary)',
                      borderColor: 'transparent',
                    }}
                  >
                    Output: {bitNum(gateOutput)} ({gateOutput ? 'TRUE' : 'FALSE'})
                  </span>
                </div>

                {renderInputControls(selectedGate === 'NOT')}

                <div
                  style={{
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {renderGateSchematic()}
                </div>

                <div className="stack-sm">
                  <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>
                    {gateMeta.rule}
                  </p>
                  <p className="small muted" style={{ margin: 0 }}>
                    {gateMeta.example}
                  </p>
                </div>
              </div>

              <div className="card-elevated stack-sm">
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  Live Truth Table ({selectedGate})
                </span>
                <p className="small muted" style={{ margin: 0 }}>
                  The highlighted row shows the current input combination.
                </p>

                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Input A</th>
                      {selectedGate !== 'NOT' && <th>Input B</th>}
                      <th>Output ({selectedGate})</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedGate === 'NOT'
                      ? ONE_INPUT_ROWS.map((rowA) => {
                          const out = evaluateGate('NOT', rowA, false);
                          const isActive = rowA === inputA;
                          return (
                            <tr
                              key={String(rowA)}
                              className={isActive ? 'row-active' : undefined}
                            >
                              <td className="mono">{bitNum(rowA)}</td>
                              <td className="mono">{bitNum(out)}</td>
                            </tr>
                          );
                        })
                      : TWO_INPUT_ROWS.map(([rowA, rowB]) => {
                          const out = evaluateGate(selectedGate, rowA, rowB);
                          const isActive = rowA === inputA && rowB === inputB;
                          return (
                            <tr
                              key={`${rowA}-${rowB}`}
                              className={isActive ? 'row-active' : undefined}
                            >
                              <td className="mono">{bitNum(rowA)}</td>
                              <td className="mono">{bitNum(rowB)}</td>
                              <td className="mono">{bitNum(out)}</td>
                            </tr>
                          );
                        })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {mode === 'half-adder' && (
          <div
            id="panel-half-adder"
            role="tabpanel"
            aria-labelledby="tab-half-adder"
            className="stack-md"
          >
            <p className="small" style={{ margin: 0 }}>
              Combine an <strong>XOR</strong> gate (for the ones place, <em>Sum</em>) and an{' '}
              <strong>AND</strong> gate (for the twos place, <em>Carry</em>) to add two binary digits.
            </p>

            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="card-elevated stack-md">
                {renderInputControls(false)}

                <div
                  style={{
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {renderHalfAdderSchematic()}
                </div>
              </div>

              <div className="stack-md">
                <div className="card-elevated stack-sm" aria-live="polite">
                  <span className="eyebrow" style={{ marginBottom: 0 }}>
                    Binary Addition Equation
                  </span>
                  <div
                    className="mono"
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {bitNum(inputA)} + {bitNum(inputB)} = {binarySumString}
                    <sub style={{ fontSize: '0.75rem' }}>2</sub>
                    <span className="muted" style={{ fontSize: '1rem', fontWeight: 500 }}>
                      {' '}
                      (decimal {decimalSum})
                    </span>
                  </div>

                  <div className="grid-2" style={{ gap: 'var(--space-3)' }}>
                    <div
                      className="card"
                      style={{
                        padding: 'var(--space-3)',
                        borderColor: halfAdder.carry
                          ? 'var(--accent-secondary)'
                          : 'var(--border-subtle)',
                      }}
                    >
                      <div className="small muted">Carry Bit (A AND B)</div>
                      <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
                        {bitNum(halfAdder.carry)}
                      </div>
                    </div>
                    <div
                      className="card"
                      style={{
                        padding: 'var(--space-3)',
                        borderColor: halfAdder.sum
                          ? 'var(--accent-secondary)'
                          : 'var(--border-subtle)',
                      }}
                    >
                      <div className="small muted">Sum Bit (A XOR B)</div>
                      <div className="mono" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
                        {bitNum(halfAdder.sum)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-elevated stack-sm">
                  <span className="eyebrow" style={{ marginBottom: 0 }}>
                    Half-Adder Truth Table
                  </span>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>A</th>
                        <th>B</th>
                        <th>Carry (AND)</th>
                        <th>Sum (XOR)</th>
                        <th>Decimal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TWO_INPUT_ROWS.map(([rowA, rowB]) => {
                        const res = evaluateHalfAdder(rowA, rowB);
                        const isActive = rowA === inputA && rowB === inputB;
                        return (
                          <tr
                            key={`ha-${rowA}-${rowB}`}
                            className={isActive ? 'row-active' : undefined}
                          >
                            <td className="mono">{bitNum(rowA)}</td>
                            <td className="mono">{bitNum(rowB)}</td>
                            <td className="mono">{bitNum(res.carry)}</td>
                            <td className="mono">{bitNum(res.sum)}</td>
                            <td className="mono">{bitNum(rowA) + bitNum(rowB)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div
        className="lab-panel"
        style={{
          borderLeft: '4px solid var(--accent-secondary)',
        }}
      >
        <span className="eyebrow">Socratic Bridge</span>
        <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500 }}>
          Logic guarantees <em>validity</em> from inputs, not <em>truth</em> of premises. Garbage in, garbage out — which is why discernment (choosing trusted sources) matters more than ever.
        </p>
      </div>
    </section>
  );
}
