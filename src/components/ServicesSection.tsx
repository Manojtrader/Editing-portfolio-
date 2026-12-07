import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/studio';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-white/[0.08] bg-[#09090C] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Lead Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF6E]">
              Capabilities
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Every cut serves the story. Every frame serves the brand.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9C9588]">
              From tactile product commercials to architectural real estate films and kinetic motion design, each project is tailored for visual clarity and audience retention.
            </p>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <a
                href={buildWhatsAppUrl(
                  'Hello Manoj, I would like to discuss your video editing and motion graphics services for an upcoming project.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#D4AF6E]/45 bg-[#121216] px-5 py-2.5 text-sm font-semibold text-[#E2C285] transition-all duration-200 hover:border-[#D4AF6E] hover:bg-[#D4AF6E] hover:text-[#060607]"
              >
                <span>Discuss a Service</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Editorial Numbered Services Ledger */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {SERVICES.map((service) => {
                const serviceMsg = `Hello Manoj, I am interested in your "${service.title}" service and would like to share my project details.`;
                return (
                  <div
                    key={service.number}
                    className="group grid grid-cols-1 gap-4 py-7 transition-colors duration-200 sm:grid-cols-12 sm:items-start sm:gap-6"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-mono text-sm font-medium tabular-nums text-[#D4AF6E]">
                        {service.number}.
                      </span>
                    </div>

                    <div className="sm:col-span-7">
                      <h3 className="text-lg font-semibold tracking-tight text-[#F4F1EA] transition-colors group-hover:text-[#E2C285] sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9C9588]">
                        {service.description}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[#7A7469]">
                        {service.deliverables}
                      </p>
                    </div>

                    <div className="flex sm:col-span-3 sm:justify-end">
                      <a
                        href={buildWhatsAppUrl(serviceMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#C8B288] transition-colors hover:text-[#F4F1EA] whitespace-nowrap shrink-0"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
