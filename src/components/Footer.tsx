import { Star } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenAudit: () => void;
}

export function Footer({ onOpenAudit }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#eaf1fa] pt-14 pb-10">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1fr] gap-10 pb-12">
          {/* Brand Summary */}
          <div>
            <a
              href="#hero"
              className="inline-flex items-center gap-2.5 text-[#0f1d33] font-display font-bold text-[19px] tracking-tight"
            >
              <BrandMark className="w-8 h-8" />
              <span>Pitchline</span>
            </a>
            <p className="mt-4 text-[14.5px] leading-[1.6] text-[#526580] max-w-[300px]">
              Investor-ready LinkedIn positioning, visual overhauls, and outreach playbooks for seed to Series B founders.
            </p>
            <p className="mt-4 text-[13.5px] font-medium text-[#0f1d33]">
              <a
                href="mailto:hello@pitchline.co"
                className="hover:text-[#0d6efd] transition-colors"
              >
                hello@pitchline.co
              </a>
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-display font-bold text-[14px] text-[#0f1d33] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#526580]">
              <li>
                <a href="#problems" className="hover:text-[#0d6efd] transition-colors">
                  Why profiles leak replies
                </a>
              </li>
              <li>
                <a href="#solution" className="hover:text-[#0d6efd] transition-colors">
                  The Signal Method
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#0d6efd] transition-colors">
                  Founder reviews
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#0d6efd] transition-colors">
                  Deliverables &amp; ROI
                </a>
              </li>
            </ul>
          </div>

          {/* Process Column */}
          <div>
            <h4 className="font-display font-bold text-[14px] text-[#0f1d33] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#526580]">
              <li>
                <a href="#process" className="hover:text-[#0d6efd] transition-colors">
                  How it works
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#0d6efd] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="hover:text-[#0d6efd] transition-colors cursor-pointer"
                >
                  Book a free audit
                </button>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#0d6efd] transition-colors">
                  Request teardown
                </a>
              </li>
            </ul>
          </div>

          {/* Trust & Rating Summary Card */}
          <div className="rounded-2xl bg-[#f6faff] border border-[#e3ecf8] p-5 self-start">
            <div className="flex items-center gap-1 text-[#159947]" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-5 h-5 rounded-[4px] bg-[#159947] text-white inline-flex items-center justify-center"
                >
                  <Star className="w-3 h-3 fill-current" />
                </span>
              ))}
            </div>
            <p className="mt-3 font-display font-bold text-[15px] text-[#0f1d33] tabular-nums">
              Rated 4.9 / 5.0
            </p>
            <p className="mt-1 text-[13px] text-[#526580] leading-snug">
              Across 84 Pre-Seed, Seed, and Series A founder profile overhauls.
            </p>
            <p className="mt-3 pt-3 border-t border-[#e3ecf8] text-[12px] font-medium text-[#33455e]">
              7-day guaranteed delivery · Flat one-time fee
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 border-t border-[#edf2f9] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#64748b]">
          <p>© {new Date().getFullYear()} Pitchline Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#faq" className="hover:text-[#0f1d33] transition-colors">
              Privacy
            </a>
            <a href="#faq" className="hover:text-[#0f1d33] transition-colors">
              Terms
            </a>
            <a href="#hero" className="hover:text-[#0d6efd] transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
