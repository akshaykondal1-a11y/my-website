interface HeroProps {
  setCurrentPage?: (page: string) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  const handleNavigation = (page: string) => {
    if (setCurrentPage) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full h-auto min-h-[700px] lg:min-h-[850px] overflow-hidden pb-16 lg:pb-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1717603781253-7d3951e2c45e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpbmUlMjBvZmZzaG9yZSUyMHNoaXAlMjBvY2VhbnxlbnwxfHx8fDE3NjQ5MTc1NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')"
        }}
      >
        {/* Enhanced Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/90 via-[#0f1f3d]/85 to-[#1e3a5f]/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(168,197,221,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(30,58,95,0.2),transparent_50%)]"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
        
        {/* Enhanced Animated overlay pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#a8c5dd] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-[#1e3a5f] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-1/3 left-10 w-32 h-32 border-2 border-white rounded-lg rotate-45 animate-float"></div>
          <div className="absolute top-2/3 right-20 w-24 h-24 border-2 border-[#a8c5dd] rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-20 h-20 border-2 border-white rounded-lg rotate-12 animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-28 h-28 border-2 border-[#a8c5dd] rounded-lg rotate-[-20deg] animate-float" style={{ animationDelay: '0.5s' }}></div>
        </div>

        {/* Animated diagonal lines */}
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-0 w-[150%] h-px bg-gradient-to-r from-transparent via-white to-transparent rotate-12 animate-slide-right"></div>
            <div className="absolute top-2/4 left-0 w-[150%] h-px bg-gradient-to-r from-transparent via-[#a8c5dd] to-transparent rotate-12 animate-slide-right" style={{ animationDelay: '2s' }}></div>
            <div className="absolute top-3/4 left-0 w-[150%] h-px bg-gradient-to-r from-transparent via-white to-transparent rotate-12 animate-slide-right" style={{ animationDelay: '4s' }}></div>
          </div>
        </div>

        {/* Particle dots */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-[20%] left-[15%] w-1 h-1 bg-white rounded-full animate-twinkle"></div>
          <div className="absolute top-[30%] left-[25%] w-1.5 h-1.5 bg-[#a8c5dd] rounded-full animate-twinkle" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-[15%] left-[80%] w-1 h-1 bg-white rounded-full animate-twinkle" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-[40%] left-[70%] w-1.5 h-1.5 bg-[#a8c5dd] rounded-full animate-twinkle" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute top-[60%] left-[85%] w-1 h-1 bg-white rounded-full animate-twinkle" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-[70%] left-[20%] w-1.5 h-1.5 bg-[#a8c5dd] rounded-full animate-twinkle" style={{ animationDelay: '3s' }}></div>
        </div>
      </div>

      {/* Enhanced Decorative top bar with animation */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#a8c5dd] to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-1">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent to-[#a8c5dd] animate-shimmer"></div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-white/20"></div>
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-white/20"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center justify-center pt-32 lg:pt-40">
        <div className="max-w-5xl text-center">
          {/* Main Heading with premium styling */}
          <h1 className="text-white mb-10 animate-fade-in-up">
            <span className="block mb-3 text-5xl lg:text-8xl tracking-tight" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
              MEKONG MARINE
            </span>
            <span className="block text-5xl lg:text-8xl bg-gradient-to-r from-white via-[#a8c5dd] to-white bg-clip-text text-transparent animate-gradient tracking-tight" style={{ textShadow: '0 4px 20px rgba(168,197,221,0.3)' }}>
              & OFFSHORE ACADEMY
            </span>
          </h1>

          {/* Enhanced Decorative line with glow */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#a8c5dd] to-[#a8c5dd] shadow-lg shadow-[#a8c5dd]/50"></div>
            <div className="relative">
              <div className="w-3 h-3 bg-[#a8c5dd] rounded-full"></div>
              <div className="absolute inset-0 w-3 h-3 bg-[#a8c5dd] rounded-full blur-md"></div>
            </div>
            <div className="w-24 h-px bg-gradient-to-l from-transparent via-[#a8c5dd] to-[#a8c5dd] shadow-lg shadow-[#a8c5dd]/50"></div>
          </div>

          <p className="text-white/95 text-xl lg:text-3xl mb-14 leading-relaxed max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
            Shaping the future of maritime professionals through world-class education and training aligned with international standards.
          </p>
          
          {/* Enhanced Buttons with premium effects */}
          <div className="flex flex-wrap gap-6 justify-center animate-fade-in-up mb-16" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={() => handleNavigation('courses')}
              className="group relative px-12 py-5 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-3">
                <span>Explore Courses</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
            </button>
            <button
              onClick={() => handleNavigation('about')}
              className="group relative px-12 py-5 border-2 border-white/90 text-white rounded-full transition-all duration-500 backdrop-blur-md hover:backdrop-blur-xl hover:scale-110 shadow-xl hover:shadow-2xl overflow-hidden hover:border-[#a8c5dd]"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <span className="relative z-10 text-lg group-hover:text-[#1e3a5f] transition-colors duration-500">Learn More</span>
            </button>
          </div>

          {/* Enhanced Stats/Features Section with Icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-[#a8c5dd]/50 hover:shadow-2xl hover:shadow-[#a8c5dd]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[#a8c5dd]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#a8c5dd] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"></div>
              <div className="relative z-10">
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-[#a8c5dd]/20 rounded-full group-hover:bg-[#a8c5dd]/30 transition-all duration-500">
                  <svg className="w-8 h-8 text-[#a8c5dd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div className="text-5xl mb-3 text-[#a8c5dd] group-hover:scale-110 transition-transform duration-500">25+</div>
                <div className="text-white/90 tracking-wide">COURSES OFFERED</div>
              </div>
            </div>
            
            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-[#a8c5dd]/50 hover:shadow-2xl hover:shadow-[#a8c5dd]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[#a8c5dd]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#a8c5dd] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"></div>
              <div className="relative z-10">
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-[#a8c5dd]/20 rounded-full group-hover:bg-[#a8c5dd]/30 transition-all duration-500">
                  <svg className="w-8 h-8 text-[#a8c5dd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div className="text-5xl mb-3 text-[#a8c5dd] group-hover:scale-110 transition-transform duration-500">STCW</div>
                <div className="text-white/90 tracking-wide">CERTIFIED TRAINING</div>
              </div>
            </div>
            
            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-[#a8c5dd]/50 hover:shadow-2xl hover:shadow-[#a8c5dd]/20">
              <div className="absolute inset-0 bg-gradient-to-br from-[#a8c5dd]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#a8c5dd] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"></div>
              <div className="relative z-10">
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-[#a8c5dd]/20 rounded-full group-hover:bg-[#a8c5dd]/30 transition-all duration-500">
                  <svg className="w-8 h-8 text-[#a8c5dd]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-5xl mb-3 text-[#a8c5dd] group-hover:scale-110 transition-transform duration-500">95%</div>
                <div className="text-white/90 tracking-wide">JOB PLACEMENT</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-20 lg:h-32 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,80 350,80 600,60 C850,40 1050,100 1200,60 L1200,120 L0,120 Z" fill="currentColor" fillOpacity="0.03"></path>
          <path d="M0,20 C200,100 400,100 600,80 C800,60 1000,120 1200,80 L1200,120 L0,120 Z" fill="currentColor" fillOpacity="0.05"></path>
        </svg>
      </div>
    </div>
  );
}