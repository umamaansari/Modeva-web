import React, { createContext, useContext, useState, useEffect } from "react";
import type { Product } from "../services/products";
import { getAISearchSuggestions, getAIRecommendations } from "../ai/aiEngine";
import confetti from "canvas-confetti";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface AppContextType {
  cart: CartItem[];
  wishlist: Product[];
  viewedHistory: string[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  addToHistory: (productId: string) => void;
  
  // Drawer visibility states
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  
  // Search & Autocomplete
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchSuggestions: { text: string; type: string }[];
  
  // AI recommendations
  aiRecommendations: Product[];
  
  // User Profile
  user: { name: string; tier: string } | null;
  login: (name?: string, tier?: string) => void;
  logout: () => void;
  
  // View State Routing
  view: "home" | "auth" | "dashboard" | "checkout";
  setView: (view: "home" | "auth" | "dashboard" | "checkout") => void;

  // Simulated Checkout
  triggerCheckout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setView] = useState<"home" | "auth" | "dashboard" | "checkout">("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [viewedHistory, setViewedHistory] = useState<string[]>([]);
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState<{ text: string; type: string }[]>([]);
  const [aiRecommendations, setAiRecommendations] = useState<Product[]>([]);
  
  const [user, setUser] = useState<{ name: string; tier: string } | null>(null);

  // Calculate search suggestions when query changes
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      setSearchSuggestions(getAISearchSuggestions(searchQuery));
    } else {
      setSearchSuggestions([]);
    }
  }, [searchQuery]);

  // Update AI recommendations when cart or viewedHistory changes
  useEffect(() => {
    const cartIds = cart.map(item => item.product.id);
    const recs = getAIRecommendations(viewedHistory, cartIds);
    setAiRecommendations(recs);
  }, [cart, viewedHistory]);

  const addToCart = (product: Product, qty: number = 1) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prevCart, { product, quantity: qty }];
    });
    
    // Auto-open cart for premium feel response
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist(prevList => {
      const exists = prevList.some(item => item.id === product.id);
      if (exists) {
        return prevList.filter(item => item.id !== product.id);
      } else {
        return [...prevList, product];
      }
    });
  };

  const addToHistory = (productId: string) => {
    setViewedHistory(prevHistory => {
      // Bring to front, remove duplicates
      const filtered = prevHistory.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  };

  const login = (name: string = "Countess de Modeva", tier: string = "Victoire Elite Client") => {
    setUser({ name, tier });
    setView("dashboard");
  };

  const logout = () => {
    setUser(null);
    setView("home");
  };

  const triggerCheckout = () => {
    setIsCartOpen(false);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#AC571A", "#E5A93B", "#FFFFFF", "#121212"]
    });
    alert("Thank you for your purchase. Modeva has received your order and our private courier is preparing your package.");
    clearCart();
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        viewedHistory,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        toggleWishlist,
        addToHistory,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isChatOpen,
        setIsChatOpen,
        isMenuOpen,
        setIsMenuOpen,
        searchQuery,
        setSearchQuery,
        searchSuggestions,
        aiRecommendations,
        user,
        login,
        logout,
        view,
        setView,
        triggerCheckout
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};
