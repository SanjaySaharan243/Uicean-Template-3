export interface CompanyLogo {
  name: string;
  sub?: string;
  style: 'serif' | 'mono' | 'geometric' | 'bold' | 'tight';
}

export interface PainPoint {
  index: string;
  title: string;
  description: string;
  statLabel: string;
  statValue: string;
  previewType: 'dm' | 'profile' | 'search';
}

export interface TeardownTab {
  id: 'headline' | 'banner' | 'about' | 'featured' | 'experience';
  label: string;
  beforeTitle: string;
  beforeBody: string;
  beforeFlaw: string;
  afterTitle: string;
  afterBody: string;
  afterLift: string;
  metricDelta: string;
  metricNote: string;
}

export type FundingStage = 'All' | 'Pre-Seed' | 'Seed' | 'Series A';

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  role: string;
  company: string;
  stage: Exclude<FundingStage, 'All'>;
  quote: string;
  result: string;
  timeframe: string;
  source: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  previewKind: 'audit' | 'rewrite' | 'outreach';
}

export interface ObjectionCard {
  question: string;
  answer: string;
  proof: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PARTNER_COMPANIES: CompanyLogo[] = [
  { name: 'NORTHSTAR PAY', style: 'geometric' },
  { name: 'Ledgerflow', style: 'serif' },
  { name: 'KINETIX', sub: 'AI', style: 'bold' },
  { name: 'HarborOS', style: 'tight' },
  { name: 'Cinder Bio', style: 'serif' },
  { name: 'MOSAIC HEALTH', style: 'mono' },
];

export const PAIN_POINTS: PainPoint[] = [
  {
    index: '01',
    title: 'Cold investor DMs go unread',
    description:
      'Partners spend six seconds checking your profile before replying. A vague bio or missing traction metric ends the thread before your deck gets opened.',
    statLabel: 'Average reply rate before rewrite',
    statValue: '3.2%',
    previewType: 'dm',
  },
  {
    index: '02',
    title: 'Your profile reads like a resume',
    description:
      'Listing old job titles and generic passions tells investors where you worked, not why your market is moving now or why you are the team to win it.',
    statLabel: 'Time spent scanning a founder profile',
    statValue: '8 sec',
    previewType: 'profile',
  },
  {
    index: '03',
    title: 'Missing from VC sourcing searches',
    description:
      'Associates search LinkedIn by category, business model, and stage every morning. Without clear positioning keywords, active funds never see your company.',
    statLabel: 'Weekly sourcing impressions missed',
    statValue: '420+',
    previewType: 'search',
  },
];

export const TEARDOWN_TABS: TeardownTab[] = [
  {
    id: 'headline',
    label: 'Headline',
    beforeTitle: 'Chill guy · Passionate about tech & innovation',
    beforeBody: 'Founder at Northstar Pay | Building the future of payments | Let’s connect!',
    beforeFlaw: 'No category clarity, zero proof of execution, and sounds indistinguishable from 10,000 side projects.',
    afterTitle: 'CEO & Founder at Northstar Pay · Automated B2B treasury for mid-market teams',
    afterBody: 'Grew from a 2-page memo to $1.4M ARR in 9 months · 180 finance teams live · Raising Seed Q2',
    afterLift: 'Investors immediately understand the buyer, traction velocity, and round status in one glance.',
    metricDelta: '3.4×',
    metricNote: 'higher profile-to-message click rate',
  },
  {
    id: 'banner',
    label: 'Banner',
    beforeTitle: 'Default grey LinkedIn header',
    beforeBody: 'Blank stock background with no logo, product frame, or one-line thesis.',
    beforeFlaw: 'Wastes the single largest visual billboard above the fold on both desktop and mobile.',
    afterTitle: 'One-line thesis + clean product proof bar',
    afterBody: 'Crisp blue architectural banner reading: “Instant vendor payouts for 180+ CFO teams — $1.4M ARR, 14% MoM.”',
    afterLift: 'Turns every profile visit into a silent pitch slide before the visitor scrolls a pixel.',
    metricDelta: '+68%',
    metricNote: 'longer average time on profile',
  },
  {
    id: 'about',
    label: 'About',
    beforeTitle: 'Wall of first-person biography text',
    beforeBody: '“I have always loved solving hard problems since college. My journey started in software engineering where I learned the value of teamwork and hustle…”',
    beforeFlaw: 'Investors skim for problem, traction, and insight — not a college chronology.',
    afterTitle: 'Structured 4-line investor memo',
    afterBody: 'Problem (4 days lost per close) → Insight (API-first bank rails) → Proof ($1.4M ARR, 96% net retention) → Next milestone (expanding to EU corridors).',
    afterLift: 'Reads like a partner-ready executive summary with scannable numbers and a single reply CTA.',
    metricDelta: '4.1×',
    metricNote: 'more inbound deck requests per month',
  },
  {
    id: 'featured',
    label: 'Featured',
    beforeTitle: 'Empty Featured section',
    beforeBody: 'No pinned links, customer stories, demo videos, or investor memo snippets.',
    beforeFlaw: 'Forces interested partners to leave LinkedIn and hunt for your website and traction.',
    afterTitle: '3 pinned diligence assets',
    afterBody: '1) 90-second product walkthrough, 2) Customer ROI case study ($420K saved annually), 3) Q1 founder memo with live link to book intro.',
    afterLift: 'Shortens diligence by letting VCs verify product quality and customer love immediately.',
    metricDelta: '+190%',
    metricNote: 'click-through rate to deck & demo',
  },
  {
    id: 'experience',
    label: 'Experience',
    beforeTitle: '“CEO & Co-Founder — Building cool stuff”',
    beforeBody: 'One sentence description with no prior exit, scale, or domain credibility.',
    beforeFlaw: 'Fails to show earned secret or founder-market fit.',
    afterTitle: 'Quantified milestones & earned secret',
    afterBody: 'Clear bullets showing ARR progression, hiring milestones, enterprise logos signed, and prior systems scaled to 50M+ requests/day.',
    afterLift: 'Proves execution cadence before the first intro call is even scheduled.',
    metricDelta: '2.7×',
    metricNote: 'higher first-to-second call conversion',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Hannah Lindholm',
    initials: 'HL',
    avatarBg: 'from-[#1d85ff] to-[#0b4bb5]',
    role: 'Co-Founder & CEO',
    company: 'Ledgerflow',
    stage: 'Seed',
    quote:
      'Before Pitchline, our outbound LinkedIn notes got politely ignored. Two weeks after the rewrite and banner refresh, 11 seed partners replied asking for the data room, and we closed our $3.2M round in six weeks.',
    result: '$3.2M Seed closed',
    timeframe: '11 partner meetings in 3 weeks',
    source: 'Verified Founder Review',
  },
  {
    id: 'rev-2',
    name: 'Marcus Okonkwo',
    initials: 'MO',
    avatarBg: 'from-[#0ea5e9] to-[#0369a1]',
    role: 'Founder',
    company: 'HarborOS',
    stage: 'Pre-Seed',
    quote:
      'I hated the idea of posting cringey founder stories. Pitchline kept my voice blunt and product-focused. They turned our dry technical milestones into a profile that landed three angel checks before our deck was even finalized.',
    result: '3 angel checks inbound',
    timeframe: '$650K committed in 28 days',
    source: 'Verified Founder Review',
  },
  {
    id: 'rev-3',
    name: 'Priya Ramanathan',
    initials: 'PR',
    avatarBg: 'from-[#2563eb] to-[#1e3a8a]',
    role: 'CEO',
    company: 'Mosaic Health',
    stage: 'Series A',
    quote:
      'Series A diligence starts silently on LinkedIn. Pitchline rebuilt both co-founders’ profiles and our featured proof cards. Our inbound investor inquiries tripled in one quarter, cutting warm-intro friction drastically.',
    result: '3.1× inbound VC inquiries',
    timeframe: '90 days post-launch',
    source: 'Verified Founder Review',
  },
  {
    id: 'rev-4',
    name: 'David Morales',
    initials: 'DM',
    avatarBg: 'from-[#0284c7] to-[#0f172a]',
    role: 'Founder & CTO',
    company: 'Kinetix AI',
    stage: 'Seed',
    quote:
      'As an engineer, I had “CTO” and three bullet points on LinkedIn. In five days Pitchline mapped our benchmarks, enterprise pilots, and product thesis into crisp copy I actually feel proud sharing with top funds.',
    result: '240% profile view surge',
    timeframe: '14 warm intros in 45 days',
    source: 'Verified Founder Review',
  },
  {
    id: 'rev-5',
    name: 'Claire Beaumont',
    initials: 'CB',
    avatarBg: 'from-[#3b82f6] to-[#1d4ed8]',
    role: 'Co-Founder',
    company: 'Cinder Bio',
    stage: 'Series A',
    quote:
      'Their outreach templates alone paid for the project five times over. Every DM felt human, concise, and backed by a profile that actually backed up the claim.',
    result: '19% cold DM reply rate',
    timeframe: 'Up from 3.4% baseline',
    source: 'Verified Founder Review',
  },
  {
    id: 'rev-6',
    name: 'Toby Gallagher',
    initials: 'TG',
    avatarBg: 'from-[#1e40af] to-[#0f1d33]',
    role: 'Founder',
    company: 'Northstar Pay',
    stage: 'Pre-Seed',
    quote:
      'Zero fluff, zero daily posting pressure. They gave us a clear narrative, crisp visual assets, and a punchy Featured section that investors still compliment on first calls.',
    result: '+2,400 followers gained',
    timeframe: 'First 7 months post-relaunch',
    source: 'Verified Founder Review',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Share your profile & pitch deck',
    duration: 'Day 1 · 20 minutes',
    summary:
      'Send your current LinkedIn URL, deck (or memo), and target check size. We audit every gap causing investors to bounce before your first call.',
    deliverables: [
      'Recorded 15-minute Loom audit',
      'Positioning scorecard & keyword gaps',
      'Target investor persona alignment',
    ],
    previewKind: 'audit',
  },
  {
    number: '02',
    title: 'Full rewrite & visual overhaul',
    duration: 'Days 2–5 · Done for you',
    summary:
      'We rewrite your headline, About memo, Experience bullets, and Featured proof assets—plus design a clean, investor-grade custom banner and social cards.',
    deliverables: [
      'Complete copy deck in your exact voice',
      'Custom LinkedIn banner & 3 featured cards',
      'Up to 2 revision rounds included',
    ],
    previewKind: 'rewrite',
  },
  {
    number: '03',
    title: 'Launch & investor outreach playbook',
    duration: 'Day 6–7 · Ready to raise',
    summary:
      'Publish in 15 minutes with our exact rollout guide, backed by battle-tested DM scripts, warm-intro blurbs, and 4 investor-signal post templates.',
    deliverables: [
      'Partner & associate DM sequences',
      'Forwardable intro email blurb',
      '30-day low-lift posting calendar',
    ],
    previewKind: 'outreach',
  },
];

export const OBJECTIONS: ObjectionCard[] = [
  {
    question: '“I don’t have time to post every day.”',
    answer:
      'You don’t need to become a content creator. 80% of fundraising results come from the static profile investors check after a warm intro or cold email.',
    proof: 'Most founders spend 15 minutes/week after launch.',
  },
  {
    question: '“Will this sound like cheesy influencer copy?”',
    answer:
      'Never. No one-line bro-etry, no manufactured drama. We write like a crisp Series A partner memo: plain language, real numbers, earned insight.',
    proof: 'Reviewed directly by former seed operators.',
  },
  {
    question: '“Does LinkedIn actually influence VCs?”',
    answer:
      'Every associate and partner checks your profile right after reading an intro email. A credible profile improves reply rates across email, X, and referrals.',
    proof: 'Tracked across 84 founder fundraising cohorts.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How long does the full LinkedIn overhaul take?',
    answer:
      'From intake form to launch-ready copy, custom banner visuals, and outreach scripts takes 7 business days. Need it ready before an accelerator demo day? We reserve two rush slots per month.',
  },
  {
    id: 'faq-2',
    question: 'What if I am still pre-revenue or building quietly?',
    answer:
      'You do not need $1M ARR for a convincing profile. We anchor your positioning around market timing, design partners, waitlist velocity, customer insight, and your team’s earned edge.',
  },
  {
    id: 'faq-3',
    question: 'Do you rewrite co-founder profiles together?',
    answer:
      'Yes. We regularly rebuild CEO and CTO profiles as a matching pair so investors see a coherent thesis with complementary strengths across product, sales, and engineering.',
  },
  {
    id: 'faq-4',
    question: 'How does the free 15-minute audit work?',
    answer:
      'Pick a time or drop your LinkedIn URL. We send back three concrete, unscripted fixes tailored to your raise stage—no pressure, no automated PDF spam, and no obligation to buy.',
  },
  {
    id: 'faq-5',
    question: 'Is there any ongoing retainer required?',
    answer:
      'No. The core Profile-to-Pitch package is a flat one-time engagement. Optional monthly ghostwriting is available later only if you want ongoing investor updates written for you.',
  },
];
