import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Info, 
  CheckCircle2, 
  Sparkles,
  ShoppingBag,
  ArrowUpRight
} from 'lucide-react';
import { ShoeProduct } from '../types';
import { PRODUCTS_CATALOG, BUSINESS_INFO, STORE_CATEGORIES } from '../data/storeData';

interface CollectionsPageProps {
  onSelectProduct: (product: ShoeProduct) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Footwear' },
    { id: 'sports', label: 'Sports & Sneakers' },
    { id: 'formal', label: 'Formal & Office' },
    { id: 'slippers', label: 'Slippers & Sandals' },
    { id: 'women', label: "Women's Footwear" },
    { id: 'kids', label: "Kids' Collection" },
    { id: 'men', label: "Men's Casual & Loafers" }
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS_CATALOG.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div id="collections-page-container" className="space-y-12 pb-16">
      
      {/* 1. Header Banner */}
      <section className="bg-stone-900 text-white py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-500/30">
            Showroom Gallery
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Footwear & Slipper Collections
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto">
            Discover a showcase of our most popular styles in Dampier Nagar, Mathura. Hundreds of additional designs, colors, and sizes available in-store!
          </p>
        </div>
      </section>

      {/* 2. Notice Banner: Visit Store for Full Range & Pricing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-50 border-2 border-amber-300/80 rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-600 text-white shrink-0 mt-0.5">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900 font-heading">
                Visit Store For Full Range, Live Trials & Fair In-Store Pricing
              </h2>
              <p className="text-xs sm:text-sm text-stone-700 mt-0.5 leading-relaxed">
                The items below represent our curated popular catalog. We maintain over <strong>500+ styles</strong> with live inventory, seasonal colorways, and bespoke fit checks in our Dampier Nagar showroom.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-stretch sm:self-auto">
            <a
              id="catalog-whatsapp-inquiry-btn"
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20New%20Rajpal%20Shoe%20Co.,%20I%20want%20to%20check%20if%20a%20shoe%20model%20is%20available%20in%20my%20size.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shadow-2xs w-full sm:w-auto text-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Search & Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone-200">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-cat-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-800 text-white shadow-xs'
                      : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="shoe-search-input"
              type="text"
              placeholder="Search sneakers, ortho, formal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/30 focus:border-amber-800 text-stone-900 placeholder:text-stone-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700"
              >
                Clear
              </button>
            )}
          </div>

        </div>
      </section>

      {/* 4. Product Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-stone-900 font-heading">
              No matching footwear styles found
            </h3>
            <p className="text-stone-500 text-xs sm:text-sm max-w-md mx-auto">
              We might still have what you need in our showroom! Call or WhatsApp our staff directly to check our complete inventory.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="px-4 py-2 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold hover:bg-stone-200"
              >
                Reset Filters
              </button>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="px-4 py-2 rounded-xl bg-amber-800 text-white text-xs font-semibold hover:bg-amber-900"
              >
                Call Store
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col group"
              >
                {/* Image Container */}
                <div className="relative h-60 bg-stone-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  
                  {product.brandTag && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-900/85 backdrop-blur-xs text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      {product.brandTag}
                    </span>
                  )}

                  {product.isNewArrival && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-500 text-stone-950 text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      New Arrival
                    </span>
                  )}
                </div>

                {/* Details Container */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-amber-800 font-semibold uppercase tracking-wider">
                      <span>{product.categoryLabel}</span>
                      <span className="text-stone-500 font-normal">Sizes: {product.sizes}</span>
                    </div>

                    <h2 className="text-lg font-bold text-stone-900 font-heading group-hover:text-amber-800 transition-colors leading-snug">
                      {product.name}
                    </h2>

                    <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Features list */}
                    <div className="pt-2 grid grid-cols-2 gap-1.5 text-[11px] text-stone-600">
                      {product.features.slice(0, 2).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 truncate">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-stone-100 flex items-center gap-2">
                    <button
                      id={`card-view-btn-${product.id}`}
                      onClick={() => onSelectProduct(product)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold transition-colors cursor-pointer text-center"
                    >
                      View Details & Fitting
                    </button>

                    <a
                      id={`card-wa-btn-${product.id}`}
                      href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20New%20Rajpal%20Shoe%20Co.,%20is%20${encodeURIComponent(product.name)}%20available%20in%20store?`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-200"
                      title="Inquire on WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. In-Store Footwear Guarantee Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-100 rounded-3xl p-8 sm:p-10 border border-stone-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h2 className="font-bold text-stone-900 text-base font-heading">
              Comfortable Trial Area
            </h2>
            <p className="text-stone-600 text-xs leading-relaxed">
              Spacious seating and trial mirrors in our Dampier Nagar store so you can walk around and test the cushioning before purchasing.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-bold text-stone-900 text-base font-heading">
              Custom Size Availability
            </h2>
            <p className="text-stone-600 text-xs leading-relaxed">
              From toddler smalls to extra-large UK 11+ sizes, we keep broad size distributions across leading Indian footwear brands.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-bold text-stone-900 text-base font-heading">
              Bulk & School Shoe Orders
            </h2>
            <p className="text-stone-600 text-xs leading-relaxed">
              Special accommodations for school uniform shoe batches, hospital staff ortho shoes, and festival family bundles.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
