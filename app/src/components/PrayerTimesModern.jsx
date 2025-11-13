"use client";
import { useState, useEffect } from "react";

export default function PrayerTimesModern() {
  const [time, setTime] = useState(null);
  const [isClient, setIsClient] = useState(false);

  const prayerTimesJummah = [
    { name: "Jummah", azan: "12:30 PM", iqamah: "1:00 PM" },
  ];

  const prayerTimes = [
    { name: "Fajr", azan: "4:30 AM", iqamah: "5:00 AM" },
    { name: "Dhuhr", azan: "12:10 PM", iqamah: "12:30 PM" },
    { name: "Asr", azan: "3:45 PM", iqamah: "4:00 PM" },
    { name: "Maghrib", azan: "6:10 PM", iqamah: "6:15 PM" },
    { name: "Isha", azan: "7:45 PM", iqamah: "8:00 PM" },
  ];

  const activePrayer = "Fajr";

  useEffect(() => {
    setIsClient(true);
    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Don't render time-related content until client-side to avoid hydration mismatch
  if (!isClient || !time) {
    return (
      <section className="w-full py-8 md:py-12 px-4 sm:px-6 flex justify-center">
        <div 
          className="relative w-full max-w-4xl rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-sm"
          style={{
            backgroundImage: "url('/masjid-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",

          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60"></div>
          
          <div className="relative z-10">
            <div className="text-center py-6 md:py-8 px-4 text-white border-b border-white/20">
              <h1 className="text-2xl md:text-3xl font-bold mb-2 animate-pulse">Mohideen Jummah Masjid</h1>
              <div className="text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold tracking-wider mb-2 bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent animate-pulse">
                  Loading...
                </h1>
                <p className="text-lg md:text-xl text-gray-300 animate-pulse">Loading date...</p>
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto my-4"></div>
              {prayerTimesJummah.map((Jummah) => (
                <div 
                  key={Jummah.name}
                  className="bg-gradient-to-r from-amber-600/80 to-amber-700/80 rounded-xl p-4 md:p-5 mx-auto max-w-sm mb-4 backdrop-blur-sm border border-amber-400/30 transform transition-all duration-500 hover:scale-105"
                >
                  <h2 className="text-xl md:text-2xl font-bold mb-2">{Jummah.name}</h2>
                  <p className="text-lg md:text-xl font-semibold">Iqamah: {Jummah.iqamah}</p>
                  <p className="text-sm md:text-base text-amber-200">Azan: {Jummah.azan}</p>
                </div>
              ))}
            </div>
            
            {/* Regular Prayer Times Grid - Loading State */}
            <div className="py-6 md:py-8 px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
                {prayerTimes.map((prayer) => (
                  <div
                    key={prayer.name}
                    className="rounded-xl text-center p-4 md:p-5 border-2 border-white/20 text-white bg-white/5 backdrop-blur-sm transform transition-all duration-300 hover:scale-105"
                  >
                    <h3 className="text-lg md:text-xl font-bold mb-3">{prayer.name}</h3>
                    <div className="space-y-1">
                      <p className="text-base md:text-lg font-semibold text-gray-200">{prayer.iqamah}</p>
                      <p className="text-sm md:text-base text-gray-400">Azan: {prayer.azan}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Note */}
            <div className="border-t border-white/20 py-4 px-6 text-center">
              <p className="text-gray-400 text-sm">
                Prayer times are updated regularly • Follow our social media for updates
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = time.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="w-full py-8 md:py-12 px-4 sm:px-6 flex justify-center">
      <div 
        className="relative w-full max-w-4xl rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-sm"
        style={{
          backgroundImage: "url('/masjid-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="relative z-10">
          {/* Header Section */}
          <div className="text-center py-6 md:py-8 px-4 text-white border-b border-white/20">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 animate-fade-in">
              Grand Jummah Mosque - Sainthamaruthu
            </h1>

            {/* Current Time */}
            <div className="text-center animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-mono font-bold tracking-wider mb-2 bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent animate-pulse-slow">
                {formattedTime}
              </h1>
              <p className="text-lg md:text-xl text-gray-300 animate-fade-in delay-300">
                {formattedDate}
              </p>
            </div>

            {/* Divider */}
            <div className="w-24 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto my-3 animate-scale-in"></div>

            {/* Jumah Section */}
            {prayerTimesJummah.map((Jummah, index) => (
              <div 
                key={Jummah.name}
                className="bg-gradient-to-r from-amber-600/80 to-amber-700/80 rounded-xl p-4 md:p-5 mx-auto max-w-sm backdrop-blur-sm border border-amber-400/30 transform transition-all duration-500 hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 100 + 500}ms` }}
              >
                <h2 className="text-xl md:text-xl font-bold mb-2">{Jummah.name}</h2>
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent my-2 animate-pulse"></div>
                <p className="text-lg md:text-lg font-semibold">{Jummah.azan}</p>
                <p className="text-sm md:text-sm text-amber-200">Iqamah: {Jummah.iqamah}</p>
              </div>
            ))}
          </div>

          {/* Regular Prayer Times Grid */}
          <div className="py-6 md:py-3 px-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-3 md:mx-auto">
              {prayerTimes.map((prayer, index) => (
                <div
                  key={prayer.name}
                  className={`rounded-xl text-center p-4 md:p-5 border-2 transition-all duration-500 transform hover:scale-105 backdrop-blur-sm ${
                    activePrayer === prayer.name
                      ? "bg-green-100 text-gray-900 border-white shadow-2xl scale-105 animate-pulse-slow"
                      : "bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40"
                  } animate-fade-in-up`}
                  style={{ animationDelay: `${index * 100 + 800}ms` }}
                >
                  <h3
                    className={`text-lg md:text-lg font-bold mb-2 ${
                      activePrayer === prayer.name
                        ? "text-gray-800"
                        : "text-white"
                    }`}
                  >
                    {prayer.name}
                  </h3>
                  {/* Divider */}

                  <div className={`w-full h-0.5 my-2 ${
                    activePrayer === prayer.name 
                      ? "bg-gradient-to-r from-emerald-400 to-teal-500" 
                      : "bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
                  } animate-pulse`}></div>
                  <div className="space-y-1">
                    <p
                      className={`text-base md:text-lg font-semibold ${
                        activePrayer === prayer.name
                          ? "text-gray-700"
                          : "text-gray-200"
                      }`}
                    >
                      {prayer.azan}
                    </p>
                    <p
                      className={`text-sm md:text-sm
                        . ${
                        activePrayer === prayer.name
                          ? "text-gray-600"
                          : "text-gray-400"
                      }`}
                    >
                      Iqamah: {prayer.iqamah}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="border-t border-white/20 py-4 px-6 text-center animate-fade-in delay-1000">
            <p className="text-gray-400 text-sm">
              Prayer times are updated regularly • Follow our social media for updates
            </p>
          </div>
        </div>
      </div>

      {/* Add custom animations to global CSS */}
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out; }
        .animate-scale-in { animation: scale-in 0.5s ease-out; }
        .animate-pulse-slow { animation: pulse-slow 3s infinite; }
      `}</style>
    </section>
  );
}