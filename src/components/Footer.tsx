import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-[#262626] bg-[#080808] py-12 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-[#262626] pb-10">
          <a href="#top" className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#FF6838]" />
            <span className="font-display text-2xl font-semibold tracking-tight text-white">
              {siteConfig.brandName}
            </span>
          </a>
          <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-[#A1A1A1]">
            Independent video editor and motion graphics designer working with brands, creators,
            and agencies worldwide.
          </p>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 font-sans text-xs text-[#A1A1A1] sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.brandName}. All rights reserved.</p>
          <p className="font-editorial text-sm italic text-[#A1A1A1]">
            Crafted frame by frame.
          </p>
        </div>
      </div>
    </footer>
  );
}
