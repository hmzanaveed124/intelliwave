import { PageLayout } from '@/components/PageLayout';
import { ContactForm } from '@/components/ContactForm';
import { SEO } from '@/components/SEO';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';

const stages = [
  { title: 'Workflow review', label: 'Agree the opportunity', description: 'Start with a conversation about one process and the result you want.', items: ['Map the current workflow and tools', 'Check data, access and integration needs', 'Identify approval and handover points', 'Agree scope and success measures'] },
  { title: 'Build & setup', label: 'Scoped setup fee', description: 'A clear implementation proposal based on the workflow we agree.', items: ['AI configuration and supported integrations', 'Testing with realistic scenarios', 'Exception handling and approval rules', 'Team handover and launch checks'] },
  { title: 'Ongoing management', label: 'Monthly service fee', description: 'We look after the agreed workflow and help it improve over time.', items: ['Failure monitoring and maintenance', 'Output-quality and usage reviews', 'Agreed support hours and response times', 'Performance reporting and scoped improvements'] },
];
export default function Pricing() {
  return (
    <PageLayout title="How we charge">
      <SEO title="Managed AI Service Pricing | Intelliwave" description="A scoped setup fee and monthly management fee for AI workflows built around your business. Scope, usage and support agreed before work begins." url="/pricing" />
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">A service built around <span className="text-primary">your workflow.</span></h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">An agreed setup fee, followed by a monthly fee to run, maintain and improve your AI workflow. We quote against the work, complexity and volume involved.</p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground"><CheckCircle className="h-4 w-4 text-primary" />Scope, usage and support agreed before work begins</div>
        </div>
      </section>
      <section className="py-16 lg:py-24"><div className="container mx-auto px-6 lg:px-8 grid gap-8 md:grid-cols-3">
        {stages.map(stage => <Card key={stage.title} className="p-8"><p className="text-sm text-primary mb-4">{stage.label}</p><h2 className="text-2xl font-bold mb-4">{stage.title}</h2><p className="text-muted-foreground mb-6">{stage.description}</p><ul className="space-y-4">{stage.items.map(item => <li key={item} className="flex gap-3 text-sm text-muted-foreground"><CheckCircle className="h-5 w-5 shrink-0 text-primary" />{item}</li>)}</ul></Card>)}
      </div></section>
      <section className="py-16 bg-muted/30"><div className="container mx-auto px-6 lg:px-8 max-w-4xl"><h2 className="text-3xl font-bold mb-6">Know what is included.</h2><p className="text-lg text-muted-foreground leading-relaxed">Every proposal separates setup, monthly management, third-party subscriptions and model or messaging usage. We agree allowances, approval for overages, support hours, response times, change limits and cancellation terms before you commit. New workflows or major changes are scoped separately.</p><h3 className="text-xl font-semibold mt-8 mb-3">Start small, then decide what comes next.</h3><p className="text-muted-foreground leading-relaxed">We recommend one useful workflow first. Results are reviewed against a baseline agreed with you, so expansion follows evidence from your own business.</p></div></section>
      <section className="py-16 lg:py-24 bg-primary"><div className="container mx-auto px-6 lg:px-8 max-w-3xl text-center text-white"><h2 className="text-3xl font-bold mb-6">Tell us which task takes too much time.</h2><p className="text-lg mb-8 text-white/80">We will discuss the process and explain what a managed service would involve.</p><ContactForm formspreeId="mjkazjpv" trigger={<Button size="lg" className="bg-white text-primary hover:bg-white/90">Book an AI workflow review<ArrowRight className="ml-2 h-4 w-4" /></Button>} /></div></section>
    </PageLayout>
  );
}
