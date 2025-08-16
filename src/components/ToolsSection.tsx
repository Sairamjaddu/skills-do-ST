import { Zap, Brain } from 'lucide-react';

const ToolsSection = () => {
  const coreTools = [
    { name: 'Google Analytics', logo: '🔍', color: 'bg-orange-100 text-orange-600' },
    { name: 'Google Ads', logo: '🎯', color: 'bg-blue-100 text-blue-600' },
    { name: 'SEMrush', logo: '📊', color: 'bg-green-100 text-green-600' },
    { name: 'Ahrefs', logo: '🔗', color: 'bg-purple-100 text-purple-600' },
    { name: 'Mailchimp', logo: '📧', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'HubSpot', logo: '🚀', color: 'bg-red-100 text-red-600' }
  ];

  const aiTools = [
    { name: 'ChatGPT', logo: '🤖', color: 'bg-green-100 text-green-600' },
    { name: 'Jasper.ai', logo: '✍️', color: 'bg-purple-100 text-purple-600' },
    { name: 'Zapier', logo: '⚡', color: 'bg-orange-100 text-orange-600' },
    { name: 'Canva AI', logo: '🎨', color: 'bg-blue-100 text-blue-600' },
    { name: 'Midjourney', logo: '🖼️', color: 'bg-pink-100 text-pink-600' },
    { name: 'Copy.ai', logo: '📝', color: 'bg-indigo-100 text-indigo-600' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Master Industry-Leading <span className="text-gradient">Tools & Technologies</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get hands-on experience with the most powerful marketing tools and cutting-edge AI technologies used by top marketers worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Core Marketing Tools */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Zap className="text-primary" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Core Marketing Tools</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {coreTools.map((tool, index) => (
                <div
                  key={index}
                  className="tool-logo p-6 bg-white border border-gray-200 rounded-xl hover:border-primary/30 cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${tool.color}`}>
                      {tool.logo}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{tool.name}</h4>
                      <p className="text-sm text-gray-600">Industry Standard</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Tools */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-accent/10 rounded-xl">
                <Brain className="text-accent" size={24} />
              </div>
              <h3 className="text-2xl font-bold">AI-Powered Tools</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {aiTools.map((tool, index) => (
                <div
                  key={index}
                  className="tool-logo p-6 bg-white border border-gray-200 rounded-xl hover:border-accent/30 cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${tool.color}`}>
                      {tool.logo}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{tool.name}</h4>
                      <p className="text-sm text-gray-600">Next-Gen AI</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills You'll Develop */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Skills You'll Master</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'Campaign Management',
              'Data Analytics',
              'Content Creation',
              'Lead Generation',
              'SEO Optimization',
              'Social Media Marketing',
              'Email Marketing',
              'Marketing Automation'
            ].map((skill, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                  <h4 className="font-semibold text-gray-800">{skill}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;