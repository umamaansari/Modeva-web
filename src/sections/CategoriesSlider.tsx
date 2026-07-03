import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface CategoryData {
  name: string;
  image: string;
}

const CATEGORY_ITEMS: CategoryData[] = [
  {
    name: "LUXURY PRET",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "LUXURY FORMALS",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "ACCESSORIES",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1549064482-6779ba3292fe?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "MEN FORMAL",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "MEN FABRIC AND CASUAL DRESS",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "KIDSWEAR",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "LUXURY FABRIC",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "HOME",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80"
  }
];

interface CategoriesSliderProps {
  onSelectCategory: (category: string) => void;
  activeCategory: string;
}

export const CategoriesSlider: React.FC<CategoriesSliderProps> = ({ onSelectCategory, activeCategory }) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollTo = direction === "left"
        ? scrollLeft - clientWidth * 0.75
        : scrollLeft + clientWidth * 0.75;
      
      sliderRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section id="categories" className="py-20 bg-luxury-black overflow-hidden relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row items-start md:items-end justify-between space-y-4 md:space-y-0">
        <div>
          <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-semibold">Ready to Wear & Custom Cut</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-wide mt-2 uppercase">THE BEST DRESS OF THE WOMEN</h2>
        </div>
        
        {/* Navigation Arrows */}
        <div className="flex space-x-2.5">
          <button
            className="p-2 border border-zinc-800 rounded-full text-zinc-400 hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300 bg-luxury-dark/40"
            onClick={() => scroll("left")}
            aria-label="Scroll Categories Left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="p-2 border border-zinc-800 rounded-full text-zinc-400 hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300 bg-luxury-dark/40"
            onClick={() => scroll("right")}
            aria-label="Scroll Categories Right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Container */}
      <div
        ref={sliderRef}
        className="w-full overflow-x-auto slider-snap scrollbar-none flex space-x-6 px-4 sm:px-12 lg:px-20 py-2 cursor-grab active:cursor-grabbing select-none"
      >
        {CATEGORY_ITEMS.map((item, idx) => {
          const isActive = activeCategory === item.name || (activeCategory === "ALL" && item.name === "ALL COLLECTIONS");
          
          return (
            <motion.div
              key={idx}
              className="min-w-[240px] sm:min-w-[320px] aspect-[3/4] slider-snap-item relative group rounded-xl overflow-hidden border transition-all duration-500 cursor-pointer"
              style={{
                borderColor: isActive ? "#AC571A" : "rgba(255, 255, 255, 0.05)",
                boxShadow: isActive ? "0 0 20px rgba(172, 87, 26, 0.35)" : "none"
              }}
              onClick={() => onSelectCategory(item.name)}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                draggable={false}
              />
              
              {/* Elegant dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent transition-opacity duration-300" />

              {/* Title Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-[9px] tracking-widest text-luxury-gold uppercase font-medium mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Modeva House
                </span>
                <h3 className="text-sm sm:text-base font-serif text-white tracking-widest uppercase group-hover:text-luxury-gold transition-colors duration-300">
                  {item.name}
                </h3>
                
                {/* Active Outline Highlight */}
                <div
                  className="w-10 h-[1.5px] bg-luxury-gold mt-2 transition-all duration-500"
                  style={{ width: isActive ? "100%" : "2.5rem" }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
