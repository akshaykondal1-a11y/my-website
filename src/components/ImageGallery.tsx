import React from 'react';
import ship2 from 'figma:asset/e0c06ff55b23d14b83ff050e445d5b8d89846040.png';
import offshore from 'figma:asset/e64299d1e1b1c82cfc02793b0269041ecb371372.png';

export function ImageGallery() {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1758353984289-80229be9e71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXJnbyUyMHNoaXAlMjB2ZXNzZWx8ZW58MXx8fHwxNzY0OTI3NTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Modern Maritime Vessel',
      caption: 'State-of-the-art Training Vessels'
    },
    {
      src: ship2,
      alt: 'Offshore Training Ship',
      caption: 'Advanced Maritime Fleet'
    },
    {
      src: offshore,
      alt: 'Offshore Platform',
      caption: 'Offshore Industry Training'
    },
    {
      src: 'https://images.unsplash.com/photo-1755548413928-4aaeba7c740e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMHRyYWluaW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2NDkyNzQ3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Maritime Training',
      caption: 'Professional Education Programs'
    },
    {
      src: 'https://images.unsplash.com/photo-1676405034160-a389faf8331d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwYnJpZGdlJTIwbmF2aWdhdGlvbnxlbnwxfHx8fDE3NjQ5MTgyNDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Ship Navigation',
      caption: 'Hands-on Navigation Training'
    },
    {
      src: 'https://images.unsplash.com/photo-1626454015258-3175c09b7769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXZhbCUyMGFjYWRlbXklMjBncmFkdWF0ZXN8ZW58MXx8fHwxNzY0OTI3NDc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Maritime Graduates',
      caption: 'Successful Maritime Professionals'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#1e3a5f] via-[#a8c5dd] to-[#1e3a5f]"></div>
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#a8c5dd] opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#1e3a5f] opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-1 bg-[#1e3a5f] rounded-full"></div>
            <span className="text-[#1e3a5f] uppercase tracking-wider text-sm">Our Academy</span>
            <div className="w-12 h-1 bg-[#1e3a5f] rounded-full"></div>
          </div>
          <h2 className="text-5xl mb-6 text-[#1e3a5f] leading-tight">
            Experience Excellence in Maritime Education
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our world-class facilities, training vessels, and the journey of our students becoming skilled maritime professionals
          </p>
        </div>

        {/* Premium Collage Grid */}
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          {/* Large Featured Image - Top Left */}
          <div className="col-span-12 lg:col-span-8 row-span-2">
            <div className="group relative h-[400px] lg:h-[600px] overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src={images[0].src} 
                alt={images[0].alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-2xl mb-2">{images[0].caption}</h3>
                <div className="w-16 h-1 bg-[#a8c5dd]"></div>
              </div>
            </div>
          </div>

          {/* Top Right - Vertical Image */}
          <div className="col-span-12 lg:col-span-4 row-span-1">
            <div className="group relative h-[290px] lg:h-[290px] overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={images[1].src} 
                alt={images[1].alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-xl mb-2">{images[1].caption}</h3>
                <div className="w-12 h-1 bg-[#a8c5dd]"></div>
              </div>
            </div>
          </div>

          {/* Middle Right */}
          <div className="col-span-12 lg:col-span-4 row-span-1">
            <div className="group relative h-[290px] lg:h-[290px] overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={images[2].src} 
                alt={images[2].alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-xl mb-2">{images[2].caption}</h3>
                <div className="w-12 h-1 bg-[#a8c5dd]"></div>
              </div>
            </div>
          </div>

          {/* Bottom Row - Three Equal Images */}
          <div className="col-span-12 lg:col-span-4">
            <div className="group relative h-[250px] overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={images[3].src} 
                alt={images[3].alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg mb-2">{images[3].caption}</h3>
                <div className="w-12 h-1 bg-[#a8c5dd]"></div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <div className="group relative h-[250px] overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={images[4].src} 
                alt={images[4].alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg mb-2">{images[4].caption}</h3>
                <div className="w-12 h-1 bg-[#a8c5dd]"></div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4">
            <div className="group relative h-[250px] overflow-hidden rounded-2xl shadow-xl">
              <img 
                src={images[5].src} 
                alt={images[5].alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg mb-2">{images[5].caption}</h3>
                <div className="w-12 h-1 bg-[#a8c5dd]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="group relative px-10 py-4 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105 flex items-center gap-3 mx-auto">
            <span className="relative z-10 flex items-center gap-3">
              <span>View Full Gallery</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
          </button>
        </div>
      </div>
    </section>
  );
}