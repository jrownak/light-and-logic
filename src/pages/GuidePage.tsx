import { useState } from 'react';
import { Copy, Check, ShieldCheck, Laptop, ClipboardList } from 'lucide-react';

export function GuidePage() {
  const [assignment, setAssignment] = useState('Week 2 — Logic & Verification Reflection');
  const [toolUsed, setToolUsed] = useState('None (or e.g., ChatGPT / Gemini with parent approval)');
  const [myAttempt, setMyAttempt] = useState('');
  const [promptAsked, setPromptAsked] = useState('');
  const [verification, setVerification] = useState('');
  const [changesMade, setChangesMade] = useState('');
  const [learned, setLearned] = useState('');
  const [copied, setCopied] = useState(false);

  const formattedLog = `=== AI TRANSPARENCY LOG (Light & Logic) ===
Assignment: ${assignment || '(not specified)'}
AI Tool Used: ${toolUsed || 'None'}
1. My Own First Attempt (before AI):
${myAttempt || '(describe what you tried first)'}

2. Exact Prompt / Question Asked:
${promptAsked || '(paste or summarize your prompt)'}

3. How I Verified the Output (Trusted Sources / Testing):
${verification || '(primary source, code test, or scripture check)'}

4. What I Changed or Rewrote Myself:
${changesMade || '(what you edited in your own words or code)'}

5. What I Learned (Can I explain this aloud without notes?):
${learned || '(your own takeaway)'}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedLog);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="stack-lg">
      <section className="stack-sm">
        <span className="eyebrow">Educators, Parents &amp; Students</span>
        <h1>Teacher &amp; Parent Guide</h1>
        <p style={{ maxWidth: '72ch' }}>
          Light &amp; Logic is designed for a small seminar (4–8 students, grades 7–9) meeting
          Tuesdays and Wednesdays (11:50 AM–1:05 PM) with a light out-of-class independent quest
          each week. Every lab runs directly in the browser with zero student accounts and works
          offline after its first visit.
        </p>
      </section>

      <section className="grid-2">
        <article className="card stack-sm">
          <div className="row-wrap">
            <ShieldCheck size={22} color="var(--accent-primary)" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: 'var(--text-xl)' }}>
              AI Policy: &ldquo;Earn It First, Then Direct It&rdquo;
            </h2>
          </div>
          <p>
            Students come to class with different family rules and AI tool access. Our classroom
            policy keeps learning fair, transparent, and faithful to Elder Gerrit W. Gong&apos;s
            tutor-vs.-crutch principle:
          </p>
          <ul className="stack-sm" style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)' }}>
            <li>
              <strong>Earn the Mental Model First:</strong> Every unit begins manually or unplugged
              so students build real understanding before directing any AI tool.
            </li>
            <li>
              <strong>Zero-Account Classroom Mode:</strong> No student is ever required to create an
              AI account. Live AI demonstrations run on the classroom projector for group analysis.
            </li>
            <li>
              <strong>Family-Approved AI Partnership:</strong> When families approve AI use on
              designated studio or independent quests, students attach an{' '}
              <strong>AI Transparency Log</strong> in Google Classroom.
            </li>
            <li>
              <strong>Honest Authorship:</strong> Never submit AI output as your own work. Every
              project includes a brief oral defense where students explain how their work functions.
            </li>
          </ul>
        </article>

        <article className="card stack-sm">
          <div className="row-wrap">
            <Laptop size={22} color="var(--accent-secondary)" aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: 'var(--text-xl)' }}>
              Multi-Device &amp; Offline Readiness
            </h2>
          </div>
          <p>
            Built specifically for mixed classrooms running{' '}
            <strong>iPads, Chromebooks, Windows, macOS, and Raspberry Pi</strong>:
          </p>
          <ul className="stack-sm" style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)' }}>
            <li>
              <strong>Zero Installs:</strong> Everything runs in standard Safari, Chrome, Edge, or
              Chromium — no admin permissions required.
            </li>
            <li>
              <strong>Touch-Friendly Labs:</strong> Every switch, gate, and interactive card uses
              generous 44px+ tap targets with no hover-only traps.
            </li>
            <li>
              <strong>Offline PWA Caching:</strong> Once a student opens the site, the built-in
              Service Worker caches lessons for offline study or flaky Wi-Fi.
            </li>
            <li>
              <strong>Google Classroom Integration:</strong> Students submit artifacts, reflections,
              and Transparency Logs directly in Google Classroom — no separate site logins needed.
            </li>
          </ul>
        </article>
      </section>

      <section className="card stack-md" aria-labelledby="transparency-builder-heading">
        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Ready for Google Classroom</span>
            <h2 id="transparency-builder-heading" style={{ marginBottom: 0 }}>
              AI Transparency Log Builder
            </h2>
          </div>
          <button type="button" className="btn btn-primary" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copied for Classroom!' : 'Copy Formatted Log'}</span>
          </button>
        </div>
        <p className="small">
          Fill out this quick form whenever you use a family-approved AI tool as a tutor or
          brainstorming partner, then copy and paste it into your Google Classroom submission.
        </p>

        <div className="grid-2">
          <div>
            <div className="field-group">
              <label htmlFor="log-assignment">Assignment / Lab Name</label>
              <input
                id="log-assignment"
                className="text-input"
                value={assignment}
                onChange={(e) => setAssignment(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="log-tool">AI Tool Used (or None)</label>
              <input
                id="log-tool"
                className="text-input"
                value={toolUsed}
                onChange={(e) => setToolUsed(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="log-attempt">1. My Own First Attempt (before AI)</label>
              <textarea
                id="log-attempt"
                className="text-area"
                placeholder="What did you try, sketch, or write on your own first?"
                value={myAttempt}
                onChange={(e) => setMyAttempt(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="log-prompt">2. Exact Prompt / Question Asked</label>
              <textarea
                id="log-prompt"
                className="text-area"
                placeholder="What question did you ask the AI?"
                value={promptAsked}
                onChange={(e) => setPromptAsked(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="field-group">
              <label htmlFor="log-verify">3. How I Verified the Output</label>
              <textarea
                id="log-verify"
                className="text-area"
                placeholder="What primary source, test, or scripture did you check against?"
                value={verification}
                onChange={(e) => setVerification(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="log-changes">4. What I Changed or Rewrote Myself</label>
              <textarea
                id="log-changes"
                className="text-area"
                placeholder="How did you revise, fix, or personalize the result?"
                value={changesMade}
                onChange={(e) => setChangesMade(e.target.value)}
              />
            </div>
            <div className="field-group">
              <label htmlFor="log-learned">5. What I Learned</label>
              <textarea
                id="log-learned"
                className="text-area"
                placeholder="One clear takeaway you can explain aloud in class."
                value={learned}
                onChange={(e) => setLearned(e.target.value)}
              />
            </div>
          </div>
        </div>

        <pre className="code-output" aria-label="Formatted AI Transparency Log preview">
          {formattedLog}
        </pre>
      </section>

      <section className="card stack-md" aria-labelledby="rubric-heading">
        <div className="row-wrap">
          <ClipboardList size={22} color="var(--accent-primary)" aria-hidden="true" />
          <h2 id="rubric-heading" style={{ margin: 0 }}>
            Hybrid Portfolio &amp; Google Classroom Rubric
          </h2>
        </div>
        <p className="small">
          Balances mastery-based portfolio artifacts with clear Google Classroom feedback across
          four timeless dimensions.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>Emerging (1)</th>
                <th>Developing (2)</th>
                <th>Proficient (3)</th>
                <th>Exemplary (4)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Conceptual Mastery</strong></td>
                <td>Recalls vocabulary with prompts</td>
                <td>Explains core idea with examples</td>
                <td>Applies mental model accurately to new problems</td>
                <td>Teaches the concept clearly and connects across CS history</td>
              </tr>
              <tr>
                <td><strong>Craft &amp; Verification</strong></td>
                <td>Incomplete build or unverified claims</td>
                <td>Working artifact with basic checks</td>
                <td>Clean, tested artifact with verified sources</td>
                <td>Thoughtful edge-case testing, clean design, documented process</td>
              </tr>
              <tr>
                <td><strong>Socratic &amp; Oral Defense</strong></td>
                <td>Reads directly from notes</td>
                <td>Answers direct follow-up questions</td>
                <td>Explains choices clearly and listens to peers</td>
                <td>Asks incisive questions, defends reasoning with evidence</td>
              </tr>
              <tr>
                <td><strong>Discernment &amp; Stewardship</strong></td>
                <td>Uncritical tool use or missing AI log</td>
                <td>Logs AI use when reminded</td>
                <td>Transparent AI log; applies Elder Gong&apos;s 3 Guideposts</td>
                <td>Models wise agency, honesty, and care for others &amp; creation</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
