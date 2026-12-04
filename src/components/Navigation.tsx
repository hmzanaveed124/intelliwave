import { useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/intelliwave-logo.svg';
import { ContactForm } from '@/components/ContactForm';
import { cn } from '@/lib/utils';

const navLinkClass =
  "relative inline-block text-black/62 transition-colors duration-300 hover:text-primary after:absolute after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100";

type NavLeaf = { label: string; href: string; description?: string };
type NavColumn = { heading: string; items: NavLeaf[] };

// Services describe our capabilities, grouped into two columns.
const serviceColumns: NavColumn[] = [
  {
    heading: 'Growth and operations',
    items: [
      {
        label: 'Digital Growth',
        href: '/services/digital-growth',
        description: 'Attract, convert and retain the right clients.',
      },
      {
        label: 'Adviser Operations',
        href: '/services/adviser-operations',
        description: 'Connect workflows, systems and handovers.',
      },
      {
        label: 'Client Experience & Product Engineering',
        href: '/services/client-experience-product-engineering',
        description: 'Design and build premium digital experiences.',
      },
    ],
  },
  {
    heading: 'Intelligence and management',
    items: [
      {
        label: 'Quant Safe · Quantum Readiness',
        href: '/services/quantum-readiness',
        description: 'Specialist assessment and transition planning.',
      },
      {
        label: 'Responsible AI',
        href: '/services/responsible-ai',
        description: 'Adopt AI with oversight and evidence.',
      },
      {
        label: 'Data & Consumer Duty',
        href: '/services/data-consumer-duty',
        description: 'Turn scattered data into dependable evidence.',
      },
      {
        label: 'Managed Technology',
        href: '/services/managed-technology',
        description: 'Run, secure and improve your systems.',
      },
    ],
  },
];

// Solutions are problem-led, not a repeat of the service categories.
const solutionItems: NavLeaf[] = [
  { label: 'Client onboarding', href: '/solutions/client-onboarding' },
  { label: 'Annual review automation', href: '/solutions/annual-review-automation' },
  { label: 'CRM modernisation', href: '/solutions/crm-modernisation' },
  { label: 'Digital client acquisition', href: '/solutions/digital-client-acquisition' },
  { label: 'Consumer Duty reporting', href: '/solutions/consumer-duty-management-information' },
  { label: 'Responsible AI governance', href: '/solutions/responsible-ai-adoption' },
  { label: 'Client and adviser portals', href: '/solutions/client-adviser-portals' },
  { label: 'Financial promotion workflows', href: '/solutions/financial-promotion-workflows' },
];

const simpleLinks: NavLeaf[] = [
  { label: 'Approach', href: '/#approach' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/#about' },
];

// Flat list of every service leaf for the mobile menu.
const mobileServices: NavLeaf[] = serviceColumns.flatMap((column) => column.items);

const mobileGroups: { label: string; items: NavLeaf[] }[] = [
  { label: 'Services', items: mobileServices },
  { label: 'Solutions', items: solutionItems },
];

export const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const menuIsOpen = openDropdown !== null;

  const closeOnLeave = (label: string) => {
    setOpenDropdown((current) => (current === label ? null : current));
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10 lg:pt-6">
      <div
        className={cn(
          'mx-auto max-w-[1600px] rounded-[22px] border px-5 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-200 sm:px-7',
          menuIsOpen
            ? 'border-black/10 bg-[#f7f6f3] shadow-[0_18px_50px_rgba(27,27,25,0.12)] backdrop-blur-none'
            : 'border-black/5 bg-white/92 shadow-[0_10px_35px_rgba(27,27,25,0.05)] backdrop-blur-xl',
        )}
      >
        <div className="flex h-[78px] items-center justify-between gap-5">
          <a href="/" className="flex min-w-0 items-center gap-3" aria-label="Intelliwave home">
            <img src={logo} alt="" className="h-9 w-auto" />
            <span className="truncate text-lg font-medium tracking-[-0.02em] text-[#242422]">Intelliwave</span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary navigation">
            {/* Services — two-column dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('Services')}
              onMouseLeave={() => closeOnLeave('Services')}
              onFocusCapture={() => setOpenDropdown('Services')}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  closeOnLeave('Services');
                }
              }}
            >
              <button
                type="button"
                className={cn(
                  navLinkClass,
                  'flex items-center gap-1.5 pb-0.5 text-[15px] after:bottom-0',
                  openDropdown === 'Services' && 'text-primary after:scale-x-100',
                )}
                aria-haspopup="true"
                aria-expanded={openDropdown === 'Services'}
              >
                Services
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-300',
                    openDropdown === 'Services' && 'rotate-180',
                  )}
                />
              </button>

              <div
                className={cn(
                  'absolute left-0 top-full z-50 w-[640px] pt-4 transition-all duration-200',
                  openDropdown === 'Services'
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible -translate-y-1 opacity-0',
                )}
              >
                <div className="overflow-hidden rounded-2xl border border-black/8 bg-white p-3 shadow-[0_24px_60px_rgba(27,27,25,0.14)]">
                  <div className="grid grid-cols-2 gap-2">
                    {serviceColumns.map((column) => (
                      <div key={column.heading}>
                        <p className="px-3 pb-1 pt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-black/40">
                          {column.heading}
                        </p>
                        <div className="grid gap-0.5">
                          {column.items.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              className="group/item rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-black/[0.04]"
                            >
                              <span className="block text-[14px] font-medium leading-snug text-black/80 transition-colors group-hover/item:text-primary">
                                {item.label}
                              </span>
                              {item.description && (
                                <span className="mt-0.5 block text-[12.5px] leading-snug text-black/45">
                                  {item.description}
                                </span>
                              )}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Solutions — problem-led dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('Solutions')}
              onMouseLeave={() => closeOnLeave('Solutions')}
              onFocusCapture={() => setOpenDropdown('Solutions')}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  closeOnLeave('Solutions');
                }
              }}
            >
              <button
                type="button"
                className={cn(
                  navLinkClass,
                  'flex items-center gap-1.5 pb-0.5 text-[15px] after:bottom-0',
                  openDropdown === 'Solutions' && 'text-primary after:scale-x-100',
                )}
                aria-haspopup="true"
                aria-expanded={openDropdown === 'Solutions'}
              >
                Solutions
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-300',
                    openDropdown === 'Solutions' && 'rotate-180',
                  )}
                />
              </button>

              <div
                className={cn(
                  'absolute left-0 top-full z-50 w-[560px] pt-4 transition-all duration-200',
                  openDropdown === 'Solutions'
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible -translate-y-1 opacity-0',
                )}
              >
                <div className="overflow-hidden rounded-2xl border border-black/8 bg-white p-3 shadow-[0_24px_60px_rgba(27,27,25,0.14)]">
                  <p className="px-3 pb-2 pt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-black/40">
                    Outcomes for the problems firms are already trying to solve
                  </p>
                  <div className="grid grid-cols-2 gap-0.5">
                    {solutionItems.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="rounded-xl px-3 py-2.5 text-[14px] leading-snug text-black/70 transition-colors duration-200 hover:bg-black/[0.04] hover:text-primary"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {simpleLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={cn(navLinkClass, 'pb-0.5 text-[15px] after:bottom-0')}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ContactForm
              formspreeId="mjkazjpv"
              trigger={
                <Button className="h-12 rounded-xl bg-primary px-6 text-[15px] text-white shadow-none hover:bg-primary-hover">
                  Discuss your technology roadmap
                </Button>
              }
            />
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-black/10 bg-white lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-navigation" className="border-t border-black/10 pb-5 pt-3 lg:hidden">
            <nav className="grid gap-1" aria-label="Mobile navigation">
              {mobileGroups.map((group) => {
                const isOpen = openMobileGroup === group.label;
                return (
                  <div key={group.label}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileGroup((current) => (current === group.label ? null : group.label))
                      }
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base text-black/70 transition-colors hover:text-primary"
                      aria-expanded={isOpen}
                    >
                      {group.label}
                      <ChevronDown
                        className={cn('h-4 w-4 transition-transform duration-300', isOpen && 'rotate-180')}
                      />
                    </button>
                    {isOpen && (
                      <div className="grid gap-0.5 pb-1 pl-3">
                        {group.items.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="rounded-xl px-3 py-2.5 text-[15px] leading-snug text-black/60 transition-colors hover:text-primary"
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {simpleLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(navLinkClass, 'rounded-xl px-3 py-3 text-base after:bottom-2')}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3">
              <ContactForm
                formspreeId="mjkazjpv"
                trigger={
                  <Button className="h-12 w-full rounded-xl bg-primary text-white hover:bg-primary-hover">
                    Discuss your technology roadmap
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                }
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
