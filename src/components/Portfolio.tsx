import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  GalleryLayoutMode,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CATEGORY_META,
  PortfolioCategory,
  PortfolioFilter,
  PortfolioProject,
  portfolioProjects,
} from '../data/portfolio';
import { ProjectModal } from './ProjectModal';
import { VideoFrame } from './VideoFrame';

const ORDERED_CATEGORIES: PortfolioCategory[] = [
  'VSL’s and launch videos',
  'talking head + motion graphics',
  'pure motion graphics & voice overs',
  'lyrical edits & montages',
];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All Work');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleGroups = useMemo(() => {
    const categoriesToShow =
      activeFilter === 'All Work' ? ORDERED_CATEGORIES : [activeFilter];

    return categoriesToShow.map((category) => ({
      meta: PORTFOLIO_CATEGORY_META[category],
      projects: portfolioProjects.filter((item) => item.category === category),
    }));
  }, [activeFilter]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'All Work': portfolioProjects.length,
    };
    for (const cat of ORDERED_CATEGORIES) {
      counts[cat] = portfolioProjects.filter((p) => p.category === cat).length;
    }
    return counts;
  }, []);

  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-[#262626] bg-[#0D0D0D] py-20 sm:py-28 lg:py-36"
    >
      {/* Subtle Ambient Orange Depth Lighting */}
      <div
        aria-hidden="true"
        className="ambient-orange-soft absolute -right-40 top-24 h-[620px] w-[620px] rounded-full blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="ambient-orange-soft absolute -left-48 bottom-48 h-[560px] w-[560px] rounded-full blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF6838]">
            01 / SELECTED WORK
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Cuts built to hold
            <span className="mt-1 block font-editorial text-[clamp(4.25rem,13vw,9.5rem)] font-light italic leading-[0.86] tracking-editorial text-[#FF6838] sm:mt-2">
              attention.
            </span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio Categories"
          className="mb-14 flex flex-wrap gap-2.5 border-y border-white/10 py-5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 font-sans text-xs tracking-[0.06em] transition-all duration-300 ${
                  isActive
                    ? 'accent-orange-gradient font-semibold text-[#0D0D0D] shadow-[0_8px_24px_rgba(255,104,56,0.22)]'
                    : 'glass-surface font-medium text-[#A1A1A1] hover:border-white/25 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] tabular-nums ${
                    isActive ? 'text-[#0D0D0D]/80' : 'text-[#A1A1A1]/70'
                  }`}
                >
                  ({categoryCounts[category]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Format-Aware Category Galleries */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-20 sm:space-y-24"
          >
            {visibleGroups.map(({ meta, projects }) => (
              <div key={meta.category} className="space-y-8">
                {/* Category Subheader */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#262626] pb-4 sm:flex-row sm:items-end">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF6838]">
                        {meta.indexLabel}
                      </span>
                      {meta.formatLabel && (
                        <>
                          <span className="text-[#262626]">/</span>
                          <span className="glass-surface px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#A1A1A1]">
                            {meta.formatLabel}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {meta.displayTitle ?? meta.category}
                    </h3>
                  </div>

                  {meta.summary && (
                    <p className="max-w-md font-sans text-xs leading-relaxed text-[#A1A1A1] sm:text-sm">
                      {meta.summary}
                    </p>
                  )}
                </div>

                {/* Layout-Matched Gallery Grid */}
                <CategoryGalleryGrid
                  layoutMode={meta.layoutMode}
                  minimalCards={Boolean(meta.minimalCards)}
                  projects={projects}
                  onSelect={setSelectedProject}
                />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Cinematic Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

function CategoryGalleryGrid({
  layoutMode,
  minimalCards = false,
  projects,
  onSelect,
}: {
  layoutMode: GalleryLayoutMode;
  minimalCards?: boolean;
  projects: PortfolioProject[];
  onSelect: (project: PortfolioProject) => void;
}) {
  if (layoutMode === 'vertical-9-16') {
    return (
      <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {projects.map((project) => (
          <PortfolioCard
            key={project.id}
            project={project}
            compactMeta
            minimal={minimalCards}
            onSelect={onSelect}
          />
        ))}
      </div>
    );
  }

  if (layoutMode === 'mixed-editorial') {
    // Pairs 16:9 (7 cols) with 4:3 (5 cols) so both native formats stay aligned without cropping
    return (
      <div className="grid grid-cols-1 items-start gap-x-7 gap-y-12 md:grid-cols-12 lg:gap-x-9">
        {projects.map((project) => (
          <PortfolioCard
            key={project.id}
            project={project}
            gridClass={project.aspectRatio === '4:3' ? 'md:col-span-5' : 'md:col-span-7'}
            minimal={minimalCards}
            onSelect={onSelect}
          />
        ))}
      </div>
    );
  }

  // Landscape 16:9 Gallery (VSL's and launch videos)
  return (
    <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
      {projects.map((project) => (
        <PortfolioCard
          key={project.id}
          project={project}
          minimal={minimalCards}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

function PortfolioCard({
  project,
  gridClass = '',
  compactMeta = false,
  minimal = false,
  onSelect,
}: {
  project: PortfolioProject;
  gridClass?: string;
  compactMeta?: boolean;
  minimal?: boolean;
  onSelect: (project: PortfolioProject) => void;
}) {
  const hasSoundToggle = Boolean(project.defaultMutedToggle);

  const cardFooter = (
    <div className="mt-4 flex items-start justify-between gap-3 border-b border-[#262626]/70 pb-4">
      <div className="min-w-0">
        {!minimal && (
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#FF6838]">
            {project.formatNote}
          </p>
        )}
        <h4
          className={`font-display font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#FF6838] ${
            minimal ? 'mt-0.5' : 'mt-1.5'
          } ${compactMeta ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}
        >
          {project.title}
        </h4>
        {project.clientHandle && (
          <p className="mt-1 font-sans text-xs tracking-[0.02em] text-[#A1A1A1] sm:text-sm">
            Made for <span className="text-white/85">{project.clientHandle}</span>
          </p>
        )}
        {!minimal && project.description && (
          <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed text-[#A1A1A1] sm:text-sm">
            {project.description}
          </p>
        )}
      </div>
      <span className="glass-surface mt-1 flex h-8 w-8 shrink-0 items-center justify-center text-[#A1A1A1] transition-all duration-300 group-hover:border-[#FF6838] group-hover:bg-[#FF6838] group-hover:text-[#0D0D0D]">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </div>
  );

  return (
    <article className={`group ${gridClass}`}>
      {hasSoundToggle ? (
        <div className="block w-full text-left">
          <VideoFrame
            aspectRatio={project.aspectRatio}
            thumbnail={project.thumbnail}
            alt={project.title}
            videoPreviewUrl={project.videoPreviewUrl}
            topLeftBadge={minimal ? undefined : `${project.indexNumber} / ${project.duration}`}
            topRightBadge={minimal ? undefined : project.aspectRatio}
            enableSoundToggle
            preferPosterAtRest={project.preferPosterAtRest}
            onOpen={() => onSelect(project)}
          />
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="block w-full text-left focus-visible:outline-none"
          >
            {cardFooter}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="block w-full text-left focus-visible:outline-none"
        >
          <VideoFrame
            aspectRatio={project.aspectRatio}
            thumbnail={project.thumbnail}
            alt={project.title}
            videoPreviewUrl={project.videoPreviewUrl}
            topLeftBadge={minimal ? undefined : `${project.indexNumber} / ${project.duration}`}
            topRightBadge={minimal ? undefined : project.aspectRatio}
          />
          {cardFooter}
        </button>
      )}
    </article>
  );
}
