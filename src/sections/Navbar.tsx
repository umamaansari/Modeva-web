import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, Heart, User, ShoppingBag, X, Sparkles, LogOut } from "lucide-react";
import { useAppContext } from "../hooks/AppContext";
import { PRODUCTS } from "../services/products";
import type { Product } from "../services/products";

interface NavbarProps {
  onSelectCategory: (category: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectCategory, onSelectProduct }) => {
  const {
    cart,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsChatOpen,
    searchQuery,
    setSearchQuery,
    searchSuggestions,
    user,
    logout,
    setView
  } = useAppContext();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const categories = [
    "ALL COLLECTIONS",
    "HOME",
    "ACCESSORIES",
    "KIDSWEAR",
    "LUXURY FORMALS",
    "LUXURY PRET",
    "LUXURY FABRIC",
    "MEN FORMAL",
    "NEW ARRIVAL",
    "MEN FABRIC AND CASUAL DRESS"
  ];

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCategoryClick = (category: string) => {
    onSelectCategory(category === "ALL COLLECTIONS" ? "ALL" : category);
    setIsDrawerOpen(false);
  };

  const handleSuggestionClick = (suggestion: { text: string; type: string }) => {
    setSearchQuery("");
    setIsSearchExpanded(false);
    
    if (suggestion.type === "category") {
      onSelectCategory(suggestion.text);
    } else if (suggestion.type === "product") {
      const prod = PRODUCTS.find(p => p.name === suggestion.text);
      if (prod) onSelectProduct(prod);
    } else {
      // Trend or material: open AI chat and pass prompt
      setIsChatOpen(true);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-30 w-full glass-navbar transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Left: Hamburger & Search */}
          <div className="flex items-center space-x-4 flex-1">
            <button
              id="hamburger-menu-btn"
              className="text-white hover:text-luxury-gold p-1 transition-colors duration-300"
              onClick={() => setIsDrawerOpen(true)}
            >
              <Menu className="w-5 h-5 sm:w-6 h-6" />
            </button>

            {/* Expandable Search */}
            <div className="relative hidden md:block">
              <div className="flex items-center">
                <motion.div
                  initial={false}
                  animate={{ width: isSearchExpanded ? "260px" : "40px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="h-10 bg-luxury-dark/60 rounded-full border border-zinc-800 flex items-center overflow-hidden pr-3"
                >
                  <button
                    className="p-2.5 text-zinc-400 hover:text-luxury-gold focus:outline-none"
                    onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                  >
                    <Search className="w-4 h-4" />
                  </button>
                  {isSearchExpanded && (
                    <input
                      type="text"
                      placeholder="Search Modeva Atelier..."
                      className="bg-transparent border-0 ring-0 focus:ring-0 text-xs text-white placeholder-zinc-500 w-full focus:outline-none px-1"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoFocus
                    />
                  )}
                </motion.div>
              </div>

              {/* AI Suggestions Dropdown */}
              <AnimatePresence>
                {isSearchExpanded && searchSuggestions.length > 0 && (
                  <motion.div
                    className="absolute top-12 left-0 w-[320px] rounded-lg glass-card border border-luxury-gold/25 p-3 shadow-2xl z-50 space-y-2.5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <div className="flex items-center space-x-1.5 text-luxury-gold border-b border-zinc-850 pb-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span className="text-[9px] tracking-widest uppercase font-semibold">AI Search Recommendations</span>
                    </div>

                    <div className="space-y-1">
                      {searchSuggestions.map((s, idx) => (
                        <button
                          key={idx}
                          className="w-full text-left px-2 py-1.5 rounded hover:bg-luxury-gold/10 text-xs text-zinc-300 hover:text-white flex items-center justify-between transition-colors duration-200"
                          onClick={() => handleSuggestionClick(s)}
                        >
                          <span className="truncate max-w-[200px]">{s.text}</span>
                          <span className="text-[8px] tracking-widest text-luxury-gold uppercase font-light border border-luxury-gold/30 px-1.5 py-0.5 rounded-sm">
                            {s.type}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center">
            <button
              onClick={() => setView("home")}
              className="flex flex-col items-center group"
            >
              <span className="text-xl sm:text-3xl font-serif tracking-cinematic text-white group-hover:text-luxury-gold transition-colors duration-500">
                MODEVA
              </span>
              <span className="text-[7px] sm:text-[9px] tracking-widest text-zinc-500 font-light mt-0.5 uppercase">
                Haute Couture
              </span>
            </button>
          </div>

          {/* Right: Wishlist, User, Cart */}
          <div className="flex items-center justify-end space-x-4 sm:space-x-6 flex-1">
            {/* Wishlist */}
            <button
              id="wishlist-btn"
              className="text-white hover:text-luxury-gold p-1 transition-colors duration-300 relative"
              onClick={() => setIsWishlistOpen(true)}
            >
              <Heart className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-luxury-black">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Auth / Profile */}
            <div className="relative group">
              <button
                id="auth-profile-btn"
                className="text-white hover:text-luxury-gold p-1 transition-colors duration-300"
                onClick={() => setView(user ? "dashboard" : "auth")}
              >
                <User className="w-5 h-5" />
              </button>
              
              <div className="absolute right-0 top-8 w-52 bg-luxury-dark/95 border border-zinc-800 rounded-xl shadow-2xl hidden group-hover:block z-50 p-3 mt-1 text-xs">
                {user ? (
                  <div className="space-y-2">
                    <p className="font-semibold text-white truncate">{user.name}</p>
                    <p className="text-[10px] text-luxury-gold font-light tracking-wide">{user.tier}</p>
                    <button
                      className="w-full text-left py-2 text-luxury-gold hover:text-white font-semibold tracking-wider uppercase text-[10px] flex items-center space-x-1.5 transition-colors border-t border-zinc-800 mt-1 pt-2"
                      onClick={() => setView("dashboard")}
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>My Dashboard</span>
                    </button>
                    <button
                      className="w-full text-left text-zinc-400 hover:text-red-500 flex items-center space-x-1.5 transition-colors"
                      onClick={logout}
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-[10px] text-zinc-500 font-light leading-relaxed">Access your private Modeva atelier account.</p>
                    <button
                      className="w-full bg-luxury-gold text-white py-2 rounded-lg hover:bg-luxury-gold-light transition-colors text-center font-semibold tracking-wider uppercase text-[10px]"
                      onClick={() => setView("auth")}
                    >
                      Sign In / Register
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Cart */}
            <button
              id="cart-trigger-btn"
              className="text-white hover:text-luxury-gold p-1 transition-colors duration-300 relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-luxury-black">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Slide drawer for Left Menu Categories */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
            />

            {/* Drawer */}
            <div className="absolute inset-y-0 left-0 max-w-full flex">
              <motion.div
                id="navbar-drawer-panel"
                className="w-screen max-w-md glass-drawer border-r border-luxury-gold/20 flex flex-col justify-between shadow-2xl p-6"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-zinc-900">
                    <span className="text-xl font-serif tracking-cinematic text-white">MODEVA</span>
                    <button
                      className="text-zinc-400 hover:text-white p-1"
                      onClick={() => setIsDrawerOpen(false)}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Search inside menu for mobile */}
                  <div className="mt-6 md:hidden">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search categories & styles..."
                        className="w-full bg-luxury-dark/60 text-xs px-4 py-2.5 rounded border border-zinc-800 text-white focus:outline-none focus:border-luxury-gold/50"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Search className="w-4 h-4 text-zinc-500 absolute top-3 right-3" />
                    </div>
                  </div>

                  {/* Categories Navigation */}
                  <div className="mt-8 space-y-6">
                    {categories.map((cat, idx) => (
                      <motion.button
                        key={idx}
                        className="w-full text-left text-sm font-serif tracking-luxury text-zinc-400 hover:text-luxury-gold transition-colors duration-300 block uppercase"
                        onClick={() => handleCategoryClick(cat)}
                        whileHover={{ x: 8 }}
                      >
                        {cat}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Footer of menu */}
                <div className="pt-6 border-t border-zinc-900 text-[10px] text-zinc-500 font-light space-y-1">
                  <p>© 2026 MODEVA ATELIER</p>
                  <p>Paris • Milan • London • Tokyo</p>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
