import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import { KhodalLogo } from '../common/KhodalLogo';
import { CATEGORY_GROUPS } from '../../data/categories';

export const Navbar = ({ currentView, setCurrentView }) => {
  const {
    cartTotalItems,
    setIsCartOpen,
    wishlist,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    storeConfig
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'watches' | 'goggles' | 'perfumes' | null
  const [mobileExpanded, setMobileExpanded] = useState({
    watches: true,
    goggles: false,
    perfumes: false
  });
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateToCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentView('shop');
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setShowSearchInput(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToView = (view) => {
    setCurrentView(view);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setShowSearchInput(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isGroupActive = (groupId) => {
    if (currentView !== 'shop') return false;
    if (groupId === 'watches') {
      return ['watches', 'watches-mens', 'watches-womens', 'mens-watches', 'ladies-watches', 'automatic', 'chronograph', 'luxury-limited'].includes(selectedCategory);
    }
    return selectedCategory === groupId || selectedCategory.startsWith(`${groupId}-`);
  };

  const toggleMobileGroup = (groupId) => {
    setMobileExpanded((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  return (
    <>
      <nav className="navbar" ref={navRef}>
        <div className="container navbar-inner">
          {/* Mobile Menu Button */}
          <button
            className="btn-icon d-lg-none"
            onClick={() => {
              setMobileMenuOpen(true);
              setShowSearchInput(false);
            }}
            aria-label="Open navigation menu"
            style={{ display: 'flex', flexShrink: 0 }}
          >
            <Menu size={19} />
          </button>

          {/* Brand Logo - Khodal Fashion */}
          <motion.div
            className="nav-brand"
            onClick={() => navigateToView('home')}
            style={{ cursor: 'pointer', minWidth: 0 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="nav-logo-wrap">
              <KhodalLogo size={40} rounded="10px" />
            </div>
            <div className="nav-brand-text">
              <h1>KHODAL FASHION</h1>
              <span className="nav-tagline-desktop">WATCHES • GOGGLES • PERFUMES</span>
              <span className="nav-tagline-mobile">LUXURY BOUTIQUE</span>
            </div>
          </motion.div>

          {/* Desktop Navigation Links */}
          <ul className="nav-links">
            <li>
              <span
                className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
                onClick={() => navigateToView('home')}
              >
                Home
              </span>
            </li>

            {CATEGORY_GROUPS.map((group) => {
              const active = isGroupActive(group.id);
              const isOpen = openDropdown === group.id;
              return (
                <li
                  key={group.id}
                  className="nav-dropdown-wrapper"
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <span
                    className={`nav-link nav-dropdown-trigger ${active ? 'active' : ''}`}
                    onClick={() => setOpenDropdown((prev) => (prev === group.id ? null : group.id))}
                    role="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                  >
                    <span>{group.name}</span>
                    <ChevronDown
                      size={14}
                      style={{
                        transition: 'transform 0.2s ease',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                      }}
                    />
                  </span>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="nav-dropdown-menu"
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                      >
                        <button
                          type="button"
                          className={`nav-dropdown-item ${currentView === 'shop' && selectedCategory === group.id ? 'active' : ''}`}
                          onClick={() => navigateToCategory(group.id)}
                        >
                          <span>All {group.name}</span>
                          <ChevronRight size={14} color="var(--gold-primary)" />
                        </button>
                        <div className="nav-dropdown-divider" />
                        {group.subcategories.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            className={`nav-dropdown-item ${currentView === 'shop' && selectedCategory === sub.id ? 'active' : ''}`}
                            onClick={() => navigateToCategory(sub.id)}
                          >
                            <span>{sub.name}</span>
                            <ChevronRight size={14} color="var(--text-muted)" />
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}

            <li>
              <span
                className={`nav-link ${currentView === 'shop' && selectedCategory === 'bestseller' ? 'active' : ''}`}
                onClick={() => navigateToCategory('bestseller')}
              >
                Bestseller
              </span>
            </li>

            <li>
              <span
                className={`nav-link ${currentView === 'track' ? 'active' : ''}`}
                onClick={() => navigateToView('track')}
              >
                Track Order
              </span>
            </li>
          </ul>

          {/* Right Actions */}
          <div className="nav-actions">
            {/* Desktop Inline Search */}
            <div className="d-none d-lg-block" style={{ position: 'relative' }}>
              {showSearchInput ? (
                <div style={{ display: 'flex', alignItems: 'center', background: '#FFFFFF', border: '1px solid var(--gold-primary)', borderRadius: '25px', padding: '0.28rem 0.8rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <Search size={15} color="var(--gold-primary)" style={{ marginRight: '0.4rem', flexShrink: 0 }} />
                  <input
                    type="text"
                    placeholder="Search watches, goggles, perfumes..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (currentView !== 'shop') setCurrentView('shop');
                    }}
                    autoFocus
                    style={{
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      color: 'var(--text-primary)',
                      fontSize: '0.84rem',
                      width: '210px'
                    }}
                  />
                  <button
                    onClick={() => { setShowSearchInput(false); setSearchQuery(''); }}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}
                    aria-label="Close search"
                  >
                    <X size={15} />
                  </button>
                </div>
              ) : (
                <button
                  className="btn-icon"
                  onClick={() => {
                    setShowSearchInput(true);
                  }}
                  title="Search Collection"
                  aria-label="Search Collection"
                >
                  <Search size={18} />
                </button>
              )}
            </div>

            {/* Mobile Search Toggle (opens slide-down bar below header) */}
            <button
              className="btn-icon d-lg-none"
              style={{
                display: 'flex',
                flexShrink: 0,
                background: showSearchInput ? 'var(--gold-light)' : undefined,
                borderColor: showSearchInput ? 'var(--gold-primary)' : undefined
              }}
              onClick={() => setShowSearchInput((prev) => !prev)}
              aria-label={showSearchInput ? 'Close search' : 'Open search'}
            >
              {showSearchInput ? <X size={18} color="var(--gold-primary)" /> : <Search size={18} />}
            </button>

            {/* Wishlist Button (desktop/tablet; on mobile it's in bottom bar as "Saved") */}
            <button
              className="btn-icon d-none d-md-flex"
              style={{ position: 'relative', flexShrink: 0 }}
              onClick={() => navigateToView('wishlist')}
              title="My Wishlist"
              aria-label="My Wishlist"
            >
              <Heart size={18} color={wishlist.length > 0 ? '#E11D48' : 'currentColor'} fill={wishlist.length > 0 ? '#E11D48' : 'none'} />
              {wishlist.length > 0 && (
                <span className="cart-btn-badge" style={{ background: '#E11D48', color: '#FFF' }}>
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              className="btn-icon"
              style={{ position: 'relative', flexShrink: 0, background: 'var(--gold-light)', borderColor: 'var(--gold-border)' }}
              onClick={() => setIsCartOpen(true)}
              title="View Cart"
              aria-label="View Cart"
            >
              <ShoppingBag size={18} color="var(--gold-primary)" />
              {cartTotalItems > 0 && (
                <span className="cart-btn-badge">
                  {cartTotalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Full-Width Slide-Down Search Panel */}
        <AnimatePresence>
          {showSearchInput && (
            <motion.div
              className="mobile-search-panel d-lg-none"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <div className="container" style={{ paddingTop: '0.6rem', paddingBottom: '0.7rem' }}>
                <div className="mobile-search-box">
                  <Search size={16} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
                  <input
                    type="text"
                    placeholder="Search watches, goggles, perfumes..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (currentView !== 'shop') setCurrentView('shop');
                    }}
                    autoFocus
                    className="mobile-search-input"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', padding: '2px' }}
                      aria-label="Clear search"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Sidebar Menu with Expandable Categories */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="drawer-overlay"
            onClick={() => setMobileMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="drawer-container mobile-drawer"
              style={{ left: 0, right: 'auto' }}
              onClick={(e) => e.stopPropagation()}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              {/* Header */}
              <div style={{ padding: '1.1rem 1.25rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  className="nav-brand"
                  onClick={() => navigateToView('home')}
                  style={{ cursor: 'pointer' }}
                >
                  <KhodalLogo size={36} rounded="8px" />
                  <div className="nav-brand-text">
                    <h1 style={{ fontSize: '1.05rem' }}>KHODAL FASHION</h1>
                    <span style={{ display: 'block', fontSize: '0.58rem' }}>LUXURY BOUTIQUE</span>
                  </div>
                </div>
                <button className="btn-icon" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <X size={18} />
                </button>
              </div>

              {/* Menu Links */}
              <div style={{ padding: '1rem 1.15rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', overflowY: 'auto', flex: 1 }}>
                {/* Home */}
                <div
                  onClick={() => navigateToView('home')}
                  style={{
                    padding: '0.78rem 1rem',
                    borderRadius: '10px',
                    background: currentView === 'home' ? 'var(--gold-light)' : 'transparent',
                    color: currentView === 'home' ? 'var(--gold-primary)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.94rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>Home</span>
                  <ChevronRight size={15} color="var(--gold-primary)" />
                </div>

                {/* Expandable Groups: Watches, Goggles, Perfumes */}
                {CATEGORY_GROUPS.map((group) => {
                  const isExp = mobileExpanded[group.id];
                  const active = isGroupActive(group.id);
                  return (
                    <div key={group.id} style={{ borderRadius: '10px', border: active ? '1px solid var(--gold-border)' : '1px solid var(--border-subtle)', overflow: 'hidden', background: '#FFFFFF' }}>
                      <div
                        onClick={() => toggleMobileGroup(group.id)}
                        style={{
                          padding: '0.78rem 1rem',
                          background: active ? 'var(--gold-light)' : 'transparent',
                          color: active ? 'var(--gold-primary)' : 'var(--text-primary)',
                          fontWeight: 600,
                          fontSize: '0.94rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span>{group.name}</span>
                        <ChevronDown
                          size={16}
                          style={{
                            transition: 'transform 0.2s ease',
                            transform: isExp ? 'rotate(180deg)' : 'rotate(0deg)'
                          }}
                        />
                      </div>

                      <AnimatePresence initial={false}>
                        {isExp && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            style={{ overflow: 'hidden', background: '#FAF9F6', borderTop: '1px solid var(--border-subtle)' }}
                          >
                            <div style={{ padding: '0.35rem 0.65rem 0.45rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                              <div
                                onClick={() => navigateToCategory(group.id)}
                                style={{
                                  padding: '0.52rem 0.75rem',
                                  borderRadius: '6px',
                                  fontSize: '0.86rem',
                                  fontWeight: currentView === 'shop' && selectedCategory === group.id ? 700 : 500,
                                  color: currentView === 'shop' && selectedCategory === group.id ? 'var(--gold-primary)' : 'var(--text-secondary)',
                                  cursor: 'pointer'
                                }}
                              >
                                All {group.name}
                              </div>
                              {group.subcategories.map((sub) => (
                                <div
                                  key={sub.id}
                                  onClick={() => navigateToCategory(sub.id)}
                                  style={{
                                    padding: '0.52rem 0.75rem',
                                    borderRadius: '6px',
                                    fontSize: '0.86rem',
                                    fontWeight: currentView === 'shop' && selectedCategory === sub.id ? 700 : 500,
                                    color: currentView === 'shop' && selectedCategory === sub.id ? 'var(--gold-primary)' : 'var(--text-secondary)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                  }}
                                >
                                  <span>{sub.name}</span>
                                  <ChevronRight size={14} color="var(--text-muted)" />
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                {/* Bestseller */}
                <div
                  onClick={() => navigateToCategory('bestseller')}
                  style={{
                    padding: '0.78rem 1rem',
                    borderRadius: '10px',
                    background: currentView === 'shop' && selectedCategory === 'bestseller' ? 'var(--gold-light)' : 'transparent',
                    color: currentView === 'shop' && selectedCategory === 'bestseller' ? 'var(--gold-primary)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.94rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>Bestseller</span>
                  <ChevronRight size={15} color="var(--gold-primary)" />
                </div>

                {/* Wishlist */}
                <div
                  onClick={() => navigateToView('wishlist')}
                  style={{
                    padding: '0.78rem 1rem',
                    borderRadius: '10px',
                    background: currentView === 'wishlist' ? 'var(--gold-light)' : 'transparent',
                    color: currentView === 'wishlist' ? 'var(--gold-primary)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.94rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>Wishlist {wishlist.length > 0 ? `(${wishlist.length})` : ''}</span>
                  <ChevronRight size={15} color="var(--gold-primary)" />
                </div>

                {/* Track Order */}
                <div
                  onClick={() => navigateToView('track')}
                  style={{
                    padding: '0.78rem 1rem',
                    borderRadius: '10px',
                    background: currentView === 'track' ? 'var(--gold-light)' : 'transparent',
                    color: currentView === 'track' ? 'var(--gold-primary)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.94rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>Track Order</span>
                  <ChevronRight size={15} color="var(--gold-primary)" />
                </div>
              </div>

              {/* WhatsApp Contact Box in Mobile Menu */}
              <div style={{ marginTop: 'auto', padding: '1.15rem 1.25rem calc(1.15rem + env(safe-area-inset-bottom, 0px))', borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-subtle)' }}>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.65rem', lineHeight: 1.45 }}>
                  Need help choosing? Chat directly on WhatsApp:
                </p>
                <a
                  href={`https://api.whatsapp.com/send?phone=91${storeConfig.whatsappNumber}&text=Hello%20Khodal%20Fashion!%20I%20need%20assistance%20picking%20a%20product.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ width: '100%', fontSize: '0.86rem', padding: '0.7rem 1rem' }}
                >
                  WhatsApp (+91 {storeConfig.whatsappNumber})
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
