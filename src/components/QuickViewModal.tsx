import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag, Star, RefreshCw } from "lucide-react";
import type { Product } from "../services/products";
import { useAppContext } from "../hooks/AppContext";
import { getAIOutfitMatcher } from "../ai/aiEngine";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, wishlist } = useAppContext();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isWishlisted = wishlist.some(item => item.id === product.id);
  const matchedOutfit = getAIOutfitMatcher(product.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl glass-card border border-luxury-gold/20 flex flex-col md:flex-row p-6 md:p-8 shadow-2xl z-10 scrollbar-thin"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          {/* Close button */}
          <button
            className="absolute top-4 right-4 p-1.5 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:border-luxury-gold transition-colors duration-300 z-20"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Images */}
          <div className="w-full md:w-1/2 flex flex-col space-y-4">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-lg border border-zinc-850 relative group bg-luxury-dark/40">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded bg-luxury-black/80 border border-luxury-gold/30 text-[9px] tracking-widest text-luxury-gold uppercase font-semibold">
                Haute Couture
              </div>
            </div>
            
            {product.hoverImage && (
              <div className="flex space-x-3 h-20">
                <img
                  src={product.image}
                  alt="Front View"
                  className="w-16 h-full object-cover rounded border border-luxury-gold/40 cursor-pointer"
                />
                <img
                  src={product.hoverImage}
                  alt="Alt View"
                  className="w-16 h-full object-cover rounded border border-zinc-800 hover:border-luxury-gold/40 cursor-pointer transition-colors"
                />
              </div>
            )}
          </div>

          {/* Right: Details & AI Styling */}
          <div className="w-full md:w-1/2 md:pl-8 mt-6 md:mt-0 flex flex-col justify-between">
            <div>
              {/* Category */}
              <p className="text-[10px] tracking-widest text-luxury-gold uppercase font-medium">{product.category}</p>
              
              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-serif text-white tracking-wide mt-1.5 leading-snug">{product.name}</h2>
              
              {/* Rating & Price */}
              <div className="flex items-center justify-between mt-3 pb-4 border-b border-zinc-850">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-luxury-gold fill-current" />
                  <span className="text-sm font-semibold text-white">{product.rating}</span>
                  <span className="text-xs text-zinc-500 font-light">/ 5.0 Rating</span>
                </div>
                <p className="text-xl font-semibold tracking-wide text-luxury-gold">${product.price.toLocaleString()}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 leading-relaxed mt-4 font-light">{product.description}</p>

              {/* Fabric Specs */}
              <div className="mt-4 space-y-1.5">
                {product.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-zinc-400">
                    <span className="w-1 h-1 rounded-full bg-luxury-gold"></span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              {/* AI Style Concierge Note */}
              <div className="mt-5 p-3.5 rounded bg-luxury-gold/5 border border-luxury-gold/15">
                <div className="flex items-center space-x-2 text-luxury-gold mb-1">
                  <Star className="w-3.5 h-3.5" />
                  <span className="text-[10px] tracking-widest uppercase font-semibold">AI Stylist Advice</span>
                </div>
                <p className="text-[11px] text-zinc-300 leading-relaxed font-light italic">
                  "{product.styleAdvice}"
                </p>
              </div>
            </div>

            {/* Actions & Outfit Pairings */}
            <div className="mt-6 space-y-5">
              {/* Quantity and Cart */}
              <div className="flex items-center space-x-4">
                <div className="flex border border-zinc-800 rounded-lg overflow-hidden h-11 bg-luxury-black">
                  <button
                    className="px-3 text-zinc-400 hover:text-white transition-colors"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  >
                    -
                  </button>
                  <span className="px-3 flex items-center justify-center text-sm font-medium w-10 text-white border-x border-zinc-800">
                    {quantity}
                  </span>
                  <button
                    className="px-3 text-zinc-400 hover:text-white transition-colors"
                    onClick={() => setQuantity(q => q + 1)}
                  >
                    +
                  </button>
                </div>
                
                <button
                  className="flex-1 bg-luxury-gold hover:bg-luxury-gold-light text-white h-11 rounded-lg flex items-center justify-center space-x-2 text-xs font-semibold tracking-luxury uppercase transition-colors duration-300"
                  onClick={() => {
                    addToCart(product, quantity);
                    onClose();
                  }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                <button
                  className={`p-3 rounded-lg border h-11 flex items-center justify-center transition-all duration-300 ${
                    isWishlisted 
                      ? "border-luxury-gold/60 text-luxury-gold bg-luxury-gold/10" 
                      : "border-zinc-800 text-zinc-400 hover:text-white hover:border-luxury-gold"
                  }`}
                  onClick={() => toggleWishlist(product)}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* Complete the Look Carousel */}
              <div className="pt-4 border-t border-zinc-850">
                <div className="flex items-center space-x-2 text-zinc-400 mb-3">
                  <RefreshCw className="w-3.5 h-3.5 text-luxury-gold" />
                  <span className="text-[10px] tracking-widest uppercase font-semibold">AI Outfit Pairings ("Complete the Look")</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {matchedOutfit.map(o => (
                    <div key={o.id} className="relative group rounded border border-zinc-850 overflow-hidden bg-luxury-black/40">
                      <img src={o.image} alt={o.name} className="w-full aspect-square object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col justify-between p-1.5 transition-opacity duration-300 text-center">
                        <p className="text-[9px] text-white truncate font-medium">{o.name}</p>
                        <button
                          className="w-full bg-luxury-gold text-white text-[8px] tracking-wider uppercase font-semibold py-1 rounded hover:bg-luxury-gold-light transition-colors"
                          onClick={() => addToCart(o, 1)}
                        >
                          + Outfit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
