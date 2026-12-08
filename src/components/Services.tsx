import {
  Aperture,
  BookOpen,
  Clapperboard,
  Scissors,
  Sparkles,
  Video,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface OrbitalCapability {
  label: string;
  icon: LucideIcon;
  angleDeg: number;
  floatDelay: string;
}

const CAPABILITIES: OrbitalCapability[] = [
  { label: 'Video Editing', icon: Scissors, angleDeg: 0, floatDelay: '0s' },
  { label: 'VSL & Sales Video Editing', icon: Clapperboard, angleDeg: 60, floatDelay: '-1.1s' },
  { label: 'Motion Graphics', icon: Sparkles, angleDeg: 120, floatDelay: '-2.2s' },
  { label: 'Talking Head Editing', icon: Video, angleDeg: 180, floatDelay: '-3.3s' },
  { label: 'Creative Storytelling', icon: BookOpen, angleDeg: 240, floatDelay: '-4.4s' },
  { label: 'Visual Direction', icon: Aperture, angleDeg: 300, floatDelay: '-5.5s' },
];

export function Services() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-[#262626] bg-[#0D0D0D] py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle Ambient Orange Lighting Behind Orbital Center */}
      <div
        aria-hidden="true"
        className="ambient-orange-radial absolute left-1/2 top-[58%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Compact Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Creative{' '}
            <span className="font-editorial font-light italic text-[#FF6838]">
              Capabilities
            </span>
          </h2>
          <p className="mt-2.5 font-sans text-sm text-[#A1A1A1] sm:text-base">
            From the first idea to the final frame.
          </p>
        </div>

        {/* Orbital Composition */}
        <div className="relative mx-auto mt-6 flex h-[360px] w-full max-w-[680px] items-center justify-center [--orbit-r:126px] sm:mt-8 sm:h-[460px] sm:[--orbit-r:182px] lg:h-[520px] lg:[--orbit-r:216px]">
          {/* Subtle Circular Orbital Guides */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[calc(var(--orbit-r)*2)] w-[calc(var(--orbit-r)*2)] rounded-full border border-white/[0.07]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[calc(var(--orbit-r)*1.28)] w-[calc(var(--orbit-r)*1.28)] rounded-full border border-dashed border-white/[0.05]"
          />

          {/* Stationary Central Portrait */}
          <div className="relative z-20 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full bg-[#FF6838]/20 blur-xl"
            />
            <div className="relative h-[78px] w-[78px] overflow-hidden rounded-full border border-white/15 bg-[#151515] shadow-[0_0_40px_rgba(255,104,56,0.16)] ring-1 ring-[#FF6838]/25 sm:h-[104px] sm:w-[104px] lg:h-[122px] lg:w-[122px]">
              <img
                src="/images/7.jpg"
                alt="JAY.UNCUTS — Editor & Motion Designer"
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-[1.32] object-cover object-[46%_34%]"
              />
            </div>
          </div>

          {/* Continuously Rotating Orbital Ring (pointer-events-none so hover stays crisp) */}
          <div
            className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
              reducedMotion ? '' : 'orbit-spin'
            }`}
          >
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.label}
                  className="absolute"
                  style={{
                    transform: `rotate(${cap.angleDeg}deg) translateY(calc(var(--orbit-r) * -1)) rotate(-${cap.angleDeg}deg)`,
                  }}
                >
                  {/* Counter-rotates at exact inverse speed so icons & labels stay upright */}
                  <div className={reducedMotion ? '' : 'orbit-counter-spin'}>
                    <div
                      className={reducedMotion ? '' : 'orbit-float'}
                      style={reducedMotion ? undefined : { animationDelay: cap.floatDelay }}
                    >
                      <div
                        tabIndex={0}
                        className="glass-surface group pointer-events-auto flex w-[108px] cursor-default flex-col items-center gap-1.5 rounded-md px-2.5 py-2 text-center transition-all duration-300 hover:border-[#FF6838]/75 hover:shadow-[0_0_24px_rgba(255,104,56,0.22)] focus-visible:outline-none sm:w-auto sm:max-w-[185px] sm:flex-row sm:gap-2.5 sm:px-3.5 sm:py-2.5 sm:text-left"
                      >
                        <Icon
                          strokeWidth={1.6}
                          className="h-3.5 w-3.5 shrink-0 text-[#A1A1A1] transition-colors duration-300 group-hover:text-[#FF6838] group-focus-visible:text-[#FF6838] sm:h-4 sm:w-4"
                        />
                        <span className="font-sans text-[10px] font-medium leading-tight text-white/90 transition-colors duration-300 group-hover:text-white sm:text-xs">
                          {cap.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
