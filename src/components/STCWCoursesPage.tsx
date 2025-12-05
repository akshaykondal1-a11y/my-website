import { Ship, Clock, Users, CheckCircle, Shield, Flame, Heart, LifeBuoy } from 'lucide-react';
import PageBanner from './PageBanner';
import { useState } from 'react';

export default function STCWCoursesPage() {
  const [activeTab, setActiveTab] = useState(0);

  const courses = [
    {
      title: 'Basic Safety Training (BST)',
      duration: '2 Weeks',
      students: '500+',
      icon: Shield,
      color: 'from-[#1e3a5f] to-[#2a4a7a]',
      features: ['Fire Prevention & Fire Fighting', 'Personal Survival Techniques', 'Elementary First Aid', 'Personal Safety & Social Responsibilities'],
      description: 'Essential safety training required for all seafarers. This course covers fundamental safety protocols and emergency procedures.'
    },
    {
      title: 'Advanced Fire Fighting',
      duration: '1 Week',
      students: '320+',
      icon: Flame,
      color: 'from-[#2a4a7a] to-[#0f1f3d]',
      features: ['Fire Control', 'Emergency Response', 'Practical Drills', 'Equipment Training'],
      description: 'Advanced fire-fighting techniques for designated crew members responsible for fire safety and emergency response.'
    },
    {
      title: 'Medical First Aid',
      duration: '3 Days',
      students: '450+',
      icon: Heart,
      color: 'from-[#0f1f3d] to-[#1e3a5f]',
      features: ['Emergency Medical Care', 'Injury Assessment', 'CPR & Life Support', 'Medical Equipment Use'],
      description: 'Comprehensive medical training for providing immediate care in maritime emergencies and medical situations at sea.'
    },
    {
      title: 'Proficiency in Survival Craft',
      duration: '1 Week',
      students: '380+',
      icon: LifeBuoy,
      color: 'from-[#2a4a7a] to-[#1e3a5f]',
      features: ['Lifeboat Operations', 'Rescue Procedures', 'Survival Equipment', 'Emergency Navigation'],
      description: 'Specialized training in the use of survival craft and rescue boats for officers and crew designated to these roles.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <PageBanner
        title="STCW Courses"
        icon={Ship}
        backgroundImage="https://images.unsplash.com/photo-1731342908555-0465f305ac45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGN3JTIwc2FmZXR5JTIwdHJhaW5pbmd8ZW58MXx8fHwxNzY0OTI2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        gradient="from-[#0f1f3d] to-[#1e3a5f]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Info Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">International Maritime Standards</h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Our STCW (Standards of Training, Certification and Watchkeeping) courses ensure compliance with 
            international maritime regulations and prepare you for safe operations at sea.
          </p>
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-lg border border-gray-100">
            <Shield className="w-6 h-6 text-[#1e3a5f]" strokeWidth={1.5} />
            <span className="text-gray-900">100% STCW Compliant & Internationally Recognized</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex gap-4 min-w-max lg:justify-center pb-4">
            {courses.map((course, index) => {
              const Icon = course.icon;
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 ${
                    activeTab === index
                      ? 'bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white shadow-xl scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg'
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                  <span className="whitespace-nowrap">{course.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mb-20">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <div
                key={index}
                className={`${activeTab === index ? 'block' : 'hidden'}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 p-8 lg:p-12">
                  {/* Left Side - Course Details */}
                  <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${course.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-3xl md:text-4xl text-gray-900 mb-3">{course.title}</h3>
                        <p className="text-lg text-gray-600 leading-relaxed">{course.description}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xl text-gray-900 mb-4">Course Modules</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {course.features.map((feature, fIndex) => (
                          <div key={fIndex} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                            <CheckCircle className="w-5 h-5 text-[#1e3a5f] flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Info & CTA */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100">
                      <h4 className="text-lg text-gray-900 mb-4">Course Information</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                          <div className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-[#1e3a5f]" />
                            <span className="text-gray-600">Duration</span>
                          </div>
                          <span className="text-gray-900">{course.duration}</span>
                        </div>
                        <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                          <div className="flex items-center gap-3">
                            <Users className="w-5 h-5 text-[#1e3a5f]" />
                            <span className="text-gray-600">Completed</span>
                          </div>
                          <span className="text-gray-900">{course.students}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Shield className="w-5 h-5 text-[#1e3a5f]" />
                            <span className="text-gray-600">Certification</span>
                          </div>
                          <span className="text-gray-900">STCW</span>
                        </div>
                      </div>
                    </div>

                    <button className="group relative w-full px-8 py-4 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105">
                      <span className="relative z-10">Register for {course.title}</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
                    </button>

                    <button className="w-full px-8 py-4 border-2 border-[#1e3a5f] text-[#1e3a5f] rounded-full hover:bg-[#1e3a5f] hover:text-white transition-all duration-300">
                      Download Course Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why STCW Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Global Recognition', desc: 'Accepted by maritime authorities worldwide', icon: Shield },
            { title: 'Career Essential', desc: 'Required for employment on international vessels', icon: Ship },
            { title: 'Safety First', desc: 'Ensures you can handle emergencies at sea', icon: LifeBuoy }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}