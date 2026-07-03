import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface GalleryItem {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  sizeClass: string;
}

const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    title: "Satin Draped Pleats",
    subtitle: "Atelier Runway 2026",
    sizeClass: "md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    title: "Gilded Baroque",
    subtitle: "Jewellery Collection",
    sizeClass: "md:col-span-1 md:row-span-1 aspect-square"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    title: "Fluid Summer Chiffon",
    subtitle: "Resort Lookbook",
    sizeClass: "md:col-span-1 md:row-span-2 aspect-[3/4] md:aspect-auto"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80",
    title: "Structured Bespoke Tailoring",
    subtitle: "Savile Tailors Partnership",
    sizeClass: "md:col-span-1 md:row-span-1 aspect-square"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    title: "Double-Breasted Cashmere",
    subtitle: "Atelier Autumn Outerwear",
    sizeClass: "md:col-span-2 md:row-span-1 aspect-[16/9] md:aspect-auto"
  }
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-luxury-black relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 text-luxury-gold">
            <Sparkles className="w-4 h-4 text-glow-gold" />
            <span className="text-[10px] tracking-luxury uppercase font-semibold">Couture Archives</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-wide uppercase">
            EDITORIAL EDIT 2026
          </h2>
          <p className="text-xs text-zinc-550 max-w-md mx-auto font-light tracking-wide leading-relaxed">
            A photographic lookbook curated by global stylists showcasing raw textures, shimmering golds, and flowing silhouettes.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((item, idx) => (
            <motion.div
              key={item.id}
              className={`relative rounded-xl overflow-hidden group border border-zinc-900 bg-luxury-dark/40 ${item.sizeClass}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
            >
              {/* Image with zoom on hover */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />

              {/* Black elegant gradient cover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-500" />

              {/* Overlay Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[9px] tracking-widest text-luxury-gold uppercase font-semibold mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.subtitle}
                </span>
                <h3 className="text-base sm:text-lg font-serif text-white tracking-wide uppercase">
                  {item.title}
                </h3>
                
                {/* Thin gold accent line */}
                <div className="w-8 h-[1px] bg-luxury-gold mt-2 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
