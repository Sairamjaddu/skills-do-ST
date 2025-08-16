import { useState } from 'react';
import { ChevronDown, Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      question: "What is the duration of the digital marketing course?",
      answer: "Our standard Digital Marketing course is 6 weeks long with 90 hours of live training. The advanced AI-powered course is 8 weeks with additional modules on marketing automation and AI tools."
    },
    {
      question: "Do I need any prior experience in marketing?",
      answer: "No prior experience is required! Our course is designed for beginners and includes foundational concepts. We also have advanced modules for experienced professionals looking to upskill."
    },
    {
      question: "What certifications will I receive?",
      answer: "You'll receive industry-recognized certifications from Google Ads, Meta Blueprint, HubSpot, and our own Skills.do completion certificate. All certifications are verified and recognized by employers."
    },
    {
      question: "Are the classes live or recorded?",
      answer: "All our classes are live and interactive! You can ask questions in real-time, participate in discussions, and get immediate feedback. Recordings are also provided for review."
    },
    {
      question: "What is your placement assistance program?",
      answer: "We offer comprehensive placement support including resume building, interview preparation, portfolio development, and direct connections with our hiring partners. 85% of our students get placed within 3 months."
    }
  ];

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-gray-600">
            Get answers to the most common questions about our digital marketing courses.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200"
          />
        </div>

        {/* FAQ List */}
        <div className="space-y-4 mb-12">
          {filteredFAQs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left py-6 focus:outline-none"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800 pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`text-primary flex-shrink-0 transition-transform duration-200 ${
                      openFAQ === index ? 'transform rotate-180' : ''
                    }`}
                    size={20}
                  />
                </div>
              </button>
              
              {openFAQ === index && (
                <div className="pb-6 pr-8 animate-in slide-in-from-top duration-200">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No FAQs found matching your search.</p>
            <Button
              variant="outline"
              onClick={() => setSearchTerm('')}
            >
              Clear Search
            </Button>
          </div>
        )}

        {/* View All FAQs Link */}
        <div className="text-center">
          <Button variant="outline" className="group">
            View All FAQs
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={16} />
          </Button>
        </div>

        {/* Still Have Questions */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
          <p className="text-gray-600 mb-6">
            Our course advisors are here to help you choose the right program for your career goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero">
              Talk to Course Advisor
            </Button>
            <Button variant="outline">
              Schedule a Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;