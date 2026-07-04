import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import { SEO } from '@/components/SEO';
import {
  articlesByCategory,
  insightCategories,
  type InsightCategory as InsightCategoryType,
} from '@/data/insights';

type InsightCategoryProps = {
  category: InsightCategoryType;
};

export const InsightCategory = ({ category }: InsightCategoryProps) => {
  const Icon = category.icon;
  const articles = articlesByCategory(category.slug);
  const otherCategories = insightCategories.filter(
    (item) => item.slug !== category.slug,
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category.name} — Intelliwave Insights`,
    url: `https://www.intelliwave.co/insights/${category.slug}`,
    description: category.seo.description,
    isPartOf: {
      '@type': 'Blog',
      name: 'Intelliwave Insights',
      url: 'https://www.intelliwave.co/insights',
    },
  };

  return (
    <>
      <SEO
        title={category.seo.title}
        description={category.seo.description}
        keywords={category.seo.keywords}
        url={`/insights/${category.slug}`}
        structuredData={structuredData}
      />

      <div className="min-h-screen bg-[#ececea] text-[#20201f]">
        <Navigation />

        <main>
          {/* Topic hero */}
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
                <Link to="/insights" className="transition-colors hover:text-primary">
                  Insights
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-black/70">{category.name}</span>
              </nav>

              <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
                <div>
                  <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-black/60 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Topic hub
                  </div>

                  <h1 className="font-editorial text-[clamp(2.4rem,4.8vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.045em] text-[#252524]">
                    {category.name}
                  </h1>

                  <p className="mt-8 max-w-xl text-lg leading-8 text-black/58 sm:text-xl">
                    {category.hubIntro}
                  </p>

                  <div className="mt-8">
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-12 rounded-xl border-black/15 bg-white/40 px-6 text-base hover:bg-white"
                    >
                      <Link to={category.serviceHref}>
                        Related service
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Featured content / specialism topics */}
                <div className="relative overflow-hidden rounded-[26px] border border-black/10 bg-[#242422] p-9 text-white shadow-[0_28px_90px_rgba(34,29,22,0.11)] sm:p-11 lg:min-h-[380px]">
                  <div className="absolute inset-0 opacity-50 wealth-architecture" />
                  <div className="relative flex h-full flex-col justify-between gap-10">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/90">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">
                        Featured content
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {category.featuredTopics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[13px] text-white/70"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Articles in this category */}
          <section className="bg-[#f7f6f3] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
            <div className="mx-auto max-w-[1500px]">
              <p className="section-kicker">Insights in this topic</p>

              {articles.length > 0 ? (
                <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-3">
                  {articles.map((article, index) => (
                    <Link
                      key={article.slug}
                      to={`/insights/${article.slug}`}
                      className="group flex flex-col bg-[#f7f6f3] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:min-h-[320px]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                          {category.name}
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
                <p className="mt-10 rounded-[26px] border border-black/10 bg-white p-10 text-center text-black/50">
                  New insights on this topic are on the way.
                </p>
              )}

              <div className="mt-12">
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

          {/* Other topics */}
          <section className="bg-[#ececea] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
            <div className="mx-auto max-w-[1500px]">
              <p className="section-kicker">Explore other topics</p>
              <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
                {otherCategories.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <Link
                      key={item.slug}
                      to={`/insights/${item.slug}`}
                      className="group flex flex-col justify-between gap-8 bg-[#f7f6f3] p-7 transition-colors duration-300 hover:bg-white sm:p-8 lg:min-h-[200px]"
                    >
                      <div>
                        <ItemIcon className="h-6 w-6 text-primary" />
                        <h3 className="font-editorial mt-6 text-2xl font-normal leading-[1.1] tracking-[-0.03em]">
                          {item.name}
                        </h3>
                        <p className="mt-3 text-[14px] leading-6 text-black/50">
                          {item.tagline}
                        </p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="bg-[#ececea] px-4 pb-8 pt-4 sm:px-6 lg:px-10 lg:pb-8">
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
