import {
  Bot,
  Compass,
  Database,
  LineChart,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type InsightCategory = {
  slug: string;
  name: string;
  icon: LucideIcon;
  // Short line used on cards and filters.
  tagline: string;
  // Longer introduction shown at the top of a topic hub.
  hubIntro: string;
  // The specialism topics a reader (and search engine) should associate with the category.
  featuredTopics: string[];
  // The service this category maps to, keeping insights aligned with the offer.
  serviceHref: string;
  seo: { title: string; description: string; keywords: string };
};

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
};

export type InsightArticle = {
  slug: string;
  categorySlug: string;
  title: string;
  // One-line editorial standfirst shown under the article headline.
  standfirst: string;
  // Two-sentence summary used on grid cards.
  summary: string;
  author: string;
  // Human-readable publication label, e.g. "July 2026".
  date: string;
  // ISO date used for schema.org and sorting.
  dateISO: string;
  readingTime: string;
  featured?: boolean;
  // A short highlighted paragraph summarising the main viewpoint.
  keyArgument: string;
  problem: ArticleSection;
  conventional: ArticleSection;
  betterModel: {
    intro: string;
    steps: { title: string; description: string }[];
  };
  questions: string[];
  nextStep: { label: string; href: string; note: string };
};

// Shorter opinion pieces, distinct from the longer practical guidance above.
export type Perspective = {
  title: string;
  take: string;
};

// Practical, ungated resources. These link to the most relevant existing page
// rather than sitting behind an email form until a follow-up sequence exists.
export type Guide = {
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: LucideIcon;
};

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export const insightCategories: InsightCategory[] = [
  {
    slug: 'wealthtech-strategy',
    name: 'WealthTech Strategy',
    icon: Compass,
    tagline: 'Deciding where technology genuinely creates value.',
    hubIntro:
      'Technology strategy in a wealth firm is not a procurement exercise. It is a series of decisions about where systems should support judgement, where they should remove effort and where they should stay out of the way. These pieces focus on the choices leadership needs to make before buying, automating or building.',
    featuredTopics: [
      'Operating model design',
      'Build, buy or integrate',
      'Platform rationalisation',
      'Technology roadmaps',
      'System ownership',
      'Vendor selection',
    ],
    serviceHref: '/services/adviser-operations',
    seo: {
      title: 'WealthTech Strategy Insights | Intelliwave',
      description:
        'Practical analysis of the technology decisions facing UK wealth managers: operating model design, platform rationalisation and where WealthTech genuinely creates value.',
      keywords:
        'wealthtech strategy, wealth management technology strategy, operating model, platform rationalisation, build buy integrate',
    },
  },
  {
    slug: 'adviser-operations',
    name: 'Adviser Operations',
    icon: Workflow,
    tagline: 'Removing friction from how client work moves.',
    hubIntro:
      'Adviser capacity is one of the most valuable and most quietly wasted resources in a wealth firm. These insights examine where the friction actually appears across reviews, handovers and administration, and which parts of the workflow should be redesigned before anything is automated.',
    featuredTopics: [
      'Annual review workflows',
      'Adviser capacity',
      'Handover design',
      'Operations dashboards',
      'Task and case management',
      'Process redesign',
    ],
    serviceHref: '/services/adviser-operations',
    seo: {
      title: 'Adviser Operations Insights | Intelliwave',
      description:
        'Where adviser capacity disappears and how wealth firms should redesign reviews, handovers and administration before automating them.',
      keywords:
        'adviser operations, adviser capacity, annual review process, wealth management workflow, back office operations',
    },
  },
  {
    slug: 'responsible-ai',
    name: 'Responsible AI',
    icon: Bot,
    tagline: 'Adopting AI with oversight, evidence and control.',
    hubIntro:
      'Responsible AI is not simply a policy question. It affects technology architecture, data protection, supplier oversight, employee behaviour, human review and the evidence retained by the firm. These pieces treat AI adoption as an operational and governance discipline, not a marketing theme.',
    featuredTopics: [
      'AI readiness',
      'AI governance',
      'Adviser copilots',
      'Human approval',
      'AI supplier assessment',
      'UK GDPR implementation',
      'Staff adoption',
    ],
    serviceHref: '/services/responsible-ai',
    seo: {
      title: 'Responsible AI Insights for Wealth Firms | Intelliwave',
      description:
        'How UK wealth managers can adopt AI responsibly: use-case registers, human oversight as workflow, supplier assessment and governance that produces evidence.',
      keywords:
        'responsible AI wealth management, AI governance, AI use-case register, human oversight, AI supplier assessment, adviser copilots',
    },
  },
  {
    slug: 'data-consumer-duty',
    name: 'Data & Consumer Duty',
    icon: Database,
    tagline: 'Connecting operational data to customer outcomes.',
    hubIntro:
      'Most firms do not lack data. They lack a clear line between the data they hold and the customer outcomes they are accountable for. These insights look at how to turn Consumer Duty reporting into management information that actually changes decisions.',
    featuredTopics: [
      'Consumer Duty MI',
      'Outcome indicators',
      'Board reporting',
      'Data quality',
      'Vulnerability workflows',
      'Management action thresholds',
    ],
    serviceHref: '/services/data-consumer-duty',
    seo: {
      title: 'Data & Consumer Duty Insights | Intelliwave',
      description:
        'Turning Consumer Duty data into management information that changes decisions, and designing outcome indicators that trigger investigation and action.',
      keywords:
        'consumer duty data, consumer duty MI, management information, customer outcomes, wealth management data, board reporting',
    },
  },
  {
    slug: 'digital-growth',
    name: 'Digital Growth',
    icon: LineChart,
    tagline: 'Turning credibility into qualified enquiries.',
    hubIntro:
      'A credible presence is necessary but not sufficient. These pieces examine the gaps between positioning, search visibility, conversion journeys, follow-up and CRM attribution that quietly stop good wealth firms from generating suitable enquiries.',
    featuredTopics: [
      'Positioning',
      'Search visibility',
      'Conversion journeys',
      'Marketing attribution',
      'Content strategy',
      'Referral measurement',
    ],
    serviceHref: '/services/digital-growth',
    seo: {
      title: 'Digital Growth Insights for Wealth Firms | Intelliwave',
      description:
        'Why credible wealth-management websites still fail to generate suitable enquiries, and how to connect positioning, search, conversion and CRM attribution.',
      keywords:
        'wealth management marketing, digital growth, financial adviser website, lead generation, marketing attribution, SEO wealth management',
    },
  },
  {
    slug: 'client-experience',
    name: 'Client Experience',
    icon: Sparkles,
    tagline: 'Designing the journey and the handover behind it.',
    hubIntro:
      'A client experience is only as strong as the internal handover behind it. These insights focus on the relationship between what clients see and how work actually moves between advisers, operations and compliance.',
    featuredTopics: [
      'Client portals',
      'Onboarding journeys',
      'Internal handover',
      'Communication design',
      'Service consistency',
      'Digital and human balance',
    ],
    serviceHref: '/services/client-experience-product-engineering',
    seo: {
      title: 'Client Experience Insights | Intelliwave',
      description:
        'How wealth firms can design client journeys and the internal handovers behind them so the experience holds across advisers, operations and compliance.',
      keywords:
        'client experience wealth management, client portal, onboarding journey, adviser handover, service design',
    },
  },
];

export const categoriesBySlug: Map<string, InsightCategory> = new Map(
  insightCategories.map((category) => [category.slug, category]),
);

export const categoryNameBySlug = (slug: string): string =>
  categoriesBySlug.get(slug)?.name ?? slug;

// ---------------------------------------------------------------------------
// Articles
// ---------------------------------------------------------------------------

export const insightArticles: InsightArticle[] = [
  {
    slug: 'operating-model-real-wealthtech-problem',
    categorySlug: 'wealthtech-strategy',
    title: 'The operating model is now the real WealthTech problem',
    standfirst:
      'Before introducing another platform, wealth firms need to understand how client work actually moves through the organisation.',
    summary:
      'Most firms do not suffer from a shortage of software. They suffer from disconnected systems, unclear ownership and processes designed around manual handoffs.',
    author: 'Intelliwave Research',
    date: 'July 2026',
    dateISO: '2026-07-01',
    readingTime: '8 minute read',
    featured: true,
    keyArgument:
      'The technology most wealth firms need is not another platform. It is a coherent operating model that defines how client work moves, who owns each stage and what evidence is produced along the way. Software installed on top of an unclear operating model simply automates the confusion.',
    problem: {
      heading: 'The problem',
      paragraphs: [
        'Walk into most established wealth firms and you will not find a shortage of technology. You will find a CRM, a back-office system, a planning tool, a document store, a portal, several spreadsheets and an increasing number of point solutions bought to solve yesterday’s frustration. On paper, the firm is well equipped.',
        'The lived experience is different. Client information is re-keyed between systems. Review preparation depends on one or two people who know where everything is. Handovers between adviser, paraplanner, operations and compliance rely on email, memory and goodwill. When something goes wrong, nobody can quickly reconstruct what happened or who was responsible.',
        'This is not a software gap. It is an operating-model gap. The systems exist, but the firm has never explicitly designed how work should move through them, so each team optimises locally and the joins between them stay fragile.',
      ],
    },
    conventional: {
      heading: 'Why the conventional response fails',
      paragraphs: [
        'The instinctive reaction is to blame a system and replace it. The CRM feels clunky, so the firm runs a selection process, migrates data and trains everyone on a new platform. Eighteen months later the same frustrations reappear in a different interface.',
        'Replacement fails because it treats a structural problem as a product problem. If ownership is unclear, fields are inconsistent and handovers are undefined, a new platform inherits all of it. The firm has paid for disruption without resolving the underlying design fault.',
      ],
    },
    betterModel: {
      intro:
        'A better approach starts with the operating model and treats technology as the thing that supports it, not the thing that defines it. In practice that means four moves before any purchasing decision.',
      steps: [
        {
          title: 'Map how work actually moves',
          description:
            'Trace a real client journey — onboarding, a review, a change in circumstances — across every team and system it touches. Document the handoffs, the re-keying and the points where work waits for a specific person.',
        },
        {
          title: 'Assign ownership to each stage',
          description:
            'For every step, name the role accountable for it and the evidence it should produce. Ambiguity about ownership, not the choice of software, is usually where the friction lives.',
        },
        {
          title: 'Design the joins, not just the tools',
          description:
            'Decide how information should pass between stages so it is entered once and trusted everywhere. The value is in the connections between systems, not in any single system.',
        },
        {
          title: 'Choose technology to fit the model',
          description:
            'Only now assess whether to integrate, extend or replace. Most firms find that connecting and clarifying what they already own delivers more than a wholesale platform change.',
        },
      ],
    },
    questions: [
      'Could we describe, end to end, how a single client review moves through the firm — and does everyone describe it the same way?',
      'For each stage of that journey, is there one clearly accountable owner?',
      'How many times is the same client information entered into different systems?',
      'If a regulator asked us to reconstruct a decision from two years ago, could we?',
      'Are we about to buy a platform to solve a problem that is really about ownership and workflow?',
    ],
    nextStep: {
      label: 'Adviser Operations',
      href: '/services/adviser-operations',
      note: 'We map the operating model before recommending any change to your technology.',
    },
  },
  {
    slug: 'where-adviser-capacity-disappears',
    categorySlug: 'adviser-operations',
    title: 'Where adviser capacity quietly disappears',
    standfirst:
      'The friction that consumes professional capacity is rarely dramatic. It is small, repeated and easy to stop noticing.',
    summary:
      'Re-keying data, preparing review packs, chasing documents and managing handoffs can consume substantial professional capacity. We examine where the friction appears and which parts should be redesigned before they are automated.',
    author: 'Intelliwave Research',
    date: 'July 2026',
    dateISO: '2026-07-08',
    readingTime: '7 minute read',
    keyArgument:
      'Lost adviser capacity is rarely a single big inefficiency. It is an accumulation of small, repeated tasks that each seem reasonable in isolation. The firms that recover the most time start by mapping where the hours actually go, then redesign the process before they automate it.',
    problem: {
      heading: 'The problem',
      paragraphs: [
        'Ask a firm where adviser time goes and you will hear about client meetings and advice. Look at how the week is actually spent and a different picture emerges: preparing for reviews, chasing outstanding documents, re-entering information, checking that a case is ready and correcting things that arrived incomplete.',
        'None of this work is glamorous, and none of it is questioned, because each task feels small. But small and constant is exactly the profile of a serious capacity problem. The cost is invisible precisely because it never appears as a single line item.',
      ],
    },
    conventional: {
      heading: 'Why the conventional response fails',
      paragraphs: [
        'The common response is to add capacity — hire another administrator or paraplanner — or to buy an automation tool and point it at the busiest task. Both can help, but both can also entrench the problem.',
        'Adding people to an undefined process scales the friction rather than removing it. Automating a task that should not exist, or that hides an unclear handover, simply makes a broken step faster and harder to see. The prior question is always whether the work should happen at all, and who should own it.',
      ],
    },
    betterModel: {
      intro:
        'Recovering capacity is a redesign exercise, not a tooling exercise. A practical sequence looks like this.',
      steps: [
        {
          title: 'Measure where the hours go',
          description:
            'Track a representative fortnight of adviser and support time against real activities. You are looking for the repeated, low-judgement tasks that quietly dominate the week.',
        },
        {
          title: 'Separate judgement from administration',
          description:
            'Distinguish the work that genuinely needs professional expertise from the work that only needs a reliable process. The two should not be tangled together.',
        },
        {
          title: 'Redesign before you automate',
          description:
            'Remove duplicate entry, define handovers and clarify ownership first. Automating a clean process compounds the benefit; automating a messy one preserves the mess.',
        },
        {
          title: 'Automate the remaining routine',
          description:
            'Only once a step is clear and owned should you automate it, so the time saved is real rather than displaced elsewhere.',
        },
      ],
    },
    questions: [
      'What proportion of adviser time is spent on work that requires no professional judgement?',
      'Which tasks are repeated every week that clients would never see as part of the advice?',
      'Where does a case typically stall while waiting for one specific person?',
      'Before automating a task, have we confirmed it should exist at all?',
    ],
    nextStep: {
      label: 'Adviser Operations',
      href: '/services/adviser-operations',
      note: 'We help firms recover capacity by redesigning workflows before automating them.',
    },
  },
  {
    slug: 'why-another-platform-wont-solve-technology-problem',
    categorySlug: 'wealthtech-strategy',
    title: 'Why another platform may not solve your technology problem',
    standfirst:
      'Technology frustration is often blamed on the system. The underlying issue is frequently ownership, data or workflow.',
    summary:
      'Technology frustration is often blamed on the CRM or back-office system. In reality the underlying issue may be fragmented ownership, inconsistent data or a workflow that was never properly designed.',
    author: 'Intelliwave Research',
    date: 'July 2026',
    dateISO: '2026-07-15',
    readingTime: '6 minute read',
    keyArgument:
      'A new platform can only ever be as good as the ownership, data and workflow it inherits. When those are unresolved, replacement moves the frustration rather than removing it. Integration and clarity are usually a better and cheaper first move than migration.',
    problem: {
      heading: 'The problem',
      paragraphs: [
        'Every few years, a firm reaches the point where the CRM or back-office system is declared the source of its problems. Reports are hard to produce, data feels unreliable, and everyone has a workaround. The conclusion seems obvious: the system is wrong, so replace it.',
        'The trouble is that most of the pain is not caused by the software itself. It is caused by inconsistent data entry, fields that were never agreed, and processes that live in people’s heads rather than in the system. Those causes travel with the firm into whatever platform comes next.',
      ],
    },
    conventional: {
      heading: 'Why the conventional response fails',
      paragraphs: [
        'A replacement project is attractive because it feels decisive. It has a budget, a timeline and a visible outcome. It also has a powerful narrative: the new system will fix everything.',
        'But migration projects consume enormous energy and frequently reproduce the original problems. Poorly governed data becomes poorly governed data in a new schema. Undefined workflows become undefined workflows with a fresher interface. The firm has spent heavily to arrive at a familiar frustration.',
      ],
    },
    betterModel: {
      intro:
        'Before committing to replacement, test whether the real problem is the platform or the way it is used and connected.',
      steps: [
        {
          title: 'Diagnose the actual cause',
          description:
            'Separate genuine platform limitations from data quality, configuration and workflow issues. Often the system can do far more than the firm currently asks of it.',
        },
        {
          title: 'Fix data ownership and standards',
          description:
            'Agree what each field means, who is responsible for it and how it should be maintained. Clean, governed data improves any system immediately.',
        },
        {
          title: 'Integrate before you replace',
          description:
            'Connect the systems you already run so information flows without re-keying. Integration frequently resolves the symptoms that were attributed to the platform.',
        },
        {
          title: 'Replace only with a clear reason',
          description:
            'If a genuine capability gap remains, replace deliberately — with clean data, defined workflows and a specific outcome, not as a hopeful reset.',
        },
      ],
    },
    questions: [
      'Is the frustration caused by what the platform cannot do, or by how we use and connect it?',
      'Do we have agreed definitions and ownership for the data fields that matter most?',
      'Would integrating our existing systems remove most of the current pain?',
      'If we replace the platform, what specifically will be different that could not be achieved otherwise?',
    ],
    nextStep: {
      label: 'CRM modernisation',
      href: '/solutions/crm-modernisation',
      note: 'We assess whether integration or replacement is the right response to CRM frustration.',
    },
  },
  {
    slug: 'ai-use-case-register-wealth-management',
    categorySlug: 'responsible-ai',
    title: 'What belongs in a wealth firm’s AI use-case register?',
    standfirst:
      'A useful AI register is a governance instrument, not a software inventory.',
    summary:
      'A useful AI register should go beyond listing software subscriptions. It should show the purpose, data involved, accountable owner, human oversight, supplier dependencies and evidence required for every use case.',
    author: 'Intelliwave Research',
    date: 'July 2026',
    dateISO: '2026-07-22',
    readingTime: '7 minute read',
    keyArgument:
      'An AI register that simply lists tools tells you what you have bought, not what you are exposed to. A useful register records the purpose, data, accountable owner, human oversight and evidence for each use case — turning a list into an instrument the board can actually govern with.',
    problem: {
      heading: 'The problem',
      paragraphs: [
        'As AI features arrive inside the tools wealth firms already use, the honest answer to “where are we using AI?” becomes surprisingly hard to give. A meeting-notes tool summarises calls, the CRM suggests text, a research provider adds a model, and staff quietly use general-purpose assistants of their own.',
        'Faced with this, many firms produce a register that lists the AI products they pay for. It looks like governance, but it answers the wrong question. Knowing you subscribe to a tool tells you nothing about what data it touches, who is accountable for its output, or what evidence you could produce if challenged.',
      ],
    },
    conventional: {
      heading: 'Why the conventional response fails',
      paragraphs: [
        'A software-inventory register creates a false sense of control. It captures procurement, not risk. Two entries for the same product can carry entirely different exposure depending on the data involved and the decisions the output influences.',
        'It also misses the uses that matter most: the informal, unmanaged ones. The assistant a staff member uses to draft a client email will never appear on a list of subscriptions, yet it may be the firm’s largest AI-related data risk.',
      ],
    },
    betterModel: {
      intro:
        'Structure the register around each use case, not each product. For every use, record the following.',
      steps: [
        {
          title: 'Purpose and decision influenced',
          description:
            'What the use case is for, and what client-facing or operational decision its output feeds. This determines how much oversight it warrants.',
        },
        {
          title: 'Data involved and accountable owner',
          description:
            'The data the use case processes, its sensitivity, and the named individual accountable for the use — not the vendor, a person in the firm.',
        },
        {
          title: 'Human oversight and supplier dependency',
          description:
            'How and where a person reviews the output before it has effect, and which third parties and sub-processors the use case relies on.',
        },
        {
          title: 'Evidence retained',
          description:
            'What the firm can show after the fact: inputs, outputs, approvals and the review that took place. If it cannot be evidenced, it cannot really be governed.',
        },
      ],
    },
    questions: [
      'Is our register organised around use cases, or merely a list of products we pay for?',
      'For each use case, can we name the individual accountable — not the supplier?',
      'Do we know which uses involve client or financial data, and at what sensitivity?',
      'Where humans are meant to review AI output, is that review evidenced?',
      'How would we surface the informal, unmanaged AI use happening across the firm?',
    ],
    nextStep: {
      label: 'Responsible AI',
      href: '/services/responsible-ai',
      note: 'We help firms build AI registers and governance that produce real evidence.',
    },
  },
  {
    slug: 'consumer-duty-management-information',
    categorySlug: 'data-consumer-duty',
    title: 'Turning Consumer Duty data into management information that changes decisions',
    standfirst:
      'The challenge is not a bigger dashboard. It is deciding which indicators should trigger action.',
    summary:
      'Firms often collect large volumes of operational data without connecting it to customer outcomes. The challenge is not creating a larger dashboard, but deciding which indicators should trigger investigation and action.',
    author: 'Intelliwave Research',
    date: 'July 2026',
    dateISO: '2026-07-29',
    readingTime: '8 minute read',
    keyArgument:
      'Consumer Duty reporting fails when it describes activity instead of prompting decisions. Effective management information starts from the outcomes the firm is accountable for, defines the few indicators that reveal them, and attaches a threshold and an owner to each — so a number can trigger action rather than simply fill a board pack.',
    problem: {
      heading: 'The problem',
      paragraphs: [
        'Consumer Duty asked firms to evidence good outcomes for customers. Many responded by producing more data: larger dashboards, more metrics, longer board packs. Activity is measured in abundance — meetings held, cases processed, complaints logged, response times recorded.',
        'Yet abundance is not insight. A board can review pages of well-presented metrics and still be unable to answer the only question that matters: are customers actually getting good outcomes, and where are they not? The reporting describes what the firm did, not what customers experienced.',
      ],
    },
    conventional: {
      heading: 'Why the conventional response fails',
      paragraphs: [
        'The conventional instinct is to add more indicators, on the assumption that completeness equals rigour. Each additional metric feels safer than leaving something out.',
        'But more indicators without thresholds or ownership create noise, not oversight. If a number moves and nobody is required to act, the metric is decorative. A larger dashboard can actually reduce the chance that a genuine warning is noticed, because it is buried among measures that never change anything.',
      ],
    },
    betterModel: {
      intro:
        'Design management information backwards, from the outcome to the action, rather than forwards from the data you happen to hold.',
      steps: [
        {
          title: 'Start from the outcomes you owe',
          description:
            'List the specific customer outcomes the firm is accountable for. Every indicator has to earn its place by revealing something about one of them.',
        },
        {
          title: 'Choose the few indicators that reveal them',
          description:
            'For each outcome, select the small number of measures that would genuinely signal a problem — including leading indicators, not only lagging complaint data.',
        },
        {
          title: 'Set thresholds that trigger investigation',
          description:
            'Define, in advance, the level at which an indicator requires a closer look. A metric without a threshold is an observation, not a control.',
        },
        {
          title: 'Assign ownership and management action',
          description:
            'Name who investigates when a threshold is breached and what happens next. Reporting only changes decisions when a breach reliably leads to an owner and an action.',
        },
      ],
    },
    questions: [
      'Can we trace each metric in our board pack to a specific customer outcome?',
      'Which indicators would actually change a decision if they moved — and which are just present?',
      'Does every key indicator have a defined threshold for investigation?',
      'When a threshold is breached, is it clear who acts and what they do?',
      'Are we relying on lagging measures like complaints when leading indicators exist?',
    ],
    nextStep: {
      label: 'Consumer Duty reporting',
      href: '/solutions/consumer-duty-management-information',
      note: 'We help firms build MI that connects data to outcomes, thresholds and action.',
    },
  },
  {
    slug: 'credible-website-fails-to-generate-enquiries',
    categorySlug: 'digital-growth',
    title: 'Why a credible wealth-management website still fails to generate suitable enquiries',
    standfirst:
      'A polished site can reinforce trust without ever creating meaningful action.',
    summary:
      'A polished website can reinforce trust without creating meaningful action. We look at the gaps between positioning, search visibility, conversion journeys, follow-up and CRM attribution.',
    author: 'Intelliwave Research',
    date: 'July 2026',
    dateISO: '2026-08-05',
    readingTime: '6 minute read',
    keyArgument:
      'A credible website reassures the people who already found you; it rarely, on its own, produces suitable new enquiries. Enquiries come from a connected chain — positioning, search visibility, conversion, follow-up and attribution — and the chain usually breaks at a point the firm is not measuring.',
    problem: {
      heading: 'The problem',
      paragraphs: [
        'Many wealth firms invest in a genuinely good website. It looks considered, communicates the service clearly and reflects the quality of the advice relationship. Existing clients and referrals visit it and feel reassured. By that measure it works.',
        'What it often does not do is generate suitable new enquiries. The firm concludes the site is fine because it looks the part, and quietly accepts that growth depends entirely on referral. The website has become a brochure that confirms a decision already made elsewhere, rather than a system that helps create new opportunities.',
      ],
    },
    conventional: {
      heading: 'Why the conventional response fails',
      paragraphs: [
        'When enquiries do not appear, the usual response is a redesign. The firm refreshes the visuals, rewrites the copy and relaunches — and is surprised when the numbers barely move.',
        'A redesign fails as a growth strategy because appearance was rarely the problem. If the firm is invisible in search, gives visitors no clear next step, does not follow up quickly and cannot attribute enquiries back to a source, a more beautiful site changes none of it. The gaps sit in the chain around the website, not in its looks.',
      ],
    },
    betterModel: {
      intro:
        'Treat enquiry generation as a connected system and find the specific link that is broken.',
      steps: [
        {
          title: 'Sharpen positioning',
          description:
            'Make it immediately clear who the firm is for and why an appropriate prospective client should choose it. Vague positioning reassures no one and ranks for nothing.',
        },
        {
          title: 'Earn search visibility',
          description:
            'Be discoverable for the questions and needs suitable clients actually search for, rather than relying on people who already know the firm’s name.',
        },
        {
          title: 'Design the conversion journey',
          description:
            'Give visitors a clear, low-friction next step that fits how a considered financial decision is made — not a single generic contact form.',
        },
        {
          title: 'Connect follow-up and attribution',
          description:
            'Ensure enquiries are followed up promptly and recorded in the CRM against their source, so the firm can see what actually creates suitable clients.',
        },
      ],
    },
    questions: [
      'Are we visible to people who do not already know our name, or only to referrals?',
      'What is the clear next step for a suitable visitor who is not yet ready to call?',
      'How quickly, and how consistently, is a new enquiry followed up?',
      'Can we attribute new clients back to the activity that generated them?',
    ],
    nextStep: {
      label: 'Digital Growth',
      href: '/services/digital-growth',
      note: 'We connect positioning, search, conversion and attribution into a growth system.',
    },
  },
  {
    slug: 'map-annual-review-before-ai',
    categorySlug: 'adviser-operations',
    title: 'Map the annual review process before introducing AI',
    standfirst:
      'AI can improve preparation, documentation and follow-up — but not on a process that is already unclear.',
    summary:
      'AI can improve preparation, documentation and follow-up, but it should not be added to a process that already contains unclear ownership and inconsistent handovers.',
    author: 'Intelliwave Research',
    date: 'August 2026',
    dateISO: '2026-08-12',
    readingTime: '6 minute read',
    keyArgument:
      'The annual review is where AI can help most and where it can cause the most harm. Applied to a well-mapped process it improves preparation, documentation and follow-up. Applied to an unclear one it accelerates inconsistency and produces evidence of a process the firm cannot actually stand behind.',
    problem: {
      heading: 'The problem',
      paragraphs: [
        'The annual review is one of the most important recurring interactions a wealth firm has, and one of the most variable. Preparation depends on the individual, handovers between adviser, paraplanner and administrator differ from case to case, and the record produced afterwards is inconsistent.',
        'This variability is usually tolerated because reviews still get done and clients are generally satisfied. But it means the firm cannot reliably describe its own review process, which becomes a serious problem the moment it tries to scale, evidence or automate it.',
      ],
    },
    conventional: {
      heading: 'Why the conventional response fails',
      paragraphs: [
        'AI tools that summarise meetings, draft documentation and prompt follow-up are an obvious fit for reviews, so many firms deploy them straight onto the existing process. The demonstrations are compelling and the early time savings are real.',
        'The problem surfaces later. If ownership and handovers are unclear, AI simply produces faster output on top of an inconsistent process — and generates a documented trail of that inconsistency. The firm ends up with more evidence of a review process it would rather not have evidenced so clearly.',
      ],
    },
    betterModel: {
      intro:
        'Map and standardise the review before layering AI onto it, so the tools amplify a good process rather than a variable one.',
      steps: [
        {
          title: 'Map the current review end to end',
          description:
            'Document how a review actually happens today, from scheduling to post-meeting actions, including every handover and who performs it.',
        },
        {
          title: 'Define ownership and the standard',
          description:
            'Agree what a good review looks like, who owns each stage and what record it must produce. Consistency has to exist before it can be automated.',
        },
        {
          title: 'Apply AI to the well-defined steps',
          description:
            'Introduce AI where it clearly helps — preparation, capture, documentation and follow-up — on a process that is now consistent and owned.',
        },
        {
          title: 'Keep human oversight in the workflow',
          description:
            'Ensure a person reviews AI-generated output before it reaches the client or the file, so speed never displaces accountability.',
        },
      ],
    },
    questions: [
      'Could we describe our annual review process consistently across every adviser?',
      'Is it clear who owns each stage of the review and each handover within it?',
      'If we automate documentation now, will we be evidencing a process we are confident in?',
      'Where does human review sit before AI output reaches the client or the file?',
    ],
    nextStep: {
      label: 'Annual review automation',
      href: '/solutions/annual-review-automation',
      note: 'We standardise the review process first, then apply AI where it genuinely helps.',
    },
  },
];

export const articlesBySlug: Map<string, InsightArticle> = new Map(
  insightArticles.map((article) => [article.slug, article]),
);

export const featuredArticle: InsightArticle =
  insightArticles.find((article) => article.featured) ?? insightArticles[0];

// Grid articles exclude the featured piece so it is not shown twice.
export const gridArticles: InsightArticle[] = insightArticles.filter(
  (article) => !article.featured,
);

export const articlesByCategory = (categorySlug: string): InsightArticle[] =>
  insightArticles.filter((article) => article.categorySlug === categorySlug);

// ---------------------------------------------------------------------------
// Perspectives — shorter opinion pieces
// ---------------------------------------------------------------------------

export const perspectives: Perspective[] = [
  {
    title: 'AI should route attention, not remove accountability',
    take: 'The value of AI in a wealth firm is directing scarce professional attention to what matters. The moment it starts absorbing accountability, it has been misapplied.',
  },
  {
    title: 'Automation should reduce handoffs, not disguise a broken process',
    take: 'Automating a messy handover makes it faster and harder to see. Reduce the number of handoffs first, then automate what remains.',
  },
  {
    title: 'A website redesign is not a growth strategy',
    take: 'A better-looking site rarely fixes invisibility, unclear next steps or absent follow-up. Growth lives in the chain around the website, not its appearance.',
  },
  {
    title: 'The most expensive technology is the platform nobody adopts',
    take: 'A capable system that teams route around costs far more than its licence. Adoption, not features, decides whether technology pays back.',
  },
  {
    title: 'Consumer Duty reporting should reveal decisions, not decorate board packs',
    take: 'Metrics without thresholds and owners are decoration. Good MI makes it obvious when someone must act and who that someone is.',
  },
  {
    title: 'Integration is often a better first move than replacement',
    take: 'Connecting what you already own frequently resolves the pain blamed on a platform — at a fraction of the cost and disruption of migration.',
  },
  {
    title: 'WealthTech should strengthen the advice relationship, not compete with it',
    take: 'Technology earns its place when it gives advisers more room for judgement and clients a better relationship, not when it inserts itself between them.',
  },
  {
    title: 'The client journey is only as strong as the internal handover behind it',
    take: 'Clients feel the seams your teams cannot see. A polished front end cannot survive a fragile handover between adviser, operations and compliance.',
  },
];

// ---------------------------------------------------------------------------
// Guides and frameworks — practical, ungated resources
// ---------------------------------------------------------------------------

export const guides: Guide[] = [
  {
    title: 'WealthTech Diagnostic Checklist',
    description:
      'Assess the systems, workflows, data and governance supporting your operating model.',
    cta: 'View the checklist',
    href: '/#approach',
    icon: Compass,
  },
  {
    title: 'Responsible AI Use-Case Framework',
    description:
      'A practical structure for assessing AI purpose, data, oversight, evidence and supplier risk.',
    cta: 'Explore the framework',
    href: '/services/responsible-ai',
    icon: Bot,
  },
  {
    title: 'Client Onboarding Friction Map',
    description:
      'Identify delays, duplicate entry, unclear ownership and avoidable client effort across onboarding.',
    cta: 'Map your onboarding process',
    href: '/solutions/client-onboarding',
    icon: Workflow,
  },
  {
    title: 'Consumer Duty MI Starter Framework',
    description:
      'Organise outcome indicators, data sources, thresholds, ownership and management actions.',
    cta: 'View the framework',
    href: '/solutions/consumer-duty-management-information',
    icon: Database,
  },
];
