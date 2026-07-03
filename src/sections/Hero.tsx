import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";

interface Slide {
  id: number;
  image: string;
  headline: string;
  tagline: string;
  accent: string;
}

const HERO_SLIDES: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
    headline: "Luxury That Defines Elegance",
    tagline: "The Summer Atelier Collection 2026. Handcrafted silk, organic cuts, and timeless structures.",
    accent: "Atelier Summer '26"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1600&q=80",
    headline: "Fashion Beyond Imagination",
    tagline: "Unparalleled silhouettes custom-tailored with our predictive styling AI.",
    accent: "AI Haute Couture"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1600&q=80",
    headline: "Wear the Future",
    tagline: "Sophisticated cashmere wool trenches and structured organic materials.",
    accent: "Grooming & Formals"
  }
];

export const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Auto scroll timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Track mouse coordinates for interactive glow & parallax
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    setMousePosition({ x: clientX, y: clientY });
  };

  const nextSlide = () => {
    setCurrent(prev => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrent(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div
      className="relative w-full h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] overflow-hidden bg-luxury-black"
      onMouseMove={handleMouseMove}
    >
      {/* Interactive mouse follow glow layer */}
      <div
        className="absolute w-[450px] h-[450px] rounded-full pointer-events-none blur-[150px] opacity-15 hidden lg:block transition-all duration-300 ease-out z-10"
        style={{
          left: `${mousePosition.x - 225}px`,
          top: `${mousePosition.y - 225}px`,
          background: "radial-gradient(circle, rgba(172,87,26,0.8) 0%, rgba(0,0,0,0) 70%)"
        }}
      />

      {/* Slide Images */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            {/* Zooming background image */}
            <motion.div
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${HERO_SLIDES[current].image})` }}
              initial={{ scale: 1 }}
              animate={{ scale: 1.08 }}
              transition={{ duration: 6.5, ease: "linear" }}
            />
            {/* Elegant luxury black-gold gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/55 to-luxury-black/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/85 via-transparent to-luxury-black/20" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Cinematic Slide Details */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-12 flex flex-col justify-center z-20">
        <AnimatePresence mode="wait">
          <div key={current} className="max-w-2xl space-y-6">
            {/* Accent badge */}
            <motion.div
              className="flex items-center space-x-2 text-luxury-gold"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Sparkles className="w-4 h-4 text-glow-gold" />
              <span className="text-[10px] sm:text-xs font-semibold tracking-luxury uppercase">
                {HERO_SLIDES[current].accent}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-4xl sm:text-6xl md:text-7xl font-serif text-white leading-none tracking-wide text-glow-gold"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              {HERO_SLIDES[current].headline.split(" ").map((word, idx) => (
                <span key={idx} className="block sm:inline sm:mr-4">
                  {word}
                </span>
              ))}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              className="text-zinc-300 text-sm sm:text-base font-light tracking-wide max-w-lg leading-relaxed"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {HERO_SLIDES[current].tagline}
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 pt-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <a
                href="#showcase"
                className="bg-luxury-gold hover:bg-luxury-gold-light text-white text-xs font-semibold tracking-luxury uppercase px-8 py-3.5 rounded-lg flex items-center space-x-2 transition-all duration-300"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                className="border border-white/30 hover:border-luxury-gold text-white hover:text-luxury-gold text-xs font-semibold tracking-luxury uppercase px-8 py-3.5 rounded-lg transition-all duration-300 bg-black/20 backdrop-blur-xs"
                onClick={() => {
                  const el = document.getElementById("gallery");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Atelier
              </button>
            </motion.div>
          </div>
        </AnimatePresence>
      </div>

      {/* Manual Navigation Controls */}
      <div className="absolute bottom-10 right-6 sm:right-12 z-20 flex space-x-3">
        <button
          className="p-2.5 rounded-full border border-white/20 hover:border-luxury-gold text-white hover:text-luxury-gold bg-black/40 backdrop-blur-xs transition-colors duration-300"
          onClick={prevSlide}
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          className="p-2.5 rounded-full border border-white/20 hover:border-luxury-gold text-white hover:text-luxury-gold bg-black/40 backdrop-blur-xs transition-colors duration-300"
          onClick={nextSlide}
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-10 left-6 sm:left-12 z-20 flex items-center space-x-2.5">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              idx === current ? "w-8 bg-luxury-gold" : "w-2 bg-white/30 hover:bg-white/70"
            }`}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
