import { PRODUCTS } from "../services/products";
import type { Product } from "../services/products";

// Helper to get product by ID
const getProductById = (id: string): Product | undefined => {
  return PRODUCTS.find(p => p.id === id);
};

/**
 * AI Outfit Matcher ("Complete the Look")
 * Finds matching items based on custom boughtWith linkages or category styling rules
 */
export const getAIOutfitMatcher = (productId: string): Product[] => {
  const product = getProductById(productId);
  if (!product) return PRODUCTS.slice(0, 3);

  // First check explicit recommendations
  let matches = product.boughtWith
    .map(getProductById)
    .filter((p): p is Product => p !== undefined);

  // If we need more, add accessories or complementary categories
  if (matches.length < 3) {
    const isMens = product.category.toLowerCase().includes("men");
    const isKids = product.category.toLowerCase().includes("kids");
    
    const fillItems = PRODUCTS.filter(p => {
      if (p.id === productId || matches.some(m => m.id === p.id)) return false;
      
      // Kids matches kids
      if (isKids) return p.category === "KIDSWEAR";
      
      // Accessories go with everything
      if (p.category === "ACCESSORIES") return true;

      // Mens goes with mens
      if (isMens) return p.category.toLowerCase().includes("men");

      // Womens goes with womens
      return !p.category.toLowerCase().includes("men") && p.category !== "KIDSWEAR";
    });

    matches = [...matches, ...fillItems].slice(0, 4);
  }

  return matches;
};

/**
 * AI Personalized Recommendation Engine
 * Recommends items based on user's active browsing history and cart items
 */
export const getAIRecommendations = (
  viewedHistory: string[],
  cartProductIds: string[]
): Product[] => {
  // If nothing viewed or in cart, suggest new arrivals and top rated
  if (viewedHistory.length === 0 && cartProductIds.length === 0) {
    return PRODUCTS.filter(p => p.category === "NEW ARRIVAL" || p.rating >= 4.9).slice(0, 4);
  }

  const userAffinityCategories = new Set<string>();
  
  // Collect categories from viewed and cart items
  [...viewedHistory, ...cartProductIds].forEach(id => {
    const p = getProductById(id);
    if (p) userAffinityCategories.add(p.category);
  });

  // Filter products matching user's category affinity
  let recommendations = PRODUCTS.filter(p => 
    userAffinityCategories.has(p.category) && 
    !cartProductIds.includes(p.id)
  );

  // Fill with new arrivals if recommendations are sparse
  if (recommendations.length < 4) {
    const fillers = PRODUCTS.filter(p => 
      !recommendations.some(r => r.id === p.id) && 
      !cartProductIds.includes(p.id)
    );
    recommendations = [...recommendations, ...fillers];
  }

  return recommendations.slice(0, 4);
};

/**
 * AI Predictive Search Suggestions
 * Generates search suggestions as the user types
 */
export const getAISearchSuggestions = (query: string): { text: string; type: "product" | "category" | "material" | "trend" }[] => {
  if (!query.trim()) return [];

  const lowercaseQuery = query.toLowerCase().trim();
  const suggestions: { text: string; type: "product" | "category" | "material" | "trend" }[] = [];

  // Match categories
  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));
  categories.forEach(cat => {
    if (cat.toLowerCase().includes(lowercaseQuery)) {
      suggestions.push({ text: cat, type: "category" });
    }
  });

  // Match products
  PRODUCTS.forEach(p => {
    if (p.name.toLowerCase().includes(lowercaseQuery)) {
      suggestions.push({ text: p.name, type: "product" });
    }
  });

  // Match materials / styles
  const materials = ["silk", "cashmere", "velvet", "linen", "organza", "gold", "pearl"];
  materials.forEach(mat => {
    if (mat.includes(lowercaseQuery)) {
      suggestions.push({ text: `Pure ${mat.charAt(0).toUpperCase() + mat.slice(1)} garments`, type: "material" });
    }
  });

  // Luxury trends
  const trends = ["monochrome", "summer formal", "soirée styling", "quiet luxury", "editorial"];
  trends.forEach(trend => {
    if (trend.includes(lowercaseQuery)) {
      suggestions.push({ text: `${trend.charAt(0).toUpperCase() + trend.slice(1)} collection`, type: "trend" });
    }
  });

  return suggestions.slice(0, 5);
};

