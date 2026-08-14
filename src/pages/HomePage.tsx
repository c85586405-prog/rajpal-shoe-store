import React from 'react';
import { 
  Phone, 
  MessageCircle, 
  Navigation, 
  Star, 
  ArrowRight, 
  Layers, 
  Tag, 
  ShieldCheck, 
  HeartHandshake, 
  MapPin, 
  Clock, 
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Award
} from 'lucide-react';
import { PageId, ShoeProduct } from '../types';
import { BUSINESS_INFO, STORE_CATEGORIES, PRODUCTS_CATALOG, TESTIMONIALS, STORE_HIGHLIGHTS } from '../data/storeData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProduct: (product: ShoeProduct) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProduct }) => {
  const featuredProducts = PRODUCTS_CATALOG.slice(0, 4);
  const spotlightReviews = TESTIMONIALS.slice(0, 3);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-amber-700" />;
      case 'Tag': return <Tag className="w-6 h-6 text-amber-700" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-amber-700" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-amber-700" />;
      default: return <Sparkles className="w-6 h-6 text-amber-700" />;
    }
  };

  return (
    <div id="home-page-container" className="space-y-16 sm:space-y-20 pb-12">
      
      {/* 1. HERO BANNER */}
      <section id="home-hero-section" className="relative overflow-hidden bg-stone-900 text-white pt-12 pb-16 lg:py-24">
        {/* Background Subtle Gradient & Accents */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/70 opacity-95" />
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-amber-800/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Google Rating & Location Badge */}
              <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 p-1.5 pr-4 rounded-full bg-stone-800/90 border border-stone-700/80 shadow-sm text-xs sm:text-sm">
                <div className="flex items-center gap-1.5 bg-amber-500 text-stone-950 px-2.5 py-1 rounded-full font-bold">
                  <Star className="w-3.5 h-3.5 fill-stone-950" />
                  <span>{BUSINESS_INFO.rating} ★</span>
                </div>
                <span className="text-stone-300 font-medium">
                  {BUSINESS_INFO.reviewCount}+ Google Reviews
                </span>
                <span className="text-stone-500 hidden sm:inline">•</span>
                <span className="text-amber-400 font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Dampier Nagar, Mathura
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white leading-tight">
                Step into Comfort & Quality at <span className="text-amber-400">New Rajpal Shoe Co.</span>
              </h1>

              {/* Subheading / Tagline */}
              <p className="text-stone-300 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
                Mathura’s premier family footwear destination. Discover a wide variety of branded shoes, latest fashion sneakers, formal wear, kids shoes, and durable orthopedic slippers at fair, honest prices.
              </p>

              {/* Primary Call to Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-3 sm:gap-4">
                <a
                  id="hero-call-now-btn"
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all active:scale-98 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>Call {BUSINESS_INFO.formattedPhone}</span>
                </a>

                <a
                  id="hero-whatsapp-btn"
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hello%20New%20Rajpal%20Shoe%20Co.,%20I%20am%20looking%20for%20shoes%20and%20would%20like%20to%20know%20more.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all active:scale-98"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </a>

                <a
                  id="hero-directions-btn"
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700 text-stone-200 hover:text-white font-medium text-sm sm:text-base border border-stone-700 transition-colors"
                >
                  <Navigation className="w-4 h-4 text-amber-400" />
                  <span>Get Directions</span>
                </a>
              </div>

              {/* Key Trust Checkmarks */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-stone-300 border-t border-stone-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>500+ Latest Styles</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Fair & Fixed Rates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Open Daily till 9:30 PM</span>
                </div>
              </div>

            </div>

            {/* Right Visual Card / Store Banner */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-stone-700 bg-stone-800">
                <img
                  src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80"
                  alt="New Rajpal Shoe Co Footwear Collection"
                  className="w-full h-80 sm:h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-2">
                  <div className="inline-block px-3 py-1 rounded-md bg-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider">
                    New Season Arrivals
                  </div>
                  <h2 className="text-xl font-bold font-heading text-white">
                    Footwear for Every Occasion & Generation
                  </h2>
                  <p className="text-xs text-stone-300">
                    Visit our Dampier Nagar store in Mathura for custom fittings and trials.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST PILLARS / HIGHLIGHTS */}
      <section id="home-highlights-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-amber-800 font-semibold text-xs uppercase tracking-wider block mb-1">
            Why Mathura Shoppers Trust Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">
            The New Rajpal Shoe Co. Difference
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STORE_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              id={`highlight-card-${item.id}`}
              className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center">
                {getIcon(item.iconName)}
              </div>
              <h3 className="text-lg font-bold font-heading text-stone-900">
                {item.title}
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED CATEGORIES SHOWCASE */}
      <section id="home-categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-amber-800 font-semibold text-xs uppercase tracking-wider block mb-1">
              Browse by Department
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">
              Featured Shoe & Slipper Categories
            </h2>
          </div>
          <button
            id="view-all-collections-btn"
            onClick={() => onNavigate('collections')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-800 hover:text-amber-900 cursor-pointer self-start sm:self-auto group"
          >
            <span>Explore All Footwear</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STORE_CATEGORIES.slice(0, 4).map((cat) => (
            <div
              key={cat.id}
              id={`category-card-${cat.id}`}
              onClick={() => onNavigate('collections')}
              className="group relative rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-xs hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-stone-900/80 backdrop-blur-xs text-white text-xs font-semibold">
                  {cat.itemCount}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h3 className="text-lg font-bold font-heading text-stone-900 group-hover:text-amber-800 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-amber-700 font-medium mb-2">
                    {cat.tagline}
                  </p>
                  <p className="text-stone-600 text-xs line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-700 group-hover:text-amber-800">
                  <span>View Range</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SHORT INTRO & STORE STORY SNIPPET */}
      <section id="home-about-intro-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-900/5 rounded-3xl border border-amber-900/10 p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="text-amber-800 font-semibold text-xs uppercase tracking-wider block">
                Serving Mathura with Pride
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">
                Your Trusted Footwear Partner in Dampier Nagar
              </h2>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                At <strong>New Rajpal Shoe Co.</strong>, we believe every step you take should be supported by comfort, durability, and great style. Situated conveniently near Selection Readymade Family Wear in Dampier Nagar, our showroom has been a favorite choice for generations of families across Mathura and nearby regions.
              </p>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Whether you need tough school shoes for your child, doctor-recommended orthopedic slippers for elderly parents, high-grip running shoes for sports, or dapper formal shoes for wedding occasions, our friendly team helps you find the right fit at honest prices.
              </p>

              <div className="pt-2 flex items-center gap-4">
                <button
                  id="about-us-read-more-btn"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  <span>Read Store Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  id="about-call-inquiry-btn"
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900"
                >
                  <Phone className="w-4 h-4" />
                  <span>098970 68683</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 bg-white rounded-2xl border border-stone-200 text-center shadow-xs">
                <div className="text-3xl font-bold font-heading text-amber-800">4.7★</div>
                <div className="text-xs text-stone-600 font-medium mt-1">Google Rating</div>
                <div className="text-[11px] text-stone-600 mt-0.5">Based on 63 reviews</div>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-stone-200 text-center shadow-xs">
                <div className="text-3xl font-bold font-heading text-stone-900">500+</div>
                <div className="text-xs text-stone-600 font-medium mt-1">Footwear Styles</div>
                <div className="text-[11px] text-stone-600 mt-0.5">Men, Women & Kids</div>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-stone-200 text-center shadow-xs">
                <div className="text-3xl font-bold font-heading text-emerald-700">100%</div>
                <div className="text-xs text-stone-600 font-medium mt-1">Quality Assurance</div>
                <div className="text-[11px] text-stone-600 mt-0.5">Durable Sole Guarantee</div>
              </div>

              <div className="p-5 bg-white rounded-2xl border border-stone-200 text-center shadow-xs">
                <div className="text-3xl font-bold font-heading text-amber-700">7 Days</div>
                <div className="text-xs text-stone-600 font-medium mt-1">Open Every Week</div>
                <div className="text-[11px] text-stone-600 mt-0.5">10:00 AM – 9:30 PM</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. POPULAR PICKS GALLERY */}
      <section id="home-featured-picks-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-amber-800 font-semibold text-xs uppercase tracking-wider block mb-1">
              Customer Favorites
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">
              Popular Styles in Store
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-700 max-w-md">
            *Representative styles shown. Visit our Dampier Nagar showroom for complete brand variety, exact sizes, and fittings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <div
              key={prod.id}
              id={`featured-product-${prod.id}`}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col group"
            >
              <div className="relative h-48 bg-stone-100 overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                {prod.brandTag && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-900/80 backdrop-blur-xs text-white text-[11px] font-semibold">
                    {prod.brandTag}
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-amber-800 font-semibold uppercase tracking-wider mb-1">
                    <span>{prod.categoryLabel}</span>
                    <span className="text-stone-600 font-normal">{prod.sizes}</span>
                  </div>
                  <h3 className="font-bold text-stone-900 text-base group-hover:text-amber-800 transition-colors line-clamp-1">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                    {prod.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-100 flex items-center gap-2">
                  <button
                    id={`view-details-${prod.id}`}
                    onClick={() => onSelectProduct(prod)}
                    className="flex-1 py-2 px-3 rounded-lg bg-stone-100 hover:bg-amber-50 text-stone-800 hover:text-amber-900 text-xs font-semibold transition-colors cursor-pointer text-center"
                  >
                    View Details
                  </button>

                  <a
                    id={`quick-wa-${prod.id}`}
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20New%20Rajpal%20Shoe%20Co.,%20is%20${encodeURIComponent(prod.name)}%20available?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                    title="Inquire on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            id="explore-full-catalog-btn"
            onClick={() => onNavigate('collections')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 text-white font-semibold text-sm hover:bg-stone-800 transition-colors cursor-pointer shadow-xs"
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>Explore Complete Shoe Catalog</span>
          </button>
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS SPOTLIGHT */}
      <section id="home-reviews-spotlight-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-stone-800">
              <div className="space-y-2">
                <span className="text-amber-400 font-semibold text-xs uppercase tracking-wider block">
                  Real Feedback from Mathura Residents
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                  Rated 4.7 Stars on Google Reviews
                </h2>
                <p className="text-stone-300 text-sm max-w-xl">
                  Known for wide variety, fair pricing, long-lasting durability, and helpful staff behavior.
                </p>
              </div>

              <div className="flex items-center gap-4 bg-stone-800/90 p-4 rounded-2xl border border-stone-700">
                <div className="text-4xl font-bold font-heading text-amber-400">4.7</div>
                <div>
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-xs text-stone-300 font-medium mt-1">
                    Based on 63 Google Reviews
                  </div>
                </div>
              </div>
            </div>

            {/* Review Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {spotlightReviews.map((rev) => (
                <div
                  key={rev.id}
                  id={`home-review-${rev.id}`}
                  className="bg-stone-800/80 rounded-2xl p-6 border border-stone-700/60 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-[11px] text-stone-400">{rev.date}</span>
                    </div>

                    <p className="text-stone-300 text-xs sm:text-sm leading-relaxed italic">
                      "{rev.review}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-700/50 flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-white text-sm block">
                        {rev.author}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        {rev.location}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                id="view-all-testimonials-btn"
                onClick={() => onNavigate('testimonials')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 cursor-pointer"
              >
                <span>Read all customer testimonials & leave a review</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 7. VISIT STORE CTA BANNER */}
      <section id="home-visit-banner-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-800 to-amber-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>Open Everyday 10:00 AM – 9:30 PM</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold font-heading text-white">
                Visit Us at Dampier Nagar, Mathura
              </h2>
              <p className="text-amber-100 text-sm sm:text-base max-w-2xl leading-relaxed">
                Located near Selection Readymade Family Wear. Come with your family, try the latest styles with maximum comfort, and enjoy honest pricing.
              </p>
              <p className="text-xs text-amber-200">
                Landmark: Near Selection Readymade Family Wear, Dampier Nagar, Mathura 281001
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <a
                id="visit-banner-call-btn"
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-white text-stone-900 font-bold text-sm hover:bg-stone-100 transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4 text-amber-800" />
                <span>Call {BUSINESS_INFO.formattedPhone}</span>
              </a>

              <a
                id="visit-banner-directions-btn"
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-stone-950/80 text-white font-semibold text-sm hover:bg-stone-950 transition-colors border border-white/20"
              >
                <Navigation className="w-4 h-4 text-amber-400" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
