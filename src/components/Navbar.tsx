import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-cinema ${
          scrolled
            ? 'border-b border-white/10 bg-[#0D0D0D]/75 py-3.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'border-b border-transparent bg-gradient-to-b from-[#080808]/90 via-[#080808]/40 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Mark */}
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
            aria-label="JAY.UNCUTS — Back to top"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF6838] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
              {siteConfig.brandName}
            </span>
          </a>

          {/* Desktop Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#A1A1A1] transition-colors duration-300 hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[#FF6838] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-md border border-white/12 bg-[#151515]/60 px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#FF6838] hover:bg-[#FF6838] hover:text-[#0D0D0D] md:inline-flex"
            >
              <span>LET’S WORK TOGETHER</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#262626] bg-[#151515] text-white transition-colors hover:border-[#FF6838] md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] px-6 pb-10 pt-24 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5 border-t border-[#262626] pt-8">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  className="flex items-baseline justify-between border-b border-[#262626]/70 pb-4 font-display text-3xl font-semibold tracking-tight text-white transition-colors hover:text-[#FF6838]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-[#A1A1A1]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#A1A1A1]">
                <span className="h-2 w-2 rounded-full bg-[#FF6838]" />
                <span>{siteConfig.availabilityStatus}</span>
              </div>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#FF6838] px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0D0D] transition-opacity hover:opacity-90"
              >
                <span>LET’S WORK TOGETHER</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
