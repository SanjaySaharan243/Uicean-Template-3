import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, OBJECTIONS } from '../data/content';

export function ObjectionsFaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#f7faff] to-white border-t border-[#e7f0fb]"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Proactive Objection Handling Triad */}
        <div className="max-w-[600px]">
          <p className="text-[13px] font-semibold text-[#0d6efd] mb-2.5">
            Honest answers first
          </p>
          <h2 className="font-display font-bold text-[#0b1628] text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.15] tracking-[-0.03em] [text-wrap:balance]">
            Common doubts founders raise before working with us
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {OBJECTIONS.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl bg-white border border-[#e3ecf8] p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display font-bold text-[17px] text-[#0f1d33] leading-snug">
                  {item.question}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#526580]">
                  {item.answer}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#edf2f9] text-[12.5px] font-semibold text-[#0d6efd]">
                {item.proof}
              </p>
            </div>
          ))}
        </div>

        {/* Expandable FAQ Accordion */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="text-[13px] font-semibold text-[#0d6efd] mb-2">
              Frequently asked questions
            </p>
            <h3 className="font-display font-bold text-[26px] sm:text-[30px] text-[#0b1628] tracking-[-0.025em] leading-[1.2]">
              Quick details before you book your audit
            </h3>
            <p className="mt-3 text-[15px] text-[#526580] leading-relaxed">
              Have a specific deadline like demo day or an active bridge round? Mention it when booking and we will prioritize your review.
            </p>
          </div>

          <div className="divide-y divide-[#e3ecf8] border-y border-[#e3ecf8]">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display font-semibold text-[16px] text-[#0f1d33] group-hover:text-[#0d6efd] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#64748b] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0d6efd]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-[14.5px] leading-[1.65] text-[#526580]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
