import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/studio';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Websites', href: '#websites' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#060607]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="text-base sm:text-lg font-semibold tracking-[0.12em] text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF6E]"
        >
          MANOJ <span className="text-[#D4AF6E]">/</span> VISUALS
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A39D91]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF6E] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#D4AF6E] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF6E] px-4 py-2 text-xs font-semibold tracking-wide text-[#060607] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E4C589] hover:shadow-[0_0_24px_rgba(212,175,110,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6E]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#111115] text-[#F4F1EA] md:hidden transition-colors hover:border-[#D4AF6E]/50 focus-visible:outline-2 focus-visible:outline-[#D4AF6E]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-white/[0.08] bg-[#0B0B0E] px-5 py-5 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-white/[0.06] py-2 text-base font-medium text-[#E5E0D6] transition-colors hover:text-[#D4AF6E]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#8E877B]" aria-hidden="true" />
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4AF6E] px-5 py-3 text-sm font-semibold text-[#060607] transition-colors hover:bg-[#E4C589]"
            >
              <span>Start a Project on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="pt-1 text-center text-xs text-[#8E877B]">
              {BRAND.title} · {BRAND.whatsappDisplay}
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
