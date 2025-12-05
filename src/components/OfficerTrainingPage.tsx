import { Award, Clock, Users, CheckCircle, Trophy, Target, TrendingUp, Briefcase } from 'lucide-react';
import PageBanner from './PageBanner';

export default function OfficerTrainingPage() {
  const courses = [
    {
      title: 'Chief Officer Certification',
      duration: '6 Months',
      students: '180+',
      level: 'Advanced',
      features: ['Advanced Navigation', 'Ship Management', 'Safety Procedures', 'Leadership Skills']
    },
    {
      title: 'Second Officer Training',
      duration: '4 Months',
      students: '210+',
      level: 'Intermediate',
      features: ['Bridge Operations', 'Cargo Handling', 'Weather Routing', 'Watch Keeping']
    },
    {
      title: 'Maritime Security Awareness',
      duration: '1 Week',
      students: '290+',
      level: 'Professional',
      features: ['Security Protocols', 'Risk Assessment', 'ISPS Code', 'Anti-Piracy']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <PageBanner
        title="Officer Training"
        icon={Award}
        backgroundImage="https://images.unsplash.com/photo-1758204054653-3d62ca91cf57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2VyJTIwc2hpcCUyMGRlY2t8ZW58MXx8fHwxNzY0OTI2MDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        gradient="from-[#1e3a5f] to-[#0f1f3d]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Top Achievement Banner */}
        <div className="bg-gradient-to-br from-[#1e3a5f] via-[#2a4a7a] to-[#1e3a5f] rounded-3xl p-8 md:p-12 mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <Trophy className="w-16 h-16 text-white mx-auto mb-6" strokeWidth={1.5} />
            <h2 className="text-3xl md:text-4xl text-white mb-4">Advance Your Maritime Career</h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Our officer training programs are designed to develop leadership skills and technical expertise 
              required for senior positions in the maritime industry.
            </p>
          </div>
        </div>

        {/* Key Benefits - Masonry Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl text-gray-900 mb-3">Career Focused</h3>
            <p className="text-gray-600 leading-relaxed">
              Programs aligned with industry requirements for rapid career progression
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 md:mt-8">
            <div className="w-14 h-14 bg-gradient-to-br from-[#2a4a7a] to-[#0f1f3d] rounded-xl flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl text-gray-900 mb-3">Skill Development</h3>
            <p className="text-gray-600 leading-relaxed">
              Advanced training in navigation, management, and leadership competencies
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#0f1f3d] to-[#1e3a5f] rounded-xl flex items-center justify-center mb-6">
              <Briefcase className="w-7 h-7 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl text-gray-900 mb-3">Industry Network</h3>
            <p className="text-gray-600 leading-relaxed">
              Connect with leading shipping companies and maritime professionals
            </p>
          </div>
        </div>

        {/* Training Programs - Table Style */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Officer Certification Programs</h2>
            <p className="text-xl text-gray-600">Choose the program that aligns with your career goals</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            {courses.map((course, index) => (
              <div 
                key={index} 
                className={`p-8 ${index !== courses.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-gray-50 transition-colors duration-300`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Course Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-lg flex items-center justify-center flex-shrink-0 text-white text-xl">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl text-gray-900 mb-2">{course.title}</h3>
                        <div className="inline-block px-4 py-1 bg-[#1e3a5f]/10 text-[#1e3a5f] rounded-full text-sm">
                          {course.level}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      {course.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-2 text-gray-700 text-sm">
                          <CheckCircle className="w-4 h-4 text-[#1e3a5f] flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stats & CTA */}
                  <div className="lg:w-80 flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <Clock className="w-5 h-5 text-[#1e3a5f] mx-auto mb-2" />
                        <p className="text-xs text-gray-500">Duration</p>
                        <p className="text-sm text-gray-900">{course.duration}</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <Users className="w-5 h-5 text-[#1e3a5f] mx-auto mb-2" />
                        <p className="text-xs text-gray-500">Graduates</p>
                        <p className="text-sm text-gray-900">{course.students}</p>
                      </div>
                    </div>
                    <button className="group relative px-6 py-3 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105">
                      <span className="relative z-10">Enroll Now</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}