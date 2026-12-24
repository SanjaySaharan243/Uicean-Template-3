import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export interface AuditBooking {
  name: string;
  email: string;
  linkedinUrl: string;
  stage: 'Pre-Seed' | 'Seed' | 'Series A+';
  slot: string;
}

interface BookAuditModalProps {
  open: boolean;
  onClose: () => void;
  existingBooking: AuditBooking | null;
  onSaveBooking: (booking: AuditBooking) => void;
}

const TIME_SLOTS = [
  'Tue · 10:00 AM ET',
  'Tue · 2:30 PM ET',
  'Wed · 11:00 AM ET',
  'Thu · 1:00 PM ET',
];

export function BookAuditModal({
  open,
  onClose,
  existingBooking,
  onSaveBooking,
}: BookAuditModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [stage, setStage] = useState<AuditBooking['stage']>('Seed');
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [error, setError] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && existingBooking) {
      setShowReceipt(true);
    } else if (open) {
      setShowReceipt(false);
    }
  }, [open, existingBooking]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email.');
      return;
    }
    if (!linkedinUrl.trim()) {
      setError('Please share your LinkedIn URL or handle.');
      return;
    }

    setError('');
    const booking: AuditBooking = {
      name: name.trim(),
      email: email.trim(),
      linkedinUrl: linkedinUrl.trim(),
      stage,
      slot,
    };
    onSaveBooking(booking);
    setShowReceipt(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0b1628]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[520px] rounded-[28px] bg-white border border-[#dbeafe] p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(11,22,40,0.42)] max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute right-4 top-4 w-9 h-9 rounded-full bg-[#f3f7fd] text-[#475569] hover:text-[#0f1d33] hover:bg-[#e5eefb] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <BrandMark className="w-8 h-8" />
          <span className="font-display font-bold text-[15px] text-[#0f1d33]">
            Pitchline Free Audit
          </span>
        </div>

        {showReceipt && existingBooking ? (
          <div className="py-2">
            <div className="w-12 h-12 rounded-2xl bg-[#eafbf0] text-[#159947] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3
              id="audit-modal-title"
              className="font-display font-bold text-[24px] text-[#0b1628] tracking-[-0.025em]"
            >
              Your audit slot is reserved
            </h3>
            <p className="mt-2 text-[14.5px] text-[#526580] leading-relaxed">
              Thanks, <strong className="text-[#0f1d33]">{existingBooking.name}</strong>. We’ll review your profile before the call and share 3 high-impact fixes you can apply immediately.
            </p>

            <dl className="mt-6 rounded-2xl bg-[#f5f9ff] border border-[#e3ecf8] p-4 space-y-2.5 text-[13.5px]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748b]">Session</dt>
                <dd className="font-semibold text-[#0d6efd]">{existingBooking.slot}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748b]">Email</dt>
                <dd className="font-medium text-[#0f1d33] truncate">{existingBooking.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748b]">LinkedIn</dt>
                <dd className="font-medium text-[#0f1d33] truncate">{existingBooking.linkedinUrl}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#64748b]">Stage</dt>
                <dd className="font-medium text-[#0f1d33]">{existingBooking.stage}</dd>
              </div>
            </dl>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowReceipt(false)}
                className="text-[13px] font-semibold text-[#526580] hover:text-[#0d6efd] cursor-pointer"
              >
                Update details
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-sky-primary px-6 py-2.5 rounded-full text-white text-[14px] font-semibold cursor-pointer"
              >
                Back to page
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3
              id="audit-modal-title"
              className="font-display font-bold text-[24px] text-[#0b1628] tracking-[-0.025em]"
            >
              Book your free 15-minute LinkedIn audit
            </h3>
            <p className="mt-1.5 text-[14px] text-[#526580]">
              No sales script. Walk away with 3 exact rewrite recommendations for your upcoming raise.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-[12.5px] font-semibold text-[#33455e] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Alvarez"
                    className="w-full rounded-xl border border-[#d6e4f5] px-3.5 py-2.5 text-[14px] text-[#0f1d33] placeholder:text-[#94a3b8] outline-none focus:border-[#0d6efd] focus:ring-2 focus:ring-[#0d6efd]/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-[12.5px] font-semibold text-[#33455e] mb-1.5"
                  >
                    Work email
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@northstarpay.io"
                    className="w-full rounded-xl border border-[#d6e4f5] px-3.5 py-2.5 text-[14px] text-[#0f1d33] placeholder:text-[#94a3b8] outline-none focus:border-[#0d6efd] focus:ring-2 focus:ring-[#0d6efd]/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-linkedin"
                  className="block text-[12.5px] font-semibold text-[#33455e] mb-1.5"
                >
                  LinkedIn profile URL
                </label>
                <input
                  id="modal-linkedin"
                  type="text"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="linkedin.com/in/jordan-alvarez"
                  className="w-full rounded-xl border border-[#d6e4f5] px-3.5 py-2.5 text-[14px] text-[#0f1d33] placeholder:text-[#94a3b8] outline-none focus:border-[#0d6efd] focus:ring-2 focus:ring-[#0d6efd]/15"
                />
              </div>

              <div>
                <p className="text-[12.5px] font-semibold text-[#33455e] mb-1.5">
                  Fundraising stage
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Pre-Seed', 'Seed', 'Series A+'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setStage(option)}
                      className={`py-2 rounded-xl border text-[13px] font-semibold transition-all cursor-pointer ${
                        stage === option
                          ? 'bg-[#eff7ff] border-[#0d6efd] text-[#0d6efd]'
                          : 'bg-white border-[#dce7f5] text-[#526580] hover:border-[#9ec7fb]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#33455e] mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#0d6efd]" />
                  <span>Preferred 15-min slot</span>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSlot(time)}
                      className={`py-2 px-3 rounded-xl border text-[12.5px] font-medium transition-all cursor-pointer ${
                        slot === time
                          ? 'bg-[#0d6efd] border-[#0d6efd] text-white'
                          : 'bg-white border-[#dce7f5] text-[#33455e] hover:border-[#9ec7fb]'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p role="alert" className="text-[12.5px] font-medium text-[#d93f3c]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-sky-primary w-full group inline-flex items-center justify-center gap-2 rounded-full text-white font-display font-semibold text-[15px] py-3.5 px-6 cursor-pointer mt-1"
              >
                <span>Reserve Free Audit</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
