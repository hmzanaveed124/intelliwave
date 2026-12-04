import {
  ArrowRight,
  Check,
  CircuitBoard,
  FileCheck2,
  Layers3,
  LockKeyhole,
  Network,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import { SEO } from '@/components/SEO';
import heroInterior from '@/assets/hero-interior.png';

const capabilities = [
  {
    icon: Layers3,
    number: '01',
    title: 'Digital client experiences',
    description:
      'Premium portals, onboarding journeys and advisor tools that make complex financial relationships feel simple and considered.',
    outcomes: ['Client portals', 'Digital onboarding', 'Advisor workspaces'],
  },
  {
    icon: Workflow,
    number: '02',
    title: 'Workflow and operations automation',
    description:
      'Connected workflows that remove repetitive administration, improve handovers and create a dependable operating trail.',
    outcomes: ['Process automation', 'System orchestration', 'Operational dashboards'],
  },
  {
    icon: CircuitBoard,
    number: '03',
    title: 'AI and systems integration',
    description:
      'Practical AI integrated into the systems your team already uses, with human review, traceability and control designed in.',
    outcomes: ['AI-assisted workflows', 'Data integration', 'Secure internal tools'],
  },
];

const reviewStages = [
  {
    number: '01',
    title: 'Map the operating model',
    description:
      'We trace how client, advisor, compliance and operations work actually moves through the firm.',
  },
  {
    number: '02',
    title: 'Find the friction',
    description:
      'We identify duplicated effort, fragmented data, weak handovers and technology that no longer supports the business.',
  },
  {
    number: '03',
    title: 'Prioritise the roadmap',
    description:
      'You receive a focused sequence of improvements, from immediate workflow fixes to larger platform opportunities.',
  },
];

const principles = [
  {
    icon: ShieldCheck,
    title: 'Regulated by design',
    description:
      'Security, auditability and appropriate human oversight are considered from the first workflow diagram.',
  },
  {
    icon: Network,
    title: 'Integration first',
    description:
      'We improve the value of your existing stack before recommending another disconnected platform.',
  },
  {
    icon: FileCheck2,
    title: 'Built for evidence',
    description:
      'Important actions, decisions and approvals can be reconstructed rather than inferred after the fact.',
  },
  {
    icon: LockKeyhole,
    title: 'Controlled intelligence',
    description:
      'AI supports teams without becoming an opaque replacement for policy, judgement or accountability.',
  },
];

const Index = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Intelliwave',
    url: 'https://www.intelliwave.co',
    description:
      'A specialist technology partner for wealth-management firms, delivering digital client experiences, workflow automation, AI and systems integration.',
    areaServed: {
      '@type': 'Country',
      name: 'United Kingdom',
    },
    serviceType: [
      'Wealth management technology consulting',
      'Digital client experience development',
      'Workflow automation',
      'AI and systems integration',
    ],
  };

  return (
    <>
      <SEO
        title="Intelliwave | Technology for Wealth Management"
        description="Intelliwave helps wealth-management firms modernise client experiences, automate operational workflows and integrate AI securely across their business."
        keywords="wealth management technology, wealthtech consulting, financial services software, wealth management automation, AI for wealth management, client portal development"
        url="/"
        structuredData={structuredData}
      />

      <div className="min-h-screen bg-[#ececea] text-[#20201f]">
        <Navigation />

        <main>
          <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:px-10 lg:pb-24 lg:pt-16">
            <div className="pointer-events-none absolute inset-0 wealth-grid opacity-50" />
            <div className="relative mx-auto max-w-[1600px]">
              <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
                <div>
                  <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-black/60 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Technology for wealth management
                  </div>

                  <h1 className="font-editorial text-[clamp(3rem,6.2vw,7rem)] font-normal leading-[0.88] tracking-[-0.055em] text-[#252524]">
                    Modern wealth management,
                    <span className="block text-primary">engineered.</span>
                  </h1>

                  <p className="mt-9 max-w-xl text-lg leading-8 text-black/58 sm:text-xl">
                    Intelliwave helps wealth-management firms modernise client
                    experiences, automate operational workflows and integrate AI
                    securely across their business.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <ContactForm
                      formspreeId="mjkazjpv"
                      trigger={
                        <Button
                          size="lg"
                          className="h-14 rounded-xl bg-primary px-7 text-base text-white shadow-none hover:bg-primary-hover"
                        >
                          Request a technology review
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      }
                    />
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-14 rounded-xl border-black/15 bg-white/40 px-7 text-base hover:bg-white"
                    >
                      <a href="#services">Explore our services</a>
                    </Button>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[26px] border border-black/10 shadow-[0_28px_90px_rgba(34,29,22,0.11)]">
                  <img
                    src={heroInterior}
                    alt="A refined modern interior representing premium wealth management"
                    className="aspect-[4/3] w-full object-cover sm:aspect-[5/4] lg:aspect-auto lg:min-h-[480px] lg:h-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/[0.03]" />
                </div>
              </div>

              <div className="mt-14 grid gap-5 lg:grid-cols-[1.34fr_1fr] lg:grid-rows-2">
                <div className="overflow-hidden rounded-[26px] border border-black/10 bg-[#d8d0c2] shadow-[0_28px_90px_rgba(34,29,22,0.11)] lg:row-span-2">
                  <div className="flex items-center justify-between border-b border-black/10 bg-white/45 px-5 py-4 backdrop-blur-sm sm:px-7">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
                      <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-black/45">
                      Client operating layer
                    </span>
                  </div>

                  <div className="grid min-h-[520px] grid-cols-1 md:grid-cols-[190px_1fr]">
                    <aside className="hidden border-r border-black/10 bg-[#232321] p-5 text-white md:block">
                      <div className="mb-9 flex items-center gap-2">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/90">
                          <Sparkles className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium">Northfield</span>
                      </div>
                      <div className="space-y-2 text-xs text-white/50">
                        {['Overview', 'Households', 'Workflows', 'Reviews', 'Documents'].map(
                          (item, index) => (
                            <div
                              key={item}
                              className={`rounded-lg px-3 py-2.5 ${
                                index === 0 ? 'bg-white/10 text-white' : ''
                              }`}
                            >
                              {item}
                            </div>
                          )
                        )}
                      </div>
                      <div className="mt-32 rounded-xl border border-white/10 bg-white/5 p-3">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                          Review status
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-xs text-white/75">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6be26b]" />
                          18 on track
                        </div>
                      </div>
                    </aside>

                    <div className="bg-gradient-to-br from-[#f7f5f0] to-[#e6dfd3] p-5 sm:p-8">
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-black/40">
                            Household overview
                          </p>
                          <h2 className="font-editorial mt-2 text-4xl font-normal tracking-[-0.035em]">
                            The Harrison Family
                          </h2>
                          <p className="mt-2 text-sm text-black/45">
                            Review meeting · 18 September
                          </p>
                        </div>
                        <div className="rounded-full border border-black/10 bg-white/70 px-3 py-2 text-xs text-black/55">
                          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#55b955]" />
                          Ready for advisor review
                        </div>
                      </div>

                      <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {[
                          ['Assets reviewed', '£2.84m'],
                          ['Open actions', '06'],
                          ['Evidence captured', '94%'],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="rounded-2xl border border-black/10 bg-white/65 p-4"
                          >
                            <p className="text-[10px] uppercase tracking-[0.16em] text-black/40">
                              {label}
                            </p>
                            <p className="font-editorial mt-3 text-3xl tracking-[-0.03em]">
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-2xl border border-black/10 bg-white/70 p-5">
                        <div className="mb-5 flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Review workflow</p>
                            <p className="mt-1 text-xs text-black/42">
                              One connected trail across advisor, operations and compliance
                            </p>
                          </div>
                          <ScanSearch className="h-5 w-5 text-primary" />
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {[
                            ['Meeting captured', 'Complete'],
                            ['Actions assigned', '6 owners'],
                            ['Supervisory check', 'In review'],
                          ].map(([label, value], index) => (
                            <div key={label} className="relative rounded-xl bg-[#efede8] p-4">
                              <div className="mb-6 flex items-center justify-between">
                                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[10px] font-semibold">
                                  0{index + 1}
                                </span>
                                {index < 2 && <Check className="h-4 w-4 text-[#4fa84f]" />}
                              </div>
                              <p className="text-xs text-black/45">{label}</p>
                              <p className="mt-1 text-sm font-medium">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative min-h-[248px] overflow-hidden rounded-[24px] border border-white/10 bg-[#252523] p-7 text-white shadow-[0_24px_70px_rgba(0,0,0,0.12)]">
                  <div className="absolute inset-0 opacity-50 wealth-architecture" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                        Regulated by design
                      </span>
                      <ShieldCheck className="h-5 w-5 text-primary" />
                    </div>
                    <div className="max-w-md">
                      <p className="font-editorial text-3xl font-normal leading-tight tracking-[-0.03em] sm:text-4xl">
                        Technology that strengthens the operating model, not just the interface.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden rounded-[24px] border border-black/10 bg-[#1d1d1c] p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                        Operational intelligence
                      </p>
                      <p className="font-editorial mt-2 text-4xl tracking-[-0.04em]">
                        42%
                      </p>
                      <p className="mt-1 text-xs text-[#69dd69]">Less manual handoff time</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-white/55">
                      Illustrative
                    </span>
                  </div>
                  <svg
                    className="mt-4 h-20 w-full"
                    viewBox="0 0 500 110"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 87C58 91 84 90 124 73C165 56 192 41 229 43C272 45 296 62 340 67C392 73 429 58 496 18"
                      stroke="#e72b0d"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M4 99H496"
                      stroke="white"
                      strokeOpacity="0.12"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </section>

          <section id="services" className="bg-[#f7f6f3] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
                <div>
                  <p className="section-kicker">What we engineer</p>
                  <h2 className="font-editorial mt-5 max-w-xl text-5xl font-normal leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                    One partner across the wealth technology stack.
                  </h2>
                </div>
                <p className="max-w-2xl text-lg leading-8 text-black/55 lg:justify-self-end">
                  The most valuable work often sits between systems: the point where a client journey, an internal process and a regulatory obligation have to operate as one. That is where Intelliwave focuses.
                </p>
              </div>

              <div className="mt-16 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 lg:grid-cols-3">
                {capabilities.map((capability) => {
                  const Icon = capability.icon;
                  return (
                    <article key={capability.title} className="group bg-[#f7f6f3] p-7 sm:p-9 lg:min-h-[470px]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium tracking-[0.16em] text-black/35">
                          {capability.number}
                        </span>
                        <span className="grid h-12 w-12 place-items-center rounded-full border border-black/10 bg-white transition-transform duration-300 group-hover:-translate-y-1">
                          <Icon className="h-5 w-5 text-primary" />
                        </span>
                      </div>
                      <h3 className="font-editorial mt-16 text-4xl font-normal leading-[1.02] tracking-[-0.035em]">
                        {capability.title}
                      </h3>
                      <p className="mt-6 leading-7 text-black/54">{capability.description}</p>
                      <div className="mt-10 border-t border-black/10 pt-6">
                        {capability.outcomes.map((outcome) => (
                          <div key={outcome} className="flex items-center gap-3 py-2 text-sm text-black/62">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            {outcome}
                          </div>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section aria-labelledby="quant-safe-title" className="bg-[#f7f6f3] px-4 pb-24 sm:px-6 lg:px-10 lg:pb-32">
            <div className="mx-auto grid max-w-[1500px] gap-8 rounded-[26px] border border-black/10 bg-white p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
              <div>
                <p className="section-kicker">Specialist service · Quant Safe by Intelliwave</p>
                <h2 id="quant-safe-title" className="font-editorial mt-5 text-4xl font-normal leading-[1.02] tracking-[-0.035em] sm:text-5xl">
                  A practical path to post-quantum readiness.
                </h2>
                <p className="mt-6 max-w-3xl leading-8 text-black/54">
                  Understand your cryptographic dependencies, review supplier evidence and build a prioritised transition plan for your wealth-management systems.
                </p>
                <p className="mt-4 text-sm text-black/45">Scoped assessment · Human review · Owned actions</p>
              </div>
              <Button asChild size="lg" className="h-auto min-h-14 w-full whitespace-normal rounded-xl bg-primary px-7 py-4 text-base text-white hover:bg-primary-hover lg:w-auto">
                <a href="/services/quantum-readiness">Explore Quant Safe<ArrowRight className="ml-2 h-4 w-4 shrink-0" /></a>
              </Button>
            </div>
          </section>

          <section id="approach" className="bg-[#242422] px-4 py-24 text-white sm:px-6 lg:px-10 lg:py-32">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <p className="section-kicker text-white/45">Technology review</p>
                  <h2 className="font-editorial mt-5 max-w-xl text-5xl font-normal leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                    Start with the operating model, not a software pitch.
                  </h2>
                  <p className="mt-7 max-w-xl text-lg leading-8 text-white/55">
                    A focused review gives leadership a clear view of where technology is supporting growth, where it is creating risk and what should happen next.
                  </p>
                </div>

                <div className="border-t border-white/15">
                  {reviewStages.map((stage) => (
                    <div
                      key={stage.number}
                      className="grid gap-6 border-b border-white/15 py-9 sm:grid-cols-[90px_1fr] sm:py-12"
                    >
                      <span className="font-editorial text-3xl text-primary">{stage.number}</span>
                      <div>
                        <h3 className="font-editorial text-3xl font-normal tracking-[-0.025em] sm:text-4xl">
                          {stage.title}
                        </h3>
                        <p className="mt-4 max-w-xl leading-7 text-white/52">{stage.description}</p>
                      </div>
                    </div>
                  ))}
                  <div className="pt-10">
                    <ContactForm
                      formspreeId="mjkazjpv"
                      trigger={
                        <Button
                          size="lg"
                          className="h-14 rounded-xl bg-primary px-7 text-base text-white hover:bg-primary-hover"
                        >
                          Request your technology review
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="bg-[#ececea] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                <div className="rounded-[28px] border border-black/10 bg-[#d8d0c2] p-5 sm:p-8">
                  <div className="rounded-[22px] bg-[#f7f5f0] p-6 sm:p-9">
                    <div className="flex items-center justify-between border-b border-black/10 pb-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-black/40">Transformation map</p>
                        <p className="font-editorial mt-2 text-3xl tracking-[-0.03em]">From fragmented to connected</p>
                      </div>
                      <Network className="h-6 w-6 text-primary" />
                    </div>
                    <div className="mt-7 space-y-4">
                      {[
                        ['Client experience', 'Portal, onboarding and communication'],
                        ['Core operations', 'Reviews, tasks and approvals'],
                        ['Data and intelligence', 'Connected context with controlled AI'],
                        ['Evidence layer', 'Traceable activity and supervisory visibility'],
                      ].map(([title, detail], index) => (
                        <div key={title} className="grid gap-4 rounded-2xl border border-black/10 bg-white/70 p-4 sm:grid-cols-[42px_1fr] sm:items-center">
                          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#222220] text-xs text-white">0{index + 1}</span>
                          <div>
                            <p className="text-sm font-medium">{title}</p>
                            <p className="mt-1 text-xs leading-5 text-black/45">{detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:pl-12">
                  <p className="section-kicker">About Intelliwave</p>
                  <h2 className="font-editorial mt-5 text-5xl font-normal leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                    Specialist technology thinking for a relationship-led industry.
                  </h2>
                  <p className="mt-7 text-lg leading-8 text-black/56">
                    Wealth management is not a generic software market. Technology has to support trust, judgement, service quality and regulatory accountability at the same time.
                  </p>
                  <p className="mt-5 text-lg leading-8 text-black/56">
                    Intelliwave combines product engineering with operational analysis to build systems that fit how wealth firms actually work.
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    {['UK-based', 'Senior engineering', 'Wealth-sector focus', 'AI-native delivery'].map((item) => (
                      <span key={item} className="rounded-full border border-black/10 bg-white/55 px-4 py-2 text-sm text-black/58">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#f7f6f3] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
            <div className="mx-auto max-w-[1500px]">
              <div className="max-w-3xl">
                <p className="section-kicker">Delivery principles</p>
                <h2 className="font-editorial mt-5 text-5xl font-normal leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                  Modernisation without losing control.
                </h2>
              </div>
              <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {principles.map((principle) => {
                  const Icon = principle.icon;
                  return (
                    <article key={principle.title} className="rounded-[22px] border border-black/10 bg-white/55 p-6 sm:p-7">
                      <Icon className="h-6 w-6 text-primary" />
                      <h3 className="font-editorial mt-12 text-3xl font-normal tracking-[-0.03em]">{principle.title}</h3>
                      <p className="mt-4 text-sm leading-6 text-black/50">{principle.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="contact" className="bg-[#ececea] px-4 pb-8 pt-20 sm:px-6 lg:px-10 lg:pt-28">
            <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[30px] bg-primary px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/65">Start with clarity</p>
                  <h2 className="font-editorial mt-5 max-w-4xl text-5xl font-normal leading-[0.93] tracking-[-0.045em] sm:text-6xl lg:text-8xl">
                    See where technology can move your firm forward.
                  </h2>
                  <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">
                    Share the challenge you are working through. We will respond with a focused next step, not a generic capabilities deck.
                  </p>
                </div>
                <ContactForm
                  formspreeId="mjkazjpv"
                  trigger={
                    <Button
                      size="lg"
                      className="h-14 rounded-xl bg-white px-7 text-base text-[#242422] hover:bg-white/90"
                    >
                      Request a technology review
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  }
                />
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
