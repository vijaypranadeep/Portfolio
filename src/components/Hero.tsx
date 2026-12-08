import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0D0D0D] pb-10 pt-24 sm:pb-12 sm:pt-28 lg:pt-32"
    >
      {/* Cinematic Featured Background Layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -top-10 h-[115%] w-full overflow-hidden"
      >
        <img
          src={siteConfig.heroMedia.posterUrl}
          alt=""
          className="h-full w-full object-cover object-center opacity-45 contrast-110 saturate-90"
        />
        {videoAvailable && !reducedMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={siteConfig.heroMedia.posterUrl}
            onError={() => setVideoAvailable(false)}
            className="absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-screen"
          >
            <source src={siteConfig.heroMedia.mp4Url} type="video/mp4" />
          </video>
        )}

        {/* Ambient editorial light gradient + readability vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#0D0D0D]/55 to-[#0D0D0D]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/95 via-[#0D0D0D]/60 to-[#0D0D0D]/30" />
        <div className="ambient-orange-radial absolute -right-24 top-1/4 h-[520px] w-[520px] rounded-full blur-[90px]" />
        <div className="ambient-orange-soft absolute -left-32 bottom-0 h-[440px] w-[440px] rounded-full blur-[110px]" />
      </div>

      {/* Subtle Analog Film Grain */}
      <div className="film-grain fixed inset-0 z-10 opacity-80" aria-hidden="true" />

      {/* Main Editorial Headline Composition */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-12">
            {/* Desktop & Tablet Integrated Editorial Photograph (right of "isn't") */}
            <div
              aria-hidden="true"
              className="hero-reveal pointer-events-none hidden sm:block sm:absolute sm:-top-3 sm:right-0 sm:z-10 sm:w-[37%] lg:-top-6 lg:right-0 lg:w-[38%] lg:max-w-[480px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:radial-gradient(ellipse_at_60%_46%,black_42%,transparent_86%)]">
                <img
                  src="/images/hero-editor.jpg"
                  alt=""
                  className="h-full w-full object-cover object-[70%_32%] brightness-[0.86] contrast-[1.12] saturate-[0.88] sepia-[0.14] hue-rotate-[-8deg]"
                />
                {/* Restrained warm amber/burnt-orange grade on monitor & studio highlights */}
                <div
                  className="absolute inset-0 mix-blend-soft-light"
                  style={{
                    background:
                      'radial-gradient(ellipse at 28% 48%, rgba(255, 104, 56, 0.24) 0%, rgba(255, 138, 76, 0.1) 46%, transparent 78%)',
                  }}
                />
                <div className="absolute inset-0 bg-[#FF6838]/[0.06] mix-blend-color" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/70" />
              </div>
            </div>

            <h1 className="relative z-20 max-w-[1280px]">
              <span className="hero-reveal block font-display text-[clamp(2.65rem,7.2vw,6.8rem)] font-semibold leading-[0.94] tracking-tightest text-white">
                Your brand isn’t
              </span>
              <span className="hero-reveal block font-display text-[clamp(2.65rem,7.2vw,6.8rem)] font-semibold leading-[0.94] tracking-tightest text-white sm:pl-[6vw] lg:pl-[9vw]">
                another project in
              </span>
              <span className="hero-reveal block font-display text-[clamp(2.65rem,7.2vw,6.8rem)] font-semibold leading-[0.94] tracking-tightest text-white">
                someone’s queue.
              </span>
              <span className="hero-reveal mt-3 block font-editorial text-[clamp(3.1rem,8.2vw,7.8rem)] font-light italic leading-[0.92] tracking-editorial text-[#FF6838] sm:mt-4 sm:pl-[12vw] lg:pl-[22vw]">
                Treat it that way.
              </span>
            </h1>

            {/* Mobile Graceful Fallback Placement */}
            <div
              aria-hidden="true"
              className="hero-reveal pointer-events-none mt-6 w-full max-w-[360px] sm:hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden [mask-image:radial-gradient(ellipse_at_58%_48%,black_45%,transparent_90%)]">
                <img
                  src="/images/hero-editor.jpg"
                  alt=""
                  className="h-full w-full object-cover object-[68%_32%] brightness-[0.86] contrast-[1.12] saturate-[0.88] sepia-[0.14] hue-rotate-[-8deg]"
                />
                <div
                  className="absolute inset-0 mix-blend-soft-light"
                  style={{
                    background:
                      'radial-gradient(ellipse at 28% 48%, rgba(255, 104, 56, 0.24) 0%, rgba(255, 138, 76, 0.1) 46%, transparent 78%)',
                  }}
                />
                <div className="absolute inset-0 bg-[#FF6838]/[0.06] mix-blend-color" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/60" />
              </div>
            </div>
          </div>

          {/* Supporting Copy + CTAs */}
          <div className="hero-reveal lg:col-span-6 lg:col-start-1">
            <p className="space-y-1 font-sans text-base font-normal leading-relaxed text-[#A1A1A1] sm:text-lg">
              <span className="block">Every motion with intention.</span>
              <span className="block">Every frame with purpose.</span>
              <span className="block">Every cut with a reason.</span>
            </p>
          </div>

          <div className="hero-reveal flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
            <a
              href="#work"
              className="accent-orange-gradient group inline-flex items-center gap-3 rounded-md px-7 py-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0D0D] shadow-[0_12px_36px_rgba(255,104,56,0.22)] transition-all duration-300 hover:brightness-110"
            >
              <span>EXPLORE MY WORK</span>
              <Play className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="glass-surface group inline-flex items-center gap-3 rounded-md px-7 py-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-[#FF6838]/70 hover:text-[#FF6838]"
            >
              <span>LET’S COLLABORATE</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="hero-reveal flex items-center border-t border-[#262626]/80 pt-5">
          <a
            href="#collaborations"
            className="group inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#A1A1A1] transition-colors hover:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-[4px] border border-[#262626] transition-colors group-hover:border-[#FF6838] group-hover:text-[#FF6838]">
              <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" />
            </span>
            <span>Scroll to Explore</span>
          </a>
        </div>
      </div>
    </section>
  );
}
