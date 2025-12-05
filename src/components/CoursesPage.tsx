import { Ship, Award, GraduationCap, Anchor, BookOpen, Clock, Users, CheckCircle, ChevronRight, Globe } from 'lucide-react';
import PageBanner from './PageBanner';

export default function CoursesPage() {
  const courseCategories = [
    {
      id: 'all-courses',
      title: 'All Courses',
      description: 'Explore our complete range of maritime education programs',
      icon: BookOpen,
      color: 'from-[#1e3a5f] to-[#2a4a7a]',
      image: 'https://images.unsplash.com/photo-1694151425826-db0e185368dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGNvdXJzZXMlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjQ5MjU4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      students: '500+',
      courses: '10+',
      onClick: () => console.log('All Courses clicked')
    },
    {
      id: 'cadetship',
      title: 'Cadetship Program',
      description: 'Begin your maritime career with our comprehensive cadetship training',
      icon: GraduationCap,
      color: 'from-[#2a4a7a] to-[#1e3a5f]',
      image: 'https://images.unsplash.com/photo-1694151425826-db0e185368dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGNvdXJzZXMlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjQ5MjU4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      students: '250+',
      courses: '5+',
      onClick: () => console.log('Cadetship Program clicked')
    },
    {
      id: 'officer-training',
      title: 'Officer Training',
      description: 'Advanced programs for aspiring maritime officers',
      icon: Award,
      color: 'from-[#1e3a5f] to-[#0f1f3d]',
      image: 'https://images.unsplash.com/photo-1694151425826-db0e185368dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGNvdXJzZXMlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjQ5MjU4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      students: '180+',
      courses: '3+',
      onClick: () => console.log('Officer Training clicked')
    },
    {
      id: 'stcw',
      title: 'STCW Courses',
      description: 'International maritime training standards compliance',
      icon: Ship,
      color: 'from-[#0f1f3d] to-[#1e3a5f]',
      image: 'https://images.unsplash.com/photo-1694151425826-db0e185368dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGNvdXJzZXMlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjQ5MjU4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      students: '500+',
      courses: '4+',
      onClick: () => console.log('STCW Courses clicked')
    },
    {
      id: 'offshore',
      title: 'Offshore Courses',
      description: 'Specialized training for offshore operations',
      icon: Anchor,
      color: 'from-[#2a4a7a] to-[#0f1f3d]',
      image: 'https://images.unsplash.com/photo-1694151425826-db0e185368dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGNvdXJzZXMlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjQ5MjU4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      students: '420+',
      courses: '2+',
      onClick: () => console.log('Offshore Courses clicked')
    }
  ];

  const featuredCourses = [
    {
      category: 'Cadetship Program',
      title: 'Marine Engineering Cadetship',
      duration: '12 Months',
      students: '250+',
      features: ['Hands-on Training', 'Industry Placement', 'STCW Certified', 'Mentorship Program']
    },
    {
      category: 'Officer Training',
      title: 'Chief Officer Certification',
      duration: '6 Months',
      students: '180+',
      features: ['Advanced Navigation', 'Ship Management', 'Safety Procedures', 'Leadership Skills']
    },
    {
      category: 'STCW Courses',
      title: 'Basic Safety Training (BST)',
      duration: '2 Weeks',
      students: '500+',
      features: ['Fire Prevention', 'Sea Survival', 'First Aid', 'Safety Awareness']
    },
    {
      category: 'STCW Courses',
      title: 'Advanced Fire Fighting',
      duration: '1 Week',
      students: '320+',
      features: ['Fire Control', 'Emergency Response', 'Practical Drills', 'Equipment Training']
    },
    {
      category: 'Offshore Courses',
      title: 'BOSIET (Basic Offshore Safety)',
      duration: '3 Days',
      students: '420+',
      features: ['Helicopter Safety', 'Sea Survival', 'Fire Fighting', 'First Aid']
    },
    {
      category: 'Officer Training',
      title: 'Maritime Security Awareness',
      duration: '1 Week',
      students: '290+',
      features: ['Security Protocols', 'Risk Assessment', 'ISPS Code', 'Anti-Piracy']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Banner */}
      <PageBanner
        title="Our Courses"
        icon={BookOpen}
        backgroundImage="https://images.unsplash.com/photo-1694151425826-db0e185368dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGNvdXJzZXMlMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjQ5MjU4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Introduction */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Explore Our Programs</h2>
          <p className="text-xl text-gray-600">Choose from our comprehensive range of internationally recognized maritime training programs</p>
        </div>

        {/* Featured Course Categories - Large Visual Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {courseCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                onClick={() => category.onClick()}
                className="group relative overflow-hidden rounded-3xl cursor-pointer transform hover:scale-[1.02] transition-all duration-500"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={category.image} 
                    alt={category.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/95 via-[#1e3a5f]/85 to-[#2a4a7a]/90"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                </div>

                {/* Content */}
                <div className="relative p-8 md:p-12 min-h-[400px] flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-xl rounded-2xl mb-6 border border-white/30 group-hover:bg-white/30 transition-all duration-300">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-3xl md:text-4xl text-white mb-4">{category.title}</h3>
                    <p className="text-lg text-white/90 mb-6 leading-relaxed">{category.description}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-white/80">
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5" />
                        <span className="text-sm">{category.students}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5" />
                        <span className="text-sm">{category.courses}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-white group-hover:gap-4 transition-all duration-300">
                      <span className="text-sm">Learn More</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Features - Horizontal Scroll Cards */}
        <div className="mb-16">
          <h2 className="text-3xl text-gray-900 mb-8">Why Choose Our Training?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: 'Certified Programs', desc: 'Internationally recognized certifications' },
              { icon: Users, title: 'Expert Instructors', desc: 'Learn from seasoned professionals' },
              { icon: Ship, title: 'Modern Facilities', desc: 'State-of-the-art training equipment' },
              { icon: Globe, title: 'Global Recognition', desc: 'Accepted worldwide' }
            ].map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-xl flex items-center justify-center mb-4">
                    <FeatureIcon className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-[#1e3a5f] via-[#2a4a7a] to-[#1e3a5f] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: '30px 30px'
            }}></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl text-white mb-4">Ready to Start Your Maritime Career?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Join thousands of successful maritime professionals who trained with us</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105">
                <span className="relative z-10">Browse All Courses</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white/10 transition-all duration-300">
                Contact Admissions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}