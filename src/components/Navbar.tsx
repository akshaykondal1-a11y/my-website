import { useState } from 'react';
import { ChevronDown, Ship, Award, GraduationCap, Anchor, BookOpen, Menu, X } from 'lucide-react';
import logo from 'figma:asset/63fd3fcdda49015a854cbcf4d863f025cf179f31.png';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const courseItems = [
    {
      title: 'All Courses',
      description: 'Browse our complete catalog',
      link: 'courses',
      icon: BookOpen
    },
    {
      title: 'Cadetship Program',
      description: 'Maritime officer training',
      link: 'cadetship',
      icon: GraduationCap
    },
    {
      title: 'Officer Training',
      description: 'Advanced maritime programs',
      link: 'officer-training',
      icon: Award
    },
    {
      title: 'STCW Courses',
      description: 'International standards',
      link: 'stcw',
      icon: Ship
    },
    {
      title: 'Offshore Courses',
      description: 'Specialized offshore training',
      link: 'offshore',
      icon: Anchor
    }
  ];

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    setIsCoursesOpen(false);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full fixed top-0 z-50">
      {/* Premium animated top accent line */}
      <div className="relative h-1 bg-gradient-to-r from-[#1e3a5f] via-[#a8c5dd] to-[#1e3a5f] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer opacity-40"></div>
      </div>
      
      {/* Main Navbar with enhanced glass morphism */}
      <nav className="relative bg-white/98 backdrop-blur-xl shadow-2xl border-b border-gray-200/50">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Enhanced Logo */}
            <button
              onClick={() => handleNavigation('home')}
              className="flex-shrink-0 group relative"
            >
              <div className="absolute inset-0 bg-[#a8c5dd]/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                src={logo} 
                alt="Mekong Marine & Offshore Academy" 
                className="relative h-14 transition-all duration-500 group-hover:scale-110 drop-shadow-lg" 
              />
            </button>

            {/* Navigation Links - Desktop */}
            <div className="hidden lg:flex items-center gap-10">
              <button
                onClick={() => handleNavigation('home')}
                className={`relative hover:text-[#1e3a5f] transition-all duration-300 group py-2 ${
                  currentPage === 'home' ? 'text-[#1e3a5f]' : 'text-gray-700'
                }`}
              >
                <span className="relative z-10">Home</span>
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#1e3a5f] to-[#a8c5dd] transition-all duration-300 shadow-lg shadow-[#1e3a5f]/30 ${
                  currentPage === 'home' ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>

              {/* Enhanced Courses Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsCoursesOpen(true)}
                onMouseLeave={() => setIsCoursesOpen(false)}
              >
                <button
                  onClick={() => handleNavigation('courses')}
                  className={`flex items-center gap-1 hover:text-[#1e3a5f] transition-all duration-300 group py-2 ${
                    currentPage === 'courses' ? 'text-[#1e3a5f]' : 'text-gray-700'
                  }`}
                >
                  <span className="relative z-10">Courses</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-500 ${isCoursesOpen ? 'rotate-180 text-[#1e3a5f]' : ''}`} />
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#1e3a5f] to-[#a8c5dd] transition-all duration-300 shadow-lg shadow-[#1e3a5f]/30 ${
                    currentPage === 'courses' ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </button>
                
                {isCoursesOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-80"
                    style={{ zIndex: 9999 }}
                  >
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200/50" style={{ boxShadow: '0 25px 50px -12px rgba(30, 58, 95, 0.25)' }}>
                      {/* Enhanced dropdown arrow */}
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-l border-t border-gray-200/50"></div>
                      
                      {/* Premium header with pattern */}
                      <div className="relative bg-gradient-to-br from-[#1e3a5f] via-[#2a4a7a] to-[#0f1f3d] p-5 overflow-hidden">
                        <div className="absolute inset-0 opacity-10" style={{
                          backgroundImage: `linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%, rgba(255,255,255,0.1)),
                                           linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.1) 75%, rgba(255,255,255,0.1))`,
                          backgroundSize: '20px 20px',
                          backgroundPosition: '0 0, 10px 10px'
                        }}></div>
                        <div className="relative flex items-center gap-3">
                          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                            <BookOpen className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="text-white tracking-wider uppercase">Our Programs</div>
                            <div className="text-white/70 text-xs">Choose your path</div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="py-2">
                        {courseItems.map((item, index) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={index}
                              onClick={() => handleNavigation(item.link)}
                              className="group flex items-start gap-4 px-6 py-4 hover:bg-gradient-to-r hover:from-[#1e3a5f]/5 hover:to-transparent transition-all duration-300 border-b border-gray-100/50 last:border-b-0 relative overflow-hidden w-full text-left"
                            >
                              <div className="absolute left-0 top-0 bottom-0 w-0 bg-gradient-to-r from-[#1e3a5f] to-[#a8c5dd] group-hover:w-1 transition-all duration-300"></div>
                              <div className="mt-0.5 p-2.5 rounded-xl bg-gradient-to-br from-[#a8c5dd]/10 to-[#a8c5dd]/5 group-hover:from-[#a8c5dd]/20 group-hover:to-[#a8c5dd]/10 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                                <Icon className="w-5 h-5 text-[#1e3a5f]" />
                              </div>
                              <div className="flex-1">
                                <div className="text-gray-900 group-hover:text-[#1e3a5f] transition-colors duration-300">{item.title}</div>
                                <div className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors duration-300">{item.description}</div>
                              </div>
                              <ChevronDown className="w-4 h-4 text-gray-400 -rotate-90 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                            </button>
                          );
                        })}
                      </div>

                      {/* Footer CTA */}
                      <div className="p-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
                        <button
                          onClick={() => handleNavigation('courses')}
                          className="block w-full text-center text-sm text-[#1e3a5f] hover:text-[#2a4a7a] transition-colors duration-300"
                        >
                          View All Courses →
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleNavigation('about')}
                className={`relative hover:text-[#1e3a5f] transition-all duration-300 group py-2 ${
                  currentPage === 'about' ? 'text-[#1e3a5f]' : 'text-gray-700'
                }`}
              >
                <span className="relative z-10">About</span>
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#1e3a5f] to-[#a8c5dd] transition-all duration-300 shadow-lg shadow-[#1e3a5f]/30 ${
                  currentPage === 'about' ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>

              <button
                onClick={() => handleNavigation('contact')}
                className={`relative hover:text-[#1e3a5f] transition-all duration-300 group py-2 ${
                  currentPage === 'contact' ? 'text-[#1e3a5f]' : 'text-gray-700'
                }`}
              >
                <span className="relative z-10">Contact</span>
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#1e3a5f] to-[#a8c5dd] transition-all duration-300 shadow-lg shadow-[#1e3a5f]/30 ${
                  currentPage === 'contact' ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </button>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => handleNavigation('courses')}
                className="group relative px-10 py-3.5 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>Enroll Now</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
              </button>
              <button
                onClick={() => handleNavigation('contact')}
                className="group relative px-10 py-3.5 border-2 border-[#1e3a5f] text-[#1e3a5f] rounded-full hover:bg-[#1e3a5f] hover:text-white transition-all duration-500 hover:shadow-xl hover:shadow-[#1e3a5f]/30 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">Take a Test</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1e3a5f]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-gray-700 hover:text-[#1e3a5f] transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white/95 backdrop-blur-xl animate-fade-in">
            <div className="px-6 py-4 space-y-3">
              <button
                onClick={() => handleNavigation('home')}
                className={`block w-full text-left py-2 transition-colors duration-300 ${
                  currentPage === 'home' ? 'text-[#1e3a5f]' : 'text-gray-700 hover:text-[#1e3a5f]'
                }`}
              >
                Home
              </button>
              <div className="border-t border-gray-200 pt-2">
                <div className="text-sm text-gray-500 mb-2">Courses</div>
                {courseItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleNavigation(item.link)}
                      className="flex items-center gap-3 py-2 w-full text-left text-gray-700 hover:text-[#1e3a5f] transition-colors duration-300"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => handleNavigation('about')}
                className={`block w-full text-left py-2 transition-colors duration-300 ${
                  currentPage === 'about' ? 'text-[#1e3a5f]' : 'text-gray-700 hover:text-[#1e3a5f]'
                }`}
              >
                About
              </button>
              <button
                onClick={() => handleNavigation('contact')}
                className={`block w-full text-left py-2 transition-colors duration-300 ${
                  currentPage === 'contact' ? 'text-[#1e3a5f]' : 'text-gray-700 hover:text-[#1e3a5f]'
                }`}
              >
                Contact
              </button>
              <div className="pt-4 space-y-3">
                <button
                  onClick={() => handleNavigation('courses')}
                  className="w-full py-3 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full"
                >
                  Enroll Now
                </button>
                <button
                  onClick={() => handleNavigation('contact')}
                  className="w-full py-3 border-2 border-[#1e3a5f] text-[#1e3a5f] rounded-full"
                >
                  Take a Test
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}