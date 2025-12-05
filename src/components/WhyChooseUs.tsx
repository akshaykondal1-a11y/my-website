import { ArrowRight } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      image: 'maritime training ship',
      title: 'Modern Education System',
      description: 'Comprehensive maritime education with cutting-edge technology, interactive learning modules, and industry-aligned curriculum designed for the modern maritime professional.',
      link: '#'
    },
    {
      image: 'maritime classroom training',
      title: 'Advanced Training Center',
      description: 'State-of-the-art training facilities with ship simulators, practical workshops, and hands-on experience to prepare students for real-world maritime challenges.',
      link: '#'
    },
    {
      image: 'offshore platform ocean',
      title: 'International Certification',
      description: 'STCW-compliant programs with globally recognized certifications, ensuring our graduates meet international maritime standards and regulations.',
      link: '#'
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#1e3a5f] opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#a8c5dd] opacity-5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-1 bg-[#1e3a5f] rounded-full"></div>
            <p className="text-[#1e3a5f] uppercase tracking-widest text-sm">Why Choose Us</p>
            <div className="w-12 h-1 bg-[#1e3a5f] rounded-full"></div>
          </div>
          <h2 className="text-5xl lg:text-6xl text-[#1e3a5f] mb-6 leading-tight">Excellence in Maritime Education</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-xl leading-relaxed">
            Discover what makes MEKONG MARINE College the premier choice for maritime education, with world-class facilities and internationally recognized programs.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
            >
              {/* Card Image */}
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={getImageUrl(index)}
                  alt={reason.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/60 via-[#1e3a5f]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Decorative corner accent */}
                <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Card Content */}
              <div className="p-8">
                <h3 className="text-2xl text-[#1e3a5f] mb-4 group-hover:text-[#2d5a8f] transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {reason.description}
                </p>
                <a 
                  href={reason.link}
                  className="inline-flex items-center gap-2 text-[#1e3a5f] hover:gap-4 transition-all duration-300 group/link"
                >
                  <span className="relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#1e3a5f] after:transition-all after:duration-300 group-hover/link:after:w-full">
                    Learn More
                  </span>
                  <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Helper function to get different image URLs for variety
function getImageUrl(index: number): string {
  const imageUrls = [
    'https://images.unsplash.com/photo-1755548413928-4aaeba7c740e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',  // maritime education classroom
    'https://images.unsplash.com/photo-1676405034160-a389faf8331d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',  // ship bridge navigation
    'https://images.unsplash.com/photo-1730636106528-8e8862bfb04a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'   // merchant navy officers
  ];
  return imageUrls[index];
}