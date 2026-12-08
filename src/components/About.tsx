import { softwarePipeline, SoftwareTool } from '../data/siteContent';

function SoftwareLogo({ id }: { id: SoftwareTool['id'] }) {
  switch (id) {
    case 'premiere':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="7"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="-0.5"
          >
            Pr
          </text>
        </svg>
      );

    case 'after-effects':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="7"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="-0.5"
          >
            Ae
          </text>
        </svg>
      );

    case 'photoshop':
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="7"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="-0.5"
          >
            Ps
          </text>
        </svg>
      );

    case 'fl-studio':
      // Recognisable monochromatic FL Studio fruit/pepper silhouette
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
          <path
            d="M23.5 5.5C24.2 8.2 22.8 10.6 20.6 11.4C22.9 11.1 25.4 11.8 27.1 13.5C30.4 16.8 29.4 23.8 24.4 29.4C20.2 34.1 14.3 36.2 10.9 33.8C8.9 32.4 9.2 29.6 11.4 27.6C14.1 25.1 17.5 22.4 17.8 17.9C18 15.2 16.9 13.4 16.2 12.4C17.8 11.4 19.7 11.1 20.6 11.4C19.6 9.3 20.5 6.8 23.5 5.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M21 11.2C23.5 10.2 25.8 8.3 27 6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'blender':
      // Recognisable monochromatic Blender 3-arm aperture mark
      return (
        <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10" aria-hidden="true">
          <circle cx="22.5" cy="22.5" r="8.5" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="22.5" cy="22.5" r="3.4" fill="currentColor" />
          <path
            d="M17.2 15.8L9.5 10.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M23.8 14L17.4 8.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M14.2 22.5H6.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[#262626] bg-[#0D0D0D] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Compact Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Software &amp;{' '}
            <span className="font-editorial font-light italic text-[#FF6838]">
              Creative Pipeline
            </span>
          </h2>
          <p className="mt-2.5 font-sans text-sm text-[#A1A1A1] sm:text-base">
            Tools behind every frame, transition, and visual.
          </p>
        </div>

        {/* Minimal Horizontal Software Row (Desktop 5-col, Tablet 5-col/3-col, Mobile 2-col) */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 sm:mt-12 sm:grid-cols-3 md:grid-cols-5">
          {softwarePipeline.map((tool, idx) => (
            <div
              key={tool.id}
              className={`group flex flex-col items-center text-center ${
                idx === softwarePipeline.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="text-white/75 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-[#FF6838]">
                <SoftwareLogo id={tool.id} />
              </div>
              <span className="mt-3 font-sans text-xs font-medium tracking-wide text-[#A1A1A1] transition-colors duration-300 group-hover:text-white sm:text-sm">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
