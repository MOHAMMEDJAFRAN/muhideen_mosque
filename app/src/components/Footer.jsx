import Link from "next/link";

export default function Footer() {
  return (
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
              {['About', 'Services', 'Projects', 'Prayer Times', 'Contact', 'Sermons'].map((link) => (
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
  );
}