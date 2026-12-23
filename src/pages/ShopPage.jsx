import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { Search, RotateCcw, SlidersHorizontal, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORY_GROUPS, matchesCategory, getCategoryLabel } from '../data/categories';

export const ShopPage = ({ onSelectProduct, setCurrentView }) => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
    storeConfig
  } = useStore();

  // Filter products using hierarchical category helper
  let filtered = products.filter((p) => {
    if (!matchesCategory(p, selectedCategory)) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchBrand = p.brand?.toLowerCase().includes(q);
      const matchDesc = p.description?.toLowerCase().includes(q);
      const matchSku = p.sku?.toLowerCase().includes(q);
      if (!matchTitle && !matchBrand && !matchDesc && !matchSku) {
        return false;
      }
    }
    if (p.price > priceRange) {
      return false;
    }
    return true;
  });

  // Sorting
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange(5000);
    setSortBy('featured');
  };

  const handlePickCategory = (catId) => {
    setSelectedCategory(catId);
    setMobileFiltersOpen(false);
  };

  const activeCategoryLabel = getCategoryLabel(selectedCategory);

  return (
    <div style={{ padding: '3rem 0 5rem 0', background: 'var(--bg-main)' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--gold-primary)', fontWeight: 700 }}>
            Khodal Fashion • Curated Catalogue
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.7rem)', color: 'var(--text-primary)', marginTop: '0.2rem', fontWeight: 600 }}>
            {activeCategoryLabel}
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Showing {filtered.length} of {products.length} exclusive items ready for express WhatsApp dispatch
          </p>
        </div>

        {/* Mobile Filter Toggle Button */}
        <div className="d-lg-none" style={{ marginBottom: '1.25rem' }}>
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="btn btn-outline-gold"
            style={{ width: '100%', justifyContent: 'space-between', padding: '0.75rem 1.1rem', borderRadius: '10px' }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <SlidersHorizontal size={16} />
              <span>Filter ({activeCategoryLabel})</span>
            </span>
            <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>
              {mobileFiltersOpen ? '▲ Hide Filters' : '▼ Show Filters'}
            </span>
          </button>
        </div>

        {/* 2-Column Responsive Layout: Sidebar Filters & Product Grid */}
        <div className="shop-layout">

          {/* LEFT SIDEBAR: FILTERS */}
          <div
            className={`shop-sidebar ${mobileFiltersOpen ? 'mobile-open' : 'd-none d-lg-block'}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <SlidersHorizontal size={17} color="var(--gold-primary)" />
                <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', margin: 0, fontWeight: 600 }}>Filters</h3>
              </div>
              <button
                onClick={resetFilters}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            </div>

            {/* Hierarchical Category Selector */}
            <div style={{ marginBottom: '2rem' }}>
              <label className="form-label">Collections</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {/* All Products */}
                <div
                  onClick={() => handlePickCategory('all')}
                  style={{
                    padding: '0.55rem 0.85rem',
                    borderRadius: '8px',
                    background: selectedCategory === 'all' ? 'var(--gold-light)' : 'transparent',
                    border: selectedCategory === 'all' ? '1px solid var(--gold-border)' : '1px solid transparent',
                    color: selectedCategory === 'all' ? 'var(--gold-primary)' : 'var(--text-primary)',
                    fontSize: '0.86rem',
                    fontWeight: selectedCategory === 'all' ? 700 : 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>All Collections</span>
                  <span style={{ fontSize: '0.72rem', color: selectedCategory === 'all' ? 'var(--gold-primary)' : 'var(--text-muted)' }}>
                    {products.length}
                  </span>
                </div>

                {/* Groups: Watches, Goggles, Perfumes */}
                {CATEGORY_GROUPS.map((group) => {
                  const groupCount = products.filter((p) => matchesCategory(p, group.id)).length;
                  const isGroupSelected = selectedCategory === group.id;
                  return (
                    <div key={group.id} style={{ marginTop: '0.35rem' }}>
                      <div
                        onClick={() => handlePickCategory(group.id)}
                        style={{
                          padding: '0.55rem 0.85rem',
                          borderRadius: '8px',
                          background: isGroupSelected ? 'var(--gold-light)' : 'transparent',
                          border: isGroupSelected ? '1px solid var(--gold-border)' : '1px solid transparent',
                          color: isGroupSelected ? 'var(--gold-primary)' : 'var(--text-primary)',
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          transition: 'all 0.15s'
                        }}
                      >
                        <span>{group.name}</span>
                        <span style={{ fontSize: '0.72rem', color: isGroupSelected ? 'var(--gold-primary)' : 'var(--text-muted)' }}>
                          {groupCount}
                        </span>
                      </div>

                      {/* Subcategories: Mens / Womens */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', paddingLeft: '1rem', marginTop: '0.2rem' }}>
                        {group.subcategories.map((sub) => {
                          const subActive = selectedCategory === sub.id;
                          const subCount = products.filter((p) => matchesCategory(p, sub.id)).length;
                          return (
                            <div
                              key={sub.id}
                              onClick={() => handlePickCategory(sub.id)}
                              style={{
                                padding: '0.42rem 0.75rem',
                                borderRadius: '6px',
                                background: subActive ? 'var(--gold-light)' : 'transparent',
                                border: subActive ? '1px solid var(--gold-border)' : '1px solid transparent',
                                color: subActive ? 'var(--gold-primary)' : 'var(--text-secondary)',
                                fontSize: '0.82rem',
                                fontWeight: subActive ? 700 : 500,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                transition: 'all 0.15s'
                              }}
                            >
                              <span>{sub.name}</span>
                              <span style={{ fontSize: '0.7rem', color: subActive ? 'var(--gold-primary)' : 'var(--text-muted)' }}>
                                {subCount}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {/* Bestseller */}
                <div
                  onClick={() => handlePickCategory('bestseller')}
                  style={{
                    marginTop: '0.5rem',
                    padding: '0.6rem 0.85rem',
                    borderRadius: '8px',
                    background: selectedCategory === 'bestseller' ? 'var(--gold-light)' : '#FAF8F4',
                    border: selectedCategory === 'bestseller' ? '1px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
                    color: selectedCategory === 'bestseller' ? 'var(--gold-primary)' : 'var(--text-primary)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.15s'
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Star size={14} fill="var(--gold-primary)" color="var(--gold-primary)" />
                    <span>Bestseller</span>
                  </span>
                  <span style={{ fontSize: '0.72rem', color: selectedCategory === 'bestseller' ? 'var(--gold-primary)' : 'var(--text-muted)' }}>
                    {products.filter((p) => p.isBestSeller).length}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Range Slider */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label className="form-label" style={{ margin: 0 }}>Max Budget</label>
                <span style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--gold-primary)' }}>
                  ₹{priceRange.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--gold-primary)', cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                <span>₹500</span>
                <span>₹5,000</span>
              </div>
            </div>

            {/* WhatsApp Custom Sourcing Box */}
            <div style={{ background: 'var(--wa-light)', border: '1px solid var(--wa-border)', borderRadius: '10px', padding: '1.1rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)', margin: '0 0 0.75rem 0', lineHeight: 1.5 }}>
                Looking for a specific watch, goggle, or perfume? Send us a photo on WhatsApp:
              </p>
              <a
                href={`https://api.whatsapp.com/send?phone=91${storeConfig?.whatsappNumber || '7575023434'}&text=Hello!%20I%20am%20looking%20for%20a%20specific%20product%20from%20Khodal%20Fashion.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
                style={{ width: '100%' }}
              >
                Find on WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: PRODUCT GRID & TOP SORT */}
          <div className="shop-content">
            {/* Top Toolbar */}
            <div className="shop-toolbar">
              {/* Search Bar */}
              <div className="shop-search-box">
                <Search size={16} color="var(--gold-primary)" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                <input
                  type="text"
                  placeholder="Search by product name or brand..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontSize: '0.85rem', width: '100%' }}
                />
              </div>

              {/* Sort By Dropdown */}
              <div className="shop-sort-box">
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-select"
                  style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem', width: 'auto' }}
                >
                  <option value="featured">Featured Picks</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Customer Rating</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 1rem', background: '#FFFFFF', borderRadius: '14px', border: '1px solid var(--border-subtle)' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  No Products in {activeCategoryLabel} Yet
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                  New arrivals are added every week. Browse all collections or ask us on WhatsApp.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button className="btn btn-dark btn-sm" onClick={resetFilters}>
                    View All Collections
                  </button>
                  <a
                    href={`https://api.whatsapp.com/send?phone=91${storeConfig?.whatsappNumber || '7575023434'}&text=${encodeURIComponent(`Hello Khodal Fashion! Please share latest ${activeCategoryLabel} collection.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: '1.75rem'
                }}
              >
                {filtered.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onSelectProduct={(item) => {
                      onSelectProduct(item);
                      setCurrentView('product-detail');
                    }}
                  />
                ))}
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
