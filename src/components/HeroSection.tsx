import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  MoreHorizontal,
  Plus,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenAudit: () => void;
}

type StageMode = 'side-by-side' | 'compare';

function FounderAvatar({ after }: { after: boolean }) {
  const [imgError, setImgError] = useState(false);
  const src = after
    ? '/assets/aistudio/avatar_after.png'
    : '/assets/aistudio/avatar_before.png';

  return (
    <div className="relative w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] shrink-0">
      <div
        className={`w-full h-full rounded-full overflow-hidden border-[2.5px] border-white shadow-md flex items-center justify-center ${
          after
            ? 'bg-gradient-to-br from-[#204c8f] via-[#3464b0] to-[#0f2547]'
            : 'bg-gradient-to-br from-[#6e7e92] via-[#8d9cb0] to-[#515e70]'
        }`}
      >
        {imgError ? (
          <span className="font-display font-bold text-white text-[18px]">
            JA
          </span>
        ) : (
          <img
            src={src}
            alt={
              after
                ? 'Jordan Alvarez professional LinkedIn headshot after optimization'
                : 'Jordan Alvarez casual profile photo before optimization'
            }
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center select-none"
          />
        )}
      </div>
      <span
        className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-white shadow-sm ${
          after ? 'bg-[#0d6efd]' : 'bg-[#2b8dff]'
        }`}
        aria-hidden="true"
      >
        <Plus className="w-3 h-3 stroke-[2.8]" />
      </span>
    </div>
  );
}

function BeforeProfileCard({ flat = false }: { flat?: boolean }) {
  return (
    <div
      className={`relative w-full max-w-[348px] mx-auto transition-transform duration-300 ease-out ${
        flat ? '' : 'md:-rotate-[3deg] md:hover:rotate-0 md:hover:-translate-y-0.5'
      }`}
    >
      <p className="text-center font-display font-medium text-[15px] sm:text-[16px] text-[#7c90ab] mb-2 tracking-tight">
        Before
      </p>

      {/* Floating negative metric card: Followers */}
      <div
        className={`absolute z-20 rounded-xl bg-white/95 backdrop-blur-sm border border-[#e6edf7] px-2.5 py-1.5 shadow-[0_10px_24px_-8px_rgba(15,29,51,0.16)] ${
          flat ? 'left-3 top-10' : '-left-1 sm:-left-10 top-6 sm:top-7 -rotate-[5deg]'
        }`}
      >
        <p className="text-[10px] font-medium text-[#64748b] leading-none mb-0.5">
          Followers
        </p>
        <div className="flex items-center gap-1 text-[#d93f3c] font-display font-bold text-[15px] sm:text-[16px] leading-none tabular-nums">
          <TrendingDown className="w-3.5 h-3.5 stroke-[2.4]" />
          <span>-25</span>
        </div>
      </div>

      {/* Floating negative metric card: Profile views */}
      <div
        className={`absolute z-20 rounded-xl bg-white/95 backdrop-blur-sm border border-[#e6edf7] px-2.5 py-1.5 shadow-[0_10px_24px_-8px_rgba(15,29,51,0.16)] ${
          flat ? 'right-3 top-10' : '-right-1 sm:-right-8 bottom-7 sm:bottom-8 rotate-[5deg]'
        }`}
      >
        <p className="text-[10px] font-medium text-[#64748b] leading-none mb-0.5">
          Profile views
        </p>
        <div className="flex items-center gap-1 text-[#d93f3c] font-display font-bold text-[15px] sm:text-[16px] leading-none tabular-nums">
          <TrendingDown className="w-3.5 h-3.5 stroke-[2.4]" />
          <span>-14%</span>
        </div>
      </div>

      {/* Glass outer frame */}
      <div className="rounded-[20px] p-1 bg-gradient-to-b from-[#d8ebff]/85 to-[#edf5ff]/45 border border-white/85 card-float-sky">
        <div className="rounded-[16px] bg-white overflow-hidden">
          {/* Blank weak banner */}
          <div className="h-[58px] sm:h-[62px] bg-gradient-to-br from-[#f3f6fb] to-[#e9eef6] relative flex items-start justify-end p-2.5">
            <span className="w-6 h-6 rounded-full bg-white/90 border border-[#dbe4f0] flex items-center justify-center text-[#3b82f6]">
              <Camera className="w-3 h-3" />
            </span>
          </div>

          <div className="px-4 pb-3.5">
            <div className="-mt-7 sm:-mt-8 mb-2 flex items-end justify-between gap-2">
              <FounderAvatar after={false} />
              <span className="text-[9.5px] font-medium text-[#94a3b8] text-right leading-tight pb-0.5">
                No featured deck
                <br />
                No investor thesis
              </span>
            </div>

            <h3 className="font-display font-bold text-[17px] text-[#0f1d33] leading-tight">
              Jordan Alvarez
            </h3>
            <p className="text-[12px] font-medium text-[#475569] mt-0.5">
              Chill guy
            </p>
            <p className="text-[11.5px] text-[#64748b] mt-1 leading-snug">
              Passionate about tech &amp; innovation
            </p>
            <p className="text-[11px] font-medium text-[#3b82f6] mt-2 tabular-nums">
              20 followers · 3 connections
            </p>

            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="px-3 py-1 rounded-full bg-[#e8f2ff] text-[#1d6fe2] text-[11px] font-semibold">
                Open to
              </span>
              <span className="px-3 py-1 rounded-full border border-[#d6e0ee] text-[#475569] text-[11px] font-medium">
                Add section
              </span>
              <span className="w-6 h-6 rounded-full border border-[#d6e0ee] flex items-center justify-center text-[#64748b]">
                <MoreHorizontal className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AfterProfileCard({ flat = false }: { flat?: boolean }) {
  return (
    <div
      className={`relative w-full max-w-[348px] mx-auto transition-transform duration-300 ease-out ${
        flat ? '' : 'md:rotate-[3deg] md:hover:rotate-0 md:hover:-translate-y-0.5'
      }`}
    >
      <p className="text-center font-display font-medium text-[15px] sm:text-[16px] text-[#5c789c] mb-2 tracking-tight">
        After
      </p>

      {/* Floating positive metric card: Followers */}
      <div
        className={`absolute z-20 rounded-xl bg-white/95 backdrop-blur-sm border border-[#d9f3e3] px-2.5 py-1.5 shadow-[0_10px_24px_-8px_rgba(15,120,64,0.18)] ${
          flat ? 'left-3 top-10' : '-left-1 sm:-left-10 top-5 sm:top-6 -rotate-[4deg]'
        }`}
      >
        <p className="text-[10px] font-medium text-[#64748b] leading-none mb-0.5">
          Followers
        </p>
        <div className="flex items-center gap-1 text-[#159947] font-display font-bold text-[15px] sm:text-[16px] leading-none tabular-nums">
          <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>2,400+</span>
        </div>
      </div>

      {/* Floating positive metric card: Profile views */}
      <div
        className={`absolute z-20 rounded-xl bg-white/95 backdrop-blur-sm border border-[#d9f3e3] px-2.5 py-1.5 shadow-[0_10px_24px_-8px_rgba(15,120,64,0.18)] ${
          flat ? 'right-3 top-10' : '-right-1 sm:-right-10 top-12 sm:top-14 rotate-[5deg]'
        }`}
      >
        <p className="text-[10px] font-medium text-[#64748b] leading-none mb-0.5">
          Profile views
        </p>
        <div className="flex items-center gap-1 text-[#159947] font-display font-bold text-[15px] sm:text-[16px] leading-none tabular-nums">
          <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>+300%</span>
        </div>
      </div>

      {/* Glass outer frame */}
      <div className="rounded-[20px] p-1 bg-gradient-to-b from-[#9dcaff]/85 to-[#dbeeff]/55 border border-white/90 card-float-sky">
        <div className="rounded-[16px] bg-white overflow-hidden">
          {/* Custom designed blue investor banner */}
          <div className="h-[58px] sm:h-[62px] bg-gradient-to-br from-[#0e4cb8] via-[#1976f2] to-[#56a8ff] relative px-3.5 py-2 flex flex-col justify-center overflow-hidden">
            <div className="absolute -right-6 -top-8 w-24 h-24 rounded-full bg-white/15 blur-xl" />
            <p className="text-[9.5px] font-medium text-white/85 tracking-wide leading-tight">
              Northstar Pay · B2B Treasury
            </p>
            <p className="font-display font-bold text-[11px] sm:text-[11.5px] text-white leading-tight mt-0.5 max-w-[215px]">
              180 finance teams automated · $1.4M ARR in 9 months
            </p>
          </div>

          <div className="px-4 pb-3.5">
            <div className="-mt-7 sm:-mt-8 mb-2 flex items-end justify-between gap-2">
              <FounderAvatar after={true} />
              <span className="text-[9.5px] font-semibold text-[#0d6efd] text-right leading-tight pb-0.5">
                Seed Round · Q2
                <br />
                Deck in Featured
              </span>
            </div>

            <h3 className="font-display font-bold text-[17px] text-[#0f1d33] leading-tight">
              Jordan Alvarez
            </h3>
            <p className="text-[12px] font-semibold text-[#1e3a5f] mt-0.5">
              CEO &amp; Founder at Northstar Pay
            </p>
            <p className="text-[11.5px] text-[#475569] mt-1 leading-snug">
              Took Northstar Pay from a 2-page memo to $1.4M ARR across 180 teams in 9 months.
            </p>
            <p className="text-[11px] font-semibold text-[#0d6efd] mt-2 tabular-nums">
              2,460 followers · 157 investor connections
            </p>

            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="px-3 py-1 rounded-full bg-[#0d6efd] text-white text-[11px] font-semibold">
                Message
              </span>
              <span className="px-3 py-1 rounded-full border border-[#0d6efd]/30 text-[#0d6efd] text-[11px] font-semibold">
                View Deck
              </span>
              <span className="w-6 h-6 rounded-full border border-[#d6e0ee] flex items-center justify-center text-[#64748b]">
                <MoreHorizontal className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ onOpenAudit }: HeroSectionProps) {
  const [mode, setMode] = useState<StageMode>('side-by-side');
  const [split, setSplit] = useState(55);

  return (
    <section
      id="hero"
      className="relative hero-sky-bg pt-[78px] sm:pt-[86px] pb-8 sm:pb-10 lg:min-h-[100svh] flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle architectural concentric sky arcs and vertical light rays */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 -translate-x-1/2 -top-[310px] w-[1360px] h-[860px] rounded-full border border-white/25" />
        <div className="absolute left-1/2 -translate-x-1/2 -top-[210px] w-[1080px] h-[680px] rounded-full border border-white/25" />
        <div className="absolute left-[14%] top-16 h-40 w-px bg-gradient-to-b from-white/55 via-white/20 to-transparent" />
        <div className="absolute left-[22%] top-6 h-28 w-px bg-gradient-to-b from-white/40 to-transparent" />
        <div className="absolute right-[15%] top-14 h-44 w-px bg-gradient-to-b from-white/55 via-white/20 to-transparent" />
        <div className="absolute right-[24%] top-28 h-24 w-px bg-gradient-to-b from-white/35 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-8">
        {/* Centered Headline Block — Strictly 2 lines on desktop so cards sit cleanly above the fold */}
        <div className="max-w-[920px] mx-auto text-center">
          <h1 className="font-display font-extrabold text-[#0b1628] text-[clamp(1.95rem,3.65vw,3.3rem)] leading-[1.09] tracking-[-0.035em]">
            Turn Your{' '}
            <span
              className="inline-flex items-center justify-center align-middle mx-0.5 w-[0.92em] h-[0.92em] rounded-[0.22em] bg-white border border-white shadow-[0_8px_20px_-6px_rgba(12,78,184,0.35)] -rotate-[4deg] -translate-y-[0.06em]"
              aria-label="LinkedIn"
            >
              <span className="inline-flex items-center justify-center w-[76%] h-[76%] rounded-[0.14em] bg-gradient-to-b from-[#258eff] to-[#0a66c2] text-white font-display font-extrabold text-[0.58em] tracking-tighter leading-none">
                in
              </span>
            </span>{' '}
            LinkedIn Profile
            <br className="hidden sm:block" />{' '}
            Into a Fundraising Machine
          </h1>

          <p className="mt-2.5 max-w-[520px] mx-auto text-[14.5px] sm:text-[16px] leading-[1.48] text-[#435670] font-normal">
            We help startups get investor meetings by making their LinkedIn clear, convincing, and ready to pitch.
          </p>

          <div className="mt-4 sm:mt-5 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={onOpenAudit}
              className="btn-sky-primary group inline-flex items-center justify-center gap-2 px-7 py-2.5 sm:py-3 rounded-full text-white font-display font-semibold text-[15px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d6efd]"
            >
              <span>Book a Free Audit</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <p className="text-[11.5px] font-medium text-[#4d6380]">
              4.9/5 from 84 founders · 7-day turnaround · No retainer required
            </p>
          </div>
        </div>

        {/* Interactive Mode Switcher for Comparison Stage */}
        <div className="mt-4 sm:mt-5 flex justify-center">
          <div
            role="tablist"
            aria-label="Profile comparison view"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-white/80 backdrop-blur-sm border border-white/90 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'side-by-side'}
              onClick={() => setMode('side-by-side')}
              className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                mode === 'side-by-side'
                  ? 'bg-[#0d6efd] text-white shadow-sm'
                  : 'text-[#33455e] hover:text-[#0d6efd]'
              }`}
            >
              Side-by-Side View
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'compare'}
              onClick={() => setMode('compare')}
              className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                mode === 'compare'
                  ? 'bg-[#0d6efd] text-white shadow-sm'
                  : 'text-[#33455e] hover:text-[#0d6efd]'
              }`}
            >
              Interactive Slider
            </button>
          </div>
        </div>

        {/* Signature Before / After Stage — completely visible above the fold */}
        {mode === 'side-by-side' ? (
          <div className="relative mt-4 sm:mt-5 max-w-[920px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8 md:gap-4 px-2 sm:px-6 pb-2">
            <BeforeProfileCard />

            {/* Curved connecting blue arrow */}
            <div className="hidden md:flex items-center justify-center w-[112px] -mx-3 z-10 pt-6">
              <svg
                viewBox="0 0 132 54"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full text-[#4a9aff]"
                aria-hidden="true"
              >
                <path
                  d="M6 34C38 10 86 10 122 30"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M112 18L124 31L107 34"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <AfterProfileCard />
          </div>
        ) : (
          <div className="mt-4 sm:mt-5 max-w-[460px] mx-auto px-2">
            <div className="relative rounded-[24px] bg-white/85 backdrop-blur-sm border border-white p-3.5 sm:p-4 card-float-sky">
              <div className="flex items-center justify-between mb-2.5 text-[12px] font-semibold">
                <span className="text-[#d93f3c]">Before Pitchline</span>
                <span className="text-[#5e7089] font-mono tabular-nums text-[11px]">
                  Drag ({split}%)
                </span>
                <span className="text-[#159947]">After Pitchline</span>
              </div>

              <div className="relative overflow-hidden rounded-[18px]">
                <div className="w-full">
                  <AfterProfileCard flat />
                </div>

                <div
                  className="absolute inset-0 overflow-hidden bg-[#f4f9ff]"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                >
                  <BeforeProfileCard flat />
                </div>

                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#0d6efd] shadow-[0_0_12px_rgba(13,110,253,0.65)]"
                  style={{ left: `${split}%` }}
                />
              </div>

              <div className="mt-3 px-1">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={split}
                  onChange={(e) => setSplit(Number(e.target.value))}
                  aria-label="Compare before and after LinkedIn profile"
                  className="pitchline-range w-full"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Subtle bottom white fade into the companies bar */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
