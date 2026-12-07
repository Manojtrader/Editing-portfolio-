import { useMemo, useState } from 'react';
import {
  PROJECT_CATEGORIES,
  ProjectCategory,
  VIDEO_PROJECTS,
  VideoProject,
} from '../data/projects';
import { VideoCard } from './VideoCard';

interface PortfolioGridProps {
  activeVideoId: string | null;
  onActivateVideo: (id: string | null) => void;
  onOpenLightbox: (project: VideoProject) => void;
}

export function PortfolioGrid({
  activeVideoId,
  onActivateVideo,
  onOpenLightbox,
}: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return VIDEO_PROJECTS;
    return VIDEO_PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (category: ProjectCategory) => {
    setSelectedCategory(category);
    onActivateVideo(null);
  };

  return (
    <section id="work" className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28">
      {/* Section Header & Segmented Filter Tabs */}
      <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF6E]">
            Selected Video Work
          </p>
          <h2
            className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Original edits crafted for attention and conversion.
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9C9588]">
            Play any reel directly inside its frame or expand to full Theater Mode. Only one reel plays at a time so every cut and sound cue stays crisp.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter video projects by discipline"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0D0D11] p-1.5 self-start lg:self-auto"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D4AF6E] ${
                  active
                    ? 'bg-[#D4AF6E] text-[#060607] font-semibold'
                    : 'text-[#A39D91] hover:bg-white/[0.05] hover:text-[#F4F1EA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive 1 -> 2 -> 3 Column Reel Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {filteredProjects.map((project) => (
          <VideoCard
            key={project.id}
            project={project}
            isActive={activeVideoId === `card-${project.id}`}
            onActivate={onActivateVideo}
            onOpenLightbox={onOpenLightbox}
          />
        ))}
      </div>
    </section>
  );
}
