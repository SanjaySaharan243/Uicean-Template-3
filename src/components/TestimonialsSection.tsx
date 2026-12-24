import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS, type FundingStage } from '../data/content';

const STAGES: FundingStage[] = ['All', 'Pre-Seed', 'Seed', 'Series A'];

export function TestimonialsSection() {
  const [stage, setStage] = useState<FundingStage>('All');
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    if (stage === 'All') return TESTIMONIALS;
    return TESTIMONIALS.filter((item) => item.stage === stage);
  }, [stage]);

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const handleStageChange = (next: FundingStage) => {
    setStage(next);
    setPage(0);
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[580px]">
            <p className="text-[13px] font-semibold text-[#0d6efd] mb-2.5">
              Founder reviews
            </p>
            <h2 className="font-display font-bold text-[#0b1628] text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.03em] [text-wrap:balance]">
              Real meetings booked. Real rounds closed.
            </h2>
          </div>

          {/* Interactive Stage Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#f2f7fd] border border-[#e3ecf8] self-start md:self-auto">
            {STAGES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleStageChange(option)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  stage === option
                    ? 'bg-white text-[#0d6efd] shadow-sm ring-1 ring-[#d5e6fc]'
                    : 'text-[#526580] hover:text-[#0f1d33]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {visible.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[#e3ecf8] bg-white p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#b9d7fb] hover:shadow-[0_14px_34px_-22px_rgba(13,110,253,0.3)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[12px] font-medium text-[#64748b]">
                    {item.stage}
                  </span>
                </div>

                <blockquote className="text-[14.5px] leading-[1.65] text-[#283b54]">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-5 border-t border-[#edf2f9]">
                <p className="font-display font-bold text-[15px] text-[#0d6efd] tabular-nums">
                  {item.result}
                  <span className="font-normal text-[#64748b] text-[13px] ml-2">
                    · {item.timeframe}
                  </span>
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.avatarBg} text-white font-display font-bold text-[13px] flex items-center justify-center shrink-0`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-[14.5px] text-[#0f1d33] truncate">
                      {item.name}
                    </p>
                    <p className="text-[12.5px] text-[#64748b] truncate">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Summary Bar + Pagination */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13.5px] text-[#526580]">
            Average rating <strong className="text-[#0f1d33] tabular-nums">4.9 / 5.0</strong> across 84 founder cohorts · Verified post-round check-ins
          </p>

          {totalPages > 1 && (
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
                aria-label="Previous reviews"
                className="w-10 h-10 rounded-full border border-[#d6e4f5] bg-white text-[#33455e] hover:border-[#0d6efd] hover:text-[#0d6efd] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[12.5px] font-mono text-[#526580] px-2 tabular-nums">
                {safePage + 1} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => (p + 1) % totalPages)}
                aria-label="Next reviews"
                className="w-10 h-10 rounded-full border border-[#d6e4f5] bg-white text-[#33455e] hover:border-[#0d6efd] hover:text-[#0d6efd] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
