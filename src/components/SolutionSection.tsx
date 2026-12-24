import { useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { TEARDOWN_TABS } from '../data/content';

interface SolutionSectionProps {
  onOpenAudit: () => void;
}

export function SolutionSection({ onOpenAudit }: SolutionSectionProps) {
  const [activeId, setActiveId] = useState(TEARDOWN_TABS[0].id);
  const current =
    TEARDOWN_TABS.find((tab) => tab.id === activeId) ?? TEARDOWN_TABS[0];

  return (
    <section
      id="solution"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#f5f9ff] via-[#f8fbff] to-white border-y border-[#e7f0fb]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-start">
          {/* Left: Interactive Before/After Teardown Inspector */}
          <div className="rounded-[24px] bg-white border border-[#dce8f8] p-5 sm:p-7 card-float-sky order-2 lg:order-1">
            {/* Section Tab Bar */}
            <div
              role="tablist"
              aria-label="LinkedIn profile teardown sections"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#f2f7fd] border border-[#e3ecf8]"
            >
              {TEARDOWN_TABS.map((tab) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-[#0d6efd] shadow-sm ring-1 ring-[#d5e6fc]'
                        : 'text-[#526580] hover:text-[#0f1d33]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Teardown Comparison Cards */}
            <div className="mt-6 space-y-4">
              {/* Before Card */}
              <div className="rounded-2xl bg-[#fbfcfd] border border-[#e9edf3] p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#d93f3c]">
                    <X className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Before rewrite</span>
                  </span>
                  <span className="text-[11.5px] text-[#8595ab]">
                    {current.label} section
                  </span>
                </div>
                <p className="font-display font-semibold text-[15.5px] text-[#33455e]">
                  {current.beforeTitle}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#64748b] leading-relaxed">
                  {current.beforeBody}
                </p>
                <p className="mt-3 pt-3 border-t border-[#eceff4] text-[12.5px] text-[#7a4242]">
                  Why it leaks replies: {current.beforeFlaw}
                </p>
              </div>

              {/* After Card */}
              <div className="rounded-2xl bg-[#f1f8ff] border border-[#b9dafd] p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0d6efd]">
                    <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                    <span>After Pitchline</span>
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#159947] tabular-nums">
                    {current.metricDelta} {current.metricNote}
                  </span>
                </div>
                <p className="font-display font-bold text-[16px] text-[#0b1628]">
                  {current.afterTitle}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#284061] leading-relaxed">
                  {current.afterBody}
                </p>
                <p className="mt-3 pt-3 border-t border-[#cfe3fb] text-[12.5px] font-medium text-[#0c47a1]">
                  Why investors respond: {current.afterLift}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Framework Explanation */}
          <div className="order-1 lg:order-2 lg:pt-6">
            <p className="text-[13px] font-semibold text-[#0d6efd] mb-2.5">
              The Signal Method
            </p>
            <h2 className="font-display font-bold text-[#0b1628] text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.03em] [text-wrap:balance]">
              We structure your profile like a crisp partner memo
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#526580]">
              Instead of chasing vanity engagement, Pitchline rebuilds the five exact surfaces investors inspect before replying to your email or taking a first meeting.
            </p>

            <dl className="mt-8 space-y-5 border-t border-[#e3ecf8] pt-7">
              <div className="flex gap-4">
                <dt className="font-mono text-[13px] font-semibold text-[#0d6efd] shrink-0 pt-0.5 tabular-nums">
                  01.
                </dt>
                <dd>
                  <p className="font-display font-bold text-[16px] text-[#0f1d33]">
                    Instant category &amp; traction clarity
                  </p>
                  <p className="mt-1 text-[14.5px] text-[#526580] leading-relaxed">
                    Investors know who you sell to, what changed, and your round timing in under eight seconds.
                  </p>
                </dd>
              </div>

              <div className="flex gap-4">
                <dt className="font-mono text-[13px] font-semibold text-[#0d6efd] shrink-0 pt-0.5 tabular-nums">
                  02.
                </dt>
                <dd>
                  <p className="font-display font-bold text-[16px] text-[#0f1d33]">
                    Visual credibility matching your deck
                  </p>
                  <p className="mt-1 text-[14.5px] text-[#526580] leading-relaxed">
                    Custom banners and Featured diligence cards remove the friction of hunting for demos or customer proof.
                  </p>
                </dd>
              </div>

              <div className="flex gap-4">
                <dt className="font-mono text-[13px] font-semibold text-[#0d6efd] shrink-0 pt-0.5 tabular-nums">
                  03.
                </dt>
                <dd>
                  <p className="font-display font-bold text-[16px] text-[#0f1d33]">
                    Zero-cringe, operator-grade voice
                  </p>
                  <p className="mt-1 text-[14.5px] text-[#526580] leading-relaxed">
                    Written from your real memos and product metrics—never loud LinkedIn clichés or synthetic hype.
                  </p>
                </dd>
              </div>
            </dl>

            <div className="mt-9">
              <button
                type="button"
                onClick={onOpenAudit}
                className="btn-sky-primary group inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-display font-semibold text-[15px] cursor-pointer"
              >
                <span>Get your profile scored free</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
