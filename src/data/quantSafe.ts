import { ShieldCheck } from 'lucide-react';
import type { CatalogEntry } from './catalog';

export const quantSafeService: CatalogEntry = {
  slug: 'quantum-readiness',
  kind: 'Service',
  icon: ShieldCheck,
  eyebrow: 'Specialist service · Quant Safe by Intelliwave',
  title: 'Post-Quantum Readiness',
  intro:
    'Understand where your firm depends on cryptography, what your suppliers can evidence and which actions deserve attention. Quant Safe brings a scoped assessment, human review and a practical transition roadmap to wealth-management technology.',
  pointOfView:
    'A useful transition starts with knowing what you have. Connect systems, supplier evidence and technical observations to decisions your firm can explain and act on.',
  overview:
    'Client portals, document vaults, reporting platforms and email archives can depend on different suppliers and security arrangements. We review the agreed estate, separate observed facts from supplier claims and unresolved questions, then turn the findings into owned actions.',
  stuck: [
    'Nobody has a clear view of the systems and suppliers that depend on cryptography.',
    'Supplier assurances do not explain what is deployed or what remains on the roadmap.',
    'Technical findings arrive without a business priority, owner or next step.',
    'Leadership needs a transition plan that accounts for dependencies and evidence gaps.',
  ],
  capabilities: [
    { title: 'Agreed assessment scope', description: 'Define the systems, business services, data sensitivity and assessment boundaries with your team before evidence collection begins.' },
    { title: 'Cryptographic dependency review', description: 'Map available evidence about connections, authentication, signatures and stored-data protection. Record what is known and what needs further investigation.' },
    { title: 'Supplier readiness review', description: 'Collect supplier statements, supporting documentation and transition plans. Identify follow-up questions and distinguish commitments from verified deployment.' },
    { title: 'Authorised technical observations', description: 'Where agreed and technically supported, review connection observations for specific hosts and client profiles. Keep the scope and limitations attached to each observation.' },
    { title: 'Reviewed findings and actions', description: 'Review findings with your team, record decisions and assign owners. Prioritise using data sensitivity, required secrecy lifetime, migration effort and supplier dependencies.' },
    { title: 'Management report and roadmap', description: 'Receive an evidence-linked assessment, outstanding questions and a phased action plan that supports technology budgeting and supplier conversations.' },
  ],
  diagram: {
    kind: 'roadmap',
    eyebrow: 'From evidence to action',
    title: 'A practical path through the transition.',
    description: 'Each stage leaves a clear record of the scope, evidence and decisions behind the next step.',
    phases: [
      { label: 'Scope', focus: 'Agree systems, data, owners and assessment boundaries.' },
      { label: 'Assess', focus: 'Gather evidence, review dependencies and identify gaps.' },
      { label: 'Prioritise', focus: 'Review findings, ask suppliers and assign actions.' },
      { label: 'Plan', focus: 'Sequence the transition and schedule evidence refreshes.' },
    ],
  },
  engagements: [
    {
      name: 'Readiness Assessment',
      summary: 'A fixed-scope starting point for understanding an agreed set of systems and suppliers.',
      includes: ['Scope and ownership workshop', 'System and supplier evidence review', 'Reviewed findings and evidence gaps', 'Management briefing and prioritised next steps'],
    },
    {
      name: 'Transition Planning',
      summary: 'Turn assessment findings into a practical programme with your technology and security teams.',
      includes: ['Supplier dependencies and follow-up requests', 'Priorities and named action owners', 'Phased roadmap and acceptance criteria', 'Implementation scope agreed separately'],
    },
    {
      name: 'Ongoing Readiness Review',
      summary: 'Keep the agreed assessment current as evidence, systems and supplier plans change.',
      includes: ['Periodic evidence refresh', 'Supplier response and action tracking', 'Review of material system changes', 'Updated management reporting'],
    },
  ],
  deliveryStages: [
    { title: 'Agree the scope', description: 'Confirm the systems, data, evidence sources, permissions and deliverables before work begins.' },
    { title: 'Collect and assess', description: 'Review supplied documentation and agreed observations, recording their provenance and limitations.' },
    { title: 'Review decisions', description: 'Work through findings with the relevant owners and identify where specialist validation is needed.' },
    { title: 'Plan and follow up', description: 'Deliver the report, sequence actions and agree how outstanding evidence and supplier responses will be tracked.' },
  ],
  outcomes: [
    'A documented view of the systems and dependencies within the agreed scope',
    'A clear distinction between observations, supplier statements and missing evidence',
    'Prioritised actions with owners and explicit completion criteria',
    'A practical roadmap for supplier engagement and technology planning',
    'An assessment record that explains the basis and limits of each conclusion',
  ],
  complianceNote:
    'Quant Safe supports scoped readiness assessment and planning. It does not certify quantum safety, establish whole-firm security or provide regulatory sign-off. The workbench is a pilot with specialist validation pending; any implementation or specialist assurance work is scoped separately.',
  faqs: [
    { question: 'Who is this service for?', answer: 'Wealth managers, advice groups and wealth-technology providers that need to understand their cryptographic dependencies. Firms with bespoke portals, integrations or complex supplier estates are a useful starting point. For firms using mainly standard cloud services, a lighter supplier review may be appropriate.' },
    { question: 'Will you replace our encryption or IT provider?', answer: 'The starting engagement is an assessment and plan. We work with your existing technology and security teams; changes to production systems require a separately agreed implementation scope and the appropriate expertise.' },
    { question: 'What do we receive?', answer: 'The agreed deliverables include an assessment scope, system and supplier evidence register, reviewed findings, outstanding evidence requests, prioritised actions and a management report. The proposal confirms the systems covered and the format of each deliverable.' },
    { question: 'Does a successful connection test prove a system is quantum safe?', answer: 'No. A connection observation applies to the specific host, time and client profile tested. It does not establish other client behaviour, certificate and signature readiness, stored-data protection or security across the whole system.' },
    { question: 'Can we see the Quant Safe workbench?', answer: 'Yes. You can explore the pilot workbench using the link above. ChatGPT sign-in is required. Its fictional demonstration uses synthetic systems, suppliers and measurements; it is not a completed customer assessment.' },
    { question: 'How is the engagement priced?', answer: 'We agree a fixed scope and fee after discussing the number of systems, available evidence, supplier dependencies and depth of review. Ongoing reviews are optional and scoped separately.' },
  ],
  cta: {
    title: 'Quant Safe by Intelliwave',
    description: 'Start with a clear view of your firm’s readiness.',
    button: 'Discuss your assessment',
    heroButton: 'Discuss your assessment',
  },
  secondaryCta: { label: 'Explore the pilot workbench', href: 'https://quant-safe-workbench.hamzanaveed.chatgpt.site/' },
  enquiryType: 'Quant Safe readiness assessment',
  seo: {
    title: 'Quant Safe | Post-Quantum Readiness for Wealth Management | Intelliwave',
    description: 'Quant Safe by Intelliwave: scoped post-quantum readiness assessments, supplier evidence review and practical transition planning for wealth-management firms.',
    keywords: 'post quantum readiness, wealth management cryptography, PQC assessment, supplier readiness, Quant Safe, quantum migration planning',
  },
};
