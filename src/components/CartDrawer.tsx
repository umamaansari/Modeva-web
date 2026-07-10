import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useAppContext } from "../hooks/AppContext";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQty,
    isCartOpen,
    setIsCartOpen,
    aiRecommendations,
    addToCart,
    setView
  } = useAppContext();

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer Wrapper */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              id="cart-drawer-panel"
              className="w-screen max-w-md glass-drawer border-l border-luxury-gold/20 flex flex-col justify-between shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div className="p-5 border-b border-luxury-gold/15 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-luxury-gold" />
                  <h3 className="text-sm font-semibold tracking-luxury uppercase text-white">Your Atelier Cart ({cart.length})</h3>
                </div>
                <button
                  id="cart-close-btn"
                  className="text-zinc-400 hover:text-white transition-colors p-1"
                  onClick={() => setIsCartOpen(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <ShoppingBag className="w-10 h-10 text-zinc-600 stroke-[1]" />
                    <div>
                      <p className="text-sm text-zinc-400 font-light tracking-wide">Your cart is currently empty.</p>
                      <button
                        className="text-xs text-luxury-gold tracking-widest font-semibold uppercase mt-3 hover:text-white transition-colors"
                        onClick={() => setIsCartOpen(false)}
                      >
                        Begin Styling Journey
                      </button>
                    </div>
                  </div>
                ) : (
                  cart.map(item => (
                    <div
                      key={item.product.id}
                      className="flex space-x-4 p-3 rounded-lg bg-luxury-dark/40 border border-zinc-900 hover:border-luxury-gold/25 transition-colors duration-300 relative group"
                    >
                      {/* Product Image */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-20 object-cover rounded border border-zinc-850"
                      />

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[9px] text-luxury-gold tracking-widest uppercase font-medium">{item.product.category}</p>
                          <h4 className="text-xs text-white truncate max-w-[200px] mt-0.5">{item.product.name}</h4>
                          <p className="text-xs font-semibold text-luxury-gold mt-1">${item.product.price.toLocaleString()}</p>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex items-center space-x-2 mt-1">
                          <button
                            className="text-zinc-500 hover:text-white text-sm px-1.5 py-0.5 border border-zinc-850 rounded"
                            onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="text-xs text-white w-6 text-center">{item.quantity}</span>
                          <button
                            className="text-zinc-500 hover:text-white text-sm px-1.5 py-0.5 border border-zinc-850 rounded"
                            onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        className="absolute top-3 right-3 text-zinc-600 hover:text-red-500 transition-colors p-1"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}

                {/* AI Stylist Recommendations Upsell Section */}
                {cart.length > 0 && aiRecommendations.length > 0 && (
                  <div className="pt-6 border-t border-zinc-850 mt-6">
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-[10px] tracking-widest uppercase text-luxury-gold font-semibold">AI Stylist Recommendations</span>
                      <span className="text-[9px] text-zinc-500 font-light tracking-wide uppercase">Complements your look</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {aiRecommendations.slice(0, 2).map(p => (
                        <div
                          key={p.id}
                          className="p-2 rounded bg-luxury-black/90 border border-zinc-850 hover:border-luxury-gold/30 transition-all duration-300 flex flex-col justify-between"
                        >
                          <div>
                            <img src={p.image} alt={p.name} className="w-full aspect-[4/3] object-cover rounded mb-1.5" />
                            <h5 className="text-[10px] text-white truncate">{p.name}</h5>
                            <p className="text-[10px] text-luxury-gold font-medium mt-0.5">${p.price.toLocaleString()}</p>
                          </div>
                          
                          <button
                            className="w-full mt-2 bg-zinc-900 border border-zinc-800 hover:border-luxury-gold text-zinc-300 hover:text-white text-[9px] tracking-wider uppercase font-semibold py-1 rounded transition-colors"
                            onClick={() => addToCart(p, 1)}
                          >
                            + Add Item
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Summary */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-luxury-gold/15 bg-luxury-black/90 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-zinc-400">
                      <span>White Glove Courier Shipping</span>
                      <span className="text-luxury-gold uppercase tracking-wider font-semibold">Complimentary</span>
                    </div>
                    <div className="flex justify-between text-sm text-white font-semibold pt-1 border-t border-zinc-900">
                      <span>Estimated Subtotal</span>
                      <span className="text-luxury-gold">${subtotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    id="checkout-btn"
                    className="w-full bg-luxury-gold hover:bg-luxury-gold-light text-white py-3 rounded-lg flex items-center justify-center space-x-2 text-xs font-semibold tracking-luxury uppercase transition-all duration-300"
                    onClick={() => {
                      setIsCartOpen(false);
                      setView("checkout");
                    }}
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  
                  <p className="text-[9px] text-zinc-500 text-center font-light leading-relaxed">
                    Personal styling advisors are available via chat for custom tailor adjustments.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
