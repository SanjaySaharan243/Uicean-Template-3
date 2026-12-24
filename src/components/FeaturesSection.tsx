import { useState } from 'react';
import { ArrowRight, BarChart3, FileCheck2, MessageSquareText, Sparkles } from 'lucide-react';

interface FeaturesSectionProps {
  onOpenAudit: () => void;
}

const BENEFITS = [
  {
    icon: FileCheck2,
    benefit: 'Pass VC diligence in under 8 seconds',
    feature:
      'Executive memo-style headline, About section, and Experience milestones structured around market timing, traction, and earned insight.',
  },
  {
    icon: Sparkles,
    benefit: 'Look funded before the term sheet arrives',
    feature:
      'Bespoke LinkedIn banner and 3 high-contrast Featured proof cards matching your pitch deck’s visual polish.',
  },
  {
    icon: MessageSquareText,
    benefit: 'Turn quiet profile views into partner intros',
    feature:
      'Outbound DM playbooks, warm-intro blurbs, and follow-up nudges calibrated to real investor reply patterns.',
  },
  {
    icon: BarChart3,
    benefit: 'Show up when associates source your market',
    feature:
      'Keyword calibration across your headline, role titles, and About summary so inbound VC searches surface you first.',
  },
];

export function FeaturesSection({ onOpenAudit }: FeaturesSectionProps) {
  const [monthlyViews, setMonthlyViews] = useState(600);
  const [roundType, setRoundType] = useState<'Pre-Seed' | 'Seed' | 'Series A'>('Seed');

  const multiplier = roundType === 'Pre-Seed' ? 0.018 : roundType === 'Seed' ? 0.024 : 0.03;
  const estMeetingsBefore = Math.max(1, Math.round(monthlyViews * 0.004));
  const estMeetingsAfter = Math.max(3, Math.round(monthlyViews * multiplier));
  const estLiftPct = Math.round(((estMeetingsAfter - estMeetingsBefore) / estMeetingsBefore) * 100);

  return (
    <section
      id="features"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#f6faff] to-white border-t border-[#e7f0fb]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-20 sm:space-y-24">
        {/* Benefit Row 1: Lead with benefit, follow with feature */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="text-[13px] font-semibold text-[#0d6efd] mb-2.5">
              Benefits &amp; deliverables
            </p>
            <h2 className="font-display font-bold text-[#0b1628] text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.03em] [text-wrap:balance]">
              Built to convert investor attention, not chase likes
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#526580]">
              Every deliverable in Pitchline ties directly to a single metric: qualified investor replies and booked partner calls.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BENEFITS.map(({ icon: Icon, benefit, feature }) => (
              <div
                key={benefit}
                className="rounded-2xl bg-white border border-[#e3ecf8] p-6 transition-all duration-200 hover:border-[#b7d6fb]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#eff7ff] text-[#0d6efd] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-[17px] text-[#0f1d33] leading-snug">
                  {benefit}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#526580]">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefit Row 2: Interactive Investor Meeting Lift Estimator */}
        <div className="rounded-[28px] border border-[#d6e7fc] bg-white p-6 sm:p-10 card-float-sky">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.95fr] gap-10 lg:gap-12 items-center">
            {/* Left controls */}
            <div>
              <p className="text-[13px] font-semibold text-[#0d6efd] mb-2">
                Pipeline impact estimator
              </p>
              <h3 className="font-display font-bold text-[#0b1628] text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.16] tracking-[-0.03em]">
                See how many extra VC conversations you are leaving on the table
              </h3>
              <p className="mt-3 text-[15px] text-[#526580] leading-relaxed">
                Adjust your current monthly profile views and fundraising stage to estimate quarterly meeting lift after a Pitchline overhaul.
              </p>

              <div className="mt-7 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-[13.5px] mb-2.5">
                    <label htmlFor="views-slider" className="font-semibold text-[#0f1d33]">
                      Current monthly profile views
                    </label>
                    <span className="font-mono font-semibold text-[#0d6efd] tabular-nums">
                      {monthlyViews.toLocaleString()} views / mo
                    </span>
                  </div>
                  <input
                    id="views-slider"
                    type="range"
                    min={150}
                    max={2500}
                    step={50}
                    value={monthlyViews}
                    onChange={(e) => setMonthlyViews(Number(e.target.value))}
                    className="pitchline-range w-full"
                  />
                  <div className="flex justify-between text-[11.5px] text-[#8595ab] mt-1.5 tabular-nums">
                    <span>150</span>
                    <span>1,200</span>
                    <span>2,500+</span>
                  </div>
                </div>

                <div>
                  <p className="text-[13.5px] font-semibold text-[#0f1d33] mb-2.5">
                    Target round stage
                  </p>
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#f2f7fd] border border-[#e3ecf8]">
                    {(['Pre-Seed', 'Seed', 'Series A'] as const).map((stage) => (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => setRoundType(stage)}
                        className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          roundType === stage
                            ? 'bg-white text-[#0d6efd] shadow-sm ring-1 ring-[#d5e6fc]'
                            : 'text-[#526580] hover:text-[#0f1d33]'
                        }`}
                      >
                        {stage}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right calculated result panel */}
            <div className="rounded-2xl bg-gradient-to-br from-[#eff6ff] to-[#e4f1ff] border border-[#c7e0fd] p-6 sm:p-8">
              <p className="text-[13px] font-semibold text-[#33455e]">
                Estimated 90-day investor meetings booked
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 pb-6 border-b border-[#c9e0fa]">
                <div>
                  <p className="text-[12px] font-medium text-[#64748b]">
                    Current baseline
                  </p>
                  <p className="font-display font-bold text-[34px] text-[#475569] tabular-nums leading-tight mt-1">
                    {estMeetingsBefore}
                    <span className="text-[14px] font-medium text-[#64748b] ml-1">
                      calls
                    </span>
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-medium text-[#0c47a1]">
                    With Pitchline
                  </p>
                  <p className="font-display font-extrabold text-[34px] text-[#0d6efd] tabular-nums leading-tight mt-1">
                    {estMeetingsAfter}
                    <span className="text-[14px] font-semibold text-[#0c47a1] ml-1">
                      calls
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] text-[#526580]">Projected conversion lift</p>
                  <p className="font-display font-bold text-[20px] text-[#159947] tabular-nums">
                    +{estLiftPct}% more replies
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="btn-sky-primary group inline-flex items-center gap-2 px-5 py-3 rounded-full text-white text-[13.5px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>Claim Audit</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              <p className="mt-4 text-[11.5px] text-[#64748b]">
                *Illustrative estimate modeled from median conversion rates across 84 completed founder cohorts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
