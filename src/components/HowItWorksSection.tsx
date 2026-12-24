import { Check, FileText, Play, Send } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/content';

function StepVisual({ kind }: { kind: ProcessStep['previewKind'] }) {
  if (kind === 'audit') {
    return (
      <div className="rounded-[24px] bg-gradient-to-br from-[#eff6ff] to-[#dfeeff] border border-[#cde3fc] p-6 sm:p-8 h-full flex items-center justify-center">
        <div className="w-full max-w-[380px] rounded-2xl bg-white border border-[#dce9f9] p-5 shadow-[0_18px_40px_-20px_rgba(13,110,253,0.28)]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[12.5px] font-semibold text-[#0f1d33]">
              Profile Audit Video
            </span>
            <span className="font-mono text-[11.5px] text-[#0d6efd] tabular-nums">
              14:32 min
            </span>
          </div>
          <div className="aspect-[16/9] rounded-xl bg-gradient-to-br from-[#0e3f98] to-[#2785f8] relative flex items-center justify-center overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-white text-[#0d6efd] flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </div>
            <div className="absolute left-3 right-3 bottom-3 flex items-center justify-between text-[11px] text-white/90 font-medium">
              <span>Northstar Pay · Teardown</span>
              <span className="font-mono tabular-nums">6 key fixes</span>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-[#f5f9ff] py-2">
              <p className="text-[10.5px] text-[#64748b]">Clarity</p>
              <p className="font-mono font-semibold text-[13px] text-[#d93f3c] tabular-nums">4/10</p>
            </div>
            <div className="rounded-lg bg-[#f5f9ff] py-2">
              <p className="text-[10.5px] text-[#64748b]">Proof</p>
              <p className="font-mono font-semibold text-[13px] text-[#d97706] tabular-nums">3/10</p>
            </div>
            <div className="rounded-lg bg-[#f5f9ff] py-2">
              <p className="text-[10.5px] text-[#64748b]">CTA</p>
              <p className="font-mono font-semibold text-[13px] text-[#d93f3c] tabular-nums">2/10</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'rewrite') {
    return (
      <div className="rounded-[24px] bg-gradient-to-br from-[#eff6ff] to-[#dfeeff] border border-[#cde3fc] p-6 sm:p-8 h-full flex items-center justify-center">
        <div className="w-full max-w-[380px] rounded-2xl bg-white border border-[#dce9f9] p-5 shadow-[0_18px_40px_-20px_rgba(13,110,253,0.28)] space-y-3.5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#edf2f9]">
            <span className="w-8 h-8 rounded-lg bg-[#eff7ff] text-[#0d6efd] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-[#0f1d33]">Pitchline Rewrite Deck</p>
              <p className="text-[11px] text-[#64748b]">Ready to copy &amp; publish</p>
            </div>
          </div>
          {[
            { name: '3 Headline Variants', status: 'Approved' },
            { name: 'Custom Blue Investor Banner', status: 'Figma + PNG' },
            { name: 'About Memo & Featured Cards', status: 'Approved' },
            { name: 'Experience Proof Bullets', status: 'Ready' },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-xl bg-[#f7faff] px-3.5 py-2.5 text-[12.5px]"
            >
              <span className="font-medium text-[#0f1d33]">{row.name}</span>
              <span className="text-[11.5px] font-semibold text-[#159947]">{row.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[24px] bg-gradient-to-br from-[#eff6ff] to-[#dfeeff] border border-[#cde3fc] p-6 sm:p-8 h-full flex items-center justify-center">
      <div className="w-full max-w-[380px] rounded-2xl bg-white border border-[#dce9f9] p-5 shadow-[0_18px_40px_-20px_rgba(13,110,253,0.28)]">
        <div className="flex items-center justify-between pb-3 border-b border-[#edf2f9]">
          <span className="text-[13px] font-bold text-[#0f1d33]">
            Investor Outreach Sequence
          </span>
          <Send className="w-4 h-4 text-[#0d6efd]" />
        </div>
        <div className="mt-4 space-y-3">
          <div className="rounded-xl bg-[#f5f9ff] p-3.5 text-[12px] text-[#2c3f59] leading-relaxed">
            “Hey Maya — we just crossed $1.4M ARR automating vendor payouts for 180 CFO teams. Raising our Seed in Q2; happy to send the 2-page memo if B2B fintech is in focus.”
          </div>
          <div className="rounded-xl bg-[#eefbf3] border border-[#cdeed9] p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[12px] font-bold text-[#116934]">Reply received · 2h later</p>
              <p className="text-[11.5px] text-[#2a6b43] mt-0.5">
                “Looks sharp — send the memo and Thursday slots.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section id="process" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="max-w-[600px] mx-auto text-center">
          <p className="text-[13px] font-semibold text-[#0d6efd] mb-2.5">
            How it works
          </p>
          <h2 className="font-display font-bold text-[#0b1628] text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.14] tracking-[-0.03em] [text-wrap:balance]">
            From overlooked profile to pitch-ready in 7 days
          </h2>
          <p className="mt-4 text-[16px] text-[#526580] leading-relaxed">
            Three straightforward steps. Under 45 minutes of your total time.
          </p>
        </div>

        <div className="mt-16 space-y-16 sm:space-y-20">
          {PROCESS_STEPS.map((step, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={step.number}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center"
              >
                <div className={reversed ? 'lg:order-2' : ''}>
                  <p className="font-mono text-[13px] font-semibold text-[#0d6efd] tabular-nums">
                    Step {step.number} · {step.duration}
                  </p>
                  <h3 className="mt-2 font-display font-bold text-[clamp(1.5rem,2.6vw,2.05rem)] text-[#0b1628] tracking-[-0.025em] leading-[1.18]">
                    {step.title}
                  </h3>
                  <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#526580]">
                    {step.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#1f324d]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#e8f3ff] text-[#0d6efd] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[2.8]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={reversed ? 'lg:order-1' : ''}>
                  <StepVisual kind={step.previewKind} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
