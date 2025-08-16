import { Linkedin, Award, Users, Briefcase } from 'lucide-react';

const InstructorsSection = () => {
  const instructors = [
    {
      id: 1,
      name: "Arjun Malhotra",
      title: "Senior Digital Marketing Strategist",
      company: "Ex-Google, Meta",
      experience: "8+ Years",
      students: "200+",
      certifications: ["Google Ads Certified", "Meta Blueprint", "HubSpot Certified"],
      specialization: "Performance Marketing & AI",
      bio: "Led marketing campaigns for Fortune 500 companies. Expert in AI-powered marketing automation.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Sneha Krishnan",
      title: "Growth Marketing Lead",
      company: "Ex-Amazon, Flipkart",
      experience: "6+ Years",
      students: "150+",
      certifications: ["Google Analytics Expert", "Facebook Marketing", "Growth Hacking Certified"],
      specialization: "Growth Hacking & Analytics",
      bio: "Scaled startups from 0 to $10M revenue. Specializes in data-driven growth strategies.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b29c?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Rajesh Kumar",
      title: "Content Marketing Director",
      company: "Ex-Microsoft, Adobe",
      experience: "10+ Years",
      students: "300+",
      certifications: ["Content Marketing Institute", "SEMrush Certified", "Ahrefs Expert"],
      specialization: "Content Strategy & SEO",
      bio: "Built content strategies that generated 100M+ organic impressions. B2B marketing expert.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Learn from <span className="text-gradient">Industry Experts</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get mentored by marketing professionals who have built and scaled successful campaigns at top tech companies.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor) => (
            <div key={instructor.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              {/* Profile Header */}
              <div className="text-center mb-6">
                <img
                  src={instructor.avatar}
                  alt={instructor.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary/20"
                />
                <h3 className="text-xl font-bold text-gray-800 mb-1">{instructor.name}</h3>
                <p className="text-primary font-semibold mb-1">{instructor.title}</p>
                <p className="text-gray-600 text-sm">{instructor.company}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-3 bg-primary/5 rounded-lg">
                  <Briefcase className="text-primary mx-auto mb-1" size={20} />
                  <div className="text-sm font-semibold text-gray-800">{instructor.experience}</div>
                  <div className="text-xs text-gray-600">Experience</div>
                </div>
                <div className="text-center p-3 bg-accent/5 rounded-lg">
                  <Users className="text-accent mx-auto mb-1" size={20} />
                  <div className="text-sm font-semibold text-gray-800">{instructor.students}</div>
                  <div className="text-xs text-gray-600">Students</div>
                </div>
              </div>

              {/* Specialization */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="text-primary" size={16} />
                  <span className="text-sm font-semibold text-gray-700">Specialization</span>
                </div>
                <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{instructor.specialization}</p>
              </div>

              {/* Bio */}
              <div className="mb-6">
                <p className="text-sm text-gray-600 leading-relaxed">{instructor.bio}</p>
              </div>

              {/* Certifications */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Certifications</h4>
                <div className="flex flex-wrap gap-2">
                  {instructor.certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              {/* LinkedIn */}
              <div className="text-center">
                <button className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-200">
                  <Linkedin size={16} />
                  <span className="text-sm font-medium">Connect on LinkedIn</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Speaking Events Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">Our Instructors Speak At</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="bg-white px-6 py-3 rounded-lg shadow-md">
              <span className="font-semibold">Digital Marketing Summit</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-md">
              <span className="font-semibold">Growth Marketing Conference</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-md">
              <span className="font-semibold">AI Marketing Forum</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-lg shadow-md">
              <span className="font-semibold">Content Marketing World</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorsSection;