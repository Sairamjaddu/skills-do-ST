import { useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Award, TrendingUp, CheckCircle, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import FooterSection from '@/components/FooterSection';

const CourseDetails = () => {
  const { courseId } = useParams();

  const courses = {
    'digital-marketing-mastery': {
      title: 'Digital Marketing Mastery',
      subtitle: '6 Weeks Comprehensive Program',
      price: '₹18,000',
      duration: '6 Weeks',
      hours: '90 Hours',
      batchSize: 'Small Batch',
      description: 'Master the fundamentals of digital marketing with our comprehensive 6-week program. Learn from industry experts and work on real projects to build your portfolio.',
      highlights: [
        '90 Hours of Live Interactive Training',
        'Small Batch Size for Personalized Attention',
        'Google & Meta Certified Curriculum',
        'Live Projects & Case Studies',
        'Industry Expert Instructors',
        'Job Placement Assistance',
        'Certificate of Completion',
        'Lifetime Course Updates'
      ],
      modules: [
        {
          title: 'Digital Marketing Fundamentals',
          topics: ['Introduction to Digital Marketing', 'Marketing Strategy & Planning', 'Customer Journey Mapping', 'Digital Marketing Channels Overview']
        },
        {
          title: 'Search Engine Optimization (SEO)',
          topics: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Keyword Research', 'SEO Tools & Analytics']
        },
        {
          title: 'Search Engine Marketing (SEM)',
          topics: ['Google Ads Setup', 'Campaign Management', 'Keyword Bidding', 'Ad Copy Writing', 'Performance Optimization']
        },
        {
          title: 'Social Media Marketing',
          topics: ['Platform-Specific Strategies', 'Content Planning', 'Community Management', 'Social Media Advertising', 'Influencer Marketing']
        },
        {
          title: 'Content Marketing',
          topics: ['Content Strategy', 'Blog Writing', 'Video Marketing', 'Email Marketing', 'Content Distribution']
        },
        {
          title: 'Analytics & Reporting',
          topics: ['Google Analytics Setup', 'Data Analysis', 'ROI Measurement', 'Reporting Dashboards', 'Performance Optimization']
        }
      ]
    },
    'digital-marketing-ai': {
      title: 'Digital Marketing + AI',
      subtitle: '8 Weeks Advanced Program',
      price: '₹24,000',
      duration: '8 Weeks',
      hours: '120 Hours',
      batchSize: 'Premium Batch',
      description: 'Advanced digital marketing program integrated with AI tools and automation. Perfect for professionals looking to stay ahead in the AI-driven marketing landscape.',
      highlights: [
        '120 Hours of Advanced Training',
        'AI-Powered Marketing Tools',
        'Marketing Automation Workflows',
        'Advanced Analytics & AI Insights',
        'ChatGPT for Marketing Applications',
        'Predictive Analytics Training',
        'Advanced Certification',
        'AI Tools Lifetime Access'
      ],
      modules: [
        {
          title: 'AI in Digital Marketing',
          topics: ['AI Marketing Overview', 'Machine Learning Applications', 'AI Tools Landscape', 'Implementation Strategies']
        },
        {
          title: 'ChatGPT for Marketers',
          topics: ['Prompt Engineering', 'Content Creation', 'Campaign Planning', 'Customer Service Automation']
        },
        {
          title: 'Marketing Automation',
          topics: ['Workflow Design', 'Lead Nurturing', 'Email Automation', 'Social Media Automation']
        },
        {
          title: 'AI-Powered Analytics',
          topics: ['Predictive Analytics', 'Customer Behavior Analysis', 'Attribution Modeling', 'AI Reporting Tools']
        },
        {
          title: 'Advanced AI Tools',
          topics: ['Jasper.ai for Content', 'Midjourney for Visuals', 'Zapier Automation', 'AI Video Tools']
        },
        {
          title: 'Future of AI Marketing',
          topics: ['Emerging Technologies', 'Ethical AI Marketing', 'Career Opportunities', 'Continuous Learning']
        }
      ]
    }
  };

  const course = courses[courseId as keyof typeof courses];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
          <Button onClick={() => window.location.href = '/'}>
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Course Header */}
      <section className="pt-24 pb-12 bg-hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            variant="ghost" 
            className="text-white hover:bg-white/10 mb-6"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Courses
          </Button>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Award className="text-accent-foreground" size={24} />
                <span className="text-accent-foreground font-semibold">PROFESSIONAL CERTIFICATION</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl mb-6 text-white/90">{course.subtitle}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-2">
                  <Clock size={20} />
                  <span>{course.hours} Live Training</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users size={20} />
                  <span>{course.batchSize}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award size={20} />
                  <span>Industry Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp size={20} />
                  <span>Live Projects</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-3xl font-bold">{course.price}</span>
                  <span className="text-white/70 ml-2">+ GST</span>
                </div>
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Enroll Now
                </Button>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Course Highlights</h3>
              <div className="space-y-4">
                {course.highlights.slice(0, 6).map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle size={20} className="text-accent-foreground flex-shrink-0" />
                    <span className="text-white/90">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Description */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">About This Course</h2>
            <p className="text-lg text-gray-600 mb-8">{course.description}</p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <Clock size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Duration</h3>
                <p className="text-gray-600">{course.duration}</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <PlayCircle size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Live Training</h3>
                <p className="text-gray-600">{course.hours}</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <Award size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Certification</h3>
                <p className="text-gray-600">Industry Recognized</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Modules */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Course Curriculum</h2>
            
            <div className="space-y-6">
              {course.modules.map((module, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold mb-4 text-primary">
                    Module {index + 1}: {module.title}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {module.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center space-x-2">
                        <CheckCircle size={16} className="text-accent flex-shrink-0" />
                        <span className="text-gray-700">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enroll CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join hundreds of students who have already started their digital marketing journey with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Enroll Now - {course.price}
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Book Free Demo Class
            </Button>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default CourseDetails;