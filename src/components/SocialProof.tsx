import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import student1 from '@/assets/student-1.jpg';
import student2 from '@/assets/student-2.jpg';
import student3 from '@/assets/student-3.jpg';

const SocialProof = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Digital Marketing Specialist",
      company: "TechCorp Solutions",
      image: student1,
      review: "The AI-powered marketing module completely transformed how I approach campaigns. Landed my dream job within 2 weeks of completion!",
      beforeSalary: "₹25,000",
      afterSalary: "₹55,000",
      rating: 5
    },
    {
      id: 2,
      name: "Rahul Patel",
      role: "Marketing Manager",
      company: "Growth Labs",
      image: student2,
      review: "Live interactive sessions with industry experts made all the difference. The practical approach helped me implement strategies immediately.",
      beforeSalary: "₹30,000",
      afterSalary: "₹75,000",
      rating: 5
    },
    {
      id: 3,
      name: "Sneha Reddy",
      role: "Performance Marketing Lead",
      company: "Digital First",
      image: student3,
      review: "Weekend batches were perfect for my schedule. The certification helped me switch from traditional marketing to digital with confidence.",
      beforeSalary: "₹35,000",
      afterSalary: "₹65,000",
      rating: 5
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Success Stories from Our <span className="text-gradient">Alumni</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real transformations, real careers. See how our students have advanced their marketing careers with our training.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <div className="testimonial-card mx-4">
                    <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                      {/* Profile Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-grow text-center md:text-left">
                        {/* Quote */}
                        <Quote className="text-primary mb-4 mx-auto md:mx-0" size={32} />
                        
                        {/* Review */}
                        <p className="text-lg text-gray-700 mb-6 italic leading-relaxed">
                          "{testimonial.review}"
                        </p>

                        {/* Rating */}
                        <div className="flex justify-center md:justify-start mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="text-yellow-400 fill-current" size={20} />
                          ))}
                        </div>

                        {/* Before/After Stats */}
                        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4 mb-6">
                          <div className="flex justify-center md:justify-start items-center space-x-8">
                            <div className="text-center">
                              <div className="text-sm text-gray-600">Before</div>
                              <div className="text-lg font-bold text-gray-700">{testimonial.beforeSalary}</div>
                            </div>
                            <div className="text-2xl text-green-600">→</div>
                            <div className="text-center">
                              <div className="text-sm text-gray-600">After</div>
                              <div className="text-lg font-bold text-green-600">{testimonial.afterSalary}</div>
                            </div>
                          </div>
                        </div>

                        {/* Name and Role */}
                        <div>
                          <h4 className="text-xl font-bold text-gray-800">{testimonial.name}</h4>
                          <p className="text-primary font-semibold">{testimonial.role}</p>
                          <p className="text-gray-600">{testimonial.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <ChevronLeft className="text-primary" size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <ChevronRight className="text-primary" size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-primary' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Company Logos */}
        <div className="mt-16">
          <p className="text-center text-gray-600 mb-8">Our students work at leading companies</p>
          <div className="flex justify-center items-center space-x-8 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="bg-white px-6 py-3 rounded-lg shadow-md font-bold text-gray-700">Google</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-md font-bold text-gray-700">Meta</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-md font-bold text-gray-700">Amazon</div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-md font-bold text-gray-700">Microsoft</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;