import type { GuidepostName, UnitId } from './curriculum';

export interface Guidepost {
  id: 'spirit' | 'wisdom' | 'sources';
  number: 1 | 2 | 3;
  title: GuidepostName;
  summary: string;
  scriptureRefs: string[];
  workshopQuote: string;
  studentPractice: string;
}

export interface CoreRelationship {
  id: UnitId;
  name: 'Thou' | 'I' | 'They' | 'It';
  subtitle: string;
  corePrinciple: string;
  csHistoryExamples: string[];
  quoteOrInsight: string;
  classroomPractice: string;
  linkedUnitId: UnitId;
}

export const WORKSHOP_REFERENCE = {
  speaker: 'Elder Gerrit W. Gong',
  role: 'Quorum of the Twelve Apostles',
  title:
    "Faith, Dignity, and Human Flourishing: Hearing God's Voice in an Age of Artificial Intelligence",
  releaseDate: 'June 7, 2026',
  episodes: 6,
  coreIdentityTruths: [
    'Child of God',
    'Child of the covenant',
    'Disciple of Jesus Christ',
  ],
} as const;

export const GUIDEPOSTS: Guidepost[] = [
  {
    id: 'spirit',
    number: 1,
    title: 'Rely on the Spirit',
    summary:
      'Let technology support—never supplant—personal prayer, scripture study, spiritual preparation, and covenant living.',
    scriptureRefs: ['Doctrine and Covenants 9:8', 'Enos 1:2'],
    workshopQuote:
      'There is no substitute for "studying it out" in your own mind and feeling the Lord\'s spiritual confirmation in your heart and mind.',
    studentPractice:
      'Study problems out on paper and seek personal insight before asking a tool for help; never outsource testimonies, talks, or heartfelt reflections to AI.',
  },
  {
    id: 'wisdom',
    number: 2,
    title: 'Practice wisdom',
    summary:
      'Apply wise judgment informed by eternal principles and lived experience—keeping humans in the loop and protecting the effort that builds capability.',
    scriptureRefs: ['Doctrine and Covenants 130:18–19', 'Mosiah 4:27'],
    workshopQuote:
      'Let AI inform, but you decide with the Lord. Technology can inform us, but without the Spirit, it cannot transform our nature or our being.',
    studentPractice:
      'Use AI as a Socratic tutor rather than a homework shortcut, verify every calculation or claim, and pause before allowing fast software to make consequential choices.',
  },
  {
    id: 'sources',
    number: 3,
    title: 'Choose trusted sources',
    summary:
      'Anchor understanding in scripture, prophetic counsel, primary evidence, and reliable information—discerning what is real, true, and uplifting.',
    scriptureRefs: ['Doctrine and Covenants 93:24', 'Moroni 10:4–5'],
    workshopQuote:
      'May you discern with the gift of the Holy Ghost what is real and unreal, true and untrue, uplifting and not uplifting, with faith and righteous intent.',
    studentPractice:
      'Trace generated summaries back to primary sources, check provenance on audio/video claims, and reject synthetic flattery or unverified citations.',
  },
];

export const RELATIONSHIPS: CoreRelationship[] = [
  {
    id: 'thou',
    name: 'Thou',
    subtitle: 'Our Relationship with God',
    corePrinciple:
      'God is our loving, living Creator—never artificial, never hallucinating, and never replaceable by algorithms, reasoning engines, or search results.',
    csHistoryExamples: [
      'Leibniz’s binary arithmetic & Boole’s Laws of Thought (symbolizing logic without creating life)',
      'Shannon’s 1948 information entropy (measuring bit surprise without measuring spiritual meaning)',
      'Babbage & von Neumann stored-program execution (syntax running mechanically on silicon)',
    ],
    quoteOrInsight:
      'Artificial intelligence can answer questions, but it cannot answer prayers. AI is math, and math is not conscious or alive. God is our ultimate reality—He never hallucinates, never makes things up, and always tells the truth.',
    classroomPractice:
      'Compare binary logic gates and stored-program loops with human soul and revelation; practice "turning off the kitchen fan" to leave quiet space for prayer and study.',
    linkedUnitId: 'thou',
  },
  {
    id: 'i',
    name: 'I',
    subtitle: 'Our Relationship with Self',
    corePrinciple:
      'Our identity, moral agency, and eternal worth are God-given—not calculated by predictive analytics, test scores, or likes—and grow through honest effort.',
    csHistoryExamples: [
      'Al-Khwarizmi’s algorithms & Ada Lovelace’s Note G (human intent guiding mechanical execution)',
      'Shannon’s Chess number (10^120), Deep Blue vs. Kasparov (1997), IBM Watson vs. Ken Jennings (2011), and AlphaGo vs. Ke Jie (2017)',
      'Grace Hopper & Margaret Hamilton’s debugging discipline (taking personal responsibility for reliable craft)',
    ],
    quoteOrInsight:
      'You are not a random data point in an unfeeling algorithm. You are a beloved child of God, a child of the covenant, and a disciple of Jesus Christ. Let AI inform, but you decide with the Lord.',
    classroomPractice:
      'Design "human-in-the-loop" pause rules inspired by Ken Jennings’s reflection on Watson, distinguish AI tutoring from shortcuts, and credit tools honestly in every project.',
    linkedUnitId: 'i',
  },
  {
    id: 'they',
    name: 'They',
    subtitle: 'Our Relationship with Others & Society',
    corePrinciple:
      'Covenant belonging ("no one sits alone") calls us to real human presence, family connection, and trustworthy community—never trading friends for 24/7 chatbots.',
    csHistoryExamples: [
      'Paul Baran’s packet switching & Cerf/Kahn’s TCP/IP (resilient protocols for shared communication)',
      'Al-Kindi’s frequency analysis & Diffie–Hellman public-key exchange (protecting trust across public channels)',
      'Weizenbaum’s ELIZA (1966) and modern ranking feeds ("if you’re not paying for the product, you are the product")',
    ],
    quoteOrInsight:
      'Prioritize real conversations with real people. Let algorithms assist, but spend your best energy with people. Use AI for logistics and drafts, never as a substitute for trusted relationships.',
    classroomPractice:
      'Simulate packet routing and feed-ranking weights to see how protocols shape community, guard personal privacy boundaries, and practice Elder Gong’s commitment that no one sits alone.',
    linkedUnitId: 'they',
  },
  {
    id: 'it',
    name: 'It',
    subtitle: 'Our Relationship with Creation & the Natural World',
    corePrinciple:
      'Wise stewardship honors the physical earth behind the cloud—land, water, minerals, and dark skies—and uses technology to widen human possibility rather than crowd out lived wonder.',
    csHistoryExamples: [
      'Rosenblatt’s Perceptron (1958) to 2017 Transformers (statistical next-token prediction vs. living senses)',
      'ENIAC (1945) & Moore’s Law scaling to hyperscale data centers (energy, water, and rare-earth supply chains)',
      'Papert’s Mindstorms & assistive computing (building tools that expand agency, inspired by the Island of Nevis)',
    ],
    quoteOrInsight:
      'Digital exchanges are at best a poor substitute or, at worst, a counterfeit for what we live through our senses, hearts, and minds. We owe it to ourselves to nurture an AI gift of human possibility—where anyone, anywhere, can become anything.',
    classroomPractice:
      'Trace the physical energy and mineral footprint of an AI query, explore Bortle-scale dark skies offline, and design accessible tools that empower real neighbors.',
    linkedUnitId: 'it',
  },
];
