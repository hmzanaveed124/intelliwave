import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import { ServiceDiagram } from '@/components/ServiceDiagram';
import { SEO } from '@/components/SEO';
import { deliveryStages, type CatalogEntry } from '@/data/catalog';

type RelatedLink = { label: string; href: string };

interface DetailPageProps {
  entry: CatalogEntry;
  related: RelatedLink[];
}

export const DetailPage = ({ entry, related }: DetailPageProps) => {
  const Icon = entry.icon;
  const basePath = entry.kind === 'Service' ? '/services' : '/solutions';
  const indexHref = entry.kind === 'Service' ? '/#services' : '/solutions';
  const heroButton = entry.cta.heroButton ?? entry.cta.button;
  const isService = entry.kind === 'Service';

  const relatedItems: RelatedLink[] = entry.relatedSolutions ?? related;
  const relatedLabel = entry.relatedSolutions
    ? 'Relevant solutions'
    : isService
      ? 'Related services'
      : 'Related solutions';

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: entry.title,
    serviceType: entry.title,
    provider: {
      '@type': 'ProfessionalService',
      name: 'Intelliwave',
      url: 'https://www.intelliwave.co',
    },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    description: entry.seo.description,
  };

  const faqSchema = entry.faqs
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: entry.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }
    : null;

  const structuredData = faqSchema ? [serviceSchema, faqSchema] : serviceSchema;

  return (
    <>
      <SEO
        title={entry.seo.title}
        description={entry.seo.description}
        keywords={entry.seo.keywords}
        url={`${basePath}/${entry.slug}`}
        type="product"
        structuredData={structuredData}
      />

      <div className="min-h-screen bg-[#ececea] text-[#20201f]">
        <Navigation />

        <main>
          {/* 1. Hero and point of view */}
          <section className="relative overflow-hidden px-4 pb-14 pt-12 sm:px-6 lg:px-10 lg:pb-20 lg:pt-16">
            <div className="pointer-events-none absolute inset-0 wealth-grid opacity-50" />
            <div className="relative mx-auto max-w-[1500px]">
              <nav
                className="mb-8 flex items-center gap-2 text-[13px] text-black/45"
                aria-label="Breadcrumb"
              >
                <a href="/" className="transition-colors hover:text-primary">
                  Home
                </a>
                <span aria-hidden="true">/</span>
                <a href={indexHref} className="transition-colors hover:text-primary">
                  {isService ? 'Services' : 'Solutions'}
                </a>
                <span aria-hidden="true">/</span>
                <span className="text-black/70">{entry.title}</span>
              </nav>

              <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
                <div>
                  <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-black/60 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {entry.eyebrow}
                  </div>

                  <h1 className="font-editorial text-[clamp(2.6rem,5vw,5rem)] font-normal leading-[0.92] tracking-[-0.05em] text-[#252524]">
                    {entry.title}
                  </h1>

                  <p className="mt-8 max-w-xl text-lg leading-8 text-black/58 sm:text-xl">
                    {entry.intro}
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <ContactForm
                      formspreeId="mjkazjpv"
                      enquiryType={entry.enquiryType}
                      trigger={
                        <Button
                          size="lg"
                          className="h-14 rounded-xl bg-primary px-7 text-base text-white shadow-none hover:bg-primary-hover"
                        >
                          {heroButton}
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
                      <a
                        href={entry.secondaryCta?.href ?? indexHref}
                        target={entry.secondaryCta ? '_blank' : undefined}
                        rel={entry.secondaryCta ? 'noopener noreferrer' : undefined}
                      >
                        {entry.secondaryCta?.label ?? (isService ? 'All services' : 'All solutions')}
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Dark editorial statement — shortened and slightly smaller for density */}
                <div className="relative overflow-hidden rounded-[26px] border border-black/10 bg-[#242422] p-9 text-white shadow-[0_28px_90px_rgba(34,29,22,0.11)] sm:p-11 lg:min-h-[400px]">
                  <div className="absolute inset-0 opacity-50 wealth-architecture" />
                  <div className="relative flex h-full flex-col justify-between gap-10">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/90">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                        {entry.kind}
                      </span>
                    </div>
                    <p className="text-center font-editorial text-[1.02rem] font-normal leading-[1.28] tracking-[-0.02em] sm:text-[1.2rem] sm:leading-[1.26]">
                      {entry.pointOfView}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Where firms get stuck */}
          {entry.stuck && entry.stuck.length > 0 && (
            <section className="bg-[#242422] px-4 py-16 text-white sm:px-6 lg:px-10 lg:py-24">
              <div className="mx-auto max-w-[1500px]">
                <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
                  <div>
                    <p className="section-kicker text-white/45">Where firms get stuck</p>
                    <h2 className="font-editorial mt-5 max-w-xl text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                      The friction we hear about most.
                    </h2>
                  </div>
                </div>
                <div className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-white/10 bg-white/10 sm:grid-cols-2">
                  {entry.stuck.map((item, index) => (
                    <div key={item} className="flex gap-5 bg-[#242422] p-7 sm:p-8">
                      <span className="text-sm font-medium tracking-[0.16em] text-white/30">
                        0{index + 1}
                      </span>
                      <p className="text-lg leading-8 text-white/75">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 3. What the service includes */}
          <section className="bg-[#f7f6f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
                <div>
                  <p className="section-kicker">What this involves</p>
                  <h2 className="font-editorial mt-5 max-w-xl text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    A focused approach, engineered to fit.
                  </h2>
                </div>
                <p className="max-w-2xl text-base leading-8 text-black/55 lg:justify-self-end">
                  {entry.overview}
                </p>
              </div>

              <div className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-3">
                {entry.capabilities.map((capability, index) => (
                  <article
                    key={capability.title}
                    className="bg-[#f7f6f3] p-7 transition-colors duration-300 hover:bg-white sm:p-9 lg:min-h-[280px]"
                  >
                    <span className="text-xs font-medium tracking-[0.16em] text-black/35">
                      0{index + 1}
                    </span>
                    <h3 className="font-editorial mt-10 text-2xl font-normal leading-[1.08] tracking-[-0.03em] sm:text-[1.7rem]">
                      {capability.title}
                    </h3>
                    <p className="mt-4 leading-7 text-black/54">{capability.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Example workflows / systems — unique visual device */}
          {entry.diagram && <ServiceDiagram diagram={entry.diagram} />}

          {/* 5. Named engagements */}
          {entry.engagements && entry.engagements.length > 0 && (
            <section className="bg-[#f7f6f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
              <div className="mx-auto max-w-[1500px]">
                <div className="max-w-2xl">
                  <p className="section-kicker">What you can buy</p>
                  <h2 className="font-editorial mt-5 text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    Defined engagements, not open-ended projects.
                  </h2>
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-3">
                  {entry.engagements.map((engagement) => (
                    <article
                      key={engagement.name}
                      className="flex flex-col rounded-[24px] border border-black/10 bg-white p-7 transition-colors duration-300 hover:border-primary/25 sm:p-8"
                    >
                      <h3 className="font-editorial text-2xl font-normal leading-[1.1] tracking-[-0.03em]">
                        {engagement.name}
                      </h3>
                      <p className="mt-3 text-[15px] leading-7 text-black/55">
                        {engagement.summary}
                      </p>
                      <ul className="mt-6 grid gap-3 border-t border-black/10 pt-6">
                        {engagement.includes.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-black/70">
                            <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 6. How delivery works — shared four-stage model (services only) */}
          {isService && (
            <section className="bg-[#ececea] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
              <div className="mx-auto max-w-[1500px]">
                <div className="max-w-2xl">
                  <p className="section-kicker">How delivery works</p>
                  <h2 className="font-editorial mt-5 text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    A consistent path from problem to result.
                  </h2>
                </div>

                <div className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
                  {(entry.deliveryStages ?? deliveryStages).map((stage, index) => (
                    <div key={stage.title} className="bg-[#f7f6f3] p-7 sm:p-8 lg:min-h-[240px]">
                      <span className="text-xs font-medium tracking-[0.16em] text-black/35">
                        Step 0{index + 1}
                      </span>
                      <h3 className="font-editorial mt-8 text-2xl font-normal leading-[1.1] tracking-[-0.03em]">
                        {stage.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-7 text-black/54">{stage.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 7. Expected outcomes */}
          <section className="bg-[#242422] px-4 py-16 text-white sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <p className="section-kicker text-white/45">Outcomes</p>
                  <h2 className="font-editorial mt-5 max-w-xl text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    {entry.deliveryStages ? 'What your assessment delivers.' : 'What changes after implementation.'}
                  </h2>
                </div>
                <ul className="border-t border-white/15">
                  {entry.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-5 border-b border-white/15 py-6"
                    >
                      <span className="mt-0.5 grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-primary/90">
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="text-lg leading-8 text-white/75">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {entry.complianceNote && (
                <div className="mt-14 rounded-[22px] border border-white/12 bg-white/[0.04] p-7 sm:p-8">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary/80">
                    ⚠️ Compliance note
                  </p>
                  <p className="mt-4 max-w-3xl text-[15px] leading-8 text-white/60">
                    {entry.complianceNote}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* 8. Relevant solutions */}
          {relatedItems.length > 0 && (
            <section className="bg-[#f7f6f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
              <div className="mx-auto max-w-[1500px]">
                <p className="section-kicker">{relatedLabel}</p>
                <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
                  {relatedItems.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="group flex flex-col justify-between gap-8 bg-[#f7f6f3] p-6 transition-colors duration-300 hover:bg-white sm:p-7 lg:min-h-[180px]"
                    >
                      <span className="font-editorial text-xl font-normal leading-[1.15] tracking-[-0.025em]">
                        {link.label}
                      </span>
                      <span className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          Explore
                        </span>
                        <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 9. FAQs */}
          {entry.faqs && entry.faqs.length > 0 && (
            <section className="bg-[#ececea] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
              <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                <div className="lg:sticky lg:top-28">
                  <p className="section-kicker">Frequently asked</p>
                  <h2 className="font-editorial mt-5 max-w-md text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    Questions buyers usually ask.
                  </h2>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {entry.faqs.map((faq) => (
                    <AccordionItem
                      key={faq.question}
                      value={faq.question}
                      className="border-b border-black/10"
                    >
                      <AccordionTrigger className="py-6 text-left font-editorial text-xl font-normal leading-snug tracking-[-0.02em] hover:no-underline sm:text-2xl">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-6 text-[15px] leading-8 text-black/55">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>
          )}

          {/* 10. Final CTA */}
          <section className="bg-[#ececea] px-4 pb-8 pt-12 sm:px-6 lg:px-10 lg:pt-16">
            <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[30px] bg-primary px-6 py-14 text-white sm:px-10 lg:px-16 lg:py-16">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/65">
                    {entry.cta.title}
                  </p>
                  <h2 className="font-editorial mt-5 max-w-4xl text-3xl font-normal leading-[1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                    {entry.cta.description}
                  </h2>
                </div>
                <ContactForm
                  formspreeId="mjkazjpv"
                  enquiryType={entry.enquiryType}
                  trigger={
                    <Button
                      size="lg"
                      className="h-14 rounded-xl bg-white px-7 text-base text-[#242422] hover:bg-white/90"
                    >
                      {entry.cta.button}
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
