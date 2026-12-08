import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { PORTFOLIO_CATEGORY_META, PortfolioProject } from '../data/portfolio';
import { ModalVideoStage } from './VideoFrame';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/90 p-4 backdrop-blur-xl sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[92vh] w-full max-w-5xl overflow-y-auto"
          >
            {/* Top Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0D0D0D]/85 px-5 py-4 backdrop-blur-xl sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF6838]">
                  {project.indexNumber} /{' '}
                  {PORTFOLIO_CATEGORY_META[project.category].displayTitle ?? project.category}
                </span>
                {project.formatNote && (
                  <span className="glass-surface px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-[0.16em] text-white">
                    {project.aspectRatio}
                  </span>
                )}
                {project.isPlaceholder && (
                  <span className="rounded-[4px] border border-[#262626] bg-[#151515]/80 px-2 py-0.5 font-sans text-[10px] uppercase tracking-[0.16em] text-[#A1A1A1]">
                    Placeholder Cut
                  </span>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="glass-surface flex h-9 w-9 items-center justify-center text-white transition-colors hover:border-[#FF6838] hover:text-[#FF6838]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Aspect-Ratio-Aware Video Playback Stage */}
            <ModalVideoStage
              aspectRatio={project.aspectRatio}
              mp4Url={project.mp4Url}
              embedUrl={project.embedUrl}
              poster={project.thumbnail}
              title={project.title}
              audioDisabled={project.audioDisabled}
              defaultMutedToggle={project.defaultMutedToggle}
            />

            {/* Project Editorial Details */}
            {project.hideModalTechnicalMeta ? (
              <div className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl"
                  >
                    {project.title}
                  </h3>
                  {project.clientHandle && (
                    <p className="mt-2 font-sans text-sm text-[#A1A1A1]">
                      Made for{' '}
                      {project.clientUrl ? (
                        <a
                          href={project.clientUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white transition-colors hover:text-[#FF6838]"
                        >
                          {project.clientHandle}
                        </a>
                      ) : (
                        <span className="text-white">{project.clientHandle}</span>
                      )}
                    </p>
                  )}
                </div>

                <a
                  href="#contact"
                  onClick={onClose}
                  className="accent-orange-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0D0D] transition-all hover:brightness-110"
                >
                  <span>Inquire About a Similar Project</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl"
                  >
                    {project.title}
                  </h3>
                  {project.clientHandle && (
                    <p className="mt-2 font-sans text-sm text-[#A1A1A1]">
                      Made for <span className="text-white">{project.clientHandle}</span>
                    </p>
                  )}
                  {project.description && (
                    <p className="mt-4 font-sans text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                      {project.description}
                    </p>
                  )}
                </div>

                <div className="space-y-6 border-t border-white/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A1A1A1]">
                        Duration
                      </p>
                      <p className="mt-1 font-sans text-sm font-medium text-white">
                        {project.duration}
                      </p>
                    </div>
                    {project.formatNote && (
                      <div>
                        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A1A1A1]">
                          Format
                        </p>
                        <p className="mt-1 font-sans text-sm font-medium text-white">
                          {project.formatNote}
                        </p>
                      </div>
                    )}
                  </div>

                  {project.deliverables.length > 0 && (
                    <div>
                      <p className="mb-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A1A1A1]">
                        Scope &amp; Deliverables
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {project.deliverables.map((item) => (
                          <li
                            key={item}
                            className="glass-surface px-3 py-1.5 font-sans text-xs text-white"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <a
                    href="#contact"
                    onClick={onClose}
                    className="accent-orange-gradient inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0D0D] transition-all hover:brightness-110"
                  >
                    <span>Inquire About a Similar Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
