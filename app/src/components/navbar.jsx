"use client";

import { useState, useEffect } from "react";
import { Menu, X, User, ChevronDown, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [currentTime, setCurrentTime] = useState("");
  const [showTopBar, setShowTopBar] = useState(true);
  const [nextPrayer, setNextPrayer] = useState("");
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { 
      name: "About", 
      href: "/about",
      dropdown: [
        { name: "Our History", href: "/about/history" },
        { name: "Leadership", href: "/about/leadership" },
        { name: "Mission & Vision", href: "/about/mission" }
      ]
    },
    { 
      name: "Services", 
      href: "/services",
      dropdown: [
        { name: "Daily Prayers", href: "/services/prayers" },
        { name: "Friday Sermon", href: "/services/friday" },
        { name: "Quran Classes", href: "/services/quran" },
        { name: "Islamic Education", href: "/services/education" }
      ]
    },
    { 
      name: "Projects", 
      href: "/projects",
      dropdown: [
        { name: "Community Center", href: "/projects/community-center" },
        { name: "Renovation", href: "/projects/renovation" },
        { name: "Outreach Programs", href: "/projects/outreach" }
      ]
    },
    { name: "Donate", href: "/donate" },
    { 
      name: "Forms", 
      href: "/forms",
      dropdown: [
        { name: "Event Booking", href: "/forms/booking" },
        { name: "Marriage Service", href: "/forms/marriage" },
        { name: "Volunteer", href: "/forms/volunteer" }
      ]
    },
    { 
      name: "News & Events", 
      href: "/news-events",
      dropdown: [
        { name: "Latest News", href: "/news-events/news" },
        { name: "Upcoming Events", href: "/news-events/events" },
        { name: "Gallery", href: "/news-events/gallery" }
      ]
    },
    { name: "Contact", href: "/contact" },
  ];

  // Prayer times data
  const prayerTimes = [
    { name: "Fajr", time: "5:30 AM", passed: false },
    { name: "Dhuhr", time: "12:30 PM", passed: false },
    { name: "Asr", time: "4:00 PM", passed: false },
    { name: "Maghrib", time: "6:45 PM", passed: false },
    { name: "Isha", time: "8:15 PM", passed: false }
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update time and prayer information
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: true 
      }));

      // Simple logic to determine next prayer (you can replace with actual calculation)
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      if (hours < 5 || (hours === 5 && minutes < 30)) {
        setNextPrayer("Fajr - 5:30 AM");
      } else if (hours < 12 || (hours === 12 && minutes < 30)) {
        setNextPrayer("Dhuhr - 12:30 PM");
      } else if (hours < 16) {
        setNextPrayer("Asr - 4:00 PM");
      } else if (hours < 18 || (hours === 18 && minutes < 45)) {
        setNextPrayer("Maghrib - 6:45 PM");
      } else {
        setNextPrayer("Isha - 8:15 PM");
      }
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isActiveLink = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleDropdownToggle = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      {/* Top Header Bar */}
      {showTopBar && (
        <div className="bg-green-800 text-white py-1 px-4">
          <div className="container mx-auto">
            <div className="flex flex-rows justify-between text-xs md:text-sm">
              {/* Left - Date and Time */}
              <div className="flex md:items-center items-start gap-4">
                <div className="hidden flex items-center gap-2">
                  <Calendar size={14} />
                  <span>{getCurrentDate()}</span>
                </div>
                <div className="flex items-center gap-2 mt-1 md:mt-0">
                  <Clock size={14} />
                  <span>{currentTime}</span>
                </div>
              </div>

              {/* Center - Bismillah Image - Hidden on mobile */}
              <div className="hidden md:flex items-center text-beige-200 font-arabic text-md md:text-xl" style={{ fontFamily: 'Traditional Arabic, serif' }}>
                بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
              </div>

              {/* Right - Next Prayer */}
              <div className="flex items-center gap-4">
                <div className="bg-green-700 px-3 py-1 rounded-lg flex items-center gap-2">
                  <span>🕌 Next: {nextPrayer}</span>
                </div>
                <button
                  onClick={() => setShowTopBar(false)}
                  className="text-white/80 hover:text-gold-300 font-bold cursor-pointer transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-transparent backdrop-blur-md shadow-lg border-b border-green-200" 
          : "bg-gradient-to-b from-green-50 to-blue-100 border-b border-green-100"
      }`}>
        <nav className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between py-3">
            {/* Logo Section */}
            <Link href="/" className="flex items-center space-x-3 group flex-shrink-0">
              <div className="relative">
                <img
                  src="/logo.png"
                  alt="Mohideen Jummah Mosque"
                  className="w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 border-2 border-gold-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-base md:text-lg font-bold text-green-800 leading-tight">
                  Grand Jummah Mosque
                </h1>
                <p className="text-xs text-gold-600 font-medium sm:block">
                  Sainthamaruthu • Maligaikadu
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1 mx-4">
              {navLinks.map((link, index) => (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className={`flex items-center px-3 py-3  transition-all duration-200 text-sm relative ${
                      isActiveLink(link.href)
                        ? "text-green-700 font-bold"
                        : "text-black hover:text-green-700"
                    }`}
                  >
                    {link.name}
                    {isActiveLink(link.href) && (
                      <div className="absolute bottom-2 left-0 w-full h-0.5 bg-gradient-to-r font-semibold from-green-600 to-gold-500 rounded-full"></div>
                    )}
                    {link.dropdown && (
                      <ChevronDown size={14} className="ml-1 transition-transform group-hover:rotate-180" />
                    )}
                    
                    {/* Enhanced Bottom Bar Active Indicator */}
                    {isActiveLink(link.href) && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-t-full shadow-lg"></div>
                    )}
                    
                    {/* Hover Effect Bar */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gold-400 group-hover:w-4/5 transition-all duration-300 rounded-full"></div>
                  </Link>
                  
                  {/* Desktop Dropdown */}
                  {link.dropdown && (
                    <div className="absolute top-full left-0 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50">
                      <div className="mt-2 bg-white rounded-lg shadow-xl border border-green-100 p-2">
                        {link.dropdown.map((sublink) => (
                          <Link
                            key={sublink.name}
                            href={sublink.href}
                            className={`block px-3 py-2 rounded-md transition-all text-sm ${
                              isActiveLink(sublink.href)
                                ? "bg-green-50 text-green-700 font-medium border-r-2 border-gold-500"
                                : "text-gray-700 hover:bg-green-50 hover:text-green-700"
                            }`}
                          >
                            {sublink.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Auth & Donate Buttons */}
            <div className="hidden lg:flex items-center space-x-2 flex-shrink-0">
              {/* <Link
                href="/signin"
                className="flex items-center space-x-1 px-3 py-2 text-green-700 hover:text-green-800 hover:bg-green-50 rounded-full transition-all font-medium text-sm"
              >
                <User size={16} />
                <span>Sign In</span>
              </Link> */}
              <Link
                href="/donate"
                className="bg-gradient-to-r from-green-700 to-green-600 hover:from-green-800 hover:to-green-700 text-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 font-semibold text-sm"
              >
                Donate Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-green-800 hover:bg-green-50 rounded-lg transition-colors flex-shrink-0"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className={`lg:hidden bg-white/98 backdrop-blur-md border-t border-green-100 transition-all duration-300 ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}>
          <div className="container mx-auto px-4 py-4">

            {/* Mobile Auth Buttons */}
            <div className="flex space-x-2 gap-3 mb-6">
              <Link
                href="/signin"
                className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 border border-green-200 text-green-700 rounded-full hover:bg-green-50 transition-all text-sm"
                onClick={() => setIsOpen(false)}
              >
                <User size={16} />
                <span>Sign In</span>
              </Link>
              <Link
                href="/donate"
                className="flex-1 bg-gradient-to-r from-green-700 to-green-600 text-white py-2 rounded-full text-center font-semibold shadow-lg hover:shadow-xl transition-all text-sm"
                onClick={() => setIsOpen(false)}
              >
                Donate
              </Link>
            </div>

            {/* Mobile Navigation Links */}
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li key={link.name}>
                  {link.dropdown ? (
                    <div className="border-b border-green-50">
                      <button
                        onClick={() => handleDropdownToggle(index)}
                        className={`flex items-center justify-between w-full px-3 py-3 rounded-lg transition-all font-medium text-left relative ${
                          isActiveLink(link.href)
                            ? "bg-green-50 text-green-700"
                            : "text-gray-700 hover:bg-green-50"
                        }`}
                      >
                        <span className="flex items-center">
                          {link.name}
                        </span>
                        <ChevronDown 
                          size={16} 
                          className={`transition-transform duration-200 ${
                            activeDropdown === index ? "rotate-180" : ""
                          }`} 
                        />
                        
                        {/* Mobile Active Indicator */}
                        {isActiveLink(link.href) && (
                          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-gold-400 to-gold-600 rounded-r-full shadow-md"></div>
                        )}
                      </button>
                      
                      {/* Mobile Dropdown */}
                      <div className={`overflow-hidden transition-all duration-200 ${
                        activeDropdown === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      }`}>
                        <ul className="pl-4 py-1 space-y-1 border-l-2 border-green-100 ml-3">
                          {link.dropdown.map((sublink) => (
                            <li key={sublink.name}>
                              <Link
                                href={sublink.href}
                                className={`block px-3 py-2 rounded-lg transition-all text-sm relative ${
                                  isActiveLink(sublink.href)
                                    ? "bg-green-50 text-green-700 font-medium"
                                    : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                                }`}
                                onClick={() => setIsOpen(false)}
                              >
                                {sublink.name}
                                {isActiveLink(sublink.href) && (
                                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-4 bg-gold-500 rounded-r-full"></div>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={`flex items-center px-3 py-3 rounded-lg transition-all font-medium relative ${
                        isActiveLink(link.href)
                          ? "bg-green-50 text-green-700"
                          : "text-gray-700 hover:bg-green-50"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                      
                      {/* Mobile Active Indicator */}
                      {isActiveLink(link.href) && (
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-gold-400 to-gold-600 rounded-r-full shadow-md"></div>
                      )}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile Footer Info */}
            <div className="mt-6 pt-4 border-t border-green-100 text-center text-xs text-gray-600">
              <p>🕌 Mohideen Jummah Mosque</p>
              <p className="mt-1">Sainthamaruthu, Sri Lanka</p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}