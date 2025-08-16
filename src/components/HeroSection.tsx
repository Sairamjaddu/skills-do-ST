import { CheckCircle, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/my-new-hero.jpg';

const HeroSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const trustBadges = [
    "500+ Students Trained",
    "85% Placement Rate", 
    "Industry Certified"
  ];

  const valuePoints = [
    "Live Interactive Classes",
    "Weekend & Weekday Batches",
    "Industry Certifications Included",
    "AI & Automation Training"
  ];

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Digital Marketing Training Environment"
          className="w-full h-full object-cover black-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/0 to-accent/0"></div>
      </div>

      {/* Content */}
       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-16">
       <div className="max-w-4xl mx-auto">
       {/* Main Headline */}
       <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
       Transform Your Career with{' '}
       <span className="text-white">
        Live Digital Marketing Training
      </span>
    </h1>


          {/* Subheadline */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 font-medium">
            Master AI-Powered Marketing in 6-8 Weeks with Industry Experts
          </p>

          {/* Value Points */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {valuePoints.map((point, index) => (
              <div key={index} className="flex items-center space-x-2 text-left">
                <CheckCircle className="text-accent-foreground flex-shrink-0" size={20} />
                <span className="text-sm md:text-base font-medium">{point}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              onClick={() => scrollToSection('#courses')}
              className="btn-hero text-lg px-8 py-6"
            >
              Enroll Now
            </Button>
            <Button 
              onClick={() => scrollToSection('#courses')}
              className="btn-hero-secondary text-lg px-8 py-6"
            >
              Start Your Journey
            </Button>
          </div>

          {/* Demo CTA */}
          <div className="mb-8">
            <Button 
              variant="outline"
              className="text-white border-white/30 hover:bg-white/10 px-6 py-3"
            >
              <PlayCircle className="mr-2" size={20} />
              Book Free Demo Class
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <CheckCircle className="text-accent-foreground" size={16} />
                <span className="font-semibold">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;