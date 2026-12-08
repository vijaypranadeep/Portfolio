import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AudioLines,
  AudioWaveform,
  ChevronDown,
  CircleCheck,
  FileText,
  FolderOpen,
  Layers,
  MonitorPlay,
  RefreshCcw,
  SlidersHorizontal,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ProcessIconId, processSteps } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<ProcessIconId, LucideIcon> = {
  intake: FolderOpen,
  edit: SlidersHorizontal,
  'audio-clean': AudioLines,
  storyboard: FileText,
  motion: Layers,
  'sound-design': AudioWaveform,
  draft: MonitorPlay,
  revisions: RefreshCcw,
  delivery: CircleCheck,
};

// Compact isometric geometry (bottom-left -> top-right) sized to leave clean room for right-side titles
const SVG_W = 820;
const SVG_H = 385;
const DX = 26;
const DY = 14.5;
const BLOCK_H = 22;
const STEP_X = 52;
const STEP_Y = 30;
const START_X = 56;
const START_Y = 326;

function getStepCenter(index: number) {
  return {
    cx: START_X + index * STEP_X,
    cy: START_Y - index * STEP_Y,
  };
}

/**
 * Computes non-overlapping hover description coordinates (%) inside the 820x385 composition.
 */
function getTooltipStyle(index: number): { left: string; top: string } {
  const { cx, cy } = getStepCenter(index);
  if (index <= 3) {
    // Steps 01-04: directly above the active block's stem
    const x = Math.max(16, cx - 28);
    const y = Math.max(16, cy - 190);
    return {
      left: `${(x / SVG_W) * 100}%`,
      top: `${(y / SVG_H) * 100}%`,
    };
  }
  // Steps 05-09: cleanly to the left of the active block in the open upper-left space
  const xMap = [16, 16, 48, 96, 148];
  const x = xMap[index - 4] ?? 16;
  return {
    left: `${(x / SVG_W) * 100}%`,
    top: `${(16 / SVG_H) * 100}%`,
  };
}

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.iso-step', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.055,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.iso-staircase-wrap',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const progressionPoints = processSteps
    .map((_, idx) => {
      const { cx, cy } = getStepCenter(idx);
      return `${cx},${cy}`;
    })
    .join(' ');

  const activeStep = hoveredIndex !== null ? processSteps[hoveredIndex] : null;
  const ActiveIcon = activeStep ? ICON_MAP[activeStep.icon] : null;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#262626] bg-[#0D0D0D] py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle Ambient Orange Depth Behind Upper Staircase */}
      <div
        aria-hidden="true"
        className="ambient-orange-soft absolute right-10 top-16 h-[380px] w-[380px] rounded-full blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Compact Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:mb-10 lg:flex-row lg:items-end">
          <div>
            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              What Happens After You Send Me{' '}
              <span className="font-editorial font-light italic text-[#FF6838]">
                Your Footage?
              </span>
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#A1A1A1]">
            This is the process I follow to turn your footage into a polished video, from the
            initial edit to the final delivery.
          </p>
        </div>

        {/* Desktop & Tablet Ascending 9-Step Isometric Staircase + Flat HTML Title Overlay */}
        <div
          className="iso-staircase-wrap relative mx-auto hidden w-full max-w-[1060px] aspect-[820/385] md:block"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Layer 1 (z-10): Isometric Staircase Blocks, Stems, & Icons */}
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="relative z-10 h-full w-full select-none overflow-visible"
            role="img"
            aria-label="Nine-stage ascending isometric post-production workflow"
          >
            <defs>
              <linearGradient id="isoTopDefault" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#262626" />
                <stop offset="100%" stopColor="#191919" />
              </linearGradient>
              <linearGradient id="isoTopActive" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#352018" />
                <stop offset="100%" stopColor="#22140F" />
              </linearGradient>
              <linearGradient id="isoBeam" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <linearGradient id="isoBeamActive" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="rgba(255,104,56,0.22)" />
                <stop offset="100%" stopColor="rgba(255,104,56,0)" />
              </linearGradient>
            </defs>

            {/* Restrained Orange Progression Line */}
            <polyline
              points={progressionPoints}
              fill="none"
              stroke="rgba(255, 104, 56, 0.28)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              transform="translate(0, 38)"
            />

            {processSteps.map((step, idx) => {
              const { cx, cy } = getStepCenter(idx);
              const isActive = idx === hoveredIndex;
              const Icon = ICON_MAP[step.icon];

              const topPts = `${cx},${cy - DY} ${cx + DX},${cy} ${cx},${cy + DY} ${cx - DX},${cy}`;
              const leftPts = `${cx - DX},${cy} ${cx},${cy + DY} ${cx},${cy + DY + BLOCK_H} ${cx - DX},${cy + BLOCK_H}`;
              const rightPts = `${cx},${cy + DY} ${cx + DX},${cy} ${cx + DX},${cy + BLOCK_H} ${cx},${cy + DY + BLOCK_H}`;

              const stemTopY = cy - 50;

              return (
                <g
                  key={step.number}
                  className="iso-step cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(idx)}
                >
                  {/* Subtle vertical light column */}
                  <rect
                    x={cx - 13}
                    y={stemTopY}
                    width={26}
                    height={50}
                    fill={isActive ? 'url(#isoBeamActive)' : 'url(#isoBeam)'}
                  />

                  {/* Isometric Block Faces */}
                  <polygon
                    points={leftPts}
                    fill={isActive ? '#1A1310' : '#141414'}
                    stroke={isActive ? 'rgba(255,104,56,0.45)' : 'rgba(255,255,255,0.08)'}
                    strokeWidth="0.9"
                  />
                  <polygon
                    points={rightPts}
                    fill={isActive ? '#120D0B' : '#0E0E0E'}
                    stroke={isActive ? 'rgba(255,104,56,0.35)' : 'rgba(255,255,255,0.06)'}
                    strokeWidth="0.9"
                  />
                  <polygon
                    points={topPts}
                    fill={isActive ? 'url(#isoTopActive)' : 'url(#isoTopDefault)'}
                    stroke={isActive ? '#FF6838' : 'rgba(255,255,255,0.14)'}
                    strokeWidth={isActive ? '1.3' : '0.9'}
                  />

                  {/* Step Number on Left Face */}
                  <text
                    x={cx - DX * 0.5}
                    y={cy + DY * 0.5 + BLOCK_H * 0.58}
                    textAnchor="middle"
                    fill={isActive ? '#FF6838' : '#FFFFFF'}
                    fontFamily="Inter, system-ui, sans-serif"
                    fontWeight="600"
                    fontSize="9.5"
                    letterSpacing="0.06em"
                    transform="skewY(27.5)"
                    style={{
                      transformOrigin: `${cx - DX * 0.5}px ${cy + DY * 0.5 + BLOCK_H * 0.58}px`,
                    }}
                  >
                    {step.number}
                  </text>

                  {/* Vertical Stem & Circular Icon Badge */}
                  <line
                    x1={cx}
                    y1={cy - 1.5}
                    x2={cx}
                    y2={stemTopY + 13}
                    stroke={isActive ? '#FF6838' : 'rgba(255,255,255,0.22)'}
                    strokeWidth="1"
                  />
                  <circle
                    cx={cx}
                    cy={cy - 1.5}
                    r="2"
                    fill={isActive ? '#FF6838' : 'rgba(255,255,255,0.45)'}
                  />
                  <circle
                    cx={cx}
                    cy={stemTopY}
                    r="13"
                    fill={isActive ? '#1D120E' : '#141414'}
                    stroke={isActive ? '#FF6838' : 'rgba(255,255,255,0.18)'}
                    strokeWidth="1.15"
                  />

                  <foreignObject x={cx - 8} y={stemTopY - 8} width="16" height="16">
                    <div className="flex h-full w-full items-center justify-center">
                      <Icon
                        strokeWidth={1.75}
                        className={`h-3 w-3 transition-colors duration-200 ${
                          isActive ? 'text-[#FF6838]' : 'text-white/80'
                        }`}
                      />
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>

          {/* Layer 2 (z-20): Flat, Readable Screen-Space Stage Titles Positioned Outside Blocks */}
          <div className="pointer-events-none absolute inset-0 z-20">
            {processSteps.map((step, idx) => {
              const { cx, cy } = getStepCenter(idx);
              const isActive = idx === hoveredIndex;

              // Positioned to the right of block (x >= cx + 36) and below next block's lowest tip (y >= cy + 12)
              const leftPct = ((cx + 38) / SVG_W) * 100;
              const topPct = ((cy + 14) / SVG_H) * 100;

              return (
                <button
                  key={step.number}
                  type="button"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="pointer-events-auto absolute flex items-center gap-2 whitespace-nowrap text-left transition-colors duration-200 focus-visible:outline-none"
                >
                  <span
                    aria-hidden="true"
                    className={`hidden h-px w-2.5 transition-colors duration-200 lg:inline-block ${
                      isActive ? 'bg-[#FF6838]' : 'bg-white/20'
                    }`}
                  />
                  <span className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#FF6838] lg:text-xs">
                    {step.number}
                  </span>
                  <span className="font-sans text-[11px] text-white/30 lg:text-xs">—</span>
                  <span
                    className={`font-sans text-[11px] font-medium tracking-[-0.01em] transition-colors duration-200 lg:text-[13px] ${
                      isActive ? 'text-white' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Layer 3 (z-30): Hover-Only Description Popover */}
          <AnimatePresence mode="wait">
            {activeStep && ActiveIcon && hoveredIndex !== null && (
              <motion.div
                key={activeStep.number}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={getTooltipStyle(hoveredIndex)}
                className="glass-panel pointer-events-none absolute z-30 w-[260px] rounded-md border-[#FF6838]/40 p-4 lg:w-[290px]"
              >
                <div className="flex items-center gap-2">
                  <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#FF6838]">
                    {activeStep.number}
                  </span>
                  <ActiveIcon strokeWidth={1.65} className="h-3.5 w-3.5 shrink-0 text-[#FF6838]" />
                  <span className="font-display text-sm font-semibold text-white">
                    {activeStep.title}
                  </span>
                </div>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#A1A1A1]">
                  {activeStep.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Compact Vertical Sequence (< 768px, tap to expand one description at a time) */}
        <div className="relative pl-6 md:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-2 top-3 w-px bg-gradient-to-b from-[#FF6838]/60 via-[#262626] to-[#FF6838]/60"
          />

          <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {processSteps.map((step, idx) => {
              const isOpen = mobileOpenIndex === idx;
              const Icon = ICON_MAP[step.icon];

              return (
                <div key={step.number} className="relative py-3.5">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[21px] top-5 h-2.5 w-2.5 rounded-full border ${
                      isOpen
                        ? 'border-[#FF6838] bg-[#FF6838]'
                        : 'border-[#FF6838]/60 bg-[#0D0D0D]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 text-left focus-visible:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-sans text-xs font-semibold tracking-[0.16em] ${
                          isOpen ? 'text-[#FF6838]' : 'text-[#A1A1A1]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <Icon
                        strokeWidth={1.65}
                        className={`h-4 w-4 shrink-0 ${
                          isOpen ? 'text-[#FF6838]' : 'text-white/75'
                        }`}
                      />
                      <span className="font-display text-base font-semibold text-white">
                        {step.title}
                      </span>
                    </div>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#A1A1A1] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF6838]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2.5 pl-7 font-sans text-xs leading-relaxed text-[#A1A1A1]">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
