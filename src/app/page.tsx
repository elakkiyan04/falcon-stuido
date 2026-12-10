import { AOSProvider } from '@/shared/providers/AOSProvider';
import { HeroSection } from '@/features/hero';
import { AboutServicesSection } from '@/features/about';
import { TimelessFlairSection } from '@/features/testimonials';
import { ProcessSection } from '@/features/process';
import { BookingCTA } from '@/features/cta';
import { FAQSection } from '@/features/faq';

export default function HomePage() {
  return (
    <AOSProvider>
      <main>
        <HeroSection />
        <AboutServicesSection />
        <TimelessFlairSection />
        <ProcessSection />
        <BookingCTA />
        <FAQSection />
      </main>
    </AOSProvider>
  );
}
