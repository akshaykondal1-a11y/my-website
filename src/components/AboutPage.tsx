import { BookOpen, Award, Users, Shield, Target, Globe, Lightbulb, Ship, Anchor, GraduationCap, Heart, UserCheck, Utensils, Home, AlertTriangle, ChevronRight, Waves, Compass, MapPin, CheckCircle, Eye, User } from 'lucide-react';
import PageBanner from './PageBanner';

export default function AboutPage() {
  const stats = [
    { number: '4', label: 'Program Categories', icon: BookOpen },
    { number: '25+', label: 'Specialized Courses', icon: Award },
    { number: '100+', label: 'Expert Instructors', icon: Users },
    { number: '100%', label: 'STCW Compliance', icon: Shield }
  ];

  const missionPoints = [
    'Deliver global-standard training with modern facilities',
    'Promote discipline, safety, and professionalism',
    'Ensure equal opportunity access',
    'Foster environmental, technical, and cultural awareness'
  ];

  const trainingShips = [
    {
      name: 'Training Ship – Oceaniek 1',
      image: 'https://images.unsplash.com/photo-1629275577724-d77035d13be0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMHRyYWluaW5nJTIwdmVzc2VsJTIwc2hpcHxlbnwxfHx8fDE3NjQ5MjE0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Training Ship – Oceaniek 2',
      image: 'https://images.unsplash.com/photo-1714962262474-f21c645bcaea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHZlc3NlbCUyMHRyYWluaW5nfGVufDF8fHx8MTc2NDkyMTQ2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const shipInterior = [
    {
      title: 'Navigation Bridge',
      description: 'Modern bridge simulator with real-world navigation equipment and ECDIS systems.',
      icon: Ship,
      image: 'figma:asset/0ed4818b95462b6e7a91a084933aa2b824e752de.png'
    },
    {
      title: 'Engine Room',
      description: 'Fully operational marine engines and systems for hands-on mechanical training.',
      icon: Anchor,
      image: 'figma:asset/b6992a641a93d4d89e31cd18ffb3e861196130b5.png'
    },
    {
      title: 'Onboard Classrooms',
      description: 'Well-equipped learning spaces for theoretical instruction and practical workshops.',
      icon: GraduationCap,
      image: 'figma:asset/97b92c747711aec48febaaa9935f714a47331c7f.png'
    },
    {
      title: 'Crew Accommodation',
      description: 'Comfortable living quarters that simulate real maritime working conditions.',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1658773709607-169f12b47add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwY3JldyUyMGFjY29tbW9kYXRpb258ZW58MXx8fHwxNzY0OTIxNDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Safety Training Area',
      description: 'Dedicated spaces for fire fighting, first aid, and emergency response training.',
      icon: AlertTriangle,
      image: 'https://images.unsplash.com/photo-1763656444006-e12f1d7cb29e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlZmlnaHRpbmclMjB0cmFpbmluZyUyMHNhZmV0eXxlbnwxfHx8fDE3NjQ5MjE0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: "Ship's Galley",
      description: 'Professional maritime kitchen facilities for catering and food safety training.',
      icon: Utensils,
      image: 'https://images.unsplash.com/photo-1749478072094-d21cb929490c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBraXRjaGVuJTIwZ2FsbGV5fGVufDF8fHx8MTc2NDkyMTQ2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const facilities = [
    { icon: Ship, title: 'Training Ship Facilities' },
    { icon: Utensils, title: 'Multi-Cuisine Mess' },
    { icon: Heart, title: 'On-Site Medical & Security Support' },
    { icon: Home, title: 'Residential Hostel Accommodation' },
    { icon: BookOpen, title: 'Library & E-Learning Zone' },
    { icon: Award, title: 'Maritime Simulator & Modern Labs' }
  ];

  const lifeAtCollege = [
    'Cadet Drill & Discipline Sessions',
    'Teamwork & Leadership Exercises',
    'Safety & Rescue Training Programs',
    'Cultural & International Celebrations',
    'Global Internship Opportunities',
    'Support & Guidance on Training Ships'
  ];

  const coreValues = [
    {
      icon: Shield,
      title: 'Safety & Discipline',
      description: 'We prioritize safety protocols and maintain the highest standards of maritime discipline in all our training programs.'
    },
    {
      icon: Globe,
      title: 'Global Standards',
      description: 'Our curriculum meets international maritime standards, ensuring our graduates are recognized worldwide.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Leadership',
      description: 'We foster innovative thinking and leadership skills essential for the evolving maritime industry.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      {/* Banner */}
      <PageBanner
        title="About MEKONG MARINE College"
        icon={Compass}
        backgroundImage="https://images.unsplash.com/photo-1674321517220-62c9f10c1655?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGFjYWRlbXklMjBjb2xsZWdlfGVufDF8fHx8MTc2NDkyNTg0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Intro */}
        <div className="text-center mb-16">
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            At MEKONG MARINE & OFFSHORE ACADEMY, we are committed to shaping the future of maritime professionals by delivering world-class education and training aligned with international standards.
          </p>
        </div>

        {/* Stats - Large Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl mb-4">
                  <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                <div className="text-5xl md:text-6xl text-[#1e3a5f] mb-2">{stat.number}</div>
                <div className="text-gray-600 text-lg">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Vision & Mission - Enhanced Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Our Vision & Mission</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-[#2a4a7a] via-[#a8c5dd] to-transparent rounded-full"></div>
              <div className="pl-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#2a4a7a] to-[#1e3a5f] rounded-2xl mb-6">
                  <Eye className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-3xl text-gray-900 mb-6">Vision</h3>
                <p className="text-xl text-gray-700 leading-relaxed">
                  To empower the next generation through cutting-edge maritime education, fostering leadership, innovation, and sustainable growth in the global marine and offshore sector.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-[#1e3a5f] via-[#a8c5dd] to-transparent rounded-full"></div>
              <div className="pl-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl mb-6">
                  <Target className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-3xl text-gray-900 mb-6">Mission</h3>
                <ul className="space-y-4">
                  {missionPoints.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#a8c5dd]/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <CheckCircle className="w-4 h-4 text-[#1e3a5f]" />
                      </div>
                      <span className="text-gray-700 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Marine Training Ships */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Our Marine Training Ships</h2>
            <p className="text-xl text-gray-600">Explore our state-of-the-art training vessels equipped with modern facilities for comprehensive maritime education.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {trainingShips.map((ship, index) => (
              <div key={index} className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={ship.image} 
                    alt={ship.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                  <h3 className="text-2xl md:text-3xl text-white">{ship.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Ship Inside */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Training Ship Inside</h2>
            <p className="text-xl text-gray-600">Step inside our state-of-the-art training vessel and explore the facilities where maritime professionals are trained.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shipInterior.map((area, index) => {
              const Icon = area.icon;
              return (
                <div key={index} className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={area.image} 
                      alt={area.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-xl text-white">{area.title}</h3>
                    </div>
                    <p className="text-white/90 text-sm">{area.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* What We Provide */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">What We Provide</h2>
            <p className="text-xl text-gray-600">World-class facilities and comprehensive support for maritime education excellence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <div key={index} className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#1e3a5f] shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg text-gray-900">{facility.title}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Life at MEKONG MARINE College */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Life at MEKONG MARINE College</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lifeAtCollege.map((item, index) => (
              <div key={index} className="group relative bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" strokeWidth={2} />
                  </div>
                  <p className="text-white text-lg">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values - Icon Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">These values guide everything we do and shape the maritime professionals we develop</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/5 to-[#2a4a7a]/5 rounded-3xl transform group-hover:scale-105 transition-transform duration-300"></div>
                  <div className="relative bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a7a] rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}