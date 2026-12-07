import { useState } from 'react';
import { ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { BRAND, WEBSITE_CONCEPTS, buildWhatsAppUrl } from '../data/studio';

export function WebsiteShowcase() {
  const [selectedConceptId, setSelectedConceptId] = useState(WEBSITE_CONCEPTS[0].id);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [frameLoaded, setFrameLoaded] = useState(false);

  const activeConcept =
    WEBSITE_CONCEPTS.find((c) => c.id === selectedConceptId) ?? WEBSITE_CONCEPTS[0];

  return (
    <section
      id="websites"
      className="border-t border-white/[0.08] bg-[#060607] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF6E]">
              Digital Experience &amp; Web Design
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Website concepts built for high-value local and luxury businesses.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9C9588]">
              Alongside video production, I design conversion-focused business websites for jewellery brands, real estate developments, restaurants, and fitness clubs.
            </p>
          </div>

          <a
            href={BRAND.websiteShowcaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 self-start rounded-lg bg-[#D4AF6E] px-5 py-3 text-sm font-semibold text-[#060607] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E4C589] hover:shadow-[0_0_24px_rgba(212,175,110,0.28)] lg:self-auto"
          >
            <span>Open Live Website Showcase</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Split Showcase: 4 Industry Concepts + Live Interactive Frame */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Industry Concepts */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3">
              {WEBSITE_CONCEPTS.map((concept) => {
                const active = concept.id === selectedConceptId;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => setSelectedConceptId(concept.id)}
                    className={`w-full rounded-xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF6E] ${
                      active
                        ? 'border-[#D4AF6E]/55 bg-[#121216] shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
                        : 'border-white/[0.08] bg-[#0B0B0E] hover:border-white/[0.18] hover:bg-[#0F0F14]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-medium tracking-wider ${
                          active ? 'text-[#D4AF6E]' : 'text-[#8E877B]'
                        }`}
                      >
                        {concept.sector}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-colors ${
                          active ? 'text-[#D4AF6E]' : 'text-[#5D574E]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[#F4F1EA]">
                      {concept.headline}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9C9588]">
                      {concept.summary}
                    </p>
                    <p className="mt-3 text-[11px] font-medium text-[#7A7469]">
                      {concept.highlights}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0D0D11] p-5">
              <p className="text-xs text-[#8E877B]">Selected Concept Focus</p>
              <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
                Need a custom website for <span className="text-[#D4AF6E]">{activeConcept.sector}</span>?
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hello Manoj, I viewed your website showcase and want to discuss a custom website concept for my ${activeConcept.sector.toLowerCase()} business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF6E] hover:underline"
              >
                <span>Request a Website Consultation on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Live Embedded Preview Frame */}
          <div className="flex flex-col rounded-2xl border border-white/[0.1] bg-[#0D0D11] p-3 sm:p-4 lg:col-span-7">
            {/* Browser Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <a
                  href={BRAND.websiteShowcaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate font-mono text-xs text-[#A39D91] transition-colors hover:text-[#D4AF6E]"
                >
                  premium-business-websites-sandy.vercel.app
                </a>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center rounded-lg border border-white/[0.08] bg-[#070709] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    aria-label="Desktop preview"
                    className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                      viewportMode === 'desktop'
                        ? 'bg-[#1D1D24] text-[#D4AF6E]'
                        : 'text-[#8E877B] hover:text-[#F4F1EA]'
                    }`}
                  >
                    <Monitor className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    aria-label="Mobile preview"
                    className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                      viewportMode === 'mobile'
                        ? 'bg-[#1D1D24] text-[#D4AF6E]'
                        : 'text-[#8E877B] hover:text-[#F4F1EA]'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" />
                  </button>
                </div>

                <a
                  href={BRAND.websiteShowcaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/[0.12] bg-[#141419] px-3 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#D4AF6E] hover:text-[#E2C285]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Responsive Frame Viewport */}
            <div className="relative mt-3 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#060608] min-h-[460px] sm:min-h-[540px]">
              {!frameLoaded && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <p className="text-xs font-mono tracking-wider text-[#D4AF6E]">
                    Loading live showcase...
                  </p>
                  <p className="mt-2 max-w-xs text-xs text-[#8E877B]">
                    If your browser blocks embedded previews, use the Visit button above to open the live portfolio directly.
                  </p>
                </div>
              )}
              <iframe
                src={BRAND.websiteShowcaseUrl}
                title="MANOJ / VISUALS Website Development Showcase"
                loading="lazy"
                onLoad={() => setFrameLoaded(true)}
                className={`h-[540px] border-0 bg-white transition-all duration-300 ${
                  viewportMode === 'mobile'
                    ? 'w-[375px] max-w-full rounded-xl shadow-2xl'
                    : 'w-full'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
