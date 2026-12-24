import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CompaniesBar } from './components/CompaniesBar';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ObjectionsFaqSection } from './components/ObjectionsFaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { BookAuditModal, type AuditBooking } from './components/BookAuditModal';

const STORAGE_KEY = 'pitchline_audit_booking_v1';

export default function App() {
  const [auditOpen, setAuditOpen] = useState(false);
  const [booking, setBooking] = useState<AuditBooking | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setBooking(JSON.parse(saved) as AuditBooking);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const handleSaveBooking = (next: AuditBooking) => {
    setBooking(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleQuickSubmit = (linkedinUrl: string, email: string) => {
    const inferredName =
      email.split('@')[0]?.replace(/[._-]/g, ' ') || 'Founder';
    handleSaveBooking({
      name: inferredName.charAt(0).toUpperCase() + inferredName.slice(1),
      email,
      linkedinUrl,
      stage: 'Seed',
      slot: 'Async 24-hr Loom teardown',
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#0f1d33] selection:bg-[#dbeeff] selection:text-[#0b3a8f]">
      <Navbar onOpenAudit={() => setAuditOpen(true)} />

      <main>
        <HeroSection onOpenAudit={() => setAuditOpen(true)} />
        <CompaniesBar />
        <ProblemSection onOpenAudit={() => setAuditOpen(true)} />
        <SolutionSection onOpenAudit={() => setAuditOpen(true)} />
        <TestimonialsSection />
        <FeaturesSection onOpenAudit={() => setAuditOpen(true)} />
        <HowItWorksSection />
        <ObjectionsFaqSection />
        <FinalCtaSection onQuickSubmit={handleQuickSubmit} />
      </main>

      <Footer onOpenAudit={() => setAuditOpen(true)} />

      <BookAuditModal
        open={auditOpen}
        onClose={() => setAuditOpen(false)}
        existingBooking={booking}
        onSaveBooking={handleSaveBooking}
      />
    </div>
  );
}
