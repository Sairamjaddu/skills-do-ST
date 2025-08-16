import { useState, useEffect } from 'react';
import { Clock, Users, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BentoCourses = () => {
  const [studentsCount, setStudentsCount] = useState(0);
  const [placementRate, setPlacementRate] = useState(0);
  const [certifications, setCertifications] = useState(0);

  // Animate counters
  useEffect(() => {
    const animateCounter = (setter: (value: number) => void, target: number, duration: number) => {
      let start = 0;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounter(setStudentsCount, 500, 2000);
          animateCounter(setPlacementRate, 85, 2000);
          animateCounter(setCertifications, 12, 2000);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.querySelector('#courses');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="text-gradient">Learning Path</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive courses designed to accelerate your digital marketing career with hands-on learning and industry expertise.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-auto lg:h-[600px]">
          {/* Course 1 - Large Card */}
          <div className="lg:col-span-2 lg:row-span-1 bento-card bg-hero-gradient text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Award className="text-accent-foreground" size={24} />
                  <span className="text-accent-foreground font-semibold">MOST POPULAR</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Digital Marketing Mastery
                </h3>
                <p className="text-xl mb-6 text-white/90">6 Weeks Comprehensive Program</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <Clock size={16} />
                    <span className="text-sm">90 Hours Live Training</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users size={16} />
                    <span className="text-sm">Small Batch Size</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award size={16} />
                    <span className="text-sm">Google & Meta Certified</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp size={16} />
                    <span className="text-sm">Live Projects</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold">₹18,000</span>
                  <span className="text-white/70 ml-2">+ GST</span>
                </div>
                <div className="flex gap-3">
                  <Button className="bg-white text-primary hover:bg-white/90" onClick={() => window.location.href = '/course/digital-marketing-mastery'}>
                    View Details
                  </Button>
                  <Button className="bg-accent text-white hover:bg-accent/90">
                    Enroll Now
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div className="bento-card bg-white">
            <h3 className="text-2xl font-bold mb-6 text-center">Our Impact</h3>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{studentsCount}+</div>
                <div className="text-gray-600">Students Trained</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">{placementRate}%</div>
                <div className="text-gray-600">Placement Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{certifications}+</div>
                <div className="text-gray-600">Industry Certifications</div>
              </div>
            </div>
          </div>

          {/* Course 2 - Medium Card */}
          <div className="md:col-span-2 lg:col-span-2 bento-card bg-gradient-to-br from-accent to-accent/80 text-white">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="text-white" size={24} />
              <span className="font-semibold">ADVANCED TRACK</span>
            </div>
            <h3 className="text-3xl font-bold mb-4">Digital Marketing + AI</h3>
            <p className="text-xl mb-6 text-white/90">8 Weeks Advanced Program</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-sm">• AI-Powered Marketing</div>
              <div className="text-sm">• Marketing Automation</div>
              <div className="text-sm">• Advanced Analytics</div>
              <div className="text-sm">• ChatGPT for Marketers</div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold">₹24,000</span>
                <span className="text-white/70 ml-2">+ GST</span>
              </div>
                <div className="flex gap-3">
                  <Button className="bg-white text-accent hover:bg-white/90" onClick={() => window.location.href = '/course/digital-marketing-ai'}>
                    View Details
                  </Button>
                  <Button className="bg-accent text-white hover:bg-accent/90">
                   Enroll Now
                  </Button>

                </div>
            </div>
          </div>

          {/* Schedule Card */}
          <div className="bento-card bg-white">
            <h3 className="text-xl font-bold mb-4">Flexible Timings</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="font-medium">Weekdays</span>
                <span className="text-sm text-green-600">Available</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Weekends</span>
                <span className="text-sm text-blue-600">Available</span>
              </div>
              <div className="text-center pt-4">
                <Button variant="outline" className="w-full">
                  View All Timings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoCourses;