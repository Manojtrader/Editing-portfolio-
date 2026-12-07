import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { VideoProject } from '../data/projects';

interface VideoCardProps {
  project: VideoProject;
  isActive: boolean;
  onActivate: (id: string | null) => void;
  onOpenLightbox: (project: VideoProject) => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VideoCard({
  project,
  isActive,
  onActivate,
  onOpenLightbox,
}: VideoCardProps) {
  const [hasLoadedVideo, setHasLoadedVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const instanceId = `card-${project.id}`;

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isActive) {
      videoEl
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch(() => {
          // If unmuted autoplay is blocked by browser policy, fallback to muted playback
          videoEl.muted = true;
          setIsMuted(true);
          videoEl.play().catch(() => {
            setIsPlaying(false);
            onActivate(null);
          });
        });
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  }, [isActive, onActivate]);

  const handleTogglePlay = () => {
    if (!hasLoadedVideo) {
      setHasLoadedVideo(true);
      setIsBuffering(true);
      onActivate(instanceId);
      return;
    }

    if (isActive && isPlaying) {
      onActivate(null);
    } else {
      onActivate(instanceId);
    }
  };

  const handleToggleMute = () => {
    const videoEl = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoEl) {
      videoEl.muted = nextMuted;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <article className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0D0D11] p-3 transition-all duration-300 hover:border-[#D4AF6E]/45 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
      {/* 9:16 Vertical Media Frame */}
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#070709]">
        {!hasLoadedVideo ? (
          <img
            src={project.posterSrc}
            alt={`${project.title} — ${project.subtitle}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <video
            ref={videoRef}
            src={project.videoSrc}
            poster={project.posterSrc}
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onWaiting={() => setIsBuffering(true)}
            onCanPlay={() => setIsBuffering(false)}
            onClick={handleTogglePlay}
            className="h-full w-full cursor-pointer object-cover"
            aria-label={`${project.title} video player`}
          />
        )}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/35 transition-opacity duration-300"
        />

        {/* Top Index & Timecode (Clean Unboxed Typography) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-3.5 pt-3 text-[11px] font-mono tabular-nums text-[#F4F1EA]/85">
          <span>{project.index}</span>
          <span>
            {hasLoadedVideo && duration > 0
              ? `${formatSeconds(currentTime)} / ${formatSeconds(duration)}`
              : project.duration}
          </span>
        </div>

        {/* Center Play Trigger when Paused or Idle */}
        {(!isActive || !isPlaying) && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={`Play ${project.title}`}
            className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D4AF6E]"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF6E]/55 bg-[#060607]/75 text-[#E2C285] backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:bg-[#D4AF6E] group-hover:text-[#060607]">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </button>
        )}

        {/* Buffering Feedback */}
        {isActive && isBuffering && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
            <span className="text-xs font-mono tracking-wider text-[#E2C285]">
              Loading reel...
            </span>
          </div>
        )}

        {/* Bottom Playback Controls Bar */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 px-3 pb-3 pt-6">
          {hasLoadedVideo && (
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label={`Seek ${project.title}`}
              className="cinema-scrubber w-full"
              style={{
                background: `linear-gradient(to right, #D4AF6E ${progressPct}%, rgba(255,255,255,0.22) ${progressPct}%)`,
                height: '3px',
                borderRadius: '999px',
              }}
            />
          )}

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isActive && isPlaying ? `Pause ${project.title}` : `Play ${project.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/65 text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[#D4AF6E] hover:text-[#E2C285]"
              >
                {isActive && isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" />
                )}
              </button>

              {hasLoadedVideo && (
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? `Unmute ${project.title}` : `Mute ${project.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/65 text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[#D4AF6E] hover:text-[#E2C285]"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(project)}
              aria-label={`Open ${project.title} in theater mode`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 px-3 text-xs font-medium text-[#F4F1EA] backdrop-blur-sm transition-colors hover:border-[#D4AF6E] hover:text-[#E2C285]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Theater</span>
            </button>
          </div>
        </div>
      </div>

      {/* Card Editorial Metadata & Breakdown */}
      <div className="flex flex-1 flex-col justify-between px-1.5 pb-1.5 pt-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#C8B288]">
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="font-mono tabular-nums text-[#8E877B]">{project.aspectRatio}</span>
          </div>

          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[#F4F1EA] transition-colors group-hover:text-[#E2C285]">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-[#A8A195]">{project.subtitle}</p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#8E877B]">
            {project.description}
          </p>
        </div>

        <div className="mt-4 border-t border-white/[0.07] pt-3 text-[11px] font-medium text-[#9C9588]">
          {project.craft}
        </div>
      </div>
    </article>
  );
}
