# Light & Logic — AI Transparency Log & Assessment Rubric

**Course:** *Light & Logic — Computer Science, History & Discernment in an Age of AI* (ZION outSchool · Grades 7–9)  
**Purpose:** Classroom AI Policy, Google Classroom AI Transparency Log Template, and Hybrid Portfolio & Mastery Rubric

---

## 1. "Earn It First, Then Direct It" — AI Classroom Policy

Technology works best when it enlarges human agency rather than replacing human effort. Grounded in **Elder Gerrit W. Gong's June 7, 2026 workshop series** (*"Faith, Dignity, and Human Flourishing: Hearing God's Voice in an Age of Artificial Intelligence"*) and our three course guideposts (**Rely on the Spirit · Practice wisdom · Choose trusted sources**), this policy protects both student privacy and genuine skill formation.

### The Core Principle: Tutor vs. Crutch
- **A Crutch** does the lifting *instead* of your muscles—copying code you cannot explain, pasting prose you did not think through, or outsourcing moral and factual judgment to a chatbot. Over 16 weeks, a crutch leaves you weaker.
- **A Tutor** challenges *your* thinking *after* you have wrestled with the problem—offering a hint when you are stuck, pointing out an edge case you missed, or asking you why your loop failed. A tutor leaves you stronger, wiser, and able to stand on your own in a live oral defense.

> **Course Rule:** **Earn it first, then direct it.**  
> You must make a documented human first attempt—a sketch, truth table, pseudocode, working draft, or bug hypothesis—*before* consulting an AI tool. If you cannot explain every line of code or claim in your work without reading off a screen, it is not ready to turn in.

---

### Two-Tier Operational Structure

#### Tier 1: Zero-Account Classroom Mode *(Default for All In-Class Labs & Units 1–2 Foundations)*
- **No Student AI Accounts Required:** No student is ever required to create, sign into, or pay for a personal AI account to complete *Light & Logic* on an iPad, Chromebook, Windows PC, Mac, or Raspberry Pi.
- **Teacher-Mediated Inspection:** When the class studies how LLMs predict tokens, hallucinate citations, or write code (e.g., Week 4 Fact-Check Relay, Week 8 Code Trace Audit, Week 13 Token Playground), the teacher projects shared demonstrations or uses zero-login, privacy-respecting browser sandboxes.
- **Why This Matters:** Grades 7–9 students deserve space to build unshakeable first-principles mental models—and protection from unnecessary data collection, age-gated accounts, and algorithmic distraction during seminar time.

#### Tier 2: Family-Approved Partnership Policy *(Optional for At-Home Quests, Unit 4 & Capstone)*
When a family chooses to allow supervised AI use at home (for example, debugging a stubborn JavaScript layout issue in Unit 2 or stress-testing a Capstone project in Unit 4):
1. **Family Consent & Guardrails Come First:** Students only use AI tools explicitly approved by their parents/guardians, in shared family spaces or under family guidelines.
2. **Human First Attempt Is Mandatory:** Before opening any AI tool, the student writes or builds their own first attempt (saved in their Google Classroom draft, notebook, or code file).
3. **Never Paste Private Data:** Never enter personal names, family stories, school details, or private information into public AI chats.
4. **Full Disclosure via the AI Transparency Log:** Every assignment using outside AI assistance *must* attach a completed **AI Transparency Log** (Section 2 below).
5. **Oral Defense Sovereignty:** In Wednesday Studio walkthroughs and Week 16 Capstone Oral Defenses, students are graded on what *they* understand and can explain live—not on how polished an AI-generated artifact looks.

---

### Quick Traffic-Light Guide for Students

| Zone | Expectation | Examples |
| :--- | :--- | :--- |
| **Green — Always Encouraged** | **Unassisted human craft & peer dialogue** | Writing your own HTML/CSS/JS, drawing truth tables by hand, pair-debugging with a classmate, checking official docs, asking the teacher for a hint. |
| **Yellow — Allowed With Log (Tier 2, Family-Approved)** | **AI as a documented tutor *after* your first attempt** | Asking *"Why does my event listener fire twice? Here is what I already tried..."*, requesting 2 practice edge-case inputs to test your own function, or asking for plain-English feedback on clarity after drafting yourself. |
| **Red — Off-Limits (Violates Trust & Agency)** | **AI as a ghostwriter or silent crutch** | Generating a whole project or independent quest reflection from a one-line prompt, submitting code you cannot trace line-by-line, fabricating sources, or using AI without logging it. |