/**
 * AI Stylist Chatbot Logic
 * Responds to conversational prompts with luxury brand elegance and suggests shoppable items
 */
export const getAIChatResponse = (
  userMessage: string,
  _currentCart: string[]
): { text: string; recommendedProducts?: Product[] } => {
  const query = userMessage.toLowerCase();

  // Greeting
  if (query.match(/\b(hi|hello|hey|greetings|stylist|concierge)\b/)) {
    return {
      text: "Welcome to Modeva, your personal styling sanctuary. I am your AI Fashion Concierge. May I assist you in crafting an exceptional outfit, finding a specific fabric, or curating styles for an upcoming occasion?",
      recommendedProducts: PRODUCTS.filter(p => p.category === "NEW ARRIVAL").slice(0, 2)
    };
  }

  // Formal wear / weddings
  if (query.includes("wedding") || query.includes("formal") || query.includes("gown") || query.includes("suit") || query.includes("party")) {
    const gownsAndSuits = PRODUCTS.filter(p => 
      p.category === "LUXURY FORMALS" || p.category === "MEN FORMAL"
    );
    return {
      text: "For high-profile soirées and formal galas, we recommend structural elegance and premium fabric weights. Our double-layered organza gowns and bespoke-grade cashmere suits offer an impeccable silhouette. Here are our selected styling elements:",
      recommendedProducts: gownsAndSuits.slice(0, 3)
    };
  }

  // Summer / Warm weather
  if (query.includes("summer") || query.includes("warm") || query.includes("beach") || query.includes("resort") || query.includes("casual")) {
    const casualLinenAndPret = PRODUCTS.filter(p => 
      p.id === "mcasual-1" || p.id === "pret-1" || p.id === "acc-4"
    );
    return {
      text: "Warm-weather styling calls for breathable luxury. We recommend our Belgian Linen unstructured suit or the flowing Mulberry Silk draped dress, combined with Italian acetate cat-eye sunglasses for classic resort refinement.",
      recommendedProducts: casualLinenAndPret
    };
  }

  // Materials: Silk, Cashmere, Velvet
  if (query.includes("silk") || query.includes("cashmere") || query.includes("fabric") || query.includes("velvet")) {
    const materialMatches = PRODUCTS.filter(p => 
      p.description.toLowerCase().includes("silk") || 
      p.description.toLowerCase().includes("cashmere") ||
      p.category === "LUXURY FABRIC"
    );
    return {
      text: "Modeva prides itself on sourcing the world's most exquisite fibers. From pure Como silk twill to Mongolian cashmere and Italian velvet, our tactile selections represent the pinnacle of artisanal weaving. Explore these creations:",
      recommendedProducts: materialMatches.slice(0, 3)
    };
  }

  // Accessories / Bags
  if (query.includes("bag") || query.includes("earring") || query.includes("sunglass") || query.includes("accessory") || query.includes("accessories")) {
    const accs = PRODUCTS.filter(p => p.category === "ACCESSORIES");
    return {
      text: "Accessories are the exclamation points of high fashion. Elevate your ensemble with our 24k gold monogram calfskin bags or hand-rolled French silk twill scarves.",
      recommendedProducts: accs.slice(0, 3)
    };
  }

  // Kids
  if (query.includes("kids") || query.includes("child") || query.includes("baby") || query.includes("miniature")) {
    const kids = PRODUCTS.filter(p => p.category === "KIDSWEAR");
    return {
      text: "Our children's line, Modeva Petite, translates runway patterns into comfortable luxury. Each piece is lined with soft organic cotton or knit from pure hypoallergenic cashmere.",
      recommendedProducts: kids.slice(0, 3)
    };
  }

  // Checkout / Help
  if (query.includes("shipping") || query.includes("return") || query.includes("delivery") || query.includes("price")) {
    return {
      text: "Modeva offers complimentary white-glove shipping worldwide on all orders. Returns are accepted within 30 days in original packaging. Should you require courier collection from your residence, our styling house will arrange it at your convenience."
    };
  }

  // Fallback styling response
  const randomPicks = PRODUCTS.filter(p => p.rating === 5.0).slice(0, 2);
  return {
    text: "Pardon me, could you elaborate on your desired color palette, fabric preference, or the specific environment you are styling for? Alternatively, please explore these iconic house standards:",
    recommendedProducts: randomPicks
  };
};
