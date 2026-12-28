import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { GUIDEPOSTS, RELATIONSHIPS, WORKSHOP_REFERENCE } from '../data/framework';

export function FrameworkPage() {
  const [opportunities, setOpportunities] = useState(
    '• Tutor me step-by-step when I get stuck debugging\n• Summarize dense documentation so I can check primary sources faster'
  );
  const [challenges, setChallenges] = useState(
    '• Temptation to let AI write my code or reflection instead of learning\n• Confident hallucinations or replacing real conversations with a chatbot'
  );
  const [personalRule, setPersonalRule] = useState(
    'I will always attempt the problem myself first, verify claims with trusted sources, and keep my best time for God, family, friends, and nature.'
  );
  const [copied, setCopied] = useState(false);

  const exportText = `=== MY AI DISCERNMENT CHARTER (Light & Logic) ===
Grounded in Elder Gerrit W. Gong's Workshop: "${WORKSHOP_REFERENCE.title}"

OPPORTUNITIES (Where AI can help me & others flourish):
${opportunities}

CHALLENGES (Where AI could limit agency or relationships):
${challenges}

MY PERSONAL BOUNDARY / GUIDING RULE:
${personalRule}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="stack-lg">
      <section className="stack-sm">
        <span className="eyebrow">
          {WORKSHOP_REFERENCE.speaker} · {WORKSHOP_REFERENCE.releaseDate}
        </span>
        <h1>Faith, Dignity &amp; Human Flourishing in an Age of AI</h1>
        <p style={{ maxWidth: '75ch' }}>
          Our semester is organized around the timeless principles taught by{' '}
          <strong>{WORKSHOP_REFERENCE.speaker}</strong> in his {WORKSHOP_REFERENCE.episodes}
          -episode gospel workshop, <em>&ldquo;{WORKSHOP_REFERENCE.title}&rdquo;</em>—approaching
          technology with a balanced spirit that is <strong>neither giddy nor alarmist</strong>.
        </p>
        <div className="row-wrap">
          {WORKSHOP_REFERENCE.coreIdentityTruths.map((truth) => (
            <span key={truth} className="badge badge-accent">
              {truth}
            </span>
          ))}
        </div>
      </section>

      <section className="stack-md" aria-labelledby="fw-guideposts">
        <h2 id="fw-guideposts">Three Gospel-Centered Guideposts</h2>
        <div className="grid-3">
          {GUIDEPOSTS.map((gp) => (
            <article key={gp.id} className="card stack-sm">
              <span className="badge">Guidepost {gp.number}</span>
              <h3>{gp.title}</h3>
              <p className="small">{gp.summary}</p>
              <blockquote
                className="small"
                style={{
                  margin: 0,
                  paddingLeft: '0.85rem',
                  borderLeft: '3px solid var(--accent-secondary)',
                  color: 'var(--text-primary)',
                  fontStyle: 'italic',
                }}
              >
                &ldquo;{gp.workshopQuote}&rdquo;
              </blockquote>
              <p className="small muted" style={{ marginBottom: 0, marginTop: '0.35rem' }}>
                <strong>In Class:</strong> {gp.studentPractice}
              </p>
              <div className="row-wrap">
                {gp.scriptureRefs.map((ref) => (
                  <span key={ref} className="badge">
                    {ref}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stack-md" aria-labelledby="fw-relationships">
        <h2 id="fw-relationships">Four Core Relationships (Our 4 Course Units)</h2>
        <div className="grid-2">
          {RELATIONSHIPS.map((rel) => (
            <article key={rel.id} className="card stack-sm">
              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <span className="badge badge-accent">{rel.name}</span>
                <span className="small muted">{rel.subtitle}</span>
              </div>
              <p style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '0.25rem' }}>
                {rel.corePrinciple}
              </p>
              <p className="small" style={{ fontStyle: 'italic', marginBottom: '0.35rem' }}>
                &ldquo;{rel.quoteOrInsight}&rdquo;
              </p>
              <div className="card-elevated stack-sm">
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  CS History &amp; Real-World Anchors
                </span>
                <ul className="small" style={{ margin: 0, paddingLeft: '1.15rem' }}>
                  {rel.csHistoryExamples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
              <p className="small muted" style={{ marginBottom: 0 }}>
                <strong>Classroom Practice:</strong> {rel.classroomPractice}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="card stack-md" aria-labelledby="workshop-exercise-heading">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Elder Gong&apos;s Workshop Exercise</span>
            <h2 id="workshop-exercise-heading" style={{ marginBottom: 0 }}>
              Opportunities vs. Challenges Worksheet
            </h2>
          </div>
          <button type="button" className="btn btn-primary" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copied Charter!' : 'Copy for Google Classroom'}</span>
          </button>
        </div>
        <p className="small">
          In Episode 1, Elder Gong invites us to write &ldquo;Artificial Intelligence&rdquo; at the
          top of a page with <strong>Opportunities</strong> on the left and{' '}
          <strong>Challenges</strong> on the right. Draft yours below and copy it into your
          Google Classroom portfolio.
        </p>

        <div className="grid-2">
          <div className="field-group">
            <label htmlFor="opp-input">Opportunities (Help us learn, serve &amp; flourish)</label>
            <textarea
              id="opp-input"
              className="text-area"
              value={opportunities}
              onChange={(e) => setOpportunities(e.target.value)}
            />
          </div>
          <div className="field-group">
            <label htmlFor="chal-input">Challenges (Risks to agency, truth &amp; relationships)</label>
            <textarea
              id="chal-input"
              className="text-area"
              value={challenges}
              onChange={(e) => setChallenges(e.target.value)}
            />
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="rule-input">My Personal AI Boundary / Guiding Rule</label>
          <textarea
            id="rule-input"
            className="text-area"
            value={personalRule}
            onChange={(e) => setPersonalRule(e.target.value)}
          />
        </div>
      </section>
    </div>
  );
}
