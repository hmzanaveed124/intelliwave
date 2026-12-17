import { PageLayout } from '@/components/PageLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Cpu, Shield, Network, Zap, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { solutions as catalogSolutions } from '@/data/catalog';
import { SEO } from '@/components/SEO';

export default function Solutions() {
  const navigate = useNavigate();

  const solutions = catalogSolutions.slice(0, 3).map(entry => ({
    icon: entry.icon, title: entry.title, description: entry.intro,
    features: entry.capabilities.map(capability => capability.title), link: `/solutions/${entry.slug}`,
  }));

  return (
    <PageLayout title="Practical AI workflows">
      <SEO title="AI Workflows for UK Businesses | Intelliwave" description="Managed AI workflows for trade enquiries, service business admin and team knowledge. Built around your business and supported after launch." url="/solutions" />
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-xl text-muted-foreground leading-relaxed">
              Start with a real business task: keeping up with enquiries,
              reducing repetitive admin or helping your team find answers.
              We build the workflow and look after it after launch.
            </p>
          </div>

          {/* Solutions Grid */}
          <div className="space-y-12">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              const isEven = index % 2 === 0;

              return (
                <Card
                  key={index}
                  className="overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div
                    className={`grid lg:grid-cols-2 gap-8 p-8 lg:p-12 ${
                      isEven ? '' : 'lg:grid-flow-dense'
                    }`}
                  >
                    {/* Content */}
                    <div className={isEven ? '' : 'lg:col-start-2'}>
                      <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-sm bg-accent">
                        <Icon className="h-8 w-8 text-accent-foreground" />
                      </div>
                      <h2 className="text-3xl font-bold mb-4">
                        {solution.title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        {solution.description}
                      </p>

                      <h3 className="font-semibold mb-3">Key Features:</h3>
                      <ul className="space-y-2 mb-8">
                        {solution.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-muted-foreground"
                          >
                            <ArrowRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        size="lg"
                        onClick={() => navigate(solution.link)}
                        className="bg-primary text-primary-foreground hover:bg-primary-hover"
                      >
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>

                    {/* Visual/Stats */}
                    <div
                      className={`flex items-center justify-center bg-accent rounded-sm p-8 ${
                        isEven ? '' : 'lg:col-start-1 lg:row-start-1'
                      }`}
                    >
                      <div className="text-center">
                        <Icon className="h-32 w-32 text-primary/20 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-primary mb-2">
                          Built. Run. Improved.
                        </h3>
                        <p className="text-muted-foreground">
                          Managed around your business
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-hero rounded-sm p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">
              Which workflow should we tackle first?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Tell us about the work, the tools you use and the outcome you want to improve.
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/#contact')}
              className="bg-background text-primary hover:bg-background/90 shadow-lg"
            >
              Get Started Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
