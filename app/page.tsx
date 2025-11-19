'use client'

import Image from "next/image";
import Link from "next/link";
import PrayerTimesModern from "./src/components/PrayerTimesModern";
import AboutSection from "./src/components/About";
import Footer from "./src/components/Footer";
import ProjectsSection from "./src/components/Projects";
import { useState } from "react";

export default function Home() {
  // PASTE YOUR YOUTUBE LIVE URL HERE
  const youtubeLiveUrl = "https://youtu.be/P6Gwbn7n-1E?si=JHJohf_iSO4xKA-x"; // ← Replace with your actual YouTube live URL
  
  // Extract video ID from URL
  const getVideoIdFromUrl = (url: string) => {
    if (!url) return null;
    
    const patterns = [
      /(?:youtube\.com\/live\/|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/watch\?v=)([^#\&\?]{11})/,
      /youtube\.com\/live\/([^#\&\?]{11})/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    
    return null;
  };

  const youtubeVideoId = getVideoIdFromUrl(youtubeLiveUrl);
  
  // Sermon details - update these weekly
  const sermonDetails = {
    title: "The Path to Spiritual Purification",
    speaker: "Sheikh Ahmed Mohamed",
    date: "Friday, January 12, 2024",
    time: "1:00 PM",
    description: "In this week's Jummah sermon, we explore the journey of spiritual purification and its importance in our daily lives as Muslims.",
    isLive: !!youtubeVideoId // Automatically detect if we have a valid video ID
  };

  // State for language selection and full view
  const [language, setLanguage] = useState<'english' | 'tamil'>('english');
  const [isFullView, setIsFullView] = useState(false);

  // Mosque history and knowledge content using the original content
  const mosqueHistory = {
    english: {
      title: "History of Mosque",
      content: [
        "The Grand Jummah Mosque in Sainthamarthu • Maligaikadu stands as a testament to the rich Islamic heritage and community spirit that has flourished in this region for generations. Established over a century ago, our mosque has been a beacon of faith, knowledge, and unity for the Muslim community.",
        
        "From its humble beginnings as a small prayer space, the mosque has evolved into a grand institution that serves not only as a place of worship but also as an educational and community center. The current magnificent structure was completed in 1985 through the collective efforts and donations of our devoted community members.",
        
        "Throughout its history, the Grand Jummah Mosque has been blessed with learned scholars and imams who have guided generations in their spiritual journey. The mosque has played a pivotal role in preserving Islamic traditions while adapting to contemporary needs, offering various educational programs, Quran classes, and community services.",
        
        "The architectural design of the mosque beautifully blends traditional Islamic elements with local craftsmanship, featuring intricate calligraphy, majestic domes, and minarets that reach towards the heavens. The main prayer hall can accommodate over a thousand worshippers, while the courtyard provides additional space for large congregations during special occasions.",
        
        "Beyond religious services, the mosque serves as a hub for social welfare activities, including charity distributions, educational scholarships, and community development programs. Our library houses a valuable collection of Islamic literature in multiple languages, making knowledge accessible to all seekers.",
        
        "Today, the Grand Jummah Mosque continues to be a center of spiritual enlightenment and community bonding, welcoming people from all walks of life to learn, pray, and grow together in the path of righteousness and peace."
      ]
    },
    tamil: {
      title: "மசூதியின் வரலாறு",
      content: [
        "சைந்தமார்த்து • மாலிகைகாடு ஆகிய பகுதிகளில் அமைந்துள்ள கிராண்ட் ஜும்மா மசூதி, இப்பகுதியில் தலைமுறைகளாக வளர்ந்து வரும் பண்பட்ட இஸ்லாமிய பாரம்பரியத்திற்கும் சமூக ஒற்றுமைக்கும் சான்றாக நிற்கிறது. ஒரு நூற்றாண்டுக்கு மேலாக நிறுவப்பட்ட நமது மசூதி, முஸ்லிம் சமூகத்திற்கு நம்பிக்கை, அறிவு மற்றும் ஒற்றுமைக்கான ஒரு வழிகாட்டியாக விளங்கி வருகிறது.",
        
        "ஒரு சிறிய தொழுகை இடமாகத் தொடங்கிய இந்த மசூதி, இன்று ஒரு தொழுகை இடம்மட்டுமல்லாமல் ஒரு கல்வி மற்றும் சமூக மையமாகவும் வளர்ச்சி பெற்றுள்ளது. 1985-ஆம் ஆண்டில் நமது அர்ப்பணிப்புள்ள சமூக உறுப்பினர்களின் கூட்டு முயற்சிகள் மற்றும் நன்கொடைகள் மூலம் தற்போதைய கம்பீரமான கட்டமைப்பு நிறைவடைந்தது.",
        
        "தனது வரலாறு முழுவதும், கிராண்ட் ஜும்மா மசூதி கல்வியறிவு மிக்க அறிஞர்கள் மற்றும் இமாம்களால் ஆசீர்வாதம் பெற்றுள்ளது, அவர்கள் தலைமுறைகளை அவர்களின் ஆன்மீக பயணத்தில் வழிநடத்தி வருகின்றனர். இஸ்லாமிய பாரம்பரியங்களைப் பாதுகாக்கும் போது சமகாலத் தேவைகளுக்கு ஏற்ப adapt செய்யும் வகையில் இந்த மசூதி முக்கிய பங்கு வகிக்கிறது, பல்வேறு கல்வி திட்டங்கள், குர்ஆன் வகுப்புகள் மற்றும் சமூக சேவைகளை வழங்கி வருகிறது.",
        
        "மசூதியின் கட்டிடக்கலை வடிவமைப்பு பாரம்பரிய இஸ்லாமிய கூறுகளை உள்ளூர் கைவினைத் திறனுடன் அழகாக இணைக்கிறது, இதில் சிக்கலான கல்வெட்டுக்கள், கம்பீரமான குவிமாடங்கள் மற்றும் வானத்தை நோக்கி எழும் மினார்க்கள் அடங்கும். முக்கிய தொழுகை அறை ஆயிரத்திற்கும் மேற்பட்ட வழிபாட்டாளர்களைக் கொள்ளளிக்கும், அதே நேரத்தில் முற்றம் சிறப்பு நிகழ்வுகளின் போது பெரிய கூட்டங்களுக்கு கூடுதல் இடத்தை வழங்குகிறது.",
        
        "மத சேவைகளைத் தாண்டி, மசூதி சமூக நலன்புரி நடவடிக்கைகளுக்கான மையமாக செயல்படுகிறது, இதில் தர்ம விநியோகம், கல்வி உதவித்தொகைகள் மற்றும் சமூக மேம்பாட்டுத் திட்டங்கள் அடங்கும். எங்கள் நூலகம் பல மொழிகளில் மதிப்புமிக்க இஸ்லாமிய இலக்கியங்களைக் கொண்டுள்ளது, இது அனைத்து அறிவுத் தேடலாளர்களுக்கும் அறிவை அணுகக்கூடியதாக ஆக்குகிறது.",
        
        "இன்று, கிராண்ட் ஜும்மா மசூதி ஆன்மீக அறிவொளி மற்றும் சமூக பிணைப்பின் மையமாகத் தொடர்கிறது, சரியான வழி மற்றும் சமாதானத்தின் பாதையில் ஒன்றாகக் கற்றுக் கொள்ளவும், பிரார்த்தனை செய்யவும், வளரவும் வாழ்க்கையின் எல்லா தரப்பினரையும் வரவேற்கிறது."
      ]
    }
  };

  const currentContent = mosqueHistory[language];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50 text-gray-800">
      {/* Modern Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg2.jpg"
            alt="Grand Jummah Masjid"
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
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-emerald-200 to-teal-300 bg-clip-text text-transparent">
                    Grand Jummah Mosque
                  </span>
                  <br />
                  <span className="text-white text-xl md:text-4xl">Sainthamarthu • Maligaikadu</span>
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
                  href="/zakatUpdate"
                  className="border-2 border-white/40 text-white hover:bg-white/10 px-6 py-2 rounded-xl font-semibold text-md transition-all duration-300 text-center flex items-center justify-center gap-2 hover:border-white/60"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Zakat Updates
                </Link>
              </div>
            </div>

            {/* Right Side - History & Knowledge Component */}
            <div className={`bg-white/10 backdrop-blur-lg rounded-2xl p-4 lg:p-4 border border-white/20 shadow-2xl ${
              isFullView ? 'fixed inset-4  mt-25 md:mt-15  md:inset-15 z-50' : 'relative'
            }`}>
              {/* Header with Language Toggle and Full View Button */}
              <div className="flex flex-row sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
                <div className="bg-white/20 rounded-lg p-1 flex">
                  <button
                    onClick={() => setLanguage('english')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                      language === 'english' 
                        ? 'bg-white text-emerald-700 shadow-lg' 
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage('tamil')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                      language === 'tamil' 
                        ? 'bg-white text-emerald-700 shadow-lg' 
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    தமிழ்
                  </button>
                </div>

                {/* Full View Toggle Button */}
                <button
                  onClick={() => setIsFullView(!isFullView)}
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm transition-all duration-300 border border-white/20"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d={isFullView ? 
                      "M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" :
                      "M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    } />
                  </svg>
                  {isFullView ? (language === 'english' ? 'Close' : 'மூடு') : (language === 'english' ? 'Full View' : 'முழு காட்சி')}
                </button>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div className="text-center">
                  <h2 className="text-2xl lg:text-2xl font-bold text-white mb-1">
                    {currentContent.title}
                  </h2>
                  <p className="text-emerald-100 text-sm lg:text-base">
                    Grand Jummah Mosque - Sainthamarthu • Maligaikadu
                  </p>
                  <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full mx-auto mt-2"></div>
                </div>

                {/* Single Content Section */}
                <div className={`bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-white/10 ${
                  isFullView ? 'h-[calc(100vh-310px)] md:h-[calc(90vh-300px)] overflow-y-auto' : 'max-h-96 overflow-y-auto'
                }`}>
                  <div className="space-y-4 pd-4 leading-relaxed">
                    {currentContent.content.map((paragraph, index) => (
                      <p key={index} className="text-gray-700 text-sm text-justify">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Historical Timeline Indicator */}
                {/* <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <div className="flex items-center justify-between text-sm text-emerald-200">
                    <span>{language === 'english' ? 'Established' : 'நிறுவப்பட்டது'}</span>
                    <span className="text-emerald-300 font-bold">1985</span>
                    <span>{language === 'english' ? 'Present' : 'தற்போது'}</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                    <div 
                      className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                  <div className="text-xs text-emerald-300 text-center mt-2">
                    {language === 'english' ? '38+ Years of Service' : '38+ ஆண்டுகள் சேவை'}
                  </div>
                </div> */}

                {/* Additional Mosque Info */}
                {/* <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <h4 className="font-semibold text-white mb-3 text-center">
                    {language === 'english' ? 'Key Features' : 'முக்கிய அம்சங்கள்'}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span>{language === 'english' ? 'Over 100 years history' : '100+ ஆண்டுகள் வரலாறு'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span>{language === 'english' ? '1000+ capacity' : '1000+ கொள்ளளவு'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span>{language === 'english' ? 'Quran classes' : 'குர்ஆன் வகுப்புகள்'}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span>{language === 'english' ? 'Community library' : 'சமூக நூலகம்'}</span>
                    </li>
                  </ul>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Prayer Times Section */}
      <PrayerTimesModern />

      {/* Modern Jummah Sermon Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-16 px-6 md:px-16 relative overflow-hidden"> 
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-emerald-900/50 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-800 to-teal-800 bg-clip-text text-transparent mb-6">
            {sermonDetails.isLive ? "Jummah Prayer & Sermons" : "Jummah Sermon"}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mb-8"></div>
          
          <p className="text-gray-700 text-lg max-w-4xl mx-auto mb-8 leading-relaxed">
            {sermonDetails.isLive 
              ? "Watch our Jummah prayer and sermon live. Join us virtually and be part of our spiritual gathering."
              : "Watch our latest Jummah sermon and benefit from the spiritual guidance. Join us in learning and reflection."
            }
          </p>
          
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden max-w-4xl mx-auto border border-white/10">
            {/* Sermon Details Header */}
            <div className={`p-6 text-white text-left ${sermonDetails.isLive ? 'bg-gradient-to-r from-red-600 to-red-700' : 'bg-gradient-to-r from-emerald-600 to-teal-600'}`}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2">{sermonDetails.title}</h3>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                      <span>By: {sermonDetails.speaker}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span>{sermonDetails.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      <span>{sermonDetails.time}</span>
                    </div>
                  </div>
                </div>
                <div className={`flex items-center justify-center sm:justify-start gap-1 px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold ${sermonDetails.isLive ? 'bg-white/20' : 'bg-white/20'} w-fit sm:w-auto mt-2 sm:mt-0`}>
                  {sermonDetails.isLive ? (
                    <>
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      LIVE NOW
                    </>
                  ) : (
                    "Jummah Sermon"
                  )}
                </div>
              </div>
            </div>

            {/* YouTube Video Embed */}
            <div className="aspect-video w-full relative bg-black">
              {youtubeVideoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Jummah Sermon Live Stream"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-purple-900 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-lg font-semibold mb-2">No Live Stream Available</p>
                    <p className="text-sm text-gray-300 mb-4">
                      Check back during Jummah prayers for live streaming
                    </p>
                    <div className="text-xs text-gray-400">
                      Next Jummah: Friday, 1:00 PM
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Sermon Description */}
            <div className="p-6 md:p-8 text-left bg-white">
              <h4 className="font-bold text-emerald-800 text-lg mb-3">About This {sermonDetails.isLive ? 'Live Stream' : 'Sermon'}</h4>
              <p className="text-gray-600 leading-relaxed mb-6">
                {sermonDetails.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-2 ">
                {sermonDetails.isLive ? (
                  <a
                    href={youtubeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex text-sm md:text-md items-center bg-red-700 gap-2 text-white hover:text-white font-semibold transition-colors duration-300 group border border-red-200 hover:border-red-300 px-4 py-2 rounded-lg"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.5 3.5A1.5 1.5 0 014 2h12a1.5 1.5 0 011.5 1.5v13a1.5 1.5 0 01-1.5 1.5H4A1.5 1.5 0 012.5 16.5v-13zM4 4a.5.5 0 00-.5.5v13a.5.5 0 00.5.5h12a.5.5 0 00.5-.5v-13A.5.5 0 0016 4H4z" />
                      <path d="M10 8.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                      <path d="M10 6a.5.5 0 01.5.5v4a.5.5 0 01-1 0v-4A.5.5 0 0110 6z" />
                    </svg>
                    
                    Watch on YouTube
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                    
                  </a>
                ) : (
                  <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
                    </svg>
                    Get Sermon Notifications
                  </button>
                )}
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <ProjectsSection />

      {/* About Section */}
      <AboutSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}