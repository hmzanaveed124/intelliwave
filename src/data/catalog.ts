import {
  BarChart3,
  Bot,
  Database,
  FileCheck2,
  Layers3,
  LineChart,
  Megaphone,
  MonitorSmartphone,
  Repeat,
  ServerCog,
  ScanSearch,
  ShieldCheck,
  UserPlus,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export type Capability = { title: string; description: string };
export type Engagement = { name: string; summary: string; includes: string[] };
export type Faq = { question: string; answer: string };
export type RelatedLink = { label: string; href: string };

// A single, optional visual device per service page, rendered by <ServiceDiagram />.
export type ServiceDiagram = {
  kind: 'funnel' | 'workflow' | 'governance' | 'dashboard' | 'portal' | 'roadmap';
  eyebrow: string;
  title: string;
  description: string;
  stages?: { label: string; caption: string }[]; // funnel
  flows?: { title: string; steps: string[] }[]; // workflow
  layers?: { label: string; caption: string }[]; // governance
  metrics?: { label: string; value: string; caption: string }[]; // dashboard
  steps?: { label: string; caption: string }[]; // portal journey
  phases?: { label: string; focus: string }[]; // roadmap
};

export type CatalogEntry = {
  slug: string;
  kind: 'Service' | 'Solution';
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  intro: string;
  // Shortened statement shown on the dark hero card.
  pointOfView: string;
  // Problem-oriented introduction for the capabilities section.
  overview: string;
  capabilities: Capability[];
  outcomes: string[];
  cta: { title: string; description: string; button: string; heroButton?: string };
  seo: { title: string; description: string; keywords: string };
  // Optional rich content — primarily used by service pages.
  stuck?: string[];
  engagements?: Engagement[];
  diagram?: ServiceDiagram;
  relatedSolutions?: RelatedLink[];
  faqs?: Faq[];
  complianceNote?: string;
};

// A shared four-stage delivery model used across every service page.
export const deliveryStages: { title: string; description: string }[] = [
  {
    title: 'Diagnose',
    description:
      'We map the current state, quantify where value leaks and agree the outcomes that matter before anything is built.',
  },
  {
    title: 'Design',
    description:
      'We define the target workflows, systems and measures, then sequence them into a practical, low-disruption plan.',
  },
  {
    title: 'Build & integrate',
    description:
      'We configure, build and connect the systems, then move real work onto them alongside your teams.',
  },
  {
    title: 'Measure & improve',
    description:
      'We monitor output quality and failures, maintain integrations and improve the service against the outcomes agreed with you.',
  },
];

// Services describe our capabilities.
const specialistServices: CatalogEntry[] = [
  {
    slug: 'digital-growth',
    kind: 'Service',
    icon: LineChart,
    eyebrow: 'Capability',
    title: 'Digital Growth',
    intro:
      'Turn reputation and referrals into a measurable growth system. We help UK wealth firms strengthen their positioning, improve search visibility, create better digital journeys and connect marketing activity to qualified enquiries and new clients.',
    pointOfView:
      'Most wealth firms grow through reputation and referral, but their digital experience is often an afterthought. We connect positioning, content, acquisition and measurement so leadership can see what is creating qualified opportunities and where growth is being lost.',
    overview:
      'Digital growth in wealth management is rarely a traffic problem alone. Firms need the right proposition, credible expertise, suitable prospective clients, disciplined follow-up and a clear connection between marketing activity, adviser meetings and new business.',
    stuck: [
      'The website communicates services but does not create qualified action.',
      'Referral prospects cannot quickly understand why the firm is different.',
      'Marketing activity is disconnected from CRM outcomes.',
      'Leadership cannot determine which channels create suitable clients.',
    ],
    capabilities: [
      {
        title: 'Positioning and proposition',
        description:
          'Clarify who the firm serves, the problems it solves and why an appropriate prospective client should choose it.',
      },
      {
        title: 'Wealth-management websites',
        description:
          'Design and build credible, accessible digital experiences that reflect the quality of the advice relationship.',
      },
      {
        title: 'SEO and local visibility',
        description:
          'Improve discoverability for relevant services, locations and client needs without relying entirely on paid acquisition.',
      },
      {
        title: 'Content and authority',
        description:
          'Turn adviser expertise into structured insights, service content and campaigns that build trust over time.',
      },
      {
        title: 'Conversion journeys',
        description:
          'Connect landing pages, assessments, events, booking journeys and follow-up sequences into a coherent funnel.',
      },
      {
        title: 'Attribution and intelligence',
        description:
          'Connect analytics and CRM data to enquiries, meetings, opportunities and acquired clients.',
      },
    ],
    diagram: {
      kind: 'funnel',
      eyebrow: 'Acquisition and attribution',
      title: 'From first impression to acquired client.',
      description:
        'We connect every stage so leadership can see where qualified opportunities are created and where growth is quietly being lost.',
      stages: [
        { label: 'Positioning', caption: 'A clear reason for the right client to look closer.' },
        { label: 'Discovery', caption: 'Search, referral and reputation lead people in.' },
        { label: 'Consideration', caption: 'Content and proof build trust before contact.' },
        { label: 'Enquiry', caption: 'Conversion journeys turn interest into an enquiry.' },
        { label: 'Meeting', caption: 'Qualified prospects reach an adviser conversation.' },
        { label: 'New client', caption: 'Source-to-client reporting closes the loop.' },
      ],
    },
    engagements: [
      {
        name: 'Digital Authority Engine',
        summary: 'The foundational build that makes the firm credible and measurable online.',
        includes: [
          'Positioning and messaging',
          'Website redesign or rebuild',
          'Core service pages',
          'Adviser-profile framework',
          'Technical SEO foundation',
          'Analytics and conversion tracking',
        ],
      },
      {
        name: 'Search and Authority Programme',
        summary: 'An ongoing programme to grow discoverability and trust without relying on paid ads.',
        includes: [
          'Search opportunity analysis',
          'Service and location pages',
          'Editorial programme',
          'Technical improvements',
          'Authority tracking',
          'Monthly performance review',
        ],
      },
      {
        name: 'Funnel Intelligence Programme',
        summary: 'A measured acquisition funnel wired directly into your CRM and reporting.',
        includes: [
          'Client-segment campaign',
          'Landing experience',
          'CRM integration',
          'Lead nurture',
          'Adviser routing',
          'Source-to-client reporting',
        ],
      },
    ],
    outcomes: [
      'Clear visibility from marketing source to qualified enquiry and new-client opportunity',
      'More suitable enquiries aligned with the firm’s proposition and capacity',
      'A digital presence that strengthens trust before the first adviser conversation',
      'Less dependence on unmeasured advertising or isolated campaigns',
      'Better evidence for deciding where to invest future marketing budget',
    ],
    complianceNote:
      'Digital journeys can include controlled content review, approval records and publishing workflows. Regulatory approval remains the responsibility of the authorised firm and its appointed compliance professionals.',
    relatedSolutions: [
      { label: 'Digital client acquisition', href: '/solutions/digital-client-acquisition' },
      { label: 'Client and adviser portals', href: '/solutions/client-adviser-portals' },
      { label: 'CRM modernisation', href: '/solutions/crm-modernisation' },
      { label: 'Financial promotion workflows', href: '/solutions/financial-promotion-workflows' },
    ],
    faqs: [
      {
        question: 'Is this just a website project?',
        answer:
          'No. A website is often the starting point, but Digital Growth spans positioning, search visibility, content, conversion journeys and the reporting that connects them to real enquiries and clients.',
      },
      {
        question: 'Can you integrate marketing activity with our CRM?',
        answer:
          'Yes. We connect analytics, forms and campaigns to your existing CRM so enquiries, meetings and opportunities can be traced back to their source.',
      },
      {
        question: 'Do you handle financial promotion approval?',
        answer:
          'We build the workflows for content review, approval records and publishing, but regulatory sign-off remains with your authorised firm and its compliance professionals.',
      },
      {
        question: 'Can we start with one part before a wider programme?',
        answer:
          'Yes. Most firms begin with the Digital Authority Engine, then add search or funnel programmes once the foundations and measurement are in place.',
      },
      {
        question: 'How long does a typical engagement take?',
        answer:
          'A foundational build is usually a matter of weeks; search and funnel programmes run on an ongoing monthly cadence with regular performance reviews.',
      },
    ],
    cta: {
      title: 'Build a growth engine that fits your firm',
      description:
        'Let us map where your current digital presence is helping growth and where it is quietly holding it back.',
      button: 'Discuss the friction holding your firm back',
      heroButton: 'Review your digital growth system',
    },
    seo: {
      title: 'Digital Growth for Wealth Firms | Intelliwave',
      description:
        'Positioning, wealth-management websites, SEO, content, conversion journeys and attribution that turn a firm’s reputation into a measurable, high-quality client pipeline.',
      keywords:
        'wealth management marketing, financial adviser lead generation, wealth firm website, SEO for financial advisers, client acquisition attribution',
    },
  },
  {
    slug: 'adviser-operations',
    kind: 'Service',
    icon: Workflow,
    eyebrow: 'Capability',
    title: 'Adviser Operations',
    intro:
      'Give advisers, paraplanners and operations teams more time for valuable client work. We redesign the workflows, integrations and management information behind onboarding, annual reviews and ongoing client service.',
    pointOfView:
      'Re-keying data, chasing documents and assembling review packs consume capacity without improving advice. We map how work moves between advisers, paraplanners, administration and compliance, then connect the tasks, data and handovers that create friction.',
    overview:
      'Operational inefficiency is rarely caused by one system. It appears in the gaps between CRM, back-office platforms, documents, email, calendars and the teams responsible for moving each case forward.',
    stuck: [
      'Work is tracked through inboxes and personal spreadsheets.',
      'The same client information is entered into several systems.',
      'Management discovers delays only after a client complains.',
      'Annual review preparation depends on individual memory.',
    ],
    capabilities: [
      {
        title: 'Process and service design',
        description:
          'Map how work moves through the firm, where it stalls and which steps genuinely require professional judgement.',
      },
      {
        title: 'CRM and back-office optimisation',
        description:
          'Improve data structure, ownership, pipeline stages and the way core systems support day-to-day work.',
      },
      {
        title: 'Client onboarding automation',
        description:
          'Connect enquiries, fact-finding, documents, identity checks, tasks, reminders and client communications.',
      },
      {
        title: 'Annual review automation',
        description:
          'Coordinate review scheduling, information requests, preparation, meeting outputs, actions and completion reporting.',
      },
      {
        title: 'Client service workflows',
        description:
          'Route client requests, assign ownership, manage service standards and escalate exceptions consistently.',
      },
      {
        title: 'Operational intelligence',
        description:
          'Give leadership visibility into capacity, delays, outstanding work, service levels and process performance.',
      },
    ],
    diagram: {
      kind: 'workflow',
      eyebrow: 'Common workflows we improve',
      title: 'The journeys where capacity is won or lost.',
      description:
        'We connect the tasks, data and handovers behind the workflows that consume the most operational time.',
      flows: [
        {
          title: 'New client onboarding',
          steps: [
            'Enquiry',
            'Qualification',
            'Adviser assignment',
            'Fact-find',
            'Documents',
            'Identity checks',
            'Recommendation process',
            'Client activation',
          ],
        },
        {
          title: 'Annual review',
          steps: [
            'Review due',
            'Client contacted',
            'Information updated',
            'Adviser prepared',
            'Meeting held',
            'Actions assigned',
            'Evidence retained',
            'Review completed',
          ],
        },
        {
          title: 'Client service',
          steps: [
            'Request received',
            'Categorised',
            'Assigned',
            'Monitored',
            'Escalated where required',
            'Resolved',
            'Client updated',
          ],
        },
      ],
    },
    engagements: [
      {
        name: 'Operations Automation Sprint',
        summary: 'A fixed-scope engagement focused on one expensive or unreliable workflow.',
        includes: [
          'Single-workflow diagnostic',
          'Target process design',
          'Automation and integration build',
          'Team rollout and handover',
        ],
      },
      {
        name: 'Client Onboarding Engine',
        summary:
          'A connected client onboarding experience spanning forms, documents, tasks, systems and communications.',
        includes: [
          'Guided onboarding journey',
          'Document and identity checks',
          'Task and reminder automation',
          'CRM and back-office integration',
        ],
      },
      {
        name: 'Annual Review Automation',
        summary:
          'A workflow for preparation, scheduling, documentation, actions and management reporting.',
        includes: [
          'Review scheduling and reminders',
          'Automated pack preparation',
          'Action tracking to completion',
          'Evidence capture and reporting',
        ],
      },
      {
        name: 'CRM and Operating Model Transformation',
        summary: 'Data structure, process design, workflow configuration, integrations and adoption support.',
        includes: [
          'Data structure and cleansing',
          'Process and pipeline redesign',
          'Workflow configuration',
          'Integrations and adoption support',
        ],
      },
    ],
    outcomes: [
      'More adviser and paraplanner capacity returned to client and planning work',
      'Fewer dropped handovers and inconsistent process steps',
      'Less duplicate entry across CRM, back-office and document systems',
      'Faster visibility of cases requiring intervention',
      'A reliable operational trail that management can inspect',
      'Improved scalability without adding administration at the same rate as client growth',
    ],
    relatedSolutions: [
      { label: 'Client onboarding', href: '/solutions/client-onboarding' },
      { label: 'Annual review automation', href: '/solutions/annual-review-automation' },
      { label: 'CRM modernisation', href: '/solutions/crm-modernisation' },
      { label: 'Client and adviser portals', href: '/solutions/client-adviser-portals' },
    ],
    faqs: [
      {
        question: 'Do you replace our existing CRM?',
        answer:
          'Usually not. We more often restructure, configure and integrate the CRM you already have so it becomes dependable, and only recommend replacement where the current system genuinely cannot support the firm.',
      },
      {
        question: 'Can you integrate with our current back-office platform?',
        answer:
          'Yes. We connect the tasks, data and handovers across CRM, back-office platforms, documents, email and calendars so information is captured once and reused.',
      },
      {
        question: 'Do you work with our compliance consultant?',
        answer:
          'Yes. We design workflows around your existing compliance arrangements and involve your consultant where oversight and evidence requirements apply.',
      },
      {
        question: 'Can one workflow be improved before a wider programme?',
        answer:
          'Yes. Many firms begin with an Operations Automation Sprint on a single expensive workflow before committing to broader transformation.',
      },
      {
        question: 'Where is client data processed?',
        answer:
          'We design within your existing systems and data-processing arrangements, and agree data handling and residency with you before any build begins.',
      },
      {
        question: 'Do you provide ongoing support?',
        answer:
          'Yes. Engagements can be handed over to your team or supported on an ongoing basis, including through our Managed Technology service.',
      },
    ],
    cta: {
      title: 'Reclaim capacity across your operating model',
      description:
        'We will identify the highest-value operational fixes and sequence them into a practical roadmap.',
      button: 'Discuss the friction holding your firm back',
      heroButton: 'Review an operational workflow',
    },
    seo: {
      title: 'Adviser Operations & Workflow Automation | Intelliwave',
      description:
        'Redesign the workflows, integrations and management information behind onboarding, annual reviews and client service to return time to advisers and paraplanners.',
      keywords:
        'adviser operations, paraplanning automation, wealth management workflow, financial planning back office, onboarding automation',
    },
  },
  {
    slug: 'responsible-ai',
    kind: 'Service',
    icon: ShieldCheck,
    eyebrow: 'Capability',
    title: 'Responsible AI',
    intro:
      'Adopt AI without losing control. We help UK wealth firms put practical, governed AI to work inside the systems, obligations and oversight they already operate under.',
    pointOfView:
      'AI can remove enormous manual effort, but in a regulated, relationship-led business it needs judgement, oversight and evidence. We design AI into existing workflows with human review, traceability and clear boundaries.',
    overview:
      'The risk in AI adoption is rarely the model itself. It is unmanaged use: tools adopted informally, decisions no one can reconstruct and outputs that reach clients without review or accountability.',
    stuck: [
      'Staff already use consumer AI tools with no policy or oversight.',
      'Nobody can explain how an AI-assisted output was produced.',
      'Compliance cannot sign off because controls are undefined.',
      'Promising pilots stall because risk and ownership are unclear.',
    ],
    capabilities: [
      {
        title: 'Use-case assessment',
        description:
          'A grounded view of where AI creates real value and where it simply adds risk to a regulated firm.',
      },
      {
        title: 'Human-in-the-loop design',
        description:
          'AI that drafts, summarises and supports decisions while people retain review and accountability.',
      },
      {
        title: 'Governance and policy',
        description:
          'Usage boundaries, approval steps and oversight appropriate to an authorised wealth business.',
      },
      {
        title: 'Traceability and logging',
        description:
          'Controls and records so AI-assisted decisions can be reconstructed rather than inferred.',
      },
      {
        title: 'Workflow integration',
        description:
          'AI embedded into existing tools and processes rather than bolted on as a separate system.',
      },
      {
        title: 'Enablement and adoption',
        description:
          'Guidance and training so AI is used well, consistently and within agreed boundaries.',
      },
    ],
    diagram: {
      kind: 'governance',
      eyebrow: 'How we keep AI accountable',
      title: 'Every AI-assisted output passes through people and controls.',
      description:
        'AI accelerates the work; accountability, oversight and evidence stay firmly with the firm.',
      layers: [
        { label: 'Approved use case', caption: 'A defined task with clear value and manageable risk.' },
        { label: 'AI assistance', caption: 'Drafting, summarising and analysis to save time.' },
        { label: 'Human review', caption: 'A person checks, edits and approves before anything is used.' },
        { label: 'Controls and logging', caption: 'Boundaries, prompts and outputs recorded for evidence.' },
        { label: 'Oversight', caption: 'Governance and reporting the firm can inspect and defend.' },
      ],
    },
    engagements: [
      {
        name: 'AI Readiness Assessment',
        summary: 'A grounded view of where AI can help, where it should not, and what controls are needed.',
        includes: [
          'Current-use and shadow-AI review',
          'Prioritised use-case shortlist',
          'Risk and control mapping',
          'Recommended policy outline',
        ],
      },
      {
        name: 'Governed AI Pilot',
        summary: 'A single high-value use case delivered with human review and full traceability.',
        includes: [
          'Workflow and prompt design',
          'Human-in-the-loop review steps',
          'Logging and evidence capture',
          'Team enablement and measurement',
        ],
      },
      {
        name: 'AI Governance Framework',
        summary: 'Policy, oversight and controls to scale AI use safely across the firm.',
        includes: [
          'Usage policy and boundaries',
          'Approval and oversight model',
          'Logging and audit approach',
          'Rollout and training plan',
        ],
      },
    ],
    outcomes: [
      'Efficiency gains from AI without ungoverned exposure',
      'Confidence that oversight and accountability remain with people',
      'An audit trail that stands up to internal and regulatory scrutiny',
      'A sanctioned path that replaces informal, invisible AI use',
      'Adoption that sticks because staff and compliance both trust it',
    ],
    complianceNote:
      'Intelliwave designs the controls, records and human-review steps around AI use. Accountability for regulated decisions and outputs remains with the authorised firm and its compliance professionals.',
    relatedSolutions: [
      { label: 'Responsible AI adoption', href: '/solutions/responsible-ai-adoption' },
      { label: 'Annual review automation', href: '/solutions/annual-review-automation' },
      { label: 'Consumer Duty management information', href: '/solutions/consumer-duty-management-information' },
      { label: 'Financial promotion workflows', href: '/solutions/financial-promotion-workflows' },
    ],
    faqs: [
      {
        question: 'Will AI make decisions about our clients?',
        answer:
          'No. We design AI to assist people — drafting, summarising and analysing — while a person reviews and approves before anything reaches a client or a file.',
      },
      {
        question: 'How do you keep AI use auditable?',
        answer:
          'We build logging and evidence capture into each workflow so AI-assisted outputs can be reconstructed, not inferred, and reviewed later if required.',
      },
      {
        question: 'Can you work within our existing compliance framework?',
        answer:
          'Yes. We design policy, approval and oversight to fit your existing arrangements and involve your compliance professionals in defining boundaries.',
      },
      {
        question: 'Can we start with a single use case?',
        answer:
          'Yes. A Governed AI Pilot proves value and controls on one workflow before any wider rollout.',
      },
      {
        question: 'Where is data processed?',
        answer:
          'We agree data handling, models and residency with you up front, and design within arrangements your firm is comfortable defending.',
      },
    ],
    cta: {
      title: 'Introduce AI you can stand behind',
      description:
        'We will help you identify safe, high-value AI opportunities and the controls they require.',
      button: 'Discuss the friction holding your firm back',
      heroButton: 'Review a responsible AI use case',
    },
    seo: {
      title: 'Responsible AI for Wealth Management | Intelliwave',
      description:
        'Practical, governed AI adoption for wealth firms — human oversight, traceability, policy and controls designed into existing workflows.',
      keywords:
        'responsible AI, AI governance financial services, AI for wealth management, human in the loop AI, AI policy advisers',
    },
  },
  {
    slug: 'data-consumer-duty',
    kind: 'Service',
    icon: Database,
    eyebrow: 'Capability',
    title: 'Data & Consumer Duty',
    intro:
      'Make Consumer Duty a data capability, not an annual scramble. We connect the information UK wealth firms already hold into monitoring and board-ready evidence they can rely on.',
    pointOfView:
      'Consumer Duty asks firms to demonstrate good outcomes continuously, but the data usually sits fragmented across CRM, planning tools, portals and spreadsheets. We consolidate and structure it so reporting becomes a repeatable output, not a manual project.',
    overview:
      'Consumer Duty is a reporting problem only on the surface. Underneath, it is a data problem: outcomes cannot be evidenced when the underlying information is scattered, inconsistent and assembled by hand each quarter.',
    stuck: [
      'Outcome data lives in several disconnected systems.',
      'Each reporting cycle is rebuilt manually from spreadsheets.',
      'Numbers differ depending on who produced them.',
      'Evidence is hard to trace back to its source.',
    ],
    capabilities: [
      {
        title: 'Data landscape mapping',
        description:
          'Establish where outcome data lives, who owns it and how reliable it is across the firm.',
      },
      {
        title: 'Data consolidation',
        description:
          'Bring CRM, planning, platform and portal data into a joined-up, structured view.',
      },
      {
        title: 'Outcome monitoring',
        description:
          'Ongoing indicators across price and value, understanding and support.',
      },
      {
        title: 'Board-ready reporting',
        description:
          'Evidence packs and dashboards that assemble themselves from live data on demand.',
      },
      {
        title: 'Data quality and governance',
        description:
          'Ownership, definitions and checks so the numbers stay consistent between cycles.',
      },
      {
        title: 'Traceable evidence',
        description:
          'A clear line from each headline metric back to the underlying records.',
      },
    ],
    diagram: {
      kind: 'dashboard',
      eyebrow: 'Consumer Duty management information',
      title: 'Outcome evidence, drawn from live data.',
      description:
        'A single, traceable view of client outcomes that refreshes from source rather than from spreadsheets.',
      metrics: [
        { label: 'Reviews on schedule', value: '96%', caption: 'Ongoing support outcome' },
        { label: 'Fee-to-value coverage', value: '100%', caption: 'Price and value outcome' },
        { label: 'Vulnerable-client flags', value: 'Live', caption: 'Consumer understanding' },
        { label: 'Evidence pack', value: 'On demand', caption: 'Board-ready in minutes' },
      ],
    },
    engagements: [
      {
        name: 'Data Landscape Diagnostic',
        summary: 'A clear map of where outcome data lives and the shortest route to reliable reporting.',
        includes: [
          'System and data-source inventory',
          'Data quality assessment',
          'Outcome metric definitions',
          'Target reporting design',
        ],
      },
      {
        name: 'Consumer Duty MI Build',
        summary: 'A reporting layer that turns live data into board-ready outcome evidence.',
        includes: [
          'Data consolidation',
          'Outcome dashboards',
          'Board evidence packs',
          'Traceability to source',
        ],
      },
      {
        name: 'Outcome Monitoring Programme',
        summary: 'Ongoing monitoring, refinement and governance of Consumer Duty data.',
        includes: [
          'Continuous outcome indicators',
          'Data quality checks',
          'Definition governance',
          'Periodic review and refinement',
        ],
      },
    ],
    outcomes: [
      'Consumer Duty evidence produced continuously, not retrospectively',
      'A single trusted view of client outcomes across the firm',
      'Less manual effort and lower key-person risk at reporting time',
      'Consistent numbers between reporting cycles',
      'Evidence that stands up to internal and regulatory challenge',
    ],
    complianceNote:
      'Intelliwave builds the data, monitoring and reporting capability. Interpretation of outcomes and regulatory judgement remain the responsibility of the authorised firm and its compliance professionals.',
    relatedSolutions: [
      { label: 'Consumer Duty management information', href: '/solutions/consumer-duty-management-information' },
      { label: 'Annual review automation', href: '/solutions/annual-review-automation' },
      { label: 'CRM modernisation', href: '/solutions/crm-modernisation' },
      { label: 'Responsible AI adoption', href: '/solutions/responsible-ai-adoption' },
    ],
    faqs: [
      {
        question: 'Do we need to replace our existing systems?',
        answer:
          'No. We consolidate and structure data from the CRM, planning and platform tools you already use rather than replacing them.',
      },
      {
        question: 'Can you produce board-ready evidence packs?',
        answer:
          'Yes. We build dashboards and packs that assemble from live data on demand, with each metric traceable back to its source.',
      },
      {
        question: 'Do you interpret the regulation for us?',
        answer:
          'We build the data and reporting capability. Interpretation and regulatory judgement remain with your firm and its compliance professionals.',
      },
      {
        question: 'How do you keep the numbers consistent?',
        answer:
          'We define metrics, assign ownership and add data-quality checks so figures stay consistent between reporting cycles.',
      },
      {
        question: 'How long does an initial build take?',
        answer:
          'A diagnostic is typically a few weeks; an initial MI build follows once data sources and definitions are agreed.',
      },
    ],
    cta: {
      title: 'Turn scattered data into dependable evidence',
      description:
        'We will assess your data landscape and design the shortest route to reliable Consumer Duty reporting.',
      button: 'Discuss the friction holding your firm back',
      heroButton: 'Review your Consumer Duty data',
    },
    seo: {
      title: 'Data & Consumer Duty Reporting | Intelliwave',
      description:
        'Consolidate fragmented data into continuous Consumer Duty monitoring and board-ready outcome reporting for UK wealth firms.',
      keywords:
        'Consumer Duty data, outcome monitoring, wealth management data consolidation, FCA reporting evidence, management information',
    },
  },
  {
    slug: 'client-experience-product-engineering',
    kind: 'Service',
    icon: Layers3,
    eyebrow: 'Capability',
    title: 'Client Experience & Product Engineering',
    intro:
      'Design and build the digital experiences your clients and advisers rely on. Premium interfaces and dependable software, engineered to a professional standard and connected to your existing systems.',
    pointOfView:
      'The quality of your software shapes how the firm is perceived and how efficiently it runs. We combine product thinking with senior engineering to build experiences that feel considered, perform reliably and integrate cleanly.',
    overview:
      'From client portals and onboarding journeys to internal adviser tools, digital experience is not decoration. It determines how clients perceive the relationship and how much effort staff spend on work that software should handle.',
    stuck: [
      'Client-facing tools feel dated next to the quality of the advice.',
      'Off-the-shelf products almost fit, but never quite.',
      'New tools create yet another disconnected system to maintain.',
      'Good ideas stall for want of dependable engineering.',
    ],
    capabilities: [
      {
        title: 'Product discovery',
        description:
          'Understand the real client and adviser behaviour a tool needs to support before anything is built.',
      },
      {
        title: 'Experience and interface design',
        description:
          'Journeys and interfaces that feel premium, accessible and appropriate to a wealth relationship.',
      },
      {
        title: 'Client portals',
        description:
          'Secure spaces for documents, updates and communication between meetings.',
      },
      {
        title: 'Adviser and internal tools',
        description:
          'Purpose-built tools that reduce effort and bring the right information into one view.',
      },
      {
        title: 'Senior engineering',
        description:
          'Robust, secure, maintainable builds delivered by experienced engineers.',
      },
      {
        title: 'Integration by default',
        description:
          'New experiences that connect to your existing systems rather than fragmenting them.',
      },
    ],
    diagram: {
      kind: 'portal',
      eyebrow: 'A connected client journey',
      title: 'One considered experience, from invite to review.',
      description:
        'We design each step to feel premium for the client while staying connected to the firm’s core systems.',
      steps: [
        { label: 'Invite', caption: 'A branded, secure welcome to the relationship.' },
        { label: 'Onboard', caption: 'Information captured once, cleanly and clearly.' },
        { label: 'Access', caption: 'Documents, updates and messaging in one place.' },
        { label: 'Engage', caption: 'Prompts and communication between meetings.' },
        { label: 'Review', caption: 'A smooth path into each annual review.' },
      ],
    },
    engagements: [
      {
        name: 'Experience Design Sprint',
        summary: 'A focused engagement to shape and prototype a client or adviser experience.',
        includes: [
          'Discovery and journey mapping',
          'Interface and interaction design',
          'Interactive prototype',
          'Delivery-ready specification',
        ],
      },
      {
        name: 'Client Portal Build',
        summary: 'A secure, premium portal for documents, updates and communication.',
        includes: [
          'Secure client access',
          'Document and messaging features',
          'Core system integration',
          'Accessibility and testing',
        ],
      },
      {
        name: 'Custom Adviser Tooling',
        summary: 'Purpose-built internal tools that reduce effort and consolidate information.',
        includes: [
          'Tool discovery and design',
          'Senior engineering build',
          'Integration with existing systems',
          'Rollout and support',
        ],
      },
    ],
    outcomes: [
      'Digital experiences that reflect the quality of your advice',
      'Software that is dependable, secure and built to last',
      'Tools that reduce effort for clients and staff alike',
      'New experiences that connect to, rather than fragment, your stack',
      'A partner who can design and engineer, not just one or the other',
    ],
    relatedSolutions: [
      { label: 'Client and adviser portals', href: '/solutions/client-adviser-portals' },
      { label: 'Client onboarding', href: '/solutions/client-onboarding' },
      { label: 'CRM modernisation', href: '/solutions/crm-modernisation' },
      { label: 'Digital client acquisition', href: '/solutions/digital-client-acquisition' },
    ],
    faqs: [
      {
        question: 'Do you design as well as build?',
        answer:
          'Yes. We combine product design and senior engineering in one team, so experiences are both considered and dependable.',
      },
      {
        question: 'Will new tools integrate with our existing systems?',
        answer:
          'Integration is a default, not an afterthought. We connect new experiences to your CRM, back-office and data so information stays consistent.',
      },
      {
        question: 'Can you work from an existing idea or brief?',
        answer:
          'Yes. We can start from a rough concept, an existing product that no longer fits, or a blank page, and scope the right approach.',
      },
      {
        question: 'Do you handle accessibility and security?',
        answer:
          'Yes. Accessibility and security are built into design and engineering rather than added at the end.',
      },
      {
        question: 'Do you support the product after launch?',
        answer:
          'Yes. Builds can be handed to your team or supported on an ongoing basis through our Managed Technology service.',
      },
    ],
    cta: {
      title: 'Build experiences worthy of your clients',
      description:
        'Tell us what you want to create and we will scope a design and engineering approach that fits.',
      button: 'Discuss the friction holding your firm back',
      heroButton: 'Review a client experience idea',
    },
    seo: {
      title: 'Client Experience & Product Engineering | Intelliwave',
      description:
        'Product design and senior engineering for wealth firms — client portals, onboarding journeys and adviser tools built to a premium standard and integrated by default.',
      keywords:
        'wealth management product engineering, client portal development, financial services UX, custom software wealth, adviser tools',
    },
  },
  {
    slug: 'managed-technology',
    kind: 'Service',
    icon: ServerCog,
    eyebrow: 'Capability',
    title: 'Managed Technology',
    intro:
      'A dependable technology partner without the overhead of building an internal team. We run, maintain and steadily improve the systems that keep your firm moving.',
    pointOfView:
      'Once systems are in place they need care: monitoring, security, updates and steady improvement. We provide ongoing ownership of your technology estate at a scale that suits a specialist wealth business.',
    overview:
      'Technology rarely fails all at once. It drifts: patches slip, integrations break quietly, small issues accumulate and improvement stops because no one owns it. Managed Technology gives the firm a single accountable partner for the health of the estate.',
    stuck: [
      'No one clearly owns the health of the technology estate.',
      'Issues are handled reactively, once they have already caused disruption.',
      'Security and updates depend on whoever happens to notice.',
      'Systems stop improving after the initial project ends.',
    ],
    capabilities: [
      {
        title: 'Ongoing ownership',
        description:
          'A single accountable partner for the health of your technology estate.',
      },
      {
        title: 'Monitoring and support',
        description:
          'Proactive monitoring and responsive support rather than reactive firefighting.',
      },
      {
        title: 'Security and maintenance',
        description:
          'Patching, safeguards and routine maintenance kept current and evidenced.',
      },
      {
        title: 'Integration care',
        description:
          'The connections between systems watched and repaired before they cause disruption.',
      },
      {
        title: 'Continuous improvement',
        description:
          'A steady cadence of enhancements aligned to your priorities.',
      },
      {
        title: 'Roadmap and reporting',
        description:
          'A quarterly operating roadmap and reporting so leadership can see what is happening and why.',
      },
    ],
    diagram: {
      kind: 'roadmap',
      eyebrow: 'A quarterly operating rhythm',
      title: 'Steady, accountable ownership over time.',
      description:
        'Rather than reactive fixes, Managed Technology runs to a predictable rhythm of care and improvement.',
      phases: [
        { label: 'Q1', focus: 'Stabilise — monitoring, security and known issues resolved.' },
        { label: 'Q2', focus: 'Optimise — integrations hardened and routine friction removed.' },
        { label: 'Q3', focus: 'Enhance — prioritised improvements delivered to plan.' },
        { label: 'Q4', focus: 'Plan — review outcomes and set the roadmap for the year ahead.' },
      ],
    },
    engagements: [
      {
        name: 'Technology Estate Review',
        summary: 'A clear assessment of the current estate, its risks and its opportunities.',
        includes: [
          'System and integration inventory',
          'Security and maintenance review',
          'Risk and improvement backlog',
          'Recommended support model',
        ],
      },
      {
        name: 'Managed Technology Partnership',
        summary: 'Ongoing ownership, monitoring, security and support for the estate.',
        includes: [
          'Proactive monitoring',
          'Security and patching',
          'Responsive support',
          'Quarterly reporting',
        ],
      },
      {
        name: 'Continuous Improvement Retainer',
        summary: 'A steady cadence of prioritised enhancements against a quarterly roadmap.',
        includes: [
          'Prioritised improvement backlog',
          'Quarterly delivery cadence',
          'Integration and reliability work',
          'Roadmap and reporting',
        ],
      },
    ],
    outcomes: [
      'Reliable systems without the cost of a full internal team',
      'Reduced operational and security risk',
      'Technology that keeps improving instead of drifting',
      'A single accountable partner for the estate',
      'Clear visibility for leadership through regular reporting',
    ],
    relatedSolutions: [
      { label: 'CRM modernisation', href: '/solutions/crm-modernisation' },
      { label: 'Client and adviser portals', href: '/solutions/client-adviser-portals' },
      { label: 'Consumer Duty management information', href: '/solutions/consumer-duty-management-information' },
      { label: 'Responsible AI adoption', href: '/solutions/responsible-ai-adoption' },
    ],
    faqs: [
      {
        question: 'Do we need to move everything to you at once?',
        answer:
          'No. We usually start with an estate review, then take on ownership of the systems where accountable care adds the most value.',
      },
      {
        question: 'Can you support systems you did not build?',
        answer:
          'Yes. We take on existing estates as well as work we have delivered, beginning with a review to understand what is in place.',
      },
      {
        question: 'How is improvement handled, not just maintenance?',
        answer:
          'We run to a quarterly roadmap that balances stability with a steady cadence of prioritised improvements.',
      },
      {
        question: 'How do you keep us informed?',
        answer:
          'Through regular reporting and a quarterly operating roadmap, so leadership can see what has changed and what is planned.',
      },
      {
        question: 'Is this a fixed contract?',
        answer:
          'We scope the support model to fit the firm and agree terms up front rather than imposing a one-size arrangement.',
      },
    ],
    cta: {
      title: 'Put your technology in dependable hands',
      description:
        'Let us review your current estate and show you what steady, accountable ownership looks like.',
      button: 'Discuss the friction holding your firm back',
      heroButton: 'Review your technology estate',
    },
    seo: {
      title: 'Managed Technology for Wealth Firms | Intelliwave',
      description:
        'Ongoing ownership, security, maintenance and continuous improvement of your technology estate — a dependable partner for specialist UK wealth firms.',
      keywords:
        'managed technology services, IT for wealth management, application support, ongoing software maintenance, technology partner',
    },
  },
];

// Solutions describe what the client needs fixed.
const specialistSolutions: CatalogEntry[] = [
  {
    slug: 'client-onboarding',
    kind: 'Solution',
    icon: UserPlus,
    eyebrow: 'Solution',
    title: 'Client onboarding',
    intro:
      'Replace slow, paper-heavy onboarding with a guided digital journey that feels premium and moves quickly.',
    pointOfView:
      'First impressions matter, yet onboarding is often where new clients meet the most friction: repeated forms, manual identity checks and disconnected handovers.',
    overview:
      'First impressions matter, yet onboarding is often where new clients meet the most friction: repeated forms, manual identity checks and disconnected handovers. We design an onboarding journey that captures information once, verifies it cleanly and routes work automatically, so clients feel looked after from day one and your team avoids re-keying.',
    capabilities: [
      {
        title: 'Guided digital journey',
        description:
          'A clear, branded experience that collects the right information without overwhelming clients.',
      },
      {
        title: 'Automated checks and routing',
        description:
          'Identity, suitability and compliance steps handled and handed off automatically.',
      },
      {
        title: 'Single source of truth',
        description:
          'Data captured once and pushed to the systems that need it.',
      },
    ],
    outcomes: [
      'Faster time from agreement to onboarded client',
      'A premium first impression that reflects your advice',
      'Less manual data entry and fewer compliance gaps',
    ],
    cta: {
      title: 'Fix the first experience clients have with you',
      description:
        'We will map your current onboarding and design a faster, cleaner journey.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'Client Onboarding Automation | Intelliwave',
      description:
        'Replace slow, paper-heavy onboarding with a guided digital journey, automated checks and a single source of truth for wealth firms.',
      keywords:
        'client onboarding wealth management, digital onboarding financial services, automated KYC, adviser onboarding journey',
    },
  },
  {
    slug: 'annual-review-automation',
    kind: 'Solution',
    icon: Repeat,
    eyebrow: 'Solution',
    title: 'Annual review automation',
    intro:
      'Take the manual grind out of annual reviews. Assemble packs, evidence and follow-ups automatically so nothing slips.',
    pointOfView:
      'Annual reviews are central to good client outcomes and to Consumer Duty, but preparing them consumes huge amounts of paraplanner and adviser time.',
    overview:
      'Annual reviews are central to good client outcomes and to Consumer Duty, but preparing them consumes huge amounts of paraplanner and adviser time. We connect your data and workflows so review packs assemble themselves, actions are tracked to completion and evidence of the review is captured as a matter of course.',
    capabilities: [
      {
        title: 'Automated pack assembly',
        description:
          'Review documents populated from live client data instead of by hand.',
      },
      {
        title: 'Scheduling and reminders',
        description:
          'Reviews triggered, tracked and chased so due dates are never missed.',
      },
      {
        title: 'Captured evidence',
        description:
          'A complete, reconstructable record that the review took place and what followed.',
      },
    ],
    outcomes: [
      'Significant reduction in review preparation time',
      'Confidence that every client review is on schedule',
      'Ready-made evidence for Consumer Duty and file checks',
    ],
    cta: {
      title: 'Make annual reviews effortless and evidenced',
      description:
        'We will show you how much review effort can be automated across your client bank.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'Annual Review Automation | Intelliwave',
      description:
        'Automate annual review pack assembly, scheduling and evidence capture to save adviser time and support Consumer Duty.',
      keywords:
        'annual review automation, suitability review, wealth management review process, Consumer Duty reviews',
    },
  },
  {
    slug: 'crm-modernisation',
    kind: 'Solution',
    icon: Database,
    eyebrow: 'Solution',
    title: 'CRM modernisation',
    intro:
      'Make your CRM the reliable heart of the firm again, with clean data, sensible workflows and the integrations you actually need.',
    pointOfView:
      'A CRM that everyone distrusts quietly becomes a collection of spreadsheets.',
    overview:
      'A CRM that everyone distrusts quietly becomes a collection of spreadsheets. We clean and restructure your data, streamline the workflows around it and connect the CRM to the tools your team relies on, so it becomes the single dependable source of truth rather than another system people work around.',
    capabilities: [
      {
        title: 'Data cleansing and structure',
        description:
          'Duplicate-free, well-organised records the whole firm can trust.',
      },
      {
        title: 'Workflow configuration',
        description:
          'Sensible, adopted processes rather than unused features.',
      },
      {
        title: 'Integration with your stack',
        description:
          'Connections to planning tools, portals and platforms that end the re-keying.',
      },
    ],
    outcomes: [
      'A CRM the team trusts and actually uses',
      'One reliable view of every client relationship',
      'Less duplicate entry across disconnected systems',
    ],
    cta: {
      title: 'Turn your CRM back into an asset',
      description:
        'We will assess your current setup and design a pragmatic modernisation plan.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'CRM Modernisation for Wealth Firms | Intelliwave',
      description:
        'Clean data, sensible workflows and the right integrations to make your CRM the dependable single source of truth again.',
      keywords:
        'CRM modernisation, wealth management CRM, financial adviser CRM integration, CRM data cleansing',
    },
  },
  {
    slug: 'consumer-duty-management-information',
    kind: 'Solution',
    icon: BarChart3,
    eyebrow: 'Solution',
    title: 'Consumer Duty management information',
    intro:
      'Produce the MI Consumer Duty demands on demand, drawn from live data rather than assembled by hand each quarter.',
    pointOfView:
      'Boards need timely, credible management information to evidence good client outcomes, but stitching it together manually is slow, inconsistent and hard to defend.',
    overview:
      'Boards need timely, credible management information to evidence good client outcomes. When that MI is stitched together manually from multiple systems it is slow, inconsistent and hard to defend. We build a reporting layer that pulls from your live data so Consumer Duty MI is accurate, repeatable and available whenever it is needed.',
    capabilities: [
      {
        title: 'Outcome metrics',
        description:
          'Indicators across price and value, understanding and support, in one place.',
      },
      {
        title: 'Automated dashboards',
        description:
          'Board-ready views that refresh from source rather than from spreadsheets.',
      },
      {
        title: 'Defensible evidence',
        description:
          'A clear, traceable link from headline metric back to underlying data.',
      },
    ],
    outcomes: [
      'Consumer Duty MI produced in minutes, not weeks',
      'Consistent, trusted numbers across reporting cycles',
      'Evidence that stands up to challenge',
    ],
    cta: {
      title: 'Get Consumer Duty MI you can trust',
      description:
        'We will design a reporting layer that turns your live data into board-ready MI.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'Consumer Duty Management Information | Intelliwave',
      description:
        'Automated, board-ready Consumer Duty MI drawn from live data — accurate, repeatable and defensible outcome reporting.',
      keywords:
        'Consumer Duty MI, management information reporting, FCA outcome metrics, board reporting wealth management',
    },
  },
  {
    slug: 'responsible-ai-adoption',
    kind: 'Solution',
    icon: Bot,
    eyebrow: 'Solution',
    title: 'Responsible AI adoption',
    intro:
      'Move from AI curiosity to controlled, valuable use, with the guardrails a regulated firm needs.',
    pointOfView:
      'Many firms want to use AI but are unsure where to start safely.',
    overview:
      'Many firms want to use AI but are unsure where to start safely. We help you identify concrete, low-risk use cases, put the right governance and oversight in place, and roll AI into daily work in a way your team trusts and your compliance function can sign off.',
    capabilities: [
      {
        title: 'Opportunity shortlist',
        description:
          'A prioritised set of practical use cases with clear value and manageable risk.',
      },
      {
        title: 'Guardrails and policy',
        description:
          'Usage boundaries, oversight and logging appropriate to a regulated firm.',
      },
      {
        title: 'Team enablement',
        description:
          'Adoption support so AI is used well rather than informally and invisibly.',
      },
    ],
    outcomes: [
      'A safe, sanctioned path to real AI productivity',
      'Compliance comfort through governance and oversight',
      'Adoption that sticks because the team trusts it',
    ],
    cta: {
      title: 'Adopt AI on your terms',
      description:
        'We will help you find the safe, high-value first steps and the controls around them.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'Responsible AI Adoption | Intelliwave',
      description:
        'A controlled path from AI curiosity to valuable use, with governance, oversight and enablement designed for regulated wealth firms.',
      keywords:
        'AI adoption financial services, responsible AI rollout, AI governance wealth management, safe AI use cases',
    },
  },
  {
    slug: 'digital-client-acquisition',
    kind: 'Solution',
    icon: Megaphone,
    eyebrow: 'Solution',
    title: 'Digital client acquisition',
    intro:
      'Build a repeatable digital channel for attracting the right clients, alongside the referrals you already rely on.',
    pointOfView:
      'Referrals are valuable but hard to scale.',
    overview:
      'Referrals are valuable but hard to scale. We help you create a digital acquisition channel that reaches suitable prospects, presents your proposition credibly and converts interest into qualified conversations, with measurement throughout so you know what works.',
    capabilities: [
      {
        title: 'Targeted reach',
        description:
          'Getting your proposition in front of the clients you actually want.',
      },
      {
        title: 'Credible conversion',
        description:
          'Journeys and content that build trust and prompt the right next step.',
      },
      {
        title: 'Measured performance',
        description:
          'Clear reporting on cost, quality and source of new enquiries.',
      },
    ],
    outcomes: [
      'A pipeline that no longer depends solely on referral',
      'Higher-quality prospects aligned to your proposition',
      'Clarity on what your acquisition activity actually returns',
    ],
    cta: {
      title: 'Add a dependable acquisition channel',
      description:
        'We will design a measured digital acquisition approach suited to your firm.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'Digital Client Acquisition | Intelliwave',
      description:
        'A repeatable, measured digital channel for attracting and converting suitable clients alongside your existing referral network.',
      keywords:
        'digital client acquisition, wealth management lead generation, financial adviser marketing, prospect conversion',
    },
  },
  {
    slug: 'financial-promotion-workflows',
    kind: 'Solution',
    icon: FileCheck2,
    eyebrow: 'Solution',
    title: 'Financial promotion workflows',
    intro:
      'Get promotions reviewed, approved and recorded through a controlled workflow, without the email chains and version confusion.',
    pointOfView:
      'Financial promotions carry real regulatory risk when approval is informal.',
    overview:
      'Financial promotions carry real regulatory risk when approval is informal. We put a clear workflow around creation, review, sign-off and record-keeping, so every promotion follows the right path, the right people approve it, and the evidence is captured automatically.',
    capabilities: [
      {
        title: 'Structured approval',
        description:
          'Defined review and sign-off steps with the right people at each stage.',
      },
      {
        title: 'Version control',
        description:
          'One clear source for what was approved, with no ambiguity.',
      },
      {
        title: 'Automatic audit trail',
        description:
          'A complete record of who approved what, and when.',
      },
    ],
    outcomes: [
      'Reduced regulatory risk on promotional material',
      'No more approvals lost in email threads',
      'An audit trail that is ready before anyone asks',
    ],
    cta: {
      title: 'Bring control to your promotions',
      description:
        'We will design an approval workflow that fits how your firm creates promotions.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'Financial Promotion Workflows | Intelliwave',
      description:
        'Controlled review, approval and record-keeping workflows for financial promotions — reduced risk and an automatic audit trail.',
      keywords:
        'financial promotion approval, compliance workflow, financial promotions rules, approval audit trail',
    },
  },
  {
    slug: 'client-adviser-portals',
    kind: 'Solution',
    icon: MonitorSmartphone,
    eyebrow: 'Solution',
    title: 'Client and adviser portals',
    intro:
      'Give clients and advisers a secure, premium place to see what matters, share documents and stay connected between meetings.',
    pointOfView:
      'A well-built portal deepens relationships and cuts administration.',
    overview:
      'A well-built portal deepens relationships and cuts administration: clients get transparency and secure communication, advisers get a single place to service them. We design and build portals that feel premium, stay secure and connect to your existing systems so information is consistent everywhere.',
    capabilities: [
      {
        title: 'Secure client access',
        description:
          'A trusted space for documents, updates and communication.',
      },
      {
        title: 'Adviser servicing tools',
        description:
          'Everything an adviser needs to serve a client in one connected view.',
      },
      {
        title: 'Connected data',
        description:
          'Portal information kept in step with your core systems.',
      },
    ],
    outcomes: [
      'Stronger client relationships between meetings',
      'Less administrative back-and-forth for staff',
      'A premium, secure experience that reflects your brand',
    ],
    cta: {
      title: 'Create a portal clients value',
      description:
        'Tell us how you want to serve clients and we will scope the right portal.',
      button: 'Discuss your technology roadmap',
    },
    seo: {
      title: 'Client & Adviser Portals | Intelliwave',
      description:
        'Secure, premium client and adviser portals that deepen relationships, cut administration and stay connected to your core systems.',
      keywords:
        'client portal wealth management, adviser portal, secure document sharing, financial services portal development',
    },
  },
];


const managedFaqs: Faq[] = [
  { question: 'What does managed mean?', answer: 'We build and connect the workflow, then look after monitoring, integration maintenance, output reviews and agreed improvements. Your service agreement sets out support hours, response times and responsibilities.' },
  { question: 'How is the service priced?', answer: 'We agree a scoped setup fee followed by a monthly management fee. The proposal separates implementation, management, third-party subscriptions and usage allowances, including how overages are approved. The price depends on workflow complexity and volume.' },
  { question: 'Can you use our existing tools?', answer: 'Where supported integrations or APIs are available, yes. We check access, permissions and practical limitations during discovery before committing to a scope.' },
  { question: 'What happens when AI is unsure or something fails?', answer: 'We define approval rules, exception alerts and a human handover with you. High-impact actions can require approval. AI can make mistakes, so testing and ongoing review are part of the service.' },
];
function managedEntry(slug: string, title: string, icon: LucideIcon, intro: string, capabilities: Capability[], outcomes: string[], kind: 'Service' | 'Solution' = 'Service'): CatalogEntry {
  return {
    slug, title, icon, kind, eyebrow: kind === 'Service' ? 'Managed AI service' : 'Practical AI workflow', intro,
    pointOfView: 'A useful workflow needs someone to keep it working. We take care of the build, connections and ongoing management, with your team in control.',
    overview: intro,
    capabilities, outcomes,
    engagements: kind === 'Service' ? [
      { name: 'Scope and setup', summary: 'An agreed project scope before implementation begins.', includes: ['Workflow mapping and success measures', 'Tool and data-access checks', 'Build, integration and scenario testing', 'Approval rules and team handover'] },
      { name: 'Ongoing management', summary: 'A monthly service with responsibilities agreed up front.', includes: ['Failure monitoring and exception handling', 'Integration maintenance', 'Output-quality reviews', 'Performance reporting and agreed improvements'] },
    ] : undefined,
    faqs: managedFaqs,
    cta: { title: 'Start with one workflow worth improving.', description: 'Tell us how it works today. We will scope a practical first step and explain setup, ongoing management and usage costs.', button: 'Book an AI workflow review' },
    seo: { title: `${title} | Intelliwave Managed AI Services`, description: intro, keywords: `managed AI services UK, ${title.toLowerCase()}, business automation, AI workflow management` },
  };
}
export const services: CatalogEntry[] = [
  managedEntry('enquiry-follow-up', 'Enquiries & Follow-ups', Megaphone,
    'Capture new enquiries, prepare useful replies and keep quote follow-ups moving. We build and manage a workflow around your inbox, website and CRM.', [
      { title: 'Enquiry capture and routing', description: 'Collect contact details and job requirements, then assign the enquiry to the right person.' },
      { title: 'Reply and booking assistance', description: 'Prepare replies using your approved information and offer available booking options where your calendar supports it.' },
      { title: 'Quote follow-ups', description: 'Schedule agreed reminders, track responses and stop the sequence when a customer replies or opts out.' },
    ], ['Less manual chasing', 'A clear owner for each enquiry', 'Visibility of enquiries awaiting a response']),
  managedEntry('admin-automation', 'Admin & Operations', Workflow,
    'Reduce repetitive inbox, document and CRM work with connected AI workflows that we monitor, maintain and improve for your team.', [
      { title: 'Inbox and document handling', description: 'Classify messages and extract key details into a review queue, with exceptions sent to your team.' },
      { title: 'CRM and task updates', description: 'Move approved information between connected tools and create tasks without repeated copy and paste.' },
      { title: 'Reminders and handovers', description: 'Route work, flag overdue actions and keep owners informed as a task moves through the business.' },
    ], ['Fewer repeated data-entry steps', 'Clearer handovers', 'An exception queue your team can act on']),
  managedEntry('ai-assistants', 'AI Assistants & Knowledge', Bot,
    'Give customers and colleagues answers grounded in your approved information. We build the assistant, connect the knowledge and manage it as the content changes.', [
      { title: 'Customer support assistants', description: 'Answer routine questions from your approved service information and pass complex enquiries to a person.' },
      { title: 'Internal knowledge search', description: 'Help staff find relevant policies, procedures and documents with source references where supported.' },
      { title: 'Knowledge maintenance', description: 'Review unanswered questions, refresh agreed content and test responses as the service evolves.' },
    ], ['Routine questions handled consistently', 'Less time searching for information', 'A clear path to human support']),
  managedEntry('systems-integration', 'AI & Systems Integration', Database,
    'Connect AI workflows to the business tools you already use. We handle data mapping, permissions, testing and ongoing maintenance of the agreed connections.', [
      { title: 'Connect existing tools', description: 'Use supported APIs and integrations for your CRM, email, calendars and business systems.' },
      { title: 'Control data movement', description: 'Agree the information each workflow needs and limit access to the appropriate people and systems.' },
      { title: 'Maintain the connections', description: 'Monitor failed transfers, investigate exceptions and adapt agreed integrations when supported interfaces change.' },
    ], ['Less re-keying between tools', 'Visible integration failures', 'A workflow built around your existing process']),
  managedEntry('ai-workflow-review', 'AI Workflow Review', ScanSearch,
    'Find a practical first use for AI in your business. We review a workflow, its tools and data, then propose a scoped build and ongoing service with clear success measures.', [
      { title: 'Map the work', description: 'Understand the steps, volumes, delays and people involved in the process today.' },
      { title: 'Check feasibility', description: 'Review tool access, data quality, approval needs and where AI is likely to help.' },
      { title: 'Agree the first service', description: 'Receive a proposed scope, setup and management costs, usage assumptions and measures for evaluating results.' },
    ], ['A concrete first workflow', 'Costs and responsibilities made clear', 'Success measures agreed before a build']),
  managedEntry('managed-ai', 'Ongoing AI Management', ServerCog,
    'Keep AI useful after launch. We take responsibility for the agreed monitoring, maintenance, quality reviews and improvements, with a named point of contact.', [
      { title: 'Monitoring and support', description: 'Review failures and exception alerts under the support hours and response times in your agreement.' },
      { title: 'Quality and cost reviews', description: 'Track output samples, usage and agreed performance measures to guide improvements.' },
      { title: 'Change management', description: 'Test updates to prompts, content and integrations before making changes to the live workflow.' },
    ], ['A named service owner', 'Regular visibility of results and usage', 'An agreed process for changes and support']),
];
export const solutions: CatalogEntry[] = [
  managedEntry('trades-enquiry-follow-up', 'Enquiry follow-up for trades', Megaphone,
    'For roofers, painters, carpenters and other trade businesses: capture job details from online enquiries, prepare a reply and keep outstanding quotes visible while you are on site.', [
      { title: 'Collect job details', description: 'Capture the type of work, location and contact information needed for a useful first conversation.' },
      { title: 'Prepare the next step', description: 'Draft a response or request missing details, with pricing and commitments left to your team.' },
      { title: 'Follow up agreed quotes', description: 'Send approved reminders and pass replies to the person responsible for the job.' },
    ], ['Enquiries organised in one workflow', 'Less evening administration', 'Outstanding quotes easier to track'], 'Solution'),
  managedEntry('service-business-admin', 'Admin for service businesses', Workflow,
    'Connect enquiries, appointments and follow-up tasks so your team can spend less time moving information between inboxes, calendars and spreadsheets.', [
      { title: 'Route incoming work', description: 'Identify the request and assign it to the appropriate team member.' },
      { title: 'Prepare and update records', description: 'Extract relevant details for review before updating supported business tools.' },
      { title: 'Keep work moving', description: 'Create reminders for outstanding actions and surface exceptions for a person to resolve.' },
    ], ['Fewer manual handovers', 'Less duplicate data entry', 'Clearer task ownership'], 'Solution'),
  managedEntry('team-knowledge', 'Knowledge for growing teams', Bot,
    'Help colleagues find answers in your approved documents and procedures, with a managed knowledge assistant and a clear route for questions it cannot answer.', [
      { title: 'Find the right source', description: 'Search an agreed set of business documents with access appropriate to the user.' },
      { title: 'Answer with context', description: 'Provide relevant source references and avoid guessing when the information is missing.' },
      { title: 'Improve coverage', description: 'Review recurring unanswered questions and update agreed knowledge with your content owners.' },
    ], ['Less time searching', 'More consistent answers', 'Visible gaps in business knowledge'], 'Solution'),
  ...specialistSolutions,
];
// Retain existing links to specialist work without making it the company-wide proposition.
export const servicesBySlug = new Map([...specialistServices, ...services].map((entry) => [entry.slug, entry]));
export const solutionsBySlug = new Map(solutions.map((entry) => [entry.slug, entry]));
