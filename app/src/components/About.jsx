"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function AboutSection() {
  const cards = [
    {
      title: "Daily Prayers",
      desc: "Join us for daily prayers and spiritual gatherings that bring peace and unity to our community.",
      image: "/Daily Prayers.jpg",
    },
    {
      title: "Children's Teaching",
      desc: "Our teaching programs nurture Islamic knowledge and moral values for the younger generation.",
      image: "/Children's Teaching.jpg",
    },
    {
      title: "Community Support",
      desc: "We organize social welfare and support programs to strengthen families and the local community.",
      image: "/Community Support.jpg",
    },
    {
      title: "Qur'an Learning",
      desc: "Dedicated Qur'an study sessions designed for all ages to connect hearts with the Book of Allah.",
      image: "/Qur'an Learning.jpg",
    },
    {
      title: "Youth Programs",
      desc: "We organize youth engagement programs that focus on leadership, moral guidance, and community service.",
      image: "/Youth Programs.jpg",
    },
    {
      title: "Islamic Events",
      desc: "Regular Islamic lectures, charity drives, and cultural events that unite our community under shared values.",
      image: "/Islamic Events.jpg",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  // Update items to show based on screen size
  useEffect(() => {
    const updateItemsToShow = () => {
      if (window.innerWidth < 768) {
        setItemsToShow(1); // Mobile: 1 item
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2); // Tablet: 2 items
      } else {
        setItemsToShow(3); // Desktop: 3 items
      }
    };

    updateItemsToShow();
    window.addEventListener("resize", updateItemsToShow);
    return () => window.removeEventListener("resize", updateItemsToShow);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + itemsToShow >= cards.length ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? cards.length - itemsToShow : prev - 1));
  };

  // Get current slides to display
  const getCurrentSlides = () => {
    let slides = [];
    for (let i = 0; i < itemsToShow; i++) {
      const index = (current + i) % cards.length;
      slides.push(cards[index]);
    }
    return slides;
  };

  return (
    <section className="bg-gradient-to-br from-green-900 to-emerald-900 py-16 px-4 sm:px-6 md:px-16 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-16 h-16 bg-teal-500/10 rounded-full blur-xl"></div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white font-semibold text-sm mb-6 border border-emerald-200">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          About Our Community
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          What We Do
        </h2>
        <p className="text-gray-300 text-lg max-w-4xl mx-auto mb-8 leading-relaxed px-4">
          Sainthamaruthu Grand Jummah Mosque has been serving the local community for decades,
          providing spiritual guidance, educational programs, and community welfare services.
          We are committed to fostering unity and serving as a beacon of faith and knowledge.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mx-auto mb-8"></div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center mt-12">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-5 md:-left-12 z-20 bg-white/20 hover:bg-white/40 text-white p-2 md:p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" />
          </button>

          <div className="w-full max-w-6xl overflow-hidden px-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className={`grid gap-4 md:gap-6 w-full mx-auto ${
                  itemsToShow === 1 
                    ? "grid-cols-1 max-w-sm" 
                    : itemsToShow === 2 
                    ? "grid-cols-1 sm:grid-cols-2 max-w-4xl" 
                    : "grid-cols-1 md:grid-cols-3 max-w-6xl"
                }`}
              >
                {getCurrentSlides().map((card, index) => (
                  <motion.div
                    key={`${card.title}-${index}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg border border-white/10 hover:border-emerald-400/30 transition-all duration-300"
                  >
                    <div className="relative w-full h-48 sm:h-56 md:h-64">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    <div className="p-4 sm:p-6 text-left">
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">
                        {card.title}
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm mb-4 leading-relaxed">
                        {card.desc}
                      </p>
                      <Link
                        href="/about"
                        className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 transform hover:scale-105"
                      >
                        Read More
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={nextSlide}
            className="absolute right-5 md:-right-12 z-20 bg-white/20 hover:bg-white/40 text-white p-2 md:p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: Math.ceil(cards.length / itemsToShow) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index * itemsToShow)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                Math.floor(current / itemsToShow) === index
                  ? "bg-emerald-400 w-6"
                  : "bg-white/30"
              }`}
            />
          ))}
        </div>

        {/* Additional Info */}
        {/* <div className="mt-12 text-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/30 text-sm sm:text-base"
          >
            Learn More About Us
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div> */}
      </div>
    </section>
  );
}