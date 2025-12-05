import { GraduationCap, Clock, Users, CheckCircle, Award, Ship, Briefcase } from 'lucide-react';
import PageBanner from './PageBanner';

export default function CadetshipPage() {
  const courses = [
    {
      title: 'Marine Engineering Cadetship',
      duration: '12 Months',
      students: '250+',
      features: ['Hands-on Training', 'Industry Placement', 'STCW Certified', 'Mentorship Program']
    },
    {
      title: 'Deck Officer Cadetship',
      duration: '12 Months',
      students: '220+',
      features: ['Navigation Training', 'Bridge Simulation', 'Practical Sea Time', 'STCW Certified']
    },
    {
      title: 'Electro-Technical Officer Cadetship',
      duration: '12 Months',
      students: '180+',
      features: ['Electrical Systems', 'Automation & Control', 'Safety Procedures', 'STCW Certified']
    }
  ];

  const benefits = [
    { icon: Award, title: 'Industry Recognition', description: 'Globally recognized certification' },
    { icon: Ship, title: 'Sea Training', description: 'Real vessel experience included' },
    { icon: Briefcase, title: 'Career Placement', description: '95% employment rate' },
    { icon: Users, title: 'Expert Mentors', description: 'Guidance from senior officers' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <PageBanner
        title="Cadetship Program"
        icon={GraduationCap}
        backgroundImage="https://images.unsplash.com/photo-1737735509788-c36cca31ff95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWRldCUyMG1hcml0aW1lJTIwdHJhaW5pbmd8ZW58MXx8fHwxNzY0OTI2MDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        gradient="from-[#2a4a7a] to-[#1e3a5f]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Hero Section with Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Launch Your Maritime Career</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Our comprehensive cadetship programs combine theoretical knowledge with practical sea experience, 
                preparing you for a successful career in the maritime industry.
              </p>
            </div>

            {/* Journey Steps */}
            <div className="space-y-6">
              {[
                { step: '1', title: 'Foundation Training', desc: 'Master the fundamentals of maritime operations' },
                { step: '2', title: 'Simulator Practice', desc: 'Train on advanced navigation and engineering simulators' },
                { step: '3', title: 'Sea Time', desc: 'Gain real-world experience aboard training vessels' },
                { step: '4', title: 'Certification', desc: 'Earn internationally recognized qualifications' }
              ].map((item, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Column */}
          <div className="lg:col-span-2 space-y-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-xl text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Courses - Horizontal Layout */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Choose Your Pathway</h2>
            <p className="text-xl text-gray-600">Specialized cadetship programs tailored to your career goals</p>
          </div>

          <div className="space-y-6">
            {courses.map((course, index) => (
              <div key={index} className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
                  {/* Left - Title & Stats */}
                  <div className="md:col-span-1">
                    <h3 className="text-2xl md:text-3xl text-gray-900 mb-4">{course.title}</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-600">
                        <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 text-[#1e3a5f]" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="text-sm">{course.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-gray-600">
                        <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-lg flex items-center justify-center">
                          <Users className="w-5 h-5 text-[#1e3a5f]" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Enrolled</p>
                          <p className="text-sm">{course.students}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Middle - Features */}
                  <div className="md:col-span-1">
                    <h4 className="text-sm text-gray-500 mb-4">Program Includes</h4>
                    <ul className="space-y-3">
                      {course.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-3 text-gray-700">
                          <CheckCircle className="w-5 h-5 text-[#1e3a5f] flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right - CTA */}
                  <div className="md:col-span-1 flex flex-col justify-center gap-4">
                    <button className="group relative px-8 py-4 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105">
                      <span className="relative z-10">Apply Now</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
                    </button>
                    <button className="px-8 py-4 border-2 border-[#1e3a5f] text-[#1e3a5f] rounded-full hover:bg-[#1e3a5f] hover:text-white transition-all duration-300">
                      Download Brochure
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