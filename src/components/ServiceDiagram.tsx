import { ArrowRight, Check } from 'lucide-react';
import type { ServiceDiagram as ServiceDiagramData } from '@/data/catalog';

interface ServiceDiagramProps {
  diagram: ServiceDiagramData;
}

const Funnel = ({ diagram }: ServiceDiagramProps) => (
  <div className="grid gap-3">
    {diagram.stages?.map((stage, index) => {
      const inset = index * 5;
      return (
        <div
          key={stage.label}
          className="mx-auto flex w-full items-center gap-5 rounded-2xl border border-black/8 bg-white/70 p-5 backdrop-blur transition-colors hover:border-primary/30"
          style={{ maxWidth: `calc(100% - ${inset}%)` }}
        >
          <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-medium text-primary">
            {index + 1}
          </span>
          <div>
            <p className="font-editorial text-xl leading-tight tracking-[-0.02em]">{stage.label}</p>
            <p className="mt-1 text-sm leading-6 text-black/50">{stage.caption}</p>
          </div>
        </div>
      );
    })}
  </div>
);

const WorkflowMap = ({ diagram }: ServiceDiagramProps) => (
  <div className="grid gap-8 lg:grid-cols-3">
    {diagram.flows?.map((flow) => (
      <div key={flow.title} className="rounded-2xl border border-black/8 bg-white/70 p-6 backdrop-blur">
        <p className="section-kicker">{flow.title}</p>
        <ol className="mt-5 grid gap-0">
          {flow.steps.map((step, index) => (
            <li key={step} className="relative pl-7 pb-4 last:pb-0">
              {index < flow.steps.length - 1 && (
                <span className="absolute left-[9px] top-5 h-full w-px bg-black/10" aria-hidden="true" />
              )}
              <span className="absolute left-0 top-1 h-[18px] w-[18px] rounded-full border-2 border-primary/40 bg-white" aria-hidden="true" />
              <span className="text-[15px] leading-6 text-black/70">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    ))}
  </div>
);

const Governance = ({ diagram }: ServiceDiagramProps) => (
  <div className="grid items-stretch gap-3 lg:grid-cols-5">
    {diagram.layers?.map((layer, index) => (
      <div
        key={layer.label}
        className="relative flex flex-col rounded-2xl border border-black/8 bg-white/70 p-5 backdrop-blur"
      >
        <span className="text-xs font-medium tracking-[0.16em] text-black/35">
          0{index + 1}
        </span>
        <p className="font-editorial mt-4 text-lg leading-tight tracking-[-0.02em]">{layer.label}</p>
        <p className="mt-2 text-sm leading-6 text-black/50">{layer.caption}</p>
        {index < (diagram.layers?.length ?? 0) - 1 && (
          <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary/50 lg:block" />
        )}
      </div>
    ))}
  </div>
);

const Dashboard = ({ diagram }: ServiceDiagramProps) => (
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
    {diagram.metrics?.map((metric) => (
      <div key={metric.label} className="rounded-2xl border border-black/8 bg-white/70 p-6 backdrop-blur">
        <p className="font-editorial text-4xl leading-none tracking-[-0.03em] text-[#242422]">
          {metric.value}
        </p>
        <p className="mt-4 text-[15px] font-medium leading-snug text-black/70">{metric.label}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-black/35">{metric.caption}</p>
      </div>
    ))}
  </div>
);

const PortalJourney = ({ diagram }: ServiceDiagramProps) => (
  <div className="grid gap-3 md:grid-cols-5">
    {diagram.steps?.map((step, index) => (
      <div key={step.label} className="relative rounded-2xl border border-black/8 bg-white/70 p-5 backdrop-blur">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-sm font-medium text-primary">
          {index + 1}
        </span>
        <p className="font-editorial mt-4 text-lg leading-tight tracking-[-0.02em]">{step.label}</p>
        <p className="mt-2 text-sm leading-6 text-black/50">{step.caption}</p>
        {index < (diagram.steps?.length ?? 0) - 1 && (
          <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary/50 md:block" />
        )}
      </div>
    ))}
  </div>
);

const Roadmap = ({ diagram }: ServiceDiagramProps) => (
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
    {diagram.phases?.map((phase) => (
      <div key={phase.label} className="rounded-2xl border border-black/8 bg-white/70 p-6 backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-sm font-medium text-primary">
            {phase.label}
          </span>
          <Check className="h-4 w-4 text-primary/60" />
        </div>
        <p className="mt-4 text-[15px] leading-6 text-black/65">{phase.focus}</p>
      </div>
    ))}
  </div>
);

export const ServiceDiagram = ({ diagram }: ServiceDiagramProps) => {
  return (
    <section className="bg-[#ececea] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="section-kicker">{diagram.eyebrow}</p>
            <h2 className="font-editorial mt-5 max-w-xl text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              {diagram.title}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-black/55 lg:justify-self-end">
            {diagram.description}
          </p>
        </div>

        <div className="mt-12">
          {diagram.kind === 'funnel' && <Funnel diagram={diagram} />}
          {diagram.kind === 'workflow' && <WorkflowMap diagram={diagram} />}
          {diagram.kind === 'governance' && <Governance diagram={diagram} />}
          {diagram.kind === 'dashboard' && <Dashboard diagram={diagram} />}
          {diagram.kind === 'portal' && <PortalJourney diagram={diagram} />}
          {diagram.kind === 'roadmap' && <Roadmap diagram={diagram} />}
        </div>
      </div>
    </section>
  );
};
