import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import BentoCourses from '@/components/BentoCourses';
import InteractiveSchedule from '@/components/InteractiveSchedule';
import SocialProof from '@/components/SocialProof';
import ToolsSection from '@/components/ToolsSection';
import InstructorsSection from '@/components/InstructorsSection';
import FAQSection from '@/components/FAQSection';
import FooterSection from '@/components/FooterSection';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <BentoCourses />
      <InteractiveSchedule />
      <SocialProof />
      <ToolsSection />
      <InstructorsSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
};

export default Index;
