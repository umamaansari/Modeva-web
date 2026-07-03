import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useAppContext } from "../hooks/AppContext";

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    toggleWishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    addToCart
  } = useAppContext();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
          />

          {/* Drawer Wrapper */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              id="wishlist-drawer-panel"
              className="w-screen max-w-md glass-drawer border-l border-luxury-gold/20 flex flex-col justify-between shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div className="p-5 border-b border-luxury-gold/15 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-luxury-gold fill-current" />
                  <h3 className="text-sm font-semibold tracking-luxury uppercase text-white">Your Wishlist Atelier ({wishlist.length})</h3>
                </div>
                <button
                  id="wishlist-close-btn"
                  className="text-zinc-400 hover:text-white transition-colors p-1"
                  onClick={() => setIsWishlistOpen(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
                {wishlist.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <Heart className="w-10 h-10 text-zinc-650 stroke-[1]" />
                    <div>
                      <p className="text-sm text-zinc-400 font-light tracking-wide">Your wishlist is empty.</p>
                      <p className="text-[10px] text-zinc-500 font-light tracking-wider uppercase mt-1">Tap the heart on items you admire</p>
                      <button
                        className="text-xs text-luxury-gold tracking-widest font-semibold uppercase mt-4 hover:text-white transition-colors"
                        onClick={() => setIsWishlistOpen(false)}
                      >
                        Explore Showcases
                      </button>
                    </div>
                  </div>
                ) : (
                  wishlist.map(product => (
                    <div
                      key={product.id}
                      className="flex space-x-4 p-3 rounded-lg bg-luxury-dark/40 border border-zinc-900 hover:border-luxury-gold/25 transition-colors duration-300 relative group"
                    >
                      {/* Product Image */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-20 object-cover rounded border border-zinc-850"
                      />

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[9px] text-luxury-gold tracking-widest uppercase font-medium">{product.category}</p>
                          <h4 className="text-xs text-white truncate max-w-[200px] mt-0.5">{product.name}</h4>
                          <p className="text-xs font-semibold text-luxury-gold mt-1">${product.price.toLocaleString()}</p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center space-x-2 mt-1">
                          <button
                            className="bg-luxury-gold hover:bg-luxury-gold-light text-white text-[10px] tracking-wider uppercase font-semibold px-3 py-1 rounded flex items-center space-x-1.5 transition-colors"
                            onClick={() => {
                              addToCart(product, 1);
                              toggleWishlist(product); // Remove from wishlist on move to cart
                            }}
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Move To Cart</span>
                          </button>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        className="absolute top-3 right-3 text-zinc-650 hover:text-red-500 transition-colors p-1"
                        onClick={() => toggleWishlist(product)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="p-5 border-t border-luxury-gold/15 bg-luxury-black/90 text-center text-[10px] text-zinc-500 font-light leading-relaxed">
                Modeva Atelier items in wishlist are reserved for your collection. Stock availability is subject to seasonal limits.
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
