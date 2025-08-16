import { Download, Calendar, MessageCircle, Phone, Mail, MapPin, Linkedin, Facebook, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FooterSection = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* Multi-CTA Section */}
      <div className="bg-gradient-to-r from-primary to-accent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Ready to Transform Your Career?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Choose the action that best fits your needs and take the first step towards becoming a digital marketing expert.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Enroll CTA */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">Enroll in Next Batch</h3>
              <p className="text-white/80 text-sm mb-4">Secure your spot in our upcoming live cohort</p>
              <Button 
                onClick={() => scrollToSection('#courses')}
                className="bg-white text-primary hover:bg-white/90 w-full"
              >
                Enroll Now
              </Button>
            </div>

            {/* Download Syllabus */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Download className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">Download Syllabus</h3>
              <p className="text-white/80 text-sm mb-4">Get detailed course curriculum and learning path</p>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-primary w-full"
              >
                Download PDF
              </Button>
            </div>

            {/* 1-on-1 Counseling */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">1-on-1 Counseling</h3>
              <p className="text-white/80 text-sm mb-4">Get personalized career guidance from experts</p>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-primary w-full"
              >
                Book Session
              </Button>
            </div>

            {/* Chat with Advisor */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Phone className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">Chat with Advisor</h3>
              <p className="text-white/80 text-sm mb-4">Instant answers to all your course questions</p>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-primary w-full"
              >
                Start Chat
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-gradient mb-4">Skills.do</h3>
              <p className="text-gray-300 mb-6 max-w-md">
                Empowering professionals with cutting-edge digital marketing skills through live, interactive training programs designed for the modern marketer.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="text-accent" size={20} />
                  <a href="tel:+911234567890" className="text-gray-300 hover:text-white transition-colors">
                    +91 12345 67890
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="text-accent" size={20} />
                  <a href="mailto:hello@skills.do" className="text-gray-300 hover:text-white transition-colors">
                    hello@skills.do
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="text-accent" size={20} />
                  <span className="text-gray-300">Bangalore, India</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <div className="space-y-3">
                {[
                  { name: 'Courses', href: '#courses' },
                  { name: 'Schedule', href: '#schedule' },
                  { name: 'Instructors', href: '#instructors' },
                  { name: 'Success Stories', href: '#testimonials' },
                  { name: 'FAQ', href: '#faq' }
                ].map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className="block text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Connect With Us</h4>
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors">
                    <Linkedin className="text-white" size={20} />
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors">
                    <Facebook className="text-white" size={20} />
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors">
                    <Instagram className="text-white" size={20} />
                  </a>
                </div>
                
                <div className="bg-white/5 rounded-lg p-4">
                  <h5 className="font-semibold mb-2">WhatsApp Support</h5>
                  <p className="text-gray-300 text-sm mb-3">Get instant help from our team</p>
                  <Button 
                    size="sm" 
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Skills.do. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;