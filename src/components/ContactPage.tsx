import { Mail, Phone, MapPin, Clock, Send, MessageSquare, BookOpen, Calendar, HelpCircle, ChevronRight } from 'lucide-react';
import PageBanner from './PageBanner';

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      description: 'Call us directly for immediate assistance',
      value: '+66 (0) 123 456 789',
      link: 'tel:+66123456789'
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'Send us an email for detailed inquiries',
      value: 'info@mekongmarine.edu',
      link: 'mailto:info@mekongmarine.edu'
    },
    {
      icon: MapPin,
      title: 'Address',
      description: 'Visit our campus for a personal tour',
      value: '123 Maritime Boulevard, Mekong Delta, Thailand 10100',
      link: 'https://www.google.com/maps'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Banner */}
      <PageBanner
        title="Contact Us"
        icon={MessageSquare}
        backgroundImage="https://images.unsplash.com/photo-1648154255724-3ffe27c131f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHZlc3NlbCUyMGNvbnRhY3R8ZW58MXx8fHwxNzY0OTI1ODQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Have questions about our programs? Our admissions team is here to help you start your maritime career journey.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <div key={index} className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl text-gray-900 mb-2">{method.title}</h3>
                        <p className="text-gray-600 mb-3">{method.description}</p>
                        <a href={method.link} className="text-[#1e3a5f] hover:text-[#2a4a7a] transition-colors inline-flex items-center gap-2">
                          <span>{method.value}</span>
                          <ChevronRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Office Hours */}
            <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl p-8 text-white">
              <div className="flex items-start gap-4">
                <Clock className="w-8 h-8 flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <h3 className="text-2xl mb-4">Office Hours</h3>
                  <ul className="space-y-2 text-white/90">
                    <li className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Saturday:</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Sunday:</span>
                      <span>Closed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-500 mx-auto mb-4" strokeWidth={1} />
                  <p className="text-gray-600 text-lg">123 Maritime Drive, Harbor City</p>
                  <p className="text-gray-500">Southeast Asia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border border-gray-100">
            <h3 className="text-3xl text-gray-900 mb-6">Send Us a Message</h3>
            <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

            <form className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none transition-all"
                  placeholder="john@example.com"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {/* Course Interest */}
              <div>
                <label htmlFor="course" className="block text-sm text-gray-700 mb-2">
                  Course of Interest
                </label>
                <select
                  id="course"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none transition-all"
                >
                  <option>Select a course</option>
                  <option>Cadetship Program</option>
                  <option>Officer Training</option>
                  <option>STCW Courses</option>
                  <option>Offshore Courses</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm text-gray-700 mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1e3a5f] focus:ring-2 focus:ring-[#1e3a5f]/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your questions or interests..."
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group relative w-full px-8 py-4 bg-gradient-to-r from-[#1e3a5f] to-[#2a4a7a] text-white rounded-full hover:shadow-2xl hover:shadow-[#1e3a5f]/40 transition-all duration-500 overflow-hidden hover:scale-105 flex items-center justify-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#2a4a7a] to-[#1e3a5f] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] skew-x-12 transition-transform duration-700"></div>
              </button>
            </form>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: BookOpen,
              title: 'Browse Courses',
              description: 'Explore our comprehensive range of maritime programs',
              link: 'View Courses'
            },
            {
              icon: Calendar,
              title: 'Schedule a Visit',
              description: 'Tour our facilities and meet our instructors',
              link: 'Book a Tour'
            },
            {
              icon: HelpCircle,
              title: 'FAQ',
              description: 'Find answers to commonly asked questions',
              link: 'View FAQs'
            }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 hover:border-[#1e3a5f] hover:shadow-xl transition-all duration-300">
                <div className="w-14 h-14 bg-[#1e3a5f] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <a href="#" className="text-[#1e3a5f] inline-flex items-center gap-2 hover:gap-4 transition-all">
                  <span>{item.link}</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}