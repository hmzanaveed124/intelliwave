import { PageLayout } from '@/components/PageLayout';
import { Card } from '@/components/ui/card';
import { Users, Target, Award, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Users,
      title: 'Client Success',
      description:
        'Your success is our success. We partner with you for the long term.',
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We deliver world-class solutions that exceed expectations.',
    },
    {
      icon: Award,
      title: 'Innovation',
      description:
        'We stay ahead of technology trends to keep you competitive.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description:
        'We operate with transparency, honesty, and ethical practices.',
    },
  ];

  return (
    <PageLayout title="About Intelliwave">
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-6">
              AI that works. Managed for you.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Intelliwave is a UK managed AI services company. We help businesses
              put AI to work on enquiries, follow-ups, repetitive administration
              and internal knowledge, using the tools their teams already rely on.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              We combine software engineering with ongoing service delivery.
              That means mapping the process, building and testing the workflow,
              then staying involved to monitor, maintain and improve it.
            </p>
            <div className="bg-accent/50 rounded-lg p-6 border-l-4 border-primary">
              <h3 className="font-semibold text-lg mb-3">One accountable partner</h3>
              <p className="text-muted-foreground">A scoped setup fee and a monthly management fee,
              with agreed responsibilities, human approval points and clear measures of success.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="p-6 text-center">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-accent">
                    <Icon className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="bg-accent rounded-sm p-8 lg:p-12">
            <h2 className="text-2xl font-bold mb-4">How we work</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We start with a specific task worth improving and check the tools,
              data and people involved. The build includes realistic testing,
              exception handling and a clear route to a person when needed.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Based in the UK, we work with trade and service businesses,
              growing teams and professional firms. Support hours, response times,
              usage and improvements are agreed for each service.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
