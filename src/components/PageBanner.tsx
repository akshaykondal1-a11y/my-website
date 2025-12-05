import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  backgroundImage?: string;
  gradient?: string;
}

export default function PageBanner({ 
  title, 
  subtitle, 
  icon: Icon, 
  backgroundImage,
  gradient = 'from-[#0f1f3d] via-[#1e3a5f] to-[#2a4a7a]'
}: PageBannerProps) {
  return (
    <div className="relative w-full h-[400px] md:h-[450px] overflow-hidden mt-24">
      {/* Background Image or Gradient */}
      {backgroundImage ? (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${backgroundImage})`,
              transform: 'scale(1.1)'
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0f1f3d]/95 via-[#1e3a5f]/85 to-[#2a4a7a]/95"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        </>
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`}></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(168,197,221,0.15),transparent_60%)]"></div>
        </>
      )}

      {/* Animated Mesh Gradient Overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#a8c5dd] rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1e3a5f] rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-[500px] h-[500px] bg-[#2a4a7a] rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      {/* Subtle Dot Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        ></div>
      </div>

      {/* Animated Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
        <div className="absolute top-2/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      </div>

      {/* Floating Light Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-32 h-32 bg-white/5 rounded-full blur-2xl animate-float"></div>
        <div className="absolute top-32 right-[15%] w-40 h-40 bg-[#a8c5dd]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s', animationDuration: '8s' }}></div>
        <div className="absolute bottom-20 left-[30%] w-36 h-36 bg-white/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s', animationDuration: '10s' }}></div>
      </div>

      {/* Premium Corner Accents */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-white/10 to-transparent rounded-br-full opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-full opacity-30"></div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl w-full mx-auto text-center">
          
          {/* Icon with Premium Effects */}
          {Icon && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              className="inline-block mb-6"
            >
              <div className="relative group">
                {/* Outer Glow Ring */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#a8c5dd]/40 via-white/40 to-[#a8c5dd]/40 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Rotating Border */}
                <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#a8c5dd] via-white to-[#a8c5dd] opacity-40 blur-sm animate-spin-slow"></div>
                
                {/* Icon Container */}
                <div className="relative w-20 h-20 md:w-24 md:h-24 bg-white/15 backdrop-blur-2xl rounded-full border-2 border-white/40 flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-500">
                  {/* Inner Shine */}
                  <div className="absolute inset-2 bg-gradient-to-br from-white/30 via-transparent to-transparent rounded-full"></div>
                  
                  {/* Icon */}
                  <Icon className="relative w-10 h-10 md:w-12 md:h-12 text-white drop-shadow-2xl" strokeWidth={1.5} />
                  
                  {/* Pulse Ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-white/60 animate-ping opacity-75"></div>
                </div>
              </div>
            </motion.div>
          )}
          
          {/* Title with Enhanced Typography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-4 md:mb-6 px-4">
              <span className="inline-block font-semibold bg-gradient-to-r from-white via-[#a8c5dd] to-white bg-clip-text text-transparent drop-shadow-2xl" style={{
                backgroundSize: '200% auto',
                animation: 'shimmer-text 4s linear infinite'
              }}>
                {title}
              </span>
            </h1>
          </motion.div>
          
          {/* Subtitle with Glass Container */}
          {subtitle && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="px-4"
            >
              <div className="relative inline-block max-w-3xl">
                {/* Glass Background */}
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl -mx-6 -my-3"></div>
                
                {/* Subtitle Text */}
                <p className="relative text-base sm:text-lg md:text-xl lg:text-2xl text-white/95 leading-relaxed px-6 py-3">
                  {subtitle}
                </p>
              </div>
            </motion.div>
          )}

          {/* Premium Divider Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="mx-auto mt-6 md:mt-8 w-24 h-1 rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent shadow-lg shadow-white/50"
          ></motion.div>
        </div>
      </div>

      {/* Premium Wave Divider with Layered Effect */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg 
          className="w-full h-12 md:h-20" 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'rgba(255,255,255,0.1)' }} />
              <stop offset="50%" style={{ stopColor: 'rgba(255,255,255,0.5)' }} />
              <stop offset="100%" style={{ stopColor: 'white' }} />
            </linearGradient>
          </defs>
          
          {/* Wave Layer 1 - Background */}
          <path 
            d="M0,60 C320,100 420,40 740,60 C1060,80 1200,20 1440,40 L1440,120 L0,120 Z" 
            fill="rgba(255,255,255,0.05)"
          />
          
          {/* Wave Layer 2 - Middle */}
          <path 
            d="M0,70 C360,110 480,50 840,70 C1200,90 1320,30 1440,50 L1440,120 L0,120 Z" 
            fill="rgba(255,255,255,0.2)"
          />
          
          {/* Wave Layer 3 - Foreground */}
          <path 
            d="M0,80 C280,115 520,65 720,85 C920,105 1160,45 1440,65 L1440,120 L0,120 Z" 
            fill="url(#wave-gradient)"
          />
          
          {/* Wave Layer 4 - Top with sharp detail */}
          <path 
            d="M0,90 C240,120 480,70 720,90 C960,110 1200,50 1440,70 L1440,120 L0,120 Z" 
            fill="white"
          />
        </svg>
      </div>

      {/* Smooth gradient transition to page content */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/80 via-white/40 to-transparent pointer-events-none"></div>
    </div>
  );
}