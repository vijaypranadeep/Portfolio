import { collaboratorProfiles, CollaboratorProfile } from '../data/collaborators';
import { useReducedMotion } from '../hooks/useReducedMotion';

function CollaboratorItem({ profile }: { profile: CollaboratorProfile }) {
  return (
    <a
      href={profile.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${profile.displayName} (${profile.handle}) on Instagram`}
      className="group inline-flex shrink-0 items-center gap-3 px-4 py-1 focus-visible:outline-none sm:gap-3.5 sm:px-6 lg:px-8"
    >
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#151515] transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF6838]/75 sm:h-[52px] sm:w-[52px]">
        <img
          src={profile.image}
          alt={profile.displayName}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${
            profile.isLogo ? 'object-contain' : 'object-cover'
          }`}
        />
      </span>

      <span className="flex flex-col leading-tight">
        <span className="font-display text-sm font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#FF6838] whitespace-nowrap">
          {profile.displayName}
        </span>
        <span className="mt-0.5 font-sans text-xs text-[#A1A1A1] whitespace-nowrap">
          {profile.handle}
        </span>
      </span>
    </a>
  );
}

export function Collaborations() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="collaborations"
      aria-label="Past Collaborations"
      className="relative overflow-hidden border-t border-[#262626] bg-[#0D0D0D] py-7 sm:py-8"
    >
      {/* Compact Header */}
      <div className="mx-auto mb-4 flex max-w-[1440px] flex-wrap items-baseline gap-x-4 gap-y-1 px-5 sm:mb-5 sm:px-8 lg:px-12">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF6838]">
          PAST COLLABORATIONS
        </p>
        <h2 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
          Previously Collaborated{' '}
          <span className="font-editorial font-light italic text-[#FF6838]">With</span>
        </h2>
      </div>

      {/* Continuous Right-to-Left Marquee (or static row if reduced motion is enabled) */}
      {reducedMotion ? (
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-y-4 px-5 sm:px-8 lg:px-12">
          {collaboratorProfiles.map((profile) => (
            <CollaboratorItem key={profile.id} profile={profile} />
          ))}
        </div>
      ) : (
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="marquee-track flex w-max items-center">
            {collaboratorProfiles.map((profile) => (
              <CollaboratorItem key={`a-${profile.id}`} profile={profile} />
            ))}
            {collaboratorProfiles.map((profile) => (
              <CollaboratorItem key={`b-${profile.id}`} profile={profile} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