---

## 2. Ready-to-Copy AI Transparency Log Template (Google Classroom)

Teachers can paste the block below directly into the bottom of any **Google Classroom** assignment description (or attach it as a reusable Google Doc / Google Form checklist).

### Option A: Copy-Paste Markdown / Plain-Text Template for Google Classroom

```text
============================================================
AI TRANSPARENCY LOG (Required for Studio Projects & Quests)
============================================================
Check ONE before submitting:
[ ] No AI Used — I completed 100% of this work using class labs,
    official documentation, peer/teacher discussion, and my own effort.
    (If checked, skip the 6 fields below and submit!)

[ ] Family-Approved AI Used as Tutor — Completed AFTER my own first attempt.
    (If checked, complete all 6 fields honestly below:)

1. Tool Used:
   (Name of tool, e.g., "Family-approved tutor chat" or "Teacher class demo")

2. My Own First Attempt:
   (What did you write, sketch, code, or test BEFORE asking AI?
    Include a brief note or paste your original snippet/hypothesis.)

3. Prompt / Question Asked:
   (Paste the exact prompt or summarize the specific question you asked.)

4. How I Verified It:
   (How did you prove the AI's answer was actually true or worked safely?
    e.g., tested all 4 truth-table rows, checked MDN/primary source, traced line-by-line.)

5. What I Changed:
   (What parts did you reject, fix, rewrite in your own words, or simplify?)

6. What I Learned:
   (State in 1–2 sentences the concept or bug cause you can now explain
    out loud without looking at notes.)
============================================================
```

---

### Worked Student Examples (Share With Students in Week 2 & Week 7)

#### Example 1: Honest "No AI Used" Submission (Week 2 Studio)
> - **Status:** `[x] No AI Used` — Built my 2-input Campfire Safety Decision Lock using class starter code and tested all 4 truth-table combinations with my lab partner.

#### Example 2: Wise Tutor Partnership (Week 7 Debugging / Unit 4 Capstone)
> 1. **Tool Used:** Family-approved coding tutor (supervised at home)  
> 2. **My Own First Attempt:** I built my binary-to-decimal converter in JS, and the `1`s column worked, but toggling the `8`s lantern gave `1` instead of `8`. I checked `console.log` and saw the button ID was `"bit-3"`, yet my `if` check was reading `bitValue = 1`.  
> 3. **Prompt / Question Asked:** *"Here is my click handler function [pasted 10 lines]. I already checked `console.log` and saw `bit-3` is returning `1`. Don't rewrite my whole file—can you point out why my `Math.pow` line isn't matching the button index?"*  
> 4. **How I Verified It:** I read the explanation about string `"3"` vs. integer index, fixed my `data-weight="8"` attribute myself, and tested `00001`, `01000`, `10101` (`21`), and `11111` (`31`) in the browser.  
> 5. **What I Changed:** Instead of using the AI's suggested regex parser, I used a simpler `Number(btn.dataset.weight)` attribute that I fully understand.  
> 6. **What I Learned:** HTML `data-*` attributes come back as strings, and storing the explicit bit weight (`16, 8, 4, 2, 1`) on each button makes the logic cleaner and easier to verify.

---

## 3. Hybrid Portfolio & Mastery + Google Classroom Grading Rubric

Because *Light & Logic* serves a small seminar cohort (4–8 students), assessment combines **Google Classroom mastery checkpoints** (fast, transparent numerical feedback for families) with a **living Unit Portfolio & Live Oral Defense** (assessing genuine understanding rather than busywork compliance).

### How the Hybrid Model Works
- **Weekly Formative Rhythm (Ungraded or Quick 4-Point Mastery Check):** Tuesday Exit Checks and Independent Quests receive quick completion + coaching notes (`Got It`, `Revise & Resubmit`, or `Let's Debug Together`).
- **Unit Checkpoints (Weeks 4, 8, 12) & Final Capstone (Weeks 15–16):** Scored in Google Classroom using the **4-Dimension, 100-Point Mastery Rubric** below (each dimension = 25 points, mapped cleanly to Levels 1–4).
- **Revision-Friendly Mastery:** Any student scoring Level 1 or 2 on Craft & Verification or Conceptual Mastery may revise their work, re-verify it, and re-defend it orally within one week to earn higher mastery.

---

### Four-Dimension Mastery Rubric (Google Classroom Ready)

| Dimension | Level 4 · **Steward** *(23–25 pts)* | Level 3 · **Builder** *(19–22 pts)* | Level 2 · **Apprentice** *(15–18 pts)* | Level 1 · **Explorer** *(0–14 pts)* |
| :--- | :--- | :--- | :--- | :--- |
| **1. Conceptual Mastery** *(History, Foundations & Mental Models)* | Explains *how* and *why* the underlying concept works (e.g., bits, gates, algorithms, packets, tokens) accurately in own words; naturally connects technical mechanics to their historical pioneers and human context. | Accurately explains the core concept and historical anchor with minimal prompting; distinguishes how the mechanism works from surface appearances. | Understands parts of the concept or repeats definitions accurately, but struggles to trace cause-and-effect or connect mechanics to new examples. | Major gaps in foundational understanding, or relies on vague buzzwords (*"the AI just knows"*) instead of explaining the mechanism. |
| **2. Craft & Verification** *(Lab Execution, Testing & AI Transparency)* | Clean, working artifact tested thoroughly across normal *and* edge cases; code/logic is readable and self-owned; AI Transparency Log is complete, honest, and clearly proves a strong human first attempt. | Working artifact meets all core requirements and passes basic tests; code/logic is understood by the student; AI Transparency Log is complete and accurate. | Artifact partially works or misses edge-case testing; student needs hints to trace their own logic, or AI Transparency Log lacks verification details. | Artifact is incomplete, broken without debugging notes, contains unexplained/unverified code, or omits a required AI Transparency Log. |
| **3. Socratic & Oral Defense** *(Seminar Dialogue & Explaining Without Notes)* | Explains every design choice, line of logic, and bug fix clearly *without notes*; asks thoughtful questions of peers, listens charitably, and defends claims calmly when challenged. | Explains own work clearly during walkthroughs with occasional reference to notes; participates respectfully in seminar dialogue and responds well to follow-up questions. | Gives brief or surface-level answers when questioned; struggles to explain why a specific rule or line works without reading directly from the screen. | Unable to explain own submitted work orally, or disengaged from peer seminar dialogue and critique. |
| **4. Discernment & Stewardship** *(Guideposts, Sources & Care for Creation/People)* | Consistently applies the 3 Guideposts (*Rely on the Spirit · Practice wisdom · Choose trusted sources*); verifies claims against primary evidence; considers real-world impact on human dignity, attention, community, and physical creation. | Checks sources before trusting outputs and reflects thoughtfully on ethical, relational, or environmental stewardship in studio debriefs and independent quests. | Recognizes that AI/media can err or distract, but accepts some outputs on convenience without consistent primary-source verification. | Treats synthetic outputs as automatically authoritative, overlooks ethical/human impacts, or neglects reflection prompts. |

---

### Google Classroom Setup Quick-Guide (For the Teacher)

1. **Create 4 Categories in Google Classroom Gradebook (Weighted or Points-Based):**
   - **Unit Mastery Labs & Studios** (40%) — Weeks 4, 8, 12 unit artifacts + rubric check
   - **Independent Quests & Seminar Engagement** (25%) — Weekly out-of-class reading/unplugged quests & Socratic participation
   - **AI Transparency & Verification Habits** (10%) — Consistent, honest logging and edge-case testing
   - **Unit 4 Capstone & Live Oral Defense** (25%) — Week 15–16 build, Transparency Audit, and 4-minute Live Defense
2. **Import the Rubric Above Into Google Classroom Assignments:**
   - Use **4 Criteria × 4 Levels (`25 / 20 / 16 / 12` or `4 / 3 / 2 / 1`)** so Google Classroom calculates totals cleanly while preserving descriptive feedback.
3. **Keep Feedback Human:**
   - In a 4–8 student cohort, pair every rubric click with **two sentences of specific verbal or written encouragement** (one thing the student built/reasoned well, and one next question to stretch their craft).
