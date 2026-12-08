import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  siteConfig.email
)}`;

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#262626] bg-[#0D0D0D] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle Ambient Orange Depth Lighting Behind Contact Panels */}
      <div
        aria-hidden="true"
        className="ambient-orange-radial absolute -right-24 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Headline & Social */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Have a project worth{' '}
              <span className="font-editorial font-light italic text-[#FF6838]">
                executing?
              </span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
              For projects that demand thoughtful editing, precise motion, and clear visual
              direction.
            </p>

            <div className="mt-10 border-t border-[#262626] pt-7">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A1A1A1]">
                Social
              </p>
              <div className="mt-3">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface inline-flex items-center gap-1.5 px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-[#FF6838] hover:text-[#FF6838]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Balanced WhatsApp & Gmail Contact Options */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {/* Option 1: WhatsApp */}
            <div className="glass-panel flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A1A1A1]">
                  PHONE
                </p>
                <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.65rem]">
                  {siteConfig.phoneDisplay}
                </p>
              </div>

              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-orange-gradient group mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-md px-5 py-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0D0D0D] shadow-[0_12px_32px_rgba(255,104,56,0.2)] transition-all duration-300 hover:brightness-110"
              >
                <span>LET’S BUILD SOMETHING</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Option 2: Gmail Compose */}
            <div className="glass-panel flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A1A1A1]">
                  GMAIL
                </p>
                <p className="mt-3 break-all font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {siteConfig.email}
                </p>
              </div>

              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-[#FF6838]/75 bg-[#FF6838]/10 px-5 py-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#FF6838] transition-all duration-300 hover:bg-[#FF6838] hover:text-[#0D0D0D]"
              >
                <span>DROP A MAIL</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
