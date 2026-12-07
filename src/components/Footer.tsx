import { ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/studio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060607] py-12">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
        <div>
          <a
            href="#top"
            className="text-base font-semibold tracking-[0.12em] text-[#F4F1EA]"
          >
            MANOJ <span className="text-[#D4AF6E]">/</span> VISUALS
          </a>
          <p className="mt-1.5 text-xs text-[#8E877B]">
            {BRAND.title} · {BRAND.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#9C9588]"
        >
          <a href="#work" className="transition-colors hover:text-[#F4F1EA]">
            Work
          </a>
          <a href="#services" className="transition-colors hover:text-[#F4F1EA]">
            Services
          </a>
          <a href="#websites" className="transition-colors hover:text-[#F4F1EA]">
            Websites
          </a>
          <a
            href={BRAND.websiteShowcaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#D4AF6E]"
          >
            <span>Website Showcase</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono tabular-nums text-[#D4AF6E] transition-colors hover:text-[#E4C589]"
          >
            <span>{BRAND.whatsappDisplay}</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </nav>

        <p className="text-xs text-[#6B665D]">
          &copy; {new Date().getFullYear()} {BRAND.name}
        </p>
      </div>
    </footer>
  );
}
