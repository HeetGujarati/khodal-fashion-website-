export const CATEGORY_GROUPS = [
  {
    id: 'watches',
    name: 'Watches',
    tagline: 'Automatic, chronograph & solid-steel timepieces',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80',
    badge: 'Horology',
    subcategories: [
      { id: 'watches-mens', name: 'Mens', label: 'Watches • Mens' },
      { id: 'watches-womens', name: 'Womens', label: 'Watches • Womens' }
    ]
  },
  {
    id: 'goggles',
    name: 'Goggles',
    tagline: 'Polarized luxury sunglasses & designer frames',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80',
    badge: 'Eyewear',
    subcategories: [
      { id: 'goggles-mens', name: 'Mens', label: 'Goggles • Mens' },
      { id: 'goggles-womens', name: 'Womens', label: 'Goggles • Womens' }
    ]
  },
  {
    id: 'perfumes',
    name: 'Perfumes',
    tagline: 'Long-lasting oud, woody & signature fragrances',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80',
    badge: 'Fragrance',
    subcategories: [
      { id: 'perfumes-mens', name: 'Mens', label: 'Perfumes • Mens' },
      { id: 'perfumes-womens', name: 'Womens', label: 'Perfumes • Womens' }
    ]
  }
];

export const CATEGORIES = [
  {
    id: 'watches',
    name: 'Watches',
    tagline: 'Mens & Womens luxury timepieces',
    icon: 'Watch',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80',
    badge: 'Mens • Womens',
    subcategories: [
      { id: 'watches-mens', name: 'Mens' },
      { id: 'watches-womens', name: 'Womens' }
    ]
  },
  {
    id: 'goggles',
    name: 'Goggles',
    tagline: 'Designer eyewear for Mens & Womens',
    icon: 'Glasses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80',
    badge: 'Mens • Womens',
    subcategories: [
      { id: 'goggles-mens', name: 'Mens' },
      { id: 'goggles-womens', name: 'Womens' }
    ]
  },
  {
    id: 'perfumes',
    name: 'Perfumes',
    tagline: 'Signature fragrances for Mens & Womens',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80',
    badge: 'Mens • Womens',
    subcategories: [
      { id: 'perfumes-mens', name: 'Mens' },
      { id: 'perfumes-womens', name: 'Womens' }
    ]
  },
  {
    id: 'bestseller',
    name: 'Bestseller',
    tagline: 'Most loved & top-rated customer picks',
    icon: 'Crown',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    badge: 'Top Picks',
    subcategories: []
  }
];

export const PRODUCT_CATEGORIES = [
  { id: 'watches-mens', group: 'Watches', name: 'Mens', label: 'Watches — Mens' },
  { id: 'watches-womens', group: 'Watches', name: 'Womens', label: 'Watches — Womens' },
  { id: 'goggles-mens', group: 'Goggles', name: 'Mens', label: 'Goggles — Mens' },
  { id: 'goggles-womens', group: 'Goggles', name: 'Womens', label: 'Goggles — Womens' },
  { id: 'perfumes-mens', group: 'Perfumes', name: 'Mens', label: 'Perfumes — Mens' },
  { id: 'perfumes-womens', group: 'Perfumes', name: 'Womens', label: 'Perfumes — Womens' }
];

// Backward-compatible legacy category mapping for existing Supabase records
const LEGACY_WATCH_MENS = ['mens-watches', 'automatic', 'chronograph', 'luxury-limited'];
const LEGACY_WATCH_WOMENS = ['ladies-watches'];

export const matchesCategory = (product, selectedCategory) => {
  if (!product) return false;
  if (!selectedCategory || selectedCategory === 'all') return true;
  if (selectedCategory === 'bestseller') return Boolean(product.isBestSeller);

  const cat = (product.category || '').toLowerCase();

  switch (selectedCategory) {
    case 'watches':
      return (
        cat === 'watches' ||
        cat === 'watches-mens' ||
        cat === 'watches-womens' ||
        LEGACY_WATCH_MENS.includes(cat) ||
        LEGACY_WATCH_WOMENS.includes(cat)
      );
    case 'watches-mens':
      return cat === 'watches-mens' || LEGACY_WATCH_MENS.includes(cat);
    case 'watches-womens':
      return cat === 'watches-womens' || LEGACY_WATCH_WOMENS.includes(cat);
    case 'goggles':
      return cat === 'goggles' || cat === 'goggles-mens' || cat === 'goggles-womens';
    case 'goggles-mens':
      return cat === 'goggles-mens';
    case 'goggles-womens':
      return cat === 'goggles-womens';
    case 'perfumes':
      return cat === 'perfumes' || cat === 'perfumes-mens' || cat === 'perfumes-womens';
    case 'perfumes-mens':
      return cat === 'perfumes-mens';
    case 'perfumes-womens':
      return cat === 'perfumes-womens';
    default:
      return cat === selectedCategory.toLowerCase();
  }
};

export const getCategoryLabel = (categoryId) => {
  if (!categoryId) return 'Watches — Mens';
  const cat = categoryId.toLowerCase();

  if (cat === 'all') return 'All Collections';
  if (cat === 'bestseller') return 'Bestseller';
  if (cat === 'watches') return 'All Watches';
  if (cat === 'goggles') return 'All Goggles';
  if (cat === 'perfumes') return 'All Perfumes';

  const found = PRODUCT_CATEGORIES.find((c) => c.id === cat);
  if (found) return found.label;

  if (LEGACY_WATCH_MENS.includes(cat)) {
    const legacyLabels = {
      'mens-watches': 'Watches — Mens',
      'automatic': 'Watches — Mens (Automatic)',
      'chronograph': 'Watches — Mens (Chronograph)',
      'luxury-limited': 'Watches — Mens (Limited)'
    };
    return legacyLabels[cat] || 'Watches — Mens';
  }
  if (LEGACY_WATCH_WOMENS.includes(cat)) return 'Watches — Womens';

  return categoryId;
};
