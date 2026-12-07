import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { VIDEO_PROJECTS, VideoProject } from '../data/projects';
import { buildWhatsAppUrl } from '../data/studio';

interface VideoLightboxProps {
  project: VideoProject | null;
  onClose: () => void;
  onSelectProject: (project: VideoProject) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function VideoLightbox({
  project,
  onClose,
  onSelectProject,
}: VideoLightboxProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = VIDEO_PROJECTS.findIndex((p) => p.id === project.id);
        const next = VIDEO_PROJECTS[(idx + 1) % VIDEO_PROJECTS.length];
        onSelectProject(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = VIDEO_PROJECTS.findIndex((p) => p.id === project.id);
        const prev =
          VIDEO_PROJECTS[(idx - 1 + VIDEO_PROJECTS.length) % VIDEO_PROJECTS.length];
        onSelectProject(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  useEffect(() => {
    if (!project || !videoRef.current) return;
    const videoEl = videoRef.current;
    setCurrentTime(0);
    setIsPlaying(true);

    videoEl.play().catch(() => {
      videoEl.muted = true;
      setIsMuted(true);
      videoEl.play().catch(() => setIsPlaying(false));
    });
  }, [project]);

  if (!project) return null;

  const currentIdx = VIDEO_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    VIDEO_PROJECTS[(currentIdx - 1 + VIDEO_PROJECTS.length) % VIDEO_PROJECTS.length];
  const nextProject = VIDEO_PROJECTS[(currentIdx + 1) % VIDEO_PROJECTS.length];

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (el) el.muted = next;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const t = Number(e.target.value);
    setCurrentTime(t);
    if (videoRef.current) videoRef.current.currentTime = t;
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const enquiryMessage = `Hello Manoj, I watched "${project.title}" (${project.category}) on MANOJ / VISUALS and would like to discuss a similar edit for my brand.`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} cinema viewer`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0B0B0F] shadow-[0_40px_120px_rgba(0,0,0,0.95)] lg:grid-cols-12"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cinema viewer"
          className="absolute right-3.5 top-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121217]/90 text-[#F4F1EA] transition-colors hover:border-[#D4AF6E] hover:text-[#E2C285]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Full Uncropped Video Stage */}
        <div className="relative flex flex-col items-center justify-center bg-[#050507] p-4 sm:p-6 lg:col-span-7">
          <div className="relative flex w-full items-center justify-center">
            <video
              ref={videoRef}
              key={project.id}
              src={project.videoSrc}
              poster={project.posterSrc}
              muted={isMuted}
              loop
              playsInline
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onClick={togglePlay}
              className="max-h-[68vh] w-auto max-w-full cursor-pointer rounded-xl object-contain shadow-2xl"
            />
          </div>

          {/* Theater Controls */}
          <div className="mt-4 w-full max-w-md space-y-2.5 rounded-xl border border-white/[0.08] bg-[#111115] px-4 py-3">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek video timeline"
              className="cinema-scrubber w-full"
              style={{
                background: `linear-gradient(to right, #D4AF6E ${progressPct}%, rgba(255,255,255,0.2) ${progressPct}%)`,
                height: '3px',
                borderRadius: '999px',
              }}
            />

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#18181F] text-[#F4F1EA] transition-colors hover:border-[#D4AF6E]"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#18181F] text-[#F4F1EA] transition-colors hover:border-[#D4AF6E]"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <span className="ml-1 font-mono text-xs tabular-nums text-[#A39D91]">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  aria-label="Previous project"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#18181F] text-[#F4F1EA] transition-colors hover:border-[#D4AF6E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  aria-label="Next project"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#18181F] text-[#F4F1EA] transition-colors hover:border-[#D4AF6E]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Project Notes & Direct Enquiry */}
        <div className="flex flex-col justify-between border-t border-white/[0.08] p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#D4AF6E]">
              <span className="font-mono tabular-nums">PROJECT {project.index}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>{project.category}</span>
            </div>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F4F1EA] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#C8B288]">{project.subtitle}</p>

            <p className="mt-5 text-sm leading-relaxed text-[#A8A195]">
              {project.description}
            </p>

            <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#8E877B]">Format</dt>
                <dd className="font-mono tabular-nums text-[#E8E3D9]">
                  {project.aspectRatio} · {project.fps}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#8E877B]">Duration</dt>
                <dd className="font-mono tabular-nums text-[#E8E3D9]">{project.duration}</dd>
              </div>
              <div className="pt-2">
                <dt className="text-xs text-[#8E877B]">Editing &amp; Motion Techniques</dt>
                <dd className="mt-1 text-sm text-[#E8E3D9]">{project.craft}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <a
              href={buildWhatsAppUrl(enquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF6E] px-5 py-3 text-sm font-semibold text-[#060607] transition-all duration-200 hover:bg-[#E4C589]"
            >
              <span>Request a Similar Edit on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
