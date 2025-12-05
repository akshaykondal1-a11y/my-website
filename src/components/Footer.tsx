import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Award,
  BookOpen,
  Ship,
} from "lucide-react";
import logo from "figma:asset/63fd3fcdda49015a854cbcf4d863f025cf179f31.png";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export function Footer({ setCurrentPage }: FooterProps) {
  const quickLinks = [
    { label: "About Us", page: "about" },
    { label: "Our Courses", page: "courses" },
    { label: "Contact", page: "contact" },
    { label: "Cadetship Program", page: "courses" },
    { label: "Officer Training", page: "courses" },
    { label: "STCW Courses", page: "courses" },
  ];

  const features = [
    { icon: Award, label: "STCW Certified" },
    { icon: BookOpen, label: "25+ Courses" },
    { icon: Ship, label: "Real Training" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#0f1f3d] to-[#1e3a5f] text-white overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1e3a5f] via-[#a8c5dd] to-[#1e3a5f]"></div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#a8c5dd] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Left Section - Logo & Description */}
          <div className="lg:col-span-4">
            {/* Logo */}
            <button
              onClick={() => handleNavigation('home')}
              className="mb-6 hover:opacity-80 transition-opacity duration-300"
            >
              <img
                src={logo}
                alt="Mekong Marine & Offshore Academy"
                className="h-12"
              />
            </button>

            {/* Description */}
            <p className="text-white/80 leading-relaxed mb-6 text-base">
              Leading maritime education institution providing
              world-class training and certification programs.
              Preparing the next generation of maritime
              professionals with excellence and innovation.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-3 mb-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 text-[#a8c5dd]" />
                    <span className="text-sm text-white/90">
                      {feature.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-[#a8c5dd] hover:border-[#a8c5dd] transition-all duration-300 hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="lg:col-span-4 lg:pl-24">
            <h3 className="text-2xl mb-6 text-white">
              Quick Links
            </h3>
            <div className="w-16 h-1 bg-[#a8c5dd] mb-6"></div>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleNavigation(link.page)}
                    className="group flex items-center text-white/80 hover:text-[#a8c5dd] transition-colors duration-300"
                  >
                    <span className="w-0 h-0.5 bg-[#a8c5dd] group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section - Contact Us */}
          <div className="lg:col-span-4">
            <h3 className="text-2xl mb-6 text-white">
              Contact Us
            </h3>
            <div className="w-16 h-1 bg-[#a8c5dd] mb-6"></div>
            <div className="space-y-4">
              <a
                href="mailto:info@mekongmarine.com"
                className="flex items-start gap-3 text-white/80 hover:text-[#a8c5dd] transition-colors duration-300 group"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg group-hover:bg-[#a8c5dd]/20 transition-colors duration-300 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="pt-1.5">
                  <div className="text-sm text-white/60 mb-1">
                    Email
                  </div>
                  <div>info@mekongmarine.com</div>
                </div>
              </a>

              <div className="flex items-start gap-3 text-white/80">
                <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="pt-1.5">
                  <div className="text-sm text-white/60 mb-1">
                    Phone
                  </div>
                  <div>+1 (555) 123-4567</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-white/80">
                <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="pt-1.5">
                  <div className="text-sm text-white/60 mb-1">
                    Location
                  </div>
                  <div>Maritime District, Port City</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              &copy; {new Date().getFullYear()} Mekong Marine &
              Offshore Academy. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <button
                onClick={() => handleNavigation('contact')}
                className="text-white/60 hover:text-[#a8c5dd] text-sm transition-colors duration-300"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleNavigation('contact')}
                className="text-white/60 hover:text-[#a8c5dd] text-sm transition-colors duration-300"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}