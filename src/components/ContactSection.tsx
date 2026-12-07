import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/studio';

const PROJECT_TYPES = [
  'Cinematic Promotional Reel',
  'Motion Graphics',
  'Product & Jewellery Video',
  'Real Estate Promo Video',
  'Brand Film / Gym Promo',
  'Business Website Design',
];

export function ContactSection() {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [brandName, setBrandName] = useState('');
  const [briefNote, setBriefNote] = useState('');
  const [copied, setCopied] = useState(false);

  const composedMessage = [
    `Hello Manoj, I would like to start a ${selectedType} project with MANOJ / VISUALS.`,
    brandName.trim() ? `Brand / Business: ${brandName.trim()}.` : '',
    briefNote.trim() ? `Project brief: ${briefNote.trim()}` : '',
    'Please share your availability and next steps.',
  ]
    .filter(Boolean)
    .join(' ');

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.whatsappDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#09090C] py-20 sm:py-28"
    >
      {/* Subtle Gold Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[#D4AF6E]/[0.07] blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Studio Invitation */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF6E]">
                Start a Project
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-5xl leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Ready to make your next release{' '}
                <span className="font-serif italic font-medium text-[#E2C285]">
                  impossible to scroll
                </span>
                ?
              </h2>
              <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#9C9588]">
                Send your raw footage link, campaign goal, or website concept directly on WhatsApp. Every enquiry is answered personally to map out timeline, pacing, and deliverables.
              </p>
            </div>

            {/* Direct WhatsApp Card */}
            <div className="mt-10 rounded-2xl border border-white/[0.1] bg-[#0E0E13] p-6 sm:p-7">
              <p className="text-xs font-medium text-[#8E877B]">Direct WhatsApp</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xl font-medium tabular-nums text-[#F4F1EA] transition-colors hover:text-[#D4AF6E] sm:text-2xl"
                >
                  {BRAND.whatsappDisplay}
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#16161D] px-3.5 py-2 text-xs font-medium text-[#E5E0D6] transition-colors hover:border-[#D4AF6E]/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4AF6E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9C9588]" aria-hidden="true" />
                      <span>Copy Number</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF6E] px-6 py-3 text-sm font-semibold text-[#060607] transition-all duration-200 hover:bg-[#E4C589] hover:shadow-[0_0_28px_rgba(212,175,110,0.3)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Pre-filled Enquiry Composer */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.1] bg-[#0E0E13] p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-[#F4F1EA]">
                Prepare Your Project Enquiry
              </h3>
              <p className="mt-1 text-sm text-[#8E877B]">
                Select your project focus below to pre-fill your WhatsApp message automatically.
              </p>

              {/* Project Type Selector */}
              <div className="mt-6">
                <span className="block text-xs font-medium text-[#C8B288]">
                  Project Category
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PROJECT_TYPES.map((type) => {
                    const active = selectedType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`min-h-[42px] rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#D4AF6E] ${
                          active
                            ? 'border-[#D4AF6E] bg-[#1C1A15] text-[#E2C285]'
                            : 'border-white/[0.08] bg-[#141419] text-[#A39D91] hover:border-white/[0.18] hover:text-[#F4F1EA]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Brand & Brief Inputs */}
              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="brand-name"
                    className="block text-xs font-medium text-[#C8B288]"
                  >
                    Your Name or Brand (Optional)
                  </label>
                  <input
                    id="brand-name"
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g., Aurelia Jewels or Apex Realty"
                    className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#08080B] px-4 py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#5F5A52] focus:border-[#D4AF6E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-brief"
                    className="block text-xs font-medium text-[#C8B288]"
                  >
                    Brief &amp; Timeline (Optional)
                  </label>
                  <textarea
                    id="project-brief"
                    rows={3}
                    value={briefNote}
                    onChange={(e) => setBriefNote(e.target.value)}
                    placeholder="Share reel count, reference style, or target launch date..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-white/[0.1] bg-[#08080B] px-4 py-2.5 text-sm text-[#F4F1EA] placeholder:text-[#5F5A52] focus:border-[#D4AF6E] focus:outline-none"
                  />
                </div>
              </div>

              {/* Live Message Preview */}
              <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#08080B] p-4">
                <p className="text-[11px] font-medium text-[#8E877B]">
                  Pre-filled WhatsApp Message
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CFC8BC]">
                  &ldquo;{composedMessage}&rdquo;
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(composedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF6E] px-6 py-3 text-sm font-semibold text-[#060607] transition-all duration-200 hover:bg-[#E4C589] hover:shadow-[0_0_28px_rgba(212,175,110,0.3)]"
              >
                <span>Send Enquiry on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
