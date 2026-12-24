import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface FinalCtaSectionProps {
  onQuickSubmit: (linkedinUrl: string, email: string) => void;
}

export function FinalCtaSection({ onQuickSubmit }: FinalCtaSectionProps) {
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedUrl = linkedinUrl.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!trimmedUrl) {
      setError('Please paste your LinkedIn profile URL or handle.');
      return;
    }

    setError('');
    setSubmitted(true);
    onQuickSubmit(trimmedUrl, trimmedEmail);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="cta-band-bg rounded-[32px] px-6 py-12 sm:px-14 sm:py-16 text-white relative overflow-hidden shadow-[0_24px_60px_-20px_rgba(12,62,138,0.45)]">
          {/* Subtle architectural ring overlay */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 w-[380px] h-[380px] rounded-full border border-white/15"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
            <div>
              <p className="text-[13px] font-semibold text-[#bfdbfe] mb-3">
                4 audit slots remaining for next week
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.1] tracking-[-0.03em] [text-wrap:balance]">
                Ready to make investors reply on the first message?
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-white/80 max-w-[500px]">
                Drop your profile URL below. Within 24 hours we will send back a personalized 3-point teardown with exact headline and Featured deck upgrades—free.
              </p>
            </div>

            <div>
              {submitted ? (
                <div className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/25 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 text-white font-display font-bold text-[19px]">
                    <CheckCircle2 className="w-6 h-6 text-[#86efac] shrink-0" />
                    <span>Audit request received</span>
                  </div>
                  <p className="mt-2.5 text-[14.5px] text-white/85 leading-relaxed">
                    We sent a confirmation to <strong>{email}</strong>. Your custom teardown for <span className="underline underline-offset-2">{linkedinUrl}</span> will arrive within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setLinkedinUrl('');
                      setEmail('');
                    }}
                    className="mt-5 text-[13px] font-semibold text-[#bfdbfe] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Submit another profile
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 space-y-3.5"
                >
                  <div>
                    <label
                      htmlFor="cta-linkedin"
                      className="block text-[12.5px] font-medium text-white/85 mb-1.5"
                    >
                      Your LinkedIn profile URL
                    </label>
                    <input
                      id="cta-linkedin"
                      type="text"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="linkedin.com/in/your-name"
                      className="w-full rounded-xl bg-white px-4 py-3 text-[14.5px] text-[#0f1d33] placeholder:text-[#8595ab] outline-none focus:ring-2 focus:ring-[#90cbff]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cta-email"
                      className="block text-[12.5px] font-medium text-white/85 mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="cta-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@company.com"
                      className="w-full rounded-xl bg-white px-4 py-3 text-[14.5px] text-[#0f1d33] placeholder:text-[#8595ab] outline-none focus:ring-2 focus:ring-[#90cbff]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[12.5px] font-medium text-[#fecaca]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full group inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0b3a8f] hover:bg-[#eff7ff] font-display font-bold text-[15px] py-3.5 px-6 shadow-lg transition-all cursor-pointer"
                  >
                    <span>Send My Free Audit</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="text-center text-[11.5px] text-white/70">
                    No credit card · Delivered within 24 hours · 100% confidential
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
