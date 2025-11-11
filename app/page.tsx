import Image from "next/image";
import Link from "next/link";
import PrayerTimesModern from "./src/components/PrayerTimesModern"; // Make sure to import your component

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 text-gray-800">
      {/* Modern Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg11.jpg"
            alt="Kirulapone Jummah Masjid"
            fill
            priority
            className="object-cover"
          />
          {/* Enhanced gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-purple-900/70 to-emerald-900/90"></div>
          {/* Animated background elements */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left Side - Modern Welcome Content */}
            <div className="text-white space-y-6 lg:space-y-8 p-6 lg:p-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                Welcome to Our Community
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-emerald-200 to-teal-300 bg-clip-text text-transparent">
                    Muhideen
                  </span>
                  <br />
                  <span className="text-white">Jummah Masjid</span>
                </h1>
                
                <div className="flex items-center gap-4">
                  <div className="w-20 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></div>
                </div>
              </div>
              
              <p className="text-lg text-gray-300 max-w-xl">
                Join us in prayer, learning, and serving our community. Together we grow in faith and fellowship through shared values and devotion.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href="/donation"
                  className="group relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-2 rounded-xl font-semibold text-md transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/30 text-center overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Donate Now
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-white/40 text-white hover:bg-white/10 px-6 py-2 rounded-xl font-semibold text-md transition-all duration-300 text-center flex items-center justify-center gap-2 hover:border-white/60"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Side - Modern Quick Donation Section */}
            <div className="relative">
              <div className="text-white space-y-6 lg:space-y-8 p-6 lg:p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/20 shadow-2xl from-slate-900/90 to-purple-900/80 transform hover:scale-[1.02] transition-transform duration-500">
                <div className="text-center mb-6">
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
                    Quick Donation
                  </h2>
                  <p className="text-emerald-300 font-semibold text-sm">
                    Support Our Mission
                  </p>
                  <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mt-2"></div>
                </div>

                {/* Donation Amount Options */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[50, 100, 500, 1000, 2500, 5000].map((amount) => (
                    <button
                      key={amount}
                      className="group relative bg-white/10 hover:bg-white/20 text-white px-2 py-2 rounded-full font-semibold text-base transition-all duration-300 transform hover:scale-105 border border-white/20 hover:border-emerald-400/50 backdrop-blur-sm"
                    >
                      <span className="relative z-10">Rs. {amount}</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  ))}
                </div>

                {/* Custom Amount Input */}
                <div className="mb-6 relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-300 font-semibold z-10">
                    Rs.
                  </div>
                  <input
                    type="number"
                    placeholder="Enter Custom Amount"
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-emerald-200/60 px-14 py-4 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 text-md backdrop-blur-sm"
                  />
                </div>

                {/* Donate Button */}
                <button className="w-full group relative bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-emerald-500/30 overflow-hidden mb-4">
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Donate Now
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>

                {/* Secure Payment Note */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 text-emerald-200/80 text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span>100% Secure Payment • Zakat & Sadaqah Accepted</span>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-400 rounded-full blur-sm opacity-70"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full blur-sm opacity-70"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Prayer Times Section - Replaced with your component */}
      <PrayerTimesModern />

      {/* Rest of the sections remain the same */}
      {/* Modern About Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-16 px-6 md:px-16 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-teal-500/10 rounded-full blur-xl"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-emerald-700 font-semibold text-sm mb-6 border border-emerald-200">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            About Our Community
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-800 to-teal-800 bg-clip-text text-transparent mb-6">
            About Our Masjid
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mb-8"></div>
          
          <p className="text-gray-700 text-lg max-w-4xl mx-auto mb-8 leading-relaxed">
            Kirulapone Jummah Masjid has been serving the local community for decades,
            providing spiritual guidance, educational programs, and community welfare services.
            We are committed to fostering unity and serving as a beacon of faith and knowledge.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { 
                title: "Spiritual Guidance", 
                desc: "Daily prayers, Jummah services, and spiritual counseling for personal growth and community harmony.",
                icon: "🕌"
              },
              { 
                title: "Education", 
                desc: "Quran classes, Islamic studies, and youth programs to nurture knowledge and understanding.",
                icon: "📚"
              },
              { 
                title: "Community", 
                desc: "Social welfare programs, family support, and community events to strengthen bonds.",
                icon: "👨‍👩‍👧‍👦"
              }
            ].map((service, index) => (
              <div key={index} className="group bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-white">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 text-2xl">
                  {service.icon}
                </div>
                <h3 className="font-bold text-emerald-800 mb-3 text-xl">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          
          <Link
            href="/about"
            className="group inline-flex items-center gap-3 mt-12 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/30"
          >
            Learn More About Us
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Modern Projects Section */}
      <section className="py-16 bg-white px-6 md:px-16 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-emerald-50 to-transparent"></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
              </svg>
              Active Initiatives
            </div>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-800 to-teal-800 bg-clip-text text-transparent mb-4">
              Our Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover the impactful projects we're working on to serve our community and beyond.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((project) => (
              <div
                key={project}
                className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={`/project-${project}.jpg`}
                    alt={`Project ${project}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Ongoing
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-2">
                      <span className="text-white font-bold">{project}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-emerald-800 mb-3 text-xl group-hover:text-emerald-700 transition-colors duration-300">
                    Community Project {project}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Supporting local families and providing essential services to strengthen our community bonds and create lasting impact.
                  </p>
                  <div className="flex justify-between items-center">
                    <Link
                      href="/projects"
                      className="group/link text-emerald-600 font-semibold hover:text-emerald-700 transition-colors duration-300 flex items-center gap-1"
                    >
                      View Details
                      <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </Link>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Updated recently</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Sermon Section */}
      <section className="bg-gradient-to-br from-slate-900 to-emerald-900 py-16 px-6 md:px-16 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-emerald-900/50 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-white/20">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
            </svg>
            Latest Content
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Latest Sermon
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mb-8"></div>
          
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Watch our latest Jummah sermon and stay spiritually connected with our community. Gain insights and inspiration for your daily life.
          </p>
          
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden max-w-4xl mx-auto border border-white/10">
            <div className="aspect-video w-full relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-purple-900 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold">Video Player</p>
                  <p className="text-sm text-gray-300">Sermon content would appear here</p>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8 text-left">
              <h3 className="font-bold text-white text-xl mb-3">Friday Sermon: The Power of Faith in Modern Times</h3>
              <p className="text-gray-300 mb-4">Delivered on {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="text-gray-400 mb-6 leading-relaxed">
                In this sermon, we explore how faith provides strength and guidance in our contemporary world, 
                offering practical wisdom for navigating modern challenges while maintaining spiritual connection.
              </p>
              <Link
                href="/sermons"
                className="inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-100 font-semibold transition-colors duration-300 group"
              >
                Watch More Sermons
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-gradient-to-br from-slate-900 to-emerald-900 text-white py-12 px-6 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-emerald-900/50 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="font-bold text-xl mb-4 bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">Kirulapone Jummah Masjid</h3>
              <p className="text-emerald-100 leading-relaxed text-sm">
                Serving the community with faith, knowledge, and compassion since 1985. 
                A beacon of spiritual guidance and community service.
              </p>
              <div className="flex space-x-3">
                {['FB', 'YT', 'IG', 'TW'].map((social, index) => (
                  <div 
                    key={index}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-emerald-500 transition-all duration-300 transform hover:scale-110 cursor-pointer border border-white/20"
                  >
                    <span className="text-xs font-semibold">{social}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {['About', 'Services', 'Projects', 'Prayer Times', 'Contact'].map((link) => (
                  <li key={link}>
                    <Link href={`/${link.toLowerCase().replace(' ', '-')}`} 
                      className="text-emerald-100 hover:text-white transition-all duration-300 text-sm flex items-center gap-1 group">
                      <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">Contact Info</h3>
              <div className="space-y-3 text-emerald-100 text-sm">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span>123 Mosque Road, Kirulapone<br />Colombo, Sri Lanka</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span>+94 77 123 4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span>info@kjmasjid.com</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4 text-white">Prayer Times</h3>
              <div className="space-y-2 text-sm text-emerald-100">
                <div className="flex justify-between items-center py-1 border-b border-white/10">
                  <span>Fajr:</span>
                  <span className="font-semibold">5:45 AM</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-white/10">
                  <span>Jummah:</span>
                  <span className="font-semibold text-emerald-300">1:00 PM</span>
                </div>
                <Link href="/prayer-times" 
                  className="inline-flex items-center gap-1 mt-2 text-emerald-300 hover:text-white transition-colors duration-300 text-sm group">
                  Full Schedule
                  <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-emerald-200 text-sm">
              © {new Date().getFullYear()} Kirulapone Jummah Masjid. All rights reserved. | 
              <span className="text-emerald-300"> Built with faith and community spirit</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}