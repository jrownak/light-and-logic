export type UnitId = 'thou' | 'i' | 'they' | 'it';

export type GuidepostName =
  | 'Rely on the Spirit'
  | 'Practice wisdom'
  | 'Choose trusted sources';

export type LabId = 'binary' | 'logic' | 'entropy' | 'truth-audit';

export interface Unit {
  id: UnitId;
  number: 1 | 2 | 3 | 4;
  title: string;
  relationship: string;
  relationshipLabel: string;
  weeksRange: string;
  summary: string;
  guidingQuestion: string;
}

export interface SessionPlan {
  title: string;
  summary: string;
  labId?: LabId;
}

export interface WeekPlan {
  week: number;
  unitId: UnitId;
  dateRange: string;
  title: string;
  essentialQuestion: string;
  historyAnchor: string;
  timelessSkill: string;
  scriptureAnchor: {
    ref: string;
    theme: string;
  };
  guidepost: GuidepostName;
  tuesday: SessionPlan;
  wednesday: SessionPlan;
  independentQuest: string;
}

export const UNITS: Unit[] = [
  {
    id: 'thou',
    number: 1,
    title: 'Light, Logic & Truth',
    relationship: 'God / Thou',
    relationshipLabel: 'Relationship with Deity (Thou)',
    weeksRange: 'Weeks 1–4',
    summary:
      'Discover how physical switches, Boolean logic, and information theory turn light and voltage into symbols—while discerning why mechanical truth tables and math can never replace revelation or a living soul.',
    guidingQuestion:
      'How do computers represent and process truth mechanically, and how does divine light differ from artificial calculation?',
  },
  {
    id: 'i',
    number: 2,
    title: 'Algorithms, Craft & Agency',
    relationship: 'Self / I',
    relationshipLabel: 'Relationship with Self (I)',
    weeksRange: 'Weeks 5–8',
    summary:
      'Trace algorithms from al-Khwarizmi and Ada Lovelace to Deep Blue, Watson, and AlphaGo—practicing decomposition, algorithmic efficiency, debugging, and effortful authorship so tools expand agency rather than shrink it.',
    guidingQuestion:
      'How do we build and critique algorithms with craftsmanship while protecting our own learning, honesty, and moral agency?',
  },
  {
    id: 'they',
    number: 3,
    title: 'Networks, Trust & Community',
    relationship: 'Others / They',
    relationshipLabel: 'Relationship with Others & Society (They)',
    weeksRange: 'Weeks 9–12',
    summary:
      'Explore how packets, protocols, cryptography, and ranking feeds connect billions of people—and learn to verify provenance, guard privacy, resist outrage algorithms, and keep real human presence at the center.',
    guidingQuestion:
      'How do shared protocols and cryptography build technical trust, and how do we prevent feeds and synthetic media from replacing real community?',
  },
  {
    id: 'it',
    number: 4,
    title: 'AI, Stewardship & Possibility',
    relationship: 'Creation & Earth / It',
    relationshipLabel: 'Relationship with Creation & Environment (It)',
    weeksRange: 'Weeks 13–16',
    summary:
      'Look under the hood of modern machine learning—next-token prediction, dataset bias, and the land, water, and energy behind the cloud—then design human-centered tools that honor Creation and widen possibility.',
    guidingQuestion:
      'How does modern AI actually work in physical reality, and how can we steward earth, attention, and technology as a gift of human possibility?',
  },
];

