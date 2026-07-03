export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  hoverImage?: string;
  rating: number;
  description: string;
  details: string[];
  styleAdvice: string;
  boughtWith: string[]; // Associated product IDs for Outfit Matcher
}

export const PRODUCTS: Product[] = [
  // LUXURY PRET
  {
    id: "pret-1",
    name: "Monochrome Silk Draped Dress",
    category: "LUXURY PRET",
    price: 1250,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    description: "Flowing asymmetrical midi dress tailored in 100% mulberry silk. Features a sophisticated draped collar and a cinchable sash waist.",
    details: ["100% Mulberry Silk", "Asymmetrical hemline", "Designed in Paris", "Dry clean only"],
    styleAdvice: "Pair this with our Gilded Brass Baroque Earrings and Signature Leather Bag for an effortless runway-ready evening look.",
    boughtWith: ["acc-1", "acc-2"]
  },
  {
    id: "pret-2",
    name: "Velvet Blazer with Gold Piping",
    category: "LUXURY PRET",
    price: 1850,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    description: "Double-breasted velvet blazer featuring exquisite hand-stitched gold piping. Fits structured at the shoulders with a tapered waist silhouette.",
    details: ["Italian velvet blend", "24k gold-plated front buttons", "Satin lapel finish", "Made in Milan"],
    styleAdvice: "Style with tailored slim pants or layer over an evening slip dress. Highlight the accents with gold sunglasses.",
    boughtWith: ["acc-4", "new-1"]
  },

  // LUXURY FORMALS
  {
    id: "formal-1",
    name: "Embellished Organza Evening Gown",
    category: "LUXURY FORMALS",
    price: 3200,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    description: "A breathtaking floor-length gown created from sheer double-layered silk organza. Heavily hand-beaded with freshwater seed pearls and reflective crystals.",
    details: ["Double silk organza structure", "Hand-beaded pearl detailing", "Invisible zipper closure", "Includes matching silk slip"],
    styleAdvice: "Keep accessories minimal. Style your hair in a sleek low bun to highlight the high-necked collar.",
    boughtWith: ["acc-2"]
  },
  {
    id: "formal-2",
    name: "Satin Lapel Tuxedo Gown",
    category: "LUXURY FORMALS",
    price: 2900,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    description: "A bold fusion of masculine tailoring and feminine evening wear. Crafted with structural crepe, featuring high-shine satin peak lapels.",
    details: ["Premium structural crepe", "Silk-satin lapels", "Deep V-neckline", "Fully lined in luxury cupro"],
    styleAdvice: "Wear with bold red lips, towering stiletto pumps, and our Gilded Sunglasses for a high-drama statement.",
    boughtWith: ["acc-4", "acc-1"]
  },

  // ACCESSORIES
  {
    id: "acc-1",
    name: "Modeva Signature Leather Bag",
    category: "ACCESSORIES",
    price: 2400,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1566150905458-1bf1fc15a7a5?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    description: "Our signature luxury handbag made of full-grain calf leather. Embellished with the sculptural Modeva gold monogram lock.",
    details: ["100% full-grain calfskin", "24k gold monogram clasp", "Suede lined interior", "Detachable chain shoulder strap"],
    styleAdvice: "The perfect companion to any formal or pret look. Hand-carry by the top handle for ultimate elegance.",
    boughtWith: ["pret-1", "formal-1"]
  },
  {
    id: "acc-2",
    name: "Gilded Brass Baroque Earrings",
    category: "ACCESSORIES",
    price: 450,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    description: "Textured baroque-inspired drop earrings crafted in solid brass, dipped in 18k yellow gold, featuring selected dangling freshwater baroque pearls.",
    details: ["18k gold-dipped brass", "Natural freshwater baroque pearls", "Hypoallergenic titanium posts", "Weight: 12g each"],
    styleAdvice: "Complements cream, gold, and deep black shades. Ideal for framing faces in evening wear.",
    boughtWith: ["pret-1", "formal-1"]
  },
  {
    id: "acc-3",
    name: "Silk Twill Heritage Scarf",
    category: "ACCESSORIES",
    price: 380,
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    description: "Lustrous heavy silk twill scarf with hand-rolled edges. Screen-printed with Modeva’s celestial archives artwork.",
    details: ["100% Silk Twill", "Hand-rolled and sewn edges", "90cm x 90cm square", "Made in Lyon, France"],
    styleAdvice: "Tie it loosely around the neck, wrap it as a chic headscarf, or accent the handle of your leather bag.",
    boughtWith: ["acc-1", "pret-1"]
  },
  {
    id: "acc-4",
    name: "Acetate Oversized Cat-Eye Sunglasses",
    category: "ACCESSORIES",
    price: 520,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    description: "Sleek, dark oversized sunglasses sculpted in gloss Italian acetate. Accented with subtle gold branding on the temples.",
    details: ["Premium Mazzucchelli acetate", "100% UVA/UVB protection lenses", "Gold hinge hardware", "Includes embossed leather box"],
    styleAdvice: "Exudes classic Riviera chic. Perfect for daytime styling with tailored linen suits.",
    boughtWith: ["mcasual-1", "pret-2"]
  },

  // KIDSWEAR
  {
    id: "kids-1",
    name: "Mini Silk Jacquard Party Dress",
    category: "KIDSWEAR",
    price: 650,
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1621452773781-0f9927d74861?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    description: "An adorable, premium A-line dress in gold silk jacquard, detailed with micro pearl embroideries. Inner lined with ultra-soft organic cotton voile.",
    details: ["Real silk jacquard outer shell", "100% organic cotton lining", "Back pearl-button fastening", "Gentle wash only"],
    styleAdvice: "Pairs beautifully with gold leather ballet flats for luxury family gatherings.",
    boughtWith: ["kids-3"]
  },
  {
    id: "kids-2",
    name: "Velvet Miniature Tuxedo Set",
    category: "KIDSWEAR",
    price: 780,
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    description: "A tiny 3-piece formal set featuring a velvet single-breasted blazer, matching trousers, and a miniature pre-tied silk bow tie.",
    details: ["Velvet blazer", "Adjustable inner-elastic waistband trousers", "100% silk bow tie included", "Available from ages 2 to 8"],
    styleAdvice: "Makes a charming statement. Combine with white leather loafers for formal occasions.",
    boughtWith: ["kids-3"]
  },
  {
    id: "kids-3",
    name: "Embroidered Cashmere Cardigan",
    category: "KIDSWEAR",
    price: 420,
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    description: "Heavenly soft cardigan knitted from pure Himalayan cashmere, accented with subtle hand-embroidered floral motifs along the cuffs.",
    details: ["100% Pure Cashmere", "Natural horn buttons", "Hand-stitched accents", "Hypoallergenic coloring process"],
    styleAdvice: "Layer it over simple cotton tees or dresses. Gives ultimate comfort with premium style.",
    boughtWith: ["kids-1", "kids-2"]
  },

  // LUXURY FABRIC
  {
    id: "fabric-1",
    name: "Raw Italian Silk Twill",
    category: "LUXURY FABRIC",
    price: 320,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    description: "Pristine fabric sourced directly from Como, Italy. Offers a gorgeous, heavy structural drape and subtle, sophisticated sheen.",
    details: ["100% Italian Silk", "Width: 140cm", "Weight: 110g/sqm", "Sold by the meter"],
    styleAdvice: "Ideal for tailoring custom bias-cut gowns, structured blouses, or luxury linings.",
    boughtWith: ["fabric-2"]
  },
  {
    id: "fabric-2",
    name: "Gold-Threaded Brocade Lace",
    category: "LUXURY FABRIC",
    price: 450,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    description: "An incredibly detailed brocade lace pattern woven with high-shine metallic threads. Ideal for couture overlay work.",
    details: ["Polyester & metallic thread mesh", "Width: 120cm", "Intricate scalloped edges", "Imported from Lyon"],
    styleAdvice: "Perfect for overlays on custom bridal dress bodices, sleeves, or premium accents.",
    boughtWith: ["fabric-1"]
  },

  // MEN FORMAL
  {
    id: "mformal-1",
    name: "Double-Breasted Cashmere Suit",
    category: "MEN FORMAL",
    price: 4500,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    description: "Bespoke-style double-breasted suit handcrafted in structured cashmere wool. Features sharp peak lapels and horn buttons.",
    details: ["90% Wool, 10% Cashmere", "Full canvas construction", "Working buttonholes", "Bespoke fit detailing"],
    styleAdvice: "Wear with a white Egyptian Cotton Tuxedo Shirt and black leather oxford dress shoes.",
    boughtWith: ["mformal-3"]
  },
  {
    id: "mformal-2",
    name: "Jacquard Silk Dinner Jacket",
    category: "MEN FORMAL",
    price: 2800,
    image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    description: "Elevate your black-tie appearance. Features a dark midnight jacquard weave, black velvet shawl collar, and silk satin double welt pockets.",
    details: ["Silk jacquard outer body", "Cotton-velvet shawl collar", "Single front button closure", "Lined with branded silk jacquard"],
    styleAdvice: "Wear with black tuxedo trousers, a crisp bow tie, and custom patent leather slippers.",
    boughtWith: ["mformal-3", "acc-3"]
  },
  {
    id: "mformal-3",
    name: "Egyptian Cotton Tuxedo Shirt",
    category: "MEN FORMAL",
    price: 650,
    image: "https://images.unsplash.com/photo-1620012253295-c05518e99309?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    description: "Premium dress shirt made from high-thread Egyptian Giza cotton. Tailored with a traditional hidden placket and French cuffs.",
    details: ["100% Egyptian Cotton", "Hidden front button placket", "French cuffs for cufflinks", "Built-in collar stays"],
    styleAdvice: "Complements double-breasted or dinner jackets. Complete with solid gold or onyx cufflinks.",
    boughtWith: ["mformal-1", "mformal-2"]
  },

  // MEN FABRIC AND CASUAL DRESS
  {
    id: "mcasual-1",
    name: "Premium Linen Relaxed Suit",
    category: "MEN FABRIC AND CASUAL DRESS",
    price: 1750,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    description: "An unstructured linen suit perfect for warm climates. Provides a relaxed drape while maintaining a clean, sharp look.",
    details: ["100% Belgian Linen", "Unlined, ultra-breathable construction", "Patch pockets", "Drawstring waist trousers"],
    styleAdvice: "Wear with open leather sandals or canvas espadrilles, paired with oversized tortoiseshell sunglasses.",
    boughtWith: ["acc-4", "mcasual-2"]
  },
  {
    id: "mcasual-2",
    name: "Silk-Blend Knitted Polo",
    category: "MEN FABRIC AND CASUAL DRESS",
    price: 580,
    image: "https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    description: "Slim-fit polo knitted in an ultra-fine silk and cotton blend. Offers a cooling feel and micro-ribbed textures on the collar and hem.",
    details: ["55% Silk, 45% Cotton", "Genuine mother-of-pearl buttons", "Ribbed cuffs and hem", "Dry clean recommended"],
    styleAdvice: "Tuck it into tailored trousers or pair with relaxed-fit linen shorts for classic casual elegance.",
    boughtWith: ["mcasual-1"]
  },

  // NEW ARRIVALS
  {
    id: "new-1",
    name: "Gilded Mesh Evening Slip",
    category: "NEW ARRIVAL",
    price: 1950,
    image: "https://images.unsplash.com/photo-1549064482-6779ba3292fe?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    description: "A show-stopping evening slip dress constructed with an architectural mesh overlay, catching lights dynamically at every angle.",
    details: ["Metallic-coated mesh overlay", "Pure silk lining slip", "V-neck with spaghetti straps", "Side leg slit"],
    styleAdvice: "Style with black stiletto heels and minimal jewelry to allow the dress’s shimmer to take center stage.",
    boughtWith: ["acc-2", "pret-2"]
  },
  {
    id: "new-2",
    name: "Cashmere Trench Coat",
    category: "NEW ARRIVAL",
    price: 3800,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    description: "The ultimate expression of winter luxury. A heavy cashmere trench coat featuring a double-breasted front and belted waist.",
    details: ["100% Mongolian Cashmere", "Storm flap detail", "Real horn buttons", "Dry clean only"],
    styleAdvice: "Layer over anything from casual knits to formal evening wear. Tie the belt in a knot for a modern look.",
    boughtWith: ["acc-1", "acc-4"]
  }
];
