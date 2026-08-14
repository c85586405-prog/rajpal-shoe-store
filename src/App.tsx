import React, { useState, useEffect } from 'react';
import { PageId, ShoeProduct } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { ProductModal } from './components/ProductModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ContactPage } from './pages/ContactPage';
import { BUSINESS_INFO } from './data/storeData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedProduct, setSelectedProduct] = useState<ShoeProduct | null>(null);

  // Synchronize navigation state with URL Hash for seamless back/forward browser behavior
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (['home', 'about', 'collections', 'testimonials', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="app-root-container" className="min-h-screen flex flex-col bg-stone-50 text-stone-800 selection:bg-amber-100 selection:text-amber-900 font-sans">
      
      {/* JSON-LD Local Business SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ShoeStore",
            "name": BUSINESS_INFO.name,
            "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772",
            "telephone": BUSINESS_INFO.phone,
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Near Selection Readymade Family Wear, Dampier Nagar",
              "addressLocality": "Mathura",
              "addressRegion": "Uttar Pradesh",
              "postalCode": "281001",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 27.4984,
              "longitude": 77.6713
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
              ],
              "opens": "10:00",
              "closes": "21:30"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.7",
              "reviewCount": "63"
            },
            "priceRange": "₹₹"
          })
        }}
      />

      {/* Sticky Header with Brand, Contact & Navigation */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Page Content Area */}
      <main id="main-content-view" className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'collections' && (
          <CollectionsPage
            onSelectProduct={(prod) => setSelectedProduct(prod)}
          />
        )}

        {currentPage === 'testimonials' && (
          <TestimonialsPage />
        )}

        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Product Quick View & Inquiry Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Persistent Floating Quick Action Bar (Call, WhatsApp, Directions, Scroll Top) */}
      <FloatingActions />

      {/* Comprehensive Local Business Footer */}
      <Footer
        onNavigate={handleNavigate}
      />

    </div>
  );
}
