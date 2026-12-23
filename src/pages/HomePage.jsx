import React, { useState } from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryPills } from '../components/home/CategoryPills';
import { WatchSpecsBanner } from '../components/home/WatchSpecsBanner';
import { ProductCard } from '../components/product/ProductCard';
import { Testimonials } from '@/components/ui/demo';
import { useStore } from '../context/StoreContext';
import { matchesCategory } from '../data/categories';
import { Star, CheckCircle, ArrowRight } from 'lucide-react';
import { WhatsAppIcon as MessageCircle } from '../components/common/BrandIcons';
import { motion, AnimatePresence } from 'framer-motion';

export const HomePage = ({ setCurrentView, onSelectProduct }) => {
  const { products, storeConfig, setSelectedCategory } = useStore();
  const [activeTab, setActiveTab] = useState('trending'); // 'trending' | 'bestseller' | 'watches' | 'goggles' | 'perfumes'

  const tabs = [
    { id: 'trending', label: 'Trending Now' },
    { id: 'bestseller', label: 'Bestseller' },
    { id: 'watches', label: 'Watches' },
    { id: 'goggles', label: 'Goggles' },
    { id: 'perfumes', label: 'Perfumes' }
  ];

  const displayedProducts = activeTab === 'trending'
    ? products.filter((p) => p.isTrending)
    : products.filter((p) => matchesCategory(p, activeTab));

  const cleanPhone = storeConfig.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div>
      {/* 1. Hero Showcase */}
      <HeroBanner onExploreClick={() => { setSelectedCategory('all'); setCurrentView('shop'); }} />

      {/* 2. Trending Categories Section */}
      <CategoryPills onCategorySelect={() => setCurrentView('shop')} />

      {/* 3. Featured Collection Showcase */}
      <section style={{ padding: '5rem 0', background: 'var(--bg-main)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '2.75rem' }}>
            <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--gold-primary)', fontWeight: 700 }}>
              CURATED COLLECTION
            </span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.7rem)', color: 'var(--text-primary)', marginTop: '0.35rem', marginBottom: '1.25rem', fontWeight: 600 }}>
              Explore Khodal Fashion Signature Picks
            </h2>

            {/* Filter Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.45rem', background: '#FFFFFF', padding: '0.35rem', borderRadius: '35px', border: '1px solid var(--border-subtle)', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '0.52rem 1.25rem',
                    borderRadius: '30px',
                    background: activeTab === tab.id ? '#121826' : 'transparent',
                    color: activeTab === tab.id ? '#FFFFFF' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.84rem',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Product Grid with Framer Motion */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              style={displayedProducts.length > 0 ? {
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '1.75rem'
              } : {}}
            >
              {displayedProducts.length > 0 ? (
                displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelectProduct={(p) => {
                      onSelectProduct(p);
                      setCurrentView('product-detail');
                    }}
                  />
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem 1.5rem', background: '#FFFFFF', borderRadius: '14px', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                    New {tabs.find((t) => t.id === activeTab)?.label} Collection Coming Soon
                  </h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                    Message us on WhatsApp for early access photos and pricing.
                  </p>
                  <a
                    href={`https://api.whatsapp.com/send?phone=91${cleanPhone}&text=${encodeURIComponent(`Hello Khodal Fashion! Please share your latest ${activeTab} collection.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* View All Button */}
          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-outline-gold btn-lg"
              onClick={() => {
                setSelectedCategory(activeTab === 'trending' ? 'all' : activeTab);
                setCurrentView('shop');
              }}
              style={{ gap: '0.6rem' }}
            >
              <span>View Full Catalog</span>
              <ArrowRight size={17} />
            </motion.button>
          </div>
        </div>
      </section>

      {/* 4. Craftsmanship Standards Banner */}
      <WatchSpecsBanner />

      {/* 5. Clean Editorial WhatsApp Live Video Banner */}
      <section style={{ padding: '5rem 0', background: '#F4F9F6', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            style={{ width: 62, height: 62, borderRadius: '50%', background: 'var(--wa-gradient)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', boxShadow: 'var(--shadow-wa)' }}
          >
            <MessageCircle size={30} color="#FFF" />
          </motion.div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--text-primary)', marginBottom: '1rem', fontWeight: 600 }}>
            Request a Live 4K Video Before Ordering
          </h2>
          <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '2rem' }}>
            A fine timepiece is appreciated in motion. Simply message Khodal Fashion on WhatsApp with the model name, and our horology specialist will send you a crisp 4K wrist video showing dial texture, sweeping hands, and bracelet finish.
          </p>
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`https://api.whatsapp.com/send?phone=91${cleanPhone}&text=Hello%20Khodal%20Fashion!%20I%20want%20to%20request%20a%20live%20video%20demo%20of%20a%20watch.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
            style={{ display: 'inline-flex', gap: '0.65rem' }}
          >
            <MessageCircle size={20} />
            <span>Request WhatsApp Video Demo (+91 {storeConfig.whatsappNumber})</span>
          </motion.a>
        </div>
      </section>

      {/* 6. Continuous Vertical Marquee Testimonials */}
      <Testimonials />
    </div>
  );
};
