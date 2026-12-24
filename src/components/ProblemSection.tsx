import { ArrowUpRight, MailX, SearchX, UserMinus } from 'lucide-react';
import { PAIN_POINTS, type PainPoint } from '../data/content';

interface ProblemSectionProps {
  onOpenAudit: () => void;
}

function PainPreview({ type }: { type: PainPoint['previewType'] }) {
  if (type === 'dm') {
    return (
      <div className="rounded-xl bg-[#f5f8fd] border border-[#e3ecf8] p-4 h-[142px] flex flex-col justify-between">
        <div className="flex items-start gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#dce7f7] text-[#3b5270] flex items-center justify-center shrink-0">
            <MailX className="w-3.5 h-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-semibold text-[#0f1d33] truncate">
              Hi! Building something cool in fintech
            </p>
            <p className="text-[11.5px] text-[#64748b] line-clamp-2 mt-0.5 leading-snug">
              Would love 15 minutes to chat about our upcoming raise if you have time this week…
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-[#e3ecf8] text-[11px]">
          <span className="text-[#8595ab]">Seen 11 days ago</span>
          <span className="font-semibold text-[#d93f3c]">No reply</span>
        </div>
      </div>
    );
  }

  if (type === 'profile') {
    return (
      <div className="rounded-xl bg-[#f5f8fd] border border-[#e3ecf8] p-4 h-[142px] flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#dbe4f0] flex items-center justify-center text-[#526580] shrink-0">
            <UserMinus className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[12.5px] font-semibold text-[#0f1d33] truncate">
              Entrepreneur · Dreamer
            </p>
            <p className="text-[11px] text-[#64748b] truncate">
              Stealth Startup · 12 connections
            </p>
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-11/12 rounded-full bg-[#dfe8f4]" />
          <div className="h-2 w-8/12 rounded-full bg-[#dfe8f4]" />
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#8595ab]">
          <span>No traction proof</span>
          <span className="font-semibold text-[#d93f3c]">High bounce</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#f5f8fd] border border-[#e3ecf8] p-4 h-[142px] flex flex-col justify-between">
      <div className="rounded-lg bg-white border border-[#dde7f4] px-3 py-1.5 flex items-center gap-2 text-[11.5px] text-[#475569]">
        <SearchX className="w-3.5 h-3.5 text-[#8595ab] shrink-0" />
        <span className="truncate">“B2B payments seed founder”</span>
      </div>
      <div className="space-y-2 mt-2">
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="text-[#0f1d33] font-medium">1. Competitor A (CEO)</span>
          <span className="text-[#159947] font-mono tabular-nums text-[10.5px]">Top 1%</span>
        </div>
        <div className="flex items-center justify-between text-[11.5px]">
          <span className="text-[#0f1d33] font-medium">2. Competitor B (Founder)</span>
          <span className="text-[#159947] font-mono tabular-nums text-[10.5px]">Top 3%</span>
        </div>
        <div className="flex items-center justify-between text-[11.5px] pt-1 border-t border-[#e3ecf8]">
          <span className="text-[#8595ab]">Your profile</span>
          <span className="text-[#d93f3c] font-semibold">Page 6+</span>
        </div>
      </div>
    </div>
  );
}

export function ProblemSection({ onOpenAudit }: ProblemSectionProps) {
  return (
    <section id="problems" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="max-w-[650px]">
          <p className="text-[13px] font-semibold text-[#0d6efd] mb-2.5">
            The hidden leak in your fundraise
          </p>
          <h2 className="font-display font-bold text-[#0b1628] text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.03em] [text-wrap:balance]">
            Great products lose investor meetings on weak LinkedIn profiles
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#526580]">
            Every cold email, referral, and conference intro triggers the same silent reflex: the partner opens your LinkedIn tab first. Here is where most founders leak replies.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((point) => (
            <article
              key={point.index}
              className="rounded-2xl border border-[#e3ecf8] bg-white p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#b7d6fb] hover:shadow-[0_14px_34px_-20px_rgba(13,110,253,0.28)]"
            >
              <div>
                <PainPreview type={point.previewType} />

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] font-semibold text-[#0d6efd] tabular-nums">
                    {point.index}.
                  </span>
                  <h3 className="font-display font-bold text-[19px] text-[#0f1d33] tracking-[-0.02em]">
                    {point.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#526580]">
                  {point.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#edf2f9] flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11.5px] text-[#64748b]">{point.statLabel}</p>
                  <p className="font-display font-extrabold text-[22px] text-[#0f1d33] tabular-nums leading-tight mt-0.5">
                    {point.statValue}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0d6efd] hover:text-[#0a58ca] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Fix this</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