export const WEEKS: WeekPlan[] = [
  // =========================================================================
  // UNIT 1: Light, Logic & Truth (Thou) — Weeks 1–4
  // =========================================================================
  {
    week: 1,
    unitId: 'thou',
    dateRange: 'Jan 5–6, 2027',
    title: 'Switches, Light & Binary Representation',
    essentialQuestion:
      'How can simple on/off states represent any number, letter, or image—and what realities can binary never capture?',
    historyAnchor:
      'Gottfried Wilhelm Leibniz (1679 binary arithmetic), George Boole (1854 The Laws of Thought), and Claude Shannon (1937 MIT thesis linking Boolean logic to relay switches).',
    timelessSkill:
      'Base-2 place value, bit-depth encoding trade-offs, and separating physical signals from human meaning.',
    scriptureAnchor: {
      ref: 'Doctrine and Covenants 88:11–13; 93:36',
      theme: 'Light, order, and intelligence—the glory of God is light and truth.',
    },
    guidepost: 'Choose trusted sources',
    tuesday: {
      title: 'From Candlelight to Bits',
      summary:
        'Use interactive bit switches to encode numbers, ASCII initials, and tiny pixel grids, discovering how agreed-upon rules turn on/off light into shared language.',
      labId: 'binary',
    },
    wednesday: {
      title: 'Truth Tables & Silicon Syllogisms',
      summary:
        'Wire AND, OR, NOT, and XOR gates to verify Boolean truth tables and see how circuits compute logical outcomes mechanically without understanding what they mean.',
      labId: 'logic',
    },
    independentQuest:
      'Design a 5-bit light-code message for a family member, decode it together, and write three sentences on one thing you love about them that cannot be compressed into bits.',
  },
  {
    week: 2,
    unitId: 'thou',
    dateRange: 'Jan 12–13, 2027',
    title: 'Information, Noise & Discerning Truth',
    essentialQuestion:
      'How do we measure information in a noisy world, and how do we tell verified truth apart from fluent fabrication?',
    historyAnchor:
      'Claude Shannon (1948 A Mathematical Theory of Communication—entropy and error correction) alongside Ada Lovelace (1843 Note G on what machines can and cannot originate).',
    timelessSkill:
      'Information entropy intuition, signal-to-noise thinking, and primary-source verification.',
    scriptureAnchor: {
      ref: 'John 1:1–9; Doctrine and Covenants 93:24',
      theme: 'The Logos (Word), the True Light, and truth as knowledge of things as they really are.',
    },
    guidepost: 'Choose trusted sources',
    tuesday: {
      title: 'Surprise, Entropy & Channel Noise',
      summary:
        'Experiment with Shannon entropy by comparing predictable vs. surprising messages and testing how redundancy rescues a signal from noise.',
      labId: 'entropy',
    },
    wednesday: {
      title: 'The Truth Audit: Signal vs. Hallucination',
      summary:
        'Inspect primary sources alongside plausible-sounding AI summaries to spot fabricated citations, subtle distortions, and missing provenance.',
      labId: 'truth-audit',
    },
    independentQuest:
      'Run a Signal-vs.-Noise Audit on three claims from a favorite subject: trace each claim to an original primary source and record where confident wording almost hid an error.',
  },
  {
    week: 3,
    unitId: 'thou',
    dateRange: 'Jan 19–20, 2027',
    title: 'Stored-Program Architecture & Why Math Is Not Alive',
    essentialQuestion:
      'How does a computer hold both instructions and data in memory—and why does fast calculation never add up to a soul?',
    historyAnchor:
      'Charles Babbage’s Analytical Engine (1837), the 1945 EDVAC stored-program report, and Grace Hopper’s A-0 compiler (1952).',
    timelessSkill:
      'Fetch–decode–execute mental model, memory addressing, and distinguishing syntax from consciousness.',
    scriptureAnchor: {
      ref: 'Doctrine and Covenants 88:15; Genesis 11:1–9',
      theme:
        'Spirit and body form the soul of man; Babel warns against valuing bricks and towers above human lives.',
    },
    guidepost: 'Rely on the Spirit',
    tuesday: {
      title: 'Inside the Fetch–Decode–Execute Loop',
      summary:
        'Act as a human CPU stepping through opcodes and memory registers on paper to see how programs are stored and executed as plain numbers.',
    },
    wednesday: {
      title: 'Questions vs. Prayers',
      summary:
        'Contrast deterministic machine execution with how believers study truth out in their minds and receive spiritual confirmation that no algorithm can simulate.',
    },
    independentQuest:
      'Hand-trace a 6-step register program (LOAD, ADD, STORE, HALT) and write a brief reflection on the difference between an algorithm answering a prompt and God answering a prayer.',
  },
  {
    week: 4,
    unitId: 'thou',
    dateRange: 'Jan 26–27, 2027',
    title: 'Abstraction Layers & Hearing Stillness Amid Noise',
    essentialQuestion:
      'How do layers of abstraction help us build complex software—and when must we look beneath the interface to stay grounded?',
    historyAnchor:
      'Grace Hopper’s human-readable compiler languages (COBOL, 1959) and Edsger Dijkstra’s case for disciplined structure and clarity (1968–1972).',
    timelessSkill:
      'Layered abstraction thinking (hardware to UI), spotting hidden defaults, and deliberate attention.',
    scriptureAnchor: {
      ref: 'Doctrine and Covenants 9:7–9; 1 Kings 19:11–12',
      theme: 'Studying it out in your mind and hearing the still, small voice beyond wind and fire.',
    },
    guidepost: 'Rely on the Spirit',
    tuesday: {
      title: 'The Stack of Abstractions',
      summary:
        'Map a single keystroke from voltage switch to logic gate, instruction, operating system, and screen—naming what each layer hides and assumes.',
    },
    wednesday: {
      title: 'Turning Off the Kitchen Fan',
      summary:
        'Analyze how frictionless app interfaces conceal persuasive defaults and notification loops, and practice clearing mental space to notice what matters most.',
    },
    independentQuest:
      'Complete a 24-hour "Quiet Candle" challenge: silence non-essential alerts for one evening, study out one meaningful question on paper before checking a screen, and journal what changed.',
  },

  // =========================================================================
  // UNIT 2: Algorithms, Craft & Agency (I) — Weeks 5–8
  // =========================================================================
  {
    week: 5,
    unitId: 'i',
    dateRange: 'Feb 2–3, 2027',
    title: 'Algorithms, Loops & Moral Agency',
    essentialQuestion:
      'What turns a fuzzy idea into an exact algorithm—and how do human priorities shape the rules code obeys?',
    historyAnchor:
      'Muhammad ibn Musa al-Khwarizmi (9th-century Baghdad treatises on systematic calculation) and Ada Lovelace’s distinction between executing loops and setting intent.',
    timelessSkill:
      'Algorithmic decomposition (sequence, branching, iteration) and edge-case testing.',
    scriptureAnchor: {
      ref: '2 Nephi 2:26–27; Doctrine and Covenants 130:18–19',
      theme: 'Agency to act rather than be acted upon; intelligence gained through diligence.',
    },
    guidepost: 'Practice wisdom',
    tuesday: {
      title: "Al-Khwarizmi's Rulebook",
      summary:
        'Write exact step-by-step procedures with conditionals and loops, then stress-test classmate algorithms with unexpected edge cases.',
    },
    wednesday: {
      title: 'Act vs. Be Acted Upon',
      summary:
        'Compare rigid `if/else` decision rules with human moral agency, examining how recommender loops steer habits when we stop choosing deliberately.',
    },
    independentQuest:
      'Write an unambiguous algorithm for a real-world routine (like organizing a study desk or sorting chores) and mark the exact step where human judgment—not automation—belongs.',
  },
  {
    week: 6,
    unitId: 'i',
    dateRange: 'Feb 9–10, 2027',
    title: 'Search, Sorting & Effortful Mastery',
    essentialQuestion:
      'Why do smart algorithms shrink massive searches to a few steps—and why does personal struggle remain irreplaceable for human growth?',
    historyAnchor:
      'Herman Hollerith’s 1890 census tabulator, Betty Holberton & John Mauchly’s merge-sort routines (1945–1948), and binary search.',
    timelessSkill:
      'Algorithmic scaling intuition (linear vs. logarithmic vs. quadratic) and protecting productive struggle.',
    scriptureAnchor: {
      ref: 'Matthew 5:14–16; Doctrine and Covenants 9:8',
      theme: 'Growing through faithful effort and diligence; shining light through real stewardship.',
    },
    guidepost: 'Practice wisdom',
    tuesday: {
      title: 'Linear vs. Binary Search Race',
      summary:
        'Benchmark linear scanning against divide-and-conquer binary search to see how halving the problem space transforms performance as data grows.',
    },
    wednesday: {
      title: 'Tutor vs. Shortcut',
      summary:
        'Compare using AI to ask guiding questions against letting AI complete assignments, exploring why skipping effort weakens memory, judgment, and integrity.',
    },
    independentQuest:
      'Time linear vs. binary search on a shuffled vs. sorted deck of 16 numbered cards, record your comparison counts, and draft a personal 3-rule "Learning Covenant" for using AI honestly.',
  },
  {
    week: 7,
    unitId: 'i',
    dateRange: 'Feb 16–17, 2027',
    title: 'Solved Games, Heuristics & Humans in the Loop',
    essentialQuestion:
      'How did computers master Tic-Tac-Toe, Chess, Jeopardy!, and Go—and when must humans pause before letting an algorithm push the button?',
    historyAnchor:
      'Claude Shannon’s 1950 chess paper (the Shannon number ~10^120), Deep Blue vs. Garry Kasparov (1997), IBM Watson vs. Ken Jennings (2011), and AlphaGo vs. Ke Jie (2017).',
    timelessSkill:
      'State-space trees, heuristic evaluation, and designing human-in-the-loop pause checkpoints.',
    scriptureAnchor: {
      ref: 'Matthew 7:24–25; Proverbs 3:5–6',
      theme: 'Building on rock rather than sand; seeking divine direction beyond human calculation.',
    },
    guidepost: 'Practice wisdom',
    tuesday: {
      title: 'Game Trees & Solved Space',
      summary:
        'Draw a complete state tree for a tiny strategy game to see why Tic-Tac-Toe is solvable while Chess and Go require heuristics and self-play.',
    },
    wednesday: {
      title: 'Never Flinched, Never Doubted',
      summary:
        'Examine Ken Jennings’s reflection on Watson’s speed—and design mandatory human-pause checkpoints for consequential choices in school, health, and relationships.',
    },
    independentQuest:
      'Map a decision tree for a real choice ahead of you this month; highlight which facts data can inform and which branch requires prayer, counsel, and your own signature.',
  },
  {
    week: 8,
    unitId: 'i',
    dateRange: 'Feb 23–24, 2027',
    title: 'Debugging, Craft & Honest Authorship',
    essentialQuestion:
      'Why is systematic debugging the heartbeat of engineering—and how do honesty and ownership protect our dignity as learners?',
    historyAnchor:
      'Grace Hopper’s 1947 Harvard Mark II moth logbook and Margaret Hamilton’s Apollo 11 priority-display software engineering (1969).',
    timelessSkill:
      'Hypothesis-driven debugging, fault tolerance, and transparent attribution of tools and sources.',
    scriptureAnchor: {
      ref: 'Mosiah 4:27; Articles of Faith 1:13',
      theme: 'Wisdom, order, and integrity—being honest in our craft, credit, and diligence.',
    },
    guidepost: 'Practice wisdom',
    tuesday: {
      title: 'The Apollo 1202 Alarm Lab',
      summary:
        'Practice the four-step debugging cycle (reproduce, isolate, hypothesize, verify) on broken logic puzzles inspired by Margaret Hamilton’s resilient Apollo code.',
    },
    wednesday: {
      title: 'Authorship Without Pretending',
      summary:
        'Establish clear standards for crediting tools vs. claiming work as your own, grounding self-worth in divine identity rather than metrics or polished outputs.',
    },
    independentQuest:
      'Fix a multi-bug instruction set using a written hypothesis log, then attach an honest "Tools & Assistance Note" to a short paragraph or project you created yourself.',
  },

  // =========================================================================
  // UNIT 3: Networks, Trust & Community (They) — Weeks 9–12
  // =========================================================================
  {
    week: 9,
    unitId: 'they',
    dateRange: 'Mar 2–3, 2027',
    title: 'Packets, Protocols & Belonging',
    essentialQuestion:
      'How do billions of devices communicate reliably without a single traffic cop—and what makes human communication truly relational?',
    historyAnchor:
      'Paul Baran’s distributed packet switching (1964), the first ARPANET link ("LO", 1969), and Vint Cerf & Bob Kahn’s TCP/IP protocol suite (1974).',
    timelessSkill:
      'Packetization, fault-tolerant routing, and protocol-level handshakes.',
    scriptureAnchor: {
      ref: 'Mosiah 18:21; Moses 7:18',
      theme: 'Hearts knit together in unity and love—covenant belonging across community.',
    },
    guidepost: 'Choose trusted sources',
    tuesday: {
      title: 'Classroom Packet Switch',
      summary:
        'Split messages into numbered packets and route them across a human mesh network with simulated link failures to observe how TCP/IP ensures delivery.',
    },
    wednesday: {
      title: 'Handshakes & Ubuntu',
      summary:
        'Contrast technical packet acknowledgment (`SYN`/`ACK`) with human belonging ("I am because we are") and why fast messaging cannot substitute for real presence.',
    },
    independentQuest:
      'Sketch how one message travels from your home to a friend through routers and packets, then write and deliver a personal, unassisted message to someone who might feel overlooked.',
  },
  {
    week: 10,
    unitId: 'they',
    dateRange: 'Mar 9–10, 2027',
    title: 'Cryptography, Privacy & Covenant Trust',
    essentialQuestion:
      'How can two people establish a shared secret across a public room—and what boundaries should guard our personal lives online?',
    historyAnchor:
      'Al-Kindi’s 9th-century frequency analysis, Alan Turing and Bletchley Park (1940s), and Whitfield Diffie & Martin Hellman’s public-key breakthrough (1976).',
    timelessSkill:
      'Cipher intuition, asymmetric key exchange, and personal threat modeling for privacy.',
    scriptureAnchor: {
      ref: 'Alma 37:35–37; Matthew 12:36–37',
      theme: 'Learning wisdom in youth, counseling with the Lord, and speaking words of integrity.',
    },
    guidepost: 'Choose trusted sources',
    tuesday: {
      title: 'Breaking Caesar & Mixing Paint',
      summary:
        'Crack a shift cipher using letter-frequency counts, then model Diffie–Hellman public-key exchange using one-way color mixing.',
    },
    wednesday: {
      title: 'What Should Never Go to a Chatbot',
      summary:
        'Audit how connected apps and AI assistants log personal data, and set clear boundaries for confiding in trusted parents, friends, or leaders instead of algorithms.',
    },
    independentQuest:
      'Teach public-vs.-private key exchange to a family member using paper or paint metaphors, and co-create a 3-point household privacy agreement for AI and connected devices.',
  },
  {
    week: 11,
    unitId: 'they',
    dateRange: 'Mar 16–17, 2027',
    title: 'Feeds, Ranking & The Attention Economy',
    essentialQuestion:
      'How do ranking algorithms decide what reaches our eyes—and how do we protect friendship from outrage-driven feeds?',
    historyAnchor:
      'Tim Berners-Lee’s open World Wide Web (1989), early link-based search (1998), and the rise of engagement-maximizing algorithmic feeds.',
    timelessSkill:
      'Objective-function analysis, feedback-loop awareness, and deliberate curation of information inputs.',
    scriptureAnchor: {
      ref: '3 Nephi 11:29; Matthew 13:3–9',
      theme: 'Rejecting contention; tending good soil where truth and goodwill can grow.',
    },
    guidepost: 'Rely on the Spirit',
    tuesday: {
      title: 'Build a Mini Feed Ranker',
      summary:
        'Tune weights for recency, reliability, curiosity, and outrage on a sample post dataset to watch how small scoring rules reshape an entire community’s attention.',
    },
    wednesday: {
      title: 'No One Sits Alone',
      summary:
        'Examine why 24/7 chatbots feel effortlessly flattering compared to real friends—and practice Elder Gong’s commitment that no one around us feels heard more by a machine than by us.',
    },
    independentQuest:
      'Audit one algorithm or feed you use regularly, identify what behavior it rewards, remove three sources of noise or contention, and invest that reclaimed hour in an in-person activity.',
  },
  {
    week: 12,
    unitId: 'they',
    dateRange: 'Mar 23–24, 2027',
    title: 'Deepfakes, Provenance & Digital Witness',
    essentialQuestion:
      'When synthetic text, voices, and video look effortless, how do we verify what is real and stay trustworthy witnesses?',
    historyAnchor:
      'Joseph Weizenbaum’s ELIZA (1966) and the ELIZA effect through modern generative media and cryptographic provenance standards.',
    timelessSkill:
      'Provenance checking, recognizing synthetic mimicry and the ELIZA effect, and lateral verification.',
    scriptureAnchor: {
      ref: 'Moroni 10:4–5; 1 Corinthians 15:55–57',
      theme: 'Knowing the truth of all things by the Spirit; Easter witness of living hope.',
    },
    guidepost: 'Choose trusted sources',
    tuesday: {
      title: 'From ELIZA to Cloned Voices',
      summary:
        'Test a simple pattern-matching ELIZA script to see why humans project empathy onto code, then inspect provenance metadata and visual/audio clues in synthetic media.',
    },
    wednesday: {
      title: 'Real, True & Uplifting',
      summary:
        'Apply a three-part discernment filter—real vs. unreal, true vs. untrue, uplifting vs. degrading—to real-world clips and summaries during Easter week.',
    },
    independentQuest:
      'Create a pocket-sized 4-question "Truth & Provenance Card" (Creator? Primary source? Incentive? Uplifting fruit?) and test it on two online claims with your family.',
  },

  // =========================================================================
  // UNIT 4: AI, Stewardship & Possibility (It) — Weeks 13–16
  // =========================================================================
  {
    week: 13,
    unitId: 'it',
    dateRange: 'Mar 30–31, 2027',
    title: 'How Machines Learn (and Why They Hallucinate)',
    essentialQuestion:
      'What happens inside a language model when it predicts the next token—and why do human biases and guesswork appear in its answers?',
    historyAnchor:
      'Frank Rosenblatt’s Perceptron (1958), Arthur Samuel’s self-learning checkers (1959), and the 2017 Transformer architecture.',
    timelessSkill:
      'Training vs. inference intuition, probabilistic next-token prediction, and auditing bias and sycophancy.',
    scriptureAnchor: {
      ref: 'Doctrine and Covenants 88:41–47; Alma 30:44',
      theme: 'All things denote a Supreme Creator—order and truth without counterfeit.',
    },
    guidepost: 'Practice wisdom',
    tuesday: {
      title: 'Next-Token Roulette',
      summary:
        'Simulate a weighted probability table by hand to generate sentences token by token, experiencing firsthand how fluent language emerges without comprehension.',
    },
    wednesday: {
      title: 'Why Models Flatter & Fabricate',
      summary:
        'Inspect how human training data and alignment incentives produce bias, sycophancy, and confident hallucinations—contrasted with God, who never hallucinates.',
    },
    independentQuest:
      'Test a tricky factual prompt where a statistical model is tempted to guess or agree too easily; document the flaw and explain in plain terms why prediction is not knowledge.',
  },
  {
    week: 14,
    unitId: 'it',
    dateRange: 'Apr 6–7, 2027',
    title: 'Data Centers, Rare Earths & Dark Skies',
    essentialQuestion:
      'What physical energy, water, and minerals power "the cloud"—and how do we steward Creation wisely in an AI age?',
    historyAnchor:
      'From room-sized ENIAC (1945) and Moore’s Law silicon scaling (1965) to hyperscale AI data centers and global rare-earth supply chains.',
    timelessSkill:
      'Resource-footprint reasoning, right-sizing compute tools, and physical-world stewardship.',
    scriptureAnchor: {
      ref: 'Doctrine and Covenants 59:18–20; 104:13–15',
      theme: 'Earthly creations given to gladden the heart; accountable stewardship over creation.',
    },
    guidepost: 'Practice wisdom',
    tuesday: {
      title: 'The Cloud Weighs Something',
      summary:
        'Trace the physical chain behind one generative query—mining, chip fabrication, electricity, and cooling water—and compare when a lighter tool is wiser.',
    },
    wednesday: {
      title: 'Bortle Scale & The Unseen Candle',
      summary:
        'Explore light pollution (Bortle classes 1–9), Parowan Gap’s covenant of stewardship, and how stepping away from screen glare restores awe for the real world.',
    },
    independentQuest:
      'Spend one screen-free hour outdoors observing plants, clouds, or night stars; write a field observation noting one detail AI could label for you, but only your senses could live.',
  },
  {
    week: 15,
    unitId: 'it',
    dateRange: 'Apr 13–14, 2027',
    title: 'The Gift of Possibility & Narrowing Divides',
    essentialQuestion:
      'How can computing widen access and human flourishing for anyone, anywhere—without reducing people to passive consumers?',
    historyAnchor:
      'Seymour Papert’s Logo and Mindstorms (1980, empowering youth as builders), assistive technology milestones, and global open-education movements.',
    timelessSkill:
      'Human-centered design, accessibility checks, and evaluating who benefits or is excluded by a system.',
    scriptureAnchor: {
      ref: 'Luke 10:25–37; Moses 1:39',
      theme: 'Serving our neighbor with compassion; God’s work is the flourishing of every soul.',
    },
    guidepost: 'Rely on the Spirit',
    tuesday: {
      title: 'Designing for Dignity & Access',
      summary:
        'Evaluate a school or neighborhood challenge (language access, screen-reader clarity, study tutoring) and sketch a lightweight tool that keeps human agency in charge.',
    },
    wednesday: {
      title: 'The Island of Nevis Principle',
      summary:
        'Reflect on Alexander Hamilton’s birthplace and the teacher who believed any student could change the world—measuring AI by whether it enlarges human possibility.',
    },
    independentQuest:
      'Interview a family member or neighbor about an everyday bottleneck they face, and sketch one helpful, respectful tech idea paired with one boundary keeping people in control.',
  },
  {
    week: 16,
    unitId: 'it',
    dateRange: 'Apr 20–21, 2027',
    title: "Capstone: Hearing God's Voice & Stewarding the Future",
    essentialQuestion:
      'How will we unite timeless computing foundations, history, and the three gospel guideposts to live and build faithfully?',
    historyAnchor:
      'Alan Turing’s 1950 question ("Can machines think?") revisited after 75+ years of computing: shifting from what machines imitate to who humans choose to become.',
    timelessSkill:
      'Systems synthesis, personal technology governance, and clear technical and ethical communication.',
    scriptureAnchor: {
      ref: 'John 10:14, 27; Doctrine and Covenants 88:118',
      theme: 'Knowing the Good Shepherd’s voice; seeking learning by study and also by faith.',
    },
    guidepost: 'Rely on the Spirit',
    tuesday: {
      title: 'Capstone Artifact & Human-in-the-Loop Spec',
      summary:
        'Polish a semester CS artifact (an unplugged cipher/logic puzzle, a provenance checklist, or an accessibility prototype) with a documented human-oversight rule.',
    },
    wednesday: {
      title: 'Personal Light & Logic Charter',
      summary:
        'Draft a 1-page personal charter across Thou, I, They, and It—naming your guidelines for relying on the Spirit, practicing wisdom, and choosing trusted sources.',
    },
    independentQuest:
      'Share your Capstone Artifact and 1-page Charter with your family or class, including the three truths Elder Gong invited us to post visibly: child of God, child of the covenant, disciple of Jesus Christ.',
  },
];
