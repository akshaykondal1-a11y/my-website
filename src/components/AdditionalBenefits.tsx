import React from 'react';
import { GraduationCap, Globe, Briefcase } from 'lucide-react';

export function AdditionalBenefits() {
  const benefits = [
    {
      icon: GraduationCap,
      title: 'Expert Faculty',
      description: 'Industry professionals with years of maritime experience'
    },
    {
      icon: Globe,
      title: 'Global Recognition',
      description: 'Internationally accredited programs and partnerships'
    },
    {
      icon: Briefcase,
      title: 'Career Support',
      description: 'Job placement assistance and career guidance'
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://videos.pexels.com/video-files/854976/854976-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/90 via-[#0f1f3d]/85 to-black/80"></div>
        
        {/* Animated overlay pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#a8c5dd] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Image */}
          <div className="relative group">
            {/* Decorative border */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#a8c5dd] to-white rounded-2xl opacity-30 group-hover:opacity-40 transition-opacity duration-300"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl max-h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1753526376173-67378a4aac0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXJnZSUyMGNhcmdvJTIwc2hpcCUyMGRlY2t8ZW58MXx8fHwxNzY0OTI3Njc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Maritime Education"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/30 to-transparent"></div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div>
            {/* Section header with accent line */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-1 bg-[#a8c5dd] rounded-full"></div>
                <span className="text-[#a8c5dd] uppercase tracking-wider text-sm">Benefits</span>
              </div>
              <h2 className="text-5xl mb-4 text-white leading-tight">Additional Benefits</h2>
              <p className="text-xl text-white/80">
                More reasons to choose our maritime education programs
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div 
                    key={index} 
                    className="flex items-start gap-5 group hover:translate-x-2 transition-transform duration-300"
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-7 h-7 text-[#a8c5dd]" />
                      </div>
                    </div>

                    {/* Benefit Content */}
                    <div className="flex-1 pt-1">
                      <h3 className="text-2xl mb-2 text-white group-hover:text-[#a8c5dd] transition-colors">
                        {benefit.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed text-lg">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional CTA Button */}
            <div className="mt-12">
              <button className="group px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white rounded-full hover:bg-white hover:text-[#1e3a5f] transition-all duration-300 shadow-xl hover:scale-105 flex items-center gap-2">
                <span>Learn More About Our Programs</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}