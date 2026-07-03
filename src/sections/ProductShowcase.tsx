import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Eye, Sparkles } from "lucide-react";
import { PRODUCTS } from "../services/products";
import type { Product } from "../services/products";
import { useAppContext } from "../hooks/AppContext";

interface ProductShowcaseProps {
  onQuickView: (product: Product) => void;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  onQuickView,
  activeCategory,
  onSelectCategory
}) => {
  const { addToCart, toggleWishlist, wishlist, aiRecommendations, addToHistory } = useAppContext();

  const categories = [
    "ALL",
    "LUXURY PRET",
    "LUXURY FORMALS",
    "ACCESSORIES",
    "NEW ARRIVAL",
    "MEN FORMAL",
    "MEN FABRIC AND CASUAL DRESS",
    "KIDSWEAR",
    "LUXURY FABRIC",
    "HOME"
  ];

  // Filter products by selected category
  const filteredProducts = activeCategory === "ALL"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleProductClick = (p: Product) => {
    addToHistory(p.id);
    onQuickView(p);
  };

  return (
    <section id="showcase" className="py-24 bg-luxury-black relative border-t border-zinc-900 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 text-luxury-gold">
            <Sparkles className="w-4 h-4 text-glow-gold" />
            <span className="text-[10px] tracking-luxury uppercase font-semibold">House Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-wide uppercase">
            Best Outfit for Your Happiness
          </h2>
          <p className="text-xs text-zinc-550 max-w-md mx-auto font-light tracking-wide leading-relaxed">
            Exquisite fabrics handpicked by legendary designers. Filter through our collections to discover custom-tailored luxury garments.
          </p>
        </div>

        {/* Tab Filter System */}
        <div className="flex overflow-x-auto pb-4 mb-12 scrollbar-none justify-start md:justify-center border-b border-zinc-900 gap-6">
          {categories.map((cat, idx) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={idx}
                className={`text-xs tracking-luxury uppercase pb-3 whitespace-nowrap transition-all duration-300 relative font-medium ${
                  isActive ? "text-luxury-gold" : "text-zinc-500 hover:text-zinc-350"
                }`}
                onClick={() => onSelectCategory(cat)}
              >
                {cat === "ALL" ? "All Collections" : cat}
                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-luxury-gold"
                    layoutId="activeTabOutline"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map(p => {
              const isWishlisted = wishlist.some(item => item.id === p.id);
              const isAIPick = aiRecommendations.some(item => item.id === p.id);

              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group relative flex flex-col justify-between"
                >
                  {/* Card Image Container */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-zinc-900 bg-luxury-dark/40 group-hover:border-luxury-gold/30 transition-colors duration-500">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
                      onClick={() => handleProductClick(p)}
                    />
                    
                    {/* Secondary Image hover effect */}
                    {p.hoverImage && (
                      <img
                        src={p.hoverImage}
                        alt={p.name}
                        className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      />
                    )}

                    {/* Black bottom gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* AI Personalized Badge */}
                    {isAIPick && (
                      <div className="absolute top-3 left-3 flex items-center space-x-1 px-2.5 py-1 rounded-full bg-luxury-black/90 border border-luxury-gold text-[9px] text-luxury-gold font-semibold uppercase tracking-wider shadow-gold-glow">
                        <Sparkles className="w-2.5 h-2.5 animate-pulse" />
                        <span>AI Style Pick</span>
                      </div>
                    )}

                    {/* Wishlist Button */}
                    <button
                      className={`absolute top-3 right-3 p-2.5 rounded-full border transition-all duration-300 z-10 ${
                        isWishlisted
                          ? "bg-luxury-gold/20 border-luxury-gold text-luxury-gold"
                          : "bg-luxury-black/60 border-zinc-800 text-zinc-400 hover:text-white hover:border-luxury-gold"
                      }`}
                      onClick={() => toggleWishlist(p)}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-current" : ""}`} />
                    </button>

                    {/* Quick View Button overlays */}
                    <div className="absolute bottom-4 left-0 right-0 px-4 flex space-x-2 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 z-10">
                      <button
                        className="flex-1 bg-white hover:bg-luxury-gold text-luxury-black hover:text-white text-[10px] tracking-widest uppercase font-semibold py-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-colors duration-300 shadow-md"
                        onClick={() => handleProductClick(p)}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                      
                      <button
                        className="bg-luxury-gold hover:bg-luxury-gold-light text-white p-2.5 rounded-lg flex items-center justify-center transition-colors duration-300 shadow-md"
                        onClick={() => addToCart(p, 1)}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Card Text details */}
                  <div className="mt-4 flex flex-col items-center text-center">
                    <span className="text-[9px] tracking-widest text-zinc-550 uppercase font-light">
                      {p.category}
                    </span>
                    <h3
                      className="text-xs sm:text-sm text-zinc-200 mt-1 uppercase tracking-wider font-medium hover:text-luxury-gold transition-colors duration-300 cursor-pointer"
                      onClick={() => handleProductClick(p)}
                    >
                      {p.name}
                    </h3>
                    <span className="text-xs font-semibold text-luxury-gold mt-1.5 tracking-wide">
                      ${p.price.toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
