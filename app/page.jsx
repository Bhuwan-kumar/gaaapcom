import Hero from '@/components/Hero';
import StatsStrip from '@/components/StatsStrip';
import AboutSection from '@/components/AboutSection';
import ServicesShowcase from '@/components/ServicesShowcase';
import WhyChooseUs from '@/components/WhyChooseUs';
import IndustriesSection from '@/components/IndustriesSection';
import ProcessSteps from '@/components/ProcessSteps';
import Testimonial from '@/components/Testimonial';
import InsightsSection from '@/components/InsightsSection';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <AboutSection />
      <ServicesShowcase />
      <WhyChooseUs />
      <IndustriesSection />
      <ProcessSteps />
      <Testimonial />
      <InsightsSection />
      <CTASection />
    </>
  );
}
