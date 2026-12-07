import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { VIDEO_PROJECTS, VideoProject } from '../data/projects';
import { BRAND, buildWhatsAppUrl } from '../data/studio';

interface HeroProps {
  activeVideoId: string | null;
  onActivateVideo: (id: string | null) => void;
  onOpenLightbox: (project: VideoProject) => void;
}

const HERO_SPOTLIGHTS = VIDEO_PROJECTS.filter((p) => p.featured);

const MARQUEE_ITEMS = [
  'Professional Video Editing',
  'Cinematic Promotional Reels',
  'Motion Graphics',
  'Product & Jewellery Videos',
  'Real Estate Promotional Videos',
  'Social Media Video Content',
  'Brand Films & Business Promos',
];

export function Hero({ activeVideoId, onActivateVideo, onOpenLightbox }: HeroProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const spotlight = HERO_SPOTLIGHTS[selectedIndex] ?? VIDEO_PROJECTS[0];
  const heroInstanceId = `hero-${spotlight.id}`;
  const isPlaying = activeVideoId === heroInstanceId;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (isPlaying) {
      el.play().catch(() => {
        onActivateVideo(null);
      });
    } else {
      el.pause();
    }
  }, [isPlaying, spotlight.id, onActivateVideo]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      onActivateVideo(null);
    } else {
      onActivateVideo(heroInstanceId);
    }
  };

  const handleSelectSpotlight = (idx: number) => {
    setSelectedIndex(idx);
    onActivateVideo(null);
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.07]">
      {/* Subtle luxury studio radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[620px] w-[620px] rounded-full bg-[#D4AF6E]/[0.08] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-[420px] w-[420px] rounded-full bg-[#D4AF6E]/[0.04] blur-[130px]"
      />

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        {/* Left Column: Editorial Statement & Dual CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-7"
        >
          <div className="space-y-7">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#C8B288]">
              {BRAND.title} <span aria-hidden="true" className="mx-2 text-white/25">·</span> {BRAND.tagline}
            </p>

            <h1
              className="max-w-3xl font-semibold tracking-[-0.03em] text-[#F4F1EA] leading-[0.98]"
              style={{
                fontSize: 'clamp(2.55rem, 5.2vw, 4.65rem)',
                textWrap: 'balance',
              }}
            >
              MAKE IT{' '}
              <span className="font-serif italic font-medium text-[#E2C285] tracking-[-0.01em]">
                IMPOSSIBLE
              </span>{' '}
              TO SCROLL.
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A8A195]">
              I transform raw footage into cinematic visual stories that capture attention, communicate value and elevate brands.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#D4AF6E] px-6 py-3 text-sm font-semibold text-[#060607] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E4C589] hover:shadow-[0_0_28px_rgba(212,175,110,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6E]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#D4AF6E]/40 bg-[#111115] px-6 py-3 text-sm font-semibold text-[#F4F1EA] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#D4AF6E] hover:bg-[#18181E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6E]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#D4AF6E]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Grounded Studio Credentials Strip */}
          <div className="mt-12 border-t border-white/[0.08] pt-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="text-xs text-[#8E877B]">Craft Focus</p>
                <p className="mt-1 text-sm font-medium text-[#E8E3D9]">
                  Reels, Motion &amp; Brand Films
                </p>
              </div>
              <div>
                <p className="text-xs text-[#8E877B]">Delivery Standard</p>
                <p className="mt-1 text-sm font-medium text-[#E8E3D9]">
                  Original Color &amp; Sound Grade
                </p>
              </div>
              <div>
                <p className="text-xs text-[#8E877B]">Direct Studio Line</p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block font-mono text-sm font-medium tabular-nums text-[#D4AF6E] hover:underline"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Cinema Reel Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center lg:col-span-5"
        >
          <div className="w-full max-w-[356px] rounded-2xl border border-white/[0.1] bg-[#0D0D11] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            {/* Vertical Reel Viewport */}
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#070709]">
              <video
                ref={videoRef}
                key={spotlight.id}
                src={spotlight.videoSrc}
                poster={spotlight.posterSrc}
                muted={isMuted}
                loop
                playsInline
                preload="none"
                onClick={handleTogglePlay}
                className="h-full w-full cursor-pointer object-cover"
                aria-label={`${spotlight.title} preview reel`}
              />

              {/* Subtle gradient scrim for legible controls */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30"
              />

              {/* Top Overlay Metadata (Zero-Pill unboxed) */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-3.5 text-[11px] font-mono tabular-nums text-[#E5E0D6]/90">
                <span>REEL {spotlight.index}</span>
                <span>{spotlight.duration}</span>
              </div>

              {/* Center Play Affordance when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={`Play ${spotlight.title}`}
                  className="group absolute inset-0 flex items-center justify-center focus-visible:outline-none"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF6E]/55 bg-[#060607]/75 text-[#E2C285] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#D4AF6E] group-hover:text-[#060607]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </button>
              )}

              {/* Bottom Controls & Title */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#D4AF6E]">{spotlight.category}</p>
                  <p className="truncate text-sm font-semibold text-[#F4F1EA]">
                    {spotlight.title}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[#D4AF6E]"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[#D4AF6E]"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(spotlight)}
                    aria-label={`Expand ${spotlight.title} in cinema viewer`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/60 text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[#D4AF6E]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Spotlight Reel Switcher */}
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {HERO_SPOTLIGHTS.map((item, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSpotlight(idx)}
                    className={`rounded-lg px-2.5 py-2 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF6E] ${
                      active
                        ? 'bg-[#191815] text-[#E2C285] border border-[#D4AF6E]/40'
                        : 'bg-transparent text-[#8E877B] border border-transparent hover:bg-white/[0.04] hover:text-[#E5E0D6]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] tabular-nums opacity-75">
                      {item.index}
                    </span>
                    <span className="block truncate text-[11px] font-medium">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="overflow-hidden border-t border-white/[0.07] bg-[#09090B] py-3.5">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-[0.14em] text-[#9C9588]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#D4AF6E]/60">
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
