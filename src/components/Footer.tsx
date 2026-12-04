import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react';
import logo from '@/assets/intelliwave-logo.svg';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#ececea] px-4 pb-6 pt-16 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1500px] border-t border-black/10 pt-10">
        <div className="grid gap-12 pb-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <a href="/" className="inline-flex items-center gap-3" aria-label="Intelliwave home">
              <img src={logo} alt="" className="h-9 w-auto" />
              <span className="text-xl font-medium tracking-[-0.02em]">Intelliwave</span>
            </a>
            <p className="mt-6 max-w-md text-sm leading-7 text-black/50">
              A specialist technology partner helping UK wealth managers and financial advice firms modernise client acquisition, adviser operations, data and responsible AI.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:justify-self-end lg:gap-16">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-black/35">Navigate</p>
              <div className="mt-4 grid gap-3 text-sm text-black/58">
                <a href="/#services" className="hover:text-black">Services</a>
                <a href="/services/quantum-readiness" className="hover:text-black">Quant Safe</a>
                <a href="/#approach" className="hover:text-black">Approach</a>
                <a href="/#about" className="hover:text-black">About</a>
                <a href="/#contact" className="hover:text-black">Contact</a>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-black/35">Connect</p>
              <div className="mt-4 grid gap-3 text-sm text-black/58">
                <a href="mailto:contact@intelliwave.co" className="inline-flex items-center gap-2 hover:text-black">
                  <Mail className="h-4 w-4" />
                  contact@intelliwave.co
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  United Kingdom
                </span>
                <a
                  href="https://www.linkedin.com/company/intelliwaveco/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-black"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-black/10 py-6 text-xs text-black/38 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Intelliwave. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/legal/privacy" className="hover:text-black">Privacy</a>
            <a href="/legal/terms" className="hover:text-black">Terms</a>
            <a href="/legal/security" className="hover:text-black">Security</a>
            <a href="/accessibility" className="hover:text-black">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
