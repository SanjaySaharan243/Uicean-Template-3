import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onOpenAudit: () => void;
}

const NAV_LINKS = [
  { label: 'Problems', href: '#problems' },
  { label: 'Solution', href: '#solution' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenAudit }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-2.5 sm:pt-3 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 sm:gap-8 max-w-[740px] rounded-full bg-white/95 backdrop-blur-md border border-white/80 pl-2 sm:pl-2.5 pr-1.5 sm:pr-2 py-1.5 transition-all duration-200 ${
          scrolled
            ? 'nav-pill-shadow ring-1 ring-[#0d6efd]/10'
            : 'nav-pill-shadow'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          className="flex items-center gap-2 text-[#0f1d33] font-display font-bold text-[15.5px] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d6efd] rounded-full pr-1"
        >
          <BrandMark className="w-7 h-7 shrink-0" />
          <span>Pitchline</span>
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#33455e] hover:text-[#0d6efd] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0d6efd] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d6efd] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button (+ mobile menu toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAudit}
            className="btn-sky-primary px-4 sm:px-5 py-2 rounded-full text-white text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d6efd]"
          >
            Book Audit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#33455e] hover:bg-[#eff7ff] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-auto mt-2 max-w-[360px] rounded-2xl bg-white/98 backdrop-blur-md border border-[#dbeeff] p-3 nav-pill-shadow">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-4 py-2.5 rounded-xl text-[14px] font-medium text-[#0f1d33] hover:bg-[#eff7ff] hover:text-[#0d6efd] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
