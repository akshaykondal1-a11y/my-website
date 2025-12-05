import { Anchor, Clock, Users, CheckCircle, Wind, Waves, Zap, Droplet, Wrench, HardHat } from 'lucide-react';
import PageBanner from './PageBanner';

export default function OffshoreCoursesPage() {
  const categories = [
    {
      title: 'Safety & Survival',
      icon: HardHat,
      color: 'from-[#1e3a5f] to-[#2a4a7a]',
      courses: [
        { name: 'BOSIET (Basic Offshore Safety)', duration: '3 Days', students: '420+' },
        { name: 'HUET (Helicopter Underwater Escape)', duration: '1 Day', students: '350+' }
      ]
    },
    {
      title: 'Technical Operations',
      icon: Wrench,
      color: 'from-[#2a4a7a] to-[#0f1f3d]',
      courses: [
        { name: 'Rigging & Lifting Operations', duration: '5 Days', students: '280+' },
        { name: 'Crane Operations Training', duration: '1 Week', students: '190+' }
      ]
    },
    {
      title: 'Renewable Energy',
      icon: Wind,
      color: 'from-[#0f1f3d] to-[#2a4a7a]',
      courses: [
        { name: 'Offshore Wind Technician', duration: '2 Weeks', students: '190+' },
        { name: 'GWO Basic Safety Training', duration: '1 Week', students: '220+' }
      ]
    }
  ];

  const sectors = [
    { icon: Droplet, title: 'Oil & Gas', desc: 'Offshore platform operations' },
    { icon: Wind, title: 'Wind Energy', desc: 'Renewable offshore installations' },
    { icon: Waves, title: 'Marine Operations', desc: 'Subsea and maritime projects' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <PageBanner
        title="Offshore Courses"
        icon={Anchor}
        backgroundImage="https://images.unsplash.com/photo-1609337231803-2adad48ea1d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZzaG9yZSUyMHBsYXRmb3JtJTIwb2NlYW58ZW58MXx8fHwxNzY0OTI1MzMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        gradient="from-[#2a4a7a] to-[#0f1f3d]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Intro */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Specialized Offshore Training</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Industry-leading certification programs for oil, gas, and renewable energy offshore operations
          </p>
        </div>

        {/* Industry Sectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
              <div key={index} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/10 to-[#2a4a7a]/10 rounded-3xl transform group-hover:scale-105 transition-transform duration-300"></div>
                <div className="relative bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                    <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl text-gray-900 mb-3">{sector.title}</h3>
                  <p className="text-gray-600">{sector.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Course Categories */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Training Programs by Category</h2>
            <p className="text-xl text-gray-600">Comprehensive offshore certifications organized by specialization</p>
          </div>

          <div className="space-y-8">
            {categories.map((category, catIndex) => {
              const CategoryIcon = category.icon;
              return (
                <div key={catIndex} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                  {/* Category Header */}
                  <div className={`bg-gradient-to-r ${category.color} p-6 md:p-8`}>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center">
                        <CategoryIcon className="w-8 h-8 text-white" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl text-white mb-1">{category.title}</h3>
                        <p className="text-white/80">{category.courses.length} specialized courses available</p>
                      </div>
                    </div>
                  </div>

                  {/* Courses List */}
                  <div className="p-6 md:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {category.courses.map((course, courseIndex) => (
                        <div key={courseIndex} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:border-[#1e3a5f] hover:shadow-lg transition-all duration-300">
                          <div className="flex items-start justify-between mb-4">
                            <h4 className="text-xl text-gray-900 flex-1 pr-4">{course.name}</h4>
                            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                              {catIndex + 1}.{courseIndex + 1}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="flex items-center gap-2 text-gray-600">
                              <div className="w-8 h-8 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                                <Clock className="w-4 h-4 text-[#1e3a5f]" />
                              </div>
                              <span className="text-sm">{course.duration}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <div className="w-8 h-8 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                                <Users className="w-4 h-4 text-[#1e3a5f]" />
                              </div>
                              <span className="text-sm">{course.students}</span>
                            </div>
                          </div>

                          <button className="group relative w-full px-6 py-3 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105 text-sm">
                            <span className="relative z-10">Book Training</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Why Choose Offshore Training */}
        <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl text-white text-center mb-12">Why Offshore Training Matters</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: CheckCircle, text: 'Industry-standard certifications' },
                { icon: Zap, text: 'Hands-on practical training' },
                { icon: HardHat, text: 'Safety-focused curriculum' },
                { icon: Anchor, text: 'Career advancement opportunities' }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-start gap-3 bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <Icon className="w-6 h-6 text-white flex-shrink-0 mt-1" strokeWidth={1.5} />
                    <p className="text-white">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}