import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="bg-gradient-to-br from-slate-900 to-emerald-900 py-16 px-6 md:px-16 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-16 h-16 bg-teal-500/10 rounded-full blur-xl"></div>
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white font-semibold text-sm mb-6 border border-emerald-200">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          About Our Community
        </div>
        
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r text-white bg-clip-text text-transparent mb-6">
          About Our Masjid
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mb-8"></div>
        
        <p className="text-gray-300 text-lg max-w-4xl mx-auto mb-8 leading-relaxed">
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
            <div key={index} className="group p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden max-w-4xl mx-auto border border-white/10">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300 text-2xl">
                {service.icon}
              </div>
              <h3 className="font-bold text-emerald-300 mb-3 text-xl">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.desc}</p>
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
  );
}