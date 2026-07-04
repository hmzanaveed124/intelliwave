import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import { SEO } from '@/components/SEO';
import {
  categoryNameBySlug,
  featuredArticle,
  guides,
  gridArticles,
  insightCategories,
  perspectives,
} from '@/data/insights';

const categoryName = (slug: string): string => categoryNameBySlug(slug);

const ALL = 'all';

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);

  const visibleArticles = useMemo(() => {
    if (activeCategory === ALL) {
      return gridArticles;
    }
    return gridArticles.filter((article) => article.categorySlug === activeCategory);
  }, [activeCategory]);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Intelliwave Insights',
    url: 'https://www.intelliwave.co/insights',
    description:
      'Research, analysis and practical guidance for UK wealth managers and financial advice firms navigating digital growth, adviser operations, data, Consumer Duty and responsible AI.',
    publisher: {
      '@type': 'ProfessionalService',
      name: 'Intelliwave',
      url: 'https://www.intelliwave.co',
    },
    blogPost: gridArticles.slice(0, 6).map((article) => ({
      '@type': 'BlogPosting',
      headline: article.title,
      datePublished: article.dateISO,
      url: `https://www.intelliwave.co/insights/${article.slug}`,
    })),
  };

  return (
    <>
      <SEO
        title="Intelliwave Insights | Practical thinking for the modern wealth firm"
        description="Research, analysis and practical guidance for UK wealth managers navigating digital growth, adviser operations, data, Consumer Duty and responsible AI."
        keywords="wealth management insights, wealthtech research, adviser operations, responsible AI, consumer duty, digital growth wealth management"
        url="/insights"
        structuredData={structuredData}
      />

      <div className="min-h-screen bg-[#ececea] text-[#20201f]">
        <Navigation />

        <main>
          {/* 1. Hero */}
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
                <span className="text-black/70">Insights</span>
              </nav>

              <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
                <div>
                  <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-black/60 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Intelliwave Insights
                  </div>

                  <h1 className="font-editorial text-[clamp(2.6rem,5vw,5rem)] font-normal leading-[0.92] tracking-[-0.05em] text-[#252524]">
                    Practical thinking for the modern wealth firm.
                  </h1>

                  <p className="mt-8 max-w-xl text-lg leading-8 text-black/58 sm:text-xl">
                    Research, analysis and practical guidance for UK wealth
                    managers and financial advice firms navigating digital
                    growth, adviser operations, data, Consumer Duty and
                    responsible AI.
                  </p>
                </div>

                {/* Dark point-of-view statement card */}
                <div className="relative overflow-hidden rounded-[26px] border border-black/10 bg-[#242422] p-9 text-white shadow-[0_28px_90px_rgba(34,29,22,0.11)] sm:p-11 lg:min-h-[400px]">
                  <div className="absolute inset-0 opacity-50 wealth-architecture" />
                  <div className="relative flex h-full flex-col justify-between gap-10">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                      Our point of view
                    </span>
                    <p className="font-editorial text-[1.55rem] font-normal leading-[1.32] tracking-[-0.02em] sm:text-[1.85rem] sm:leading-[1.3]">
                      Wealth firms do not need more technology commentary. They
                      need a clearer view of where technology creates genuine
                      value, where it introduces risk and how it should fit the
                      operating model.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Featured perspective */}
          <section className="bg-[#f7f6f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1500px]">
              <p className="section-kicker">Featured perspective</p>

              <Link
                to={`/insights/${featuredArticle.slug}`}
                className="group mt-8 block overflow-hidden rounded-[28px] border border-black/10 bg-white transition-colors duration-300 hover:border-primary/25"
              >
                <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="order-2 p-8 sm:p-12 lg:order-1 lg:p-14">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                      {categoryName(featuredArticle.categorySlug)}
                    </span>
                    <h2 className="font-editorial mt-6 text-3xl font-normal leading-[1.02] tracking-[-0.035em] sm:text-4xl lg:text-[3.25rem]">
                      {featuredArticle.title}
                    </h2>
                    <p className="mt-6 max-w-xl text-lg leading-8 text-black/58">
                      {featuredArticle.summary}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-black/45">
                      <span>{categoryName(featuredArticle.categorySlug)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredArticle.readingTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featuredArticle.date}</span>
                    </div>
                    <span className="mt-9 inline-flex items-center gap-2 text-[15px] font-medium text-primary">
                      Read the perspective
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>

                  {/* Operating-model diagram instead of a stock photograph */}
                  <div className="order-1 flex flex-col justify-center border-b border-black/10 bg-[#242422] p-8 text-white sm:p-12 lg:order-2 lg:border-b-0 lg:border-l">
                    <div className="mb-8 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-white/45">
                        How work moves
                      </span>
                      <Network className="h-5 w-5 text-primary" />
                    </div>
                    <div className="space-y-3">
                      {[
                        ['Client', 'Enquiry, onboarding, review'],
                        ['Adviser', 'Advice, judgement, relationship'],
                        ['Operations', 'Handover, tasks, records'],
                        ['Compliance', 'Oversight, evidence, approval'],
                      ].map(([label, detail], index) => (
                        <div key={label}>
                          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                            <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-primary/90 text-xs font-semibold">
                              0{index + 1}
                            </span>
                            <div>
                              <p className="text-sm font-medium">{label}</p>
                              <p className="mt-0.5 text-xs text-white/50">{detail}</p>
                            </div>
                          </div>
                          {index < 3 && (
                            <div className="ml-[1.35rem] h-3 w-px bg-white/15" aria-hidden="true" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </section>

          {/* 3. Latest insights — intro, filters and grid */}
          <section className="bg-[#ececea] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
                <div>
                  <p className="section-kicker">Latest insights</p>
                  <h2 className="font-editorial mt-5 max-w-xl text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    Ideas grounded in how wealth firms actually operate.
                  </h2>
                </div>
                <p className="max-w-2xl text-base leading-8 text-black/55 lg:justify-self-end">
                  Our research focuses on practical decisions across technology,
                  client journeys, adviser workflows, data and governance —
                  written for the people who have to make them.
                </p>
              </div>

              {/* Category filters */}
              <div className="mt-12 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter insights by category">
                <FilterButton
                  label="All insights"
                  active={activeCategory === ALL}
                  onClick={() => setActiveCategory(ALL)}
                />
                {insightCategories.map((category) => (
                  <FilterButton
                    key={category.slug}
                    label={category.name}
                    active={activeCategory === category.slug}
                    onClick={() => setActiveCategory(category.slug)}
                  />
                ))}
              </div>

              {/* Grid */}
              {visibleArticles.length > 0 ? (
                <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-3">
                  {visibleArticles.map((article, index) => (
                    <Link
                      key={article.slug}
                      to={`/insights/${article.slug}`}
                      className="group flex flex-col bg-[#f7f6f3] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:min-h-[340px]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                          {categoryName(article.categorySlug)}
                        </span>
                        <span className="font-editorial text-2xl text-black/15">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-8 text-2xl font-normal leading-[1.1] tracking-[-0.03em] sm:text-[1.7rem]">
                        {article.title}
                      </h3>
                      <p className="mt-4 flex-1 text-[15px] leading-7 text-black/54">
                        {article.summary}
                      </p>
                      <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-5">
                        <span className="text-[13px] text-black/45">
                          {article.readingTime} · {article.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary">
                          Read insight
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-10 rounded-[26px] border border-black/10 bg-[#f7f6f3] p-10 text-center text-black/50">
                  More insights in this category are on the way.
                </p>
              )}
            </div>
          </section>

          {/* 4. Perspectives — shorter opinion pieces */}
          <section className="bg-[#242422] px-4 py-16 text-white sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1500px]">
              <div className="max-w-2xl">
                <p className="section-kicker text-white/45">Perspectives</p>
                <h2 className="font-editorial mt-5 text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                  Our perspective on what is changing.
                </h2>
              </div>

              <div className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-white/10 bg-white/10 sm:grid-cols-2">
                {perspectives.map((perspective) => (
                  <article key={perspective.title} className="bg-[#242422] p-7 sm:p-9">
                    <h3 className="font-editorial text-xl font-normal leading-[1.2] tracking-[-0.02em] sm:text-2xl">
                      {perspective.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-7 text-white/55">
                      {perspective.take}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Guides and frameworks */}
          <section className="bg-[#f7f6f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1500px]">
              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
                <div>
                  <p className="section-kicker">Guides and frameworks</p>
                  <h2 className="font-editorial mt-5 max-w-xl text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    Tools for better technology decisions.
                  </h2>
                </div>
                <p className="max-w-2xl text-base leading-8 text-black/55 lg:justify-self-end">
                  Practical structures you can use straight away. No form to
                  complete before you find them useful.
                </p>
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {guides.map((guide) => {
                  const Icon = guide.icon;
                  return (
                    <a
                      key={guide.title}
                      href={guide.href}
                      className="group flex flex-col rounded-[24px] border border-black/10 bg-white p-7 transition-colors duration-300 hover:border-primary/25 sm:p-9"
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-full border border-black/10 bg-[#f7f6f3] transition-transform duration-300 group-hover:-translate-y-1">
                        <Icon className="h-5 w-5 text-primary" />
                      </span>
                      <h3 className="font-editorial mt-8 text-2xl font-normal leading-[1.1] tracking-[-0.03em]">
                        {guide.title}
                      </h3>
                      <p className="mt-4 flex-1 text-[15px] leading-7 text-black/54">
                        {guide.description}
                      </p>
                      <span className="mt-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-primary">
                        {guide.cta}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. Explore by topic */}
          <section className="bg-[#ececea] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
            <div className="mx-auto max-w-[1500px]">
              <p className="section-kicker">Explore by topic</p>
              <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
                {insightCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <Link
                      key={category.slug}
                      to={`/insights/${category.slug}`}
                      className="group flex flex-col justify-between gap-8 bg-[#f7f6f3] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:min-h-[210px]"
                    >
                      <div>
                        <Icon className="h-6 w-6 text-primary" />
                        <h3 className="font-editorial mt-6 text-2xl font-normal leading-[1.1] tracking-[-0.03em]">
                          {category.name}
                        </h3>
                        <p className="mt-3 text-[14px] leading-6 text-black/50">
                          {category.tagline}
                        </p>
                      </div>
                      <span className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          View topic
                        </span>
                        <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 7. Final CTA */}
          <section className="bg-[#ececea] px-4 pb-8 pt-12 sm:px-6 lg:px-10 lg:pt-16">
            <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[30px] bg-primary px-6 py-14 text-white sm:px-10 lg:px-16 lg:py-16">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/65">
                    From perspective to priority
                  </p>
                  <h2 className="font-editorial mt-5 max-w-4xl text-3xl font-normal leading-[1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                    See how these ideas apply to your operating model.
                  </h2>
                  <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">
                    Share the workflow, system or client journey creating the
                    most friction. We will help you understand whether the right
                    next step is redesign, integration, automation, data or
                    product development.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-4">
                  <ContactForm
                    formspreeId="mjkazjpv"
                    trigger={
                      <Button
                        size="lg"
                        className="h-14 rounded-xl bg-white px-7 text-base text-[#242422] hover:bg-white/90"
                      >
                        Discuss your technology roadmap
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    }
                  />
                  <a
                    href="/#approach"
                    className="text-sm font-medium text-white/80 underline underline-offset-4 transition-colors hover:text-white"
                  >
                    Explore the WealthTech Diagnostic
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

type FilterButtonProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

const FilterButton = ({ label, active, onClick }: FilterButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    role="tab"
    aria-selected={active}
    className={
      active
        ? 'rounded-full border border-primary bg-primary px-4 py-2 text-[13px] font-medium text-white transition-colors'
        : 'rounded-full border border-black/12 bg-white/55 px-4 py-2 text-[13px] font-medium text-black/60 transition-colors hover:border-black/25 hover:text-black'
    }
  >
    {label}
  </button>
);

export default Insights;
