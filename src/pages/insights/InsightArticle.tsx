import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import { SEO } from '@/components/SEO';
import {
  categoriesBySlug,
  insightArticles,
  type InsightArticle as InsightArticleType,
} from '@/data/insights';

type InsightArticleProps = {
  article: InsightArticleType;
};

export const InsightArticle = ({ article }: InsightArticleProps) => {
  const category = categoriesBySlug.get(article.categorySlug);
  const categoryName = category?.name ?? article.categorySlug;

  const related = insightArticles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        (item.categorySlug === article.categorySlug || item.featured),
    )
    .slice(0, 3);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.summary,
    datePublished: article.dateISO,
    dateModified: article.dateISO,
    author: { '@type': 'Organization', name: article.author },
    publisher: {
      '@type': 'ProfessionalService',
      name: 'Intelliwave',
      url: 'https://www.intelliwave.co',
    },
    mainEntityOfPage: `https://www.intelliwave.co/insights/${article.slug}`,
    articleSection: categoryName,
  };

  return (
    <>
      <SEO
        title={`${article.title} | Intelliwave Insights`}
        description={article.summary}
        keywords={category?.seo.keywords ?? 'wealth management insights'}
        url={`/insights/${article.slug}`}
        type="article"
        structuredData={structuredData}
      />

      <div className="min-h-screen bg-[#ececea] text-[#20201f]">
        <Navigation />

        <main>
          {/* 1. Article hero */}
          <section className="relative overflow-hidden px-4 pb-12 pt-12 sm:px-6 lg:px-10 lg:pb-16 lg:pt-16">
            <div className="pointer-events-none absolute inset-0 wealth-grid opacity-50" />
            <div className="relative mx-auto max-w-[880px]">
              <nav
                className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-black/45"
                aria-label="Breadcrumb"
              >
                <a href="/" className="transition-colors hover:text-primary">
                  Home
                </a>
                <span aria-hidden="true">/</span>
                <Link to="/insights" className="transition-colors hover:text-primary">
                  Insights
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  to={`/insights/${article.categorySlug}`}
                  className="transition-colors hover:text-primary"
                >
                  {categoryName}
                </Link>
              </nav>

              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                {categoryName}
              </span>

              <h1 className="font-editorial mt-6 text-[clamp(2.2rem,4.6vw,3.75rem)] font-normal leading-[1.02] tracking-[-0.04em] text-[#252524]">
                {article.title}
              </h1>

              <p className="mt-7 text-xl leading-9 text-black/58">
                {article.standfirst}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-black/10 pt-6 text-[14px] text-black/50">
                <span className="text-black/70">{article.author}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime}</span>
              </div>
            </div>
          </section>

          {/* 2. Key argument */}
          <section className="px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-[880px]">
              <div className="rounded-[24px] border border-black/10 bg-[#242422] p-8 text-white sm:p-10">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary/80">
                  The key argument
                </p>
                <p className="font-editorial mt-5 text-2xl font-normal leading-[1.35] tracking-[-0.02em] sm:text-[1.75rem]">
                  {article.keyArgument}
                </p>
              </div>
            </div>
          </section>

          {/* 3. + 4. Prose sections: problem, why the conventional response fails */}
          <section className="px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
            <div className="mx-auto max-w-[880px]">
              <ProseSection section={article.problem} />
              <ProseSection section={article.conventional} className="mt-14" />

              {/* 5. A better operating model */}
              <div className="mt-14">
                <h2 className="font-editorial text-3xl font-normal leading-[1.05] tracking-[-0.035em] sm:text-4xl">
                  A better operating model
                </h2>
                <p className="mt-6 text-lg leading-8 text-black/62">
                  {article.betterModel.intro}
                </p>
                <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 sm:grid-cols-2">
                  {article.betterModel.steps.map((step, index) => (
                    <div key={step.title} className="bg-[#f7f6f3] p-7 sm:p-8">
                      <span className="text-xs font-medium tracking-[0.16em] text-black/35">
                        0{index + 1}
                      </span>
                      <h3 className="font-editorial mt-6 text-xl font-normal leading-[1.15] tracking-[-0.025em] sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-7 text-black/54">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Questions leadership should ask */}
              <div className="mt-14 rounded-[26px] border border-black/10 bg-[#f7f6f3] p-8 sm:p-10">
                <h2 className="font-editorial text-3xl font-normal leading-[1.05] tracking-[-0.035em] sm:text-4xl">
                  Questions leadership should ask
                </h2>
                <ul className="mt-8 grid gap-5">
                  {article.questions.map((question, index) => (
                    <li key={question} className="flex gap-5">
                      <span className="font-editorial text-2xl text-primary">
                        0{index + 1}
                      </span>
                      <p className="pt-1 text-lg leading-8 text-black/68">{question}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 7. Recommended next step */}
              <div className="mt-14">
                <p className="section-kicker">Recommended next step</p>
                <Link
                  to={article.nextStep.href}
                  className="group mt-6 flex flex-col gap-6 rounded-[24px] border border-black/10 bg-white p-7 transition-colors duration-300 hover:border-primary/25 sm:flex-row sm:items-center sm:justify-between sm:p-9"
                >
                  <div>
                    <h3 className="font-editorial text-2xl font-normal leading-[1.1] tracking-[-0.03em]">
                      {article.nextStep.label}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-7 text-black/54">
                      {article.nextStep.note}
                    </p>
                  </div>
                  <span className="inline-flex flex-shrink-0 items-center gap-2 text-[15px] font-medium text-primary">
                    Explore
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>

              <div className="mt-12 border-t border-black/10 pt-8">
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-black/55 transition-colors hover:text-primary"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All insights
                </Link>
              </div>
            </div>
          </section>

          {/* Related insights */}
          {related.length > 0 && (
            <section className="bg-[#f7f6f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
              <div className="mx-auto max-w-[1500px]">
                <p className="section-kicker">Related insights</p>
                <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 md:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/insights/${item.slug}`}
                      className="group flex flex-col bg-[#f7f6f3] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:min-h-[240px]"
                    >
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                        {categoriesBySlug.get(item.categorySlug)?.name ?? item.categorySlug}
                      </span>
                      <h3 className="font-editorial mt-6 flex-1 text-xl font-normal leading-[1.12] tracking-[-0.025em] sm:text-2xl">
                        {item.title}
                      </h3>
                      <span className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary">
                        Read insight
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Final CTA */}
          <section className="bg-[#f7f6f3] px-4 pb-8 pt-4 sm:px-6 lg:px-10 lg:pb-8">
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
                    most friction and we will help you decide the right next step.
                  </p>
                </div>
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
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

type ProseSectionProps = {
  section: { heading: string; paragraphs: string[] };
  className?: string;
};

const ProseSection = ({ section, className }: ProseSectionProps) => (
  <div className={className}>
    <h2 className="font-editorial text-3xl font-normal leading-[1.05] tracking-[-0.035em] sm:text-4xl">
      {section.heading}
    </h2>
    <div className="mt-6 space-y-5">
      {section.paragraphs.map((paragraph, index) => (
        <p key={index} className="text-lg leading-8 text-black/62">
          {paragraph}
        </p>
      ))}
    </div>
  </div>
);
