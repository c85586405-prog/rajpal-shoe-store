import React from 'react';
import { 
  Award, 
  HeartHandshake, 
  ShieldCheck, 
  Tag, 
  Layers, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  CheckCircle, 
  Users, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO, STORE_HIGHLIGHTS } from '../data/storeData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div id="about-page-container" className="space-y-16 sm:space-y-20 pb-16">
      
      {/* 1. Header Banner */}
      <section className="bg-stone-900 text-white py-14 sm:py-18 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-500/30">
            About New Rajpal Shoe Co.
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Mathura’s Trusted Destination for Quality Footwear
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Committed to comfort, durability, and fair dealing for every family member in Dampier Nagar, Mathura.
          </p>
        </div>
      </section>

      {/* 2. Our Story & Legacy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <span className="text-amber-800 font-bold text-xs uppercase tracking-wider block">
              Our Journey & Roots
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900 leading-tight">
              A Legacy of Honesty, Comfort, and Family Footwear Care
            </h2>
            
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              Founded with the goal of providing genuine quality footwear to the people of Mathura, <strong>New Rajpal Shoe Co.</strong> has grown into a highly trusted shopping landmark in Dampier Nagar. Conveniently located near Selection Readymade Family Wear, we take immense pride in being the go-to store for generations of local families.
            </p>

            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              In an era where footwear is often overpriced or lacks durability, we remain committed to classic merchant values: <em>honest advice, fair and fixed prices, patient fitting service, and durable materials</em> that endure the daily demands of school, office, market walks, and festive ceremonies.
            </p>

            <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/80 text-xs sm:text-sm text-stone-800 space-y-2">
              <div className="font-semibold text-amber-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-700" />
                <span>Our Core Philosophy:</span>
              </div>
              <p className="text-stone-700">
                "We don't just sell shoes; we ensure every customer walks out with the right fit, proper foot posture, and lasting comfort."
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-stone-100">
              <img
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80"
                alt="New Rajpal Shoe Co Store Experience"
                className="w-full h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-600 text-white font-bold">
                    4.7★
                  </div>
                  <div>
                    <div className="font-bold text-sm">63+ Verified Google Reviews</div>
                    <div className="text-xs text-stone-300">Highest rated footwear store in Dampier Nagar</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. The 4 Pillars: What Makes Us Different */}
      <section className="bg-stone-100/70 py-16 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-800 font-bold text-xs uppercase tracking-wider block mb-1">
              Why Choose New Rajpal Shoe Co.
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">
              What Sets Our Store Apart in Mathura
            </h2>
            <p className="text-stone-600 text-sm mt-2">
              Every detail of our retail experience is designed around customer satisfaction, longevity, and genuine care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Pillar 1 */}
            <div className="p-7 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-stone-900">
                1. Unmatched Variety Across All Brands & Styles
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                We maintain an extensive catalog of over 500+ designs ranging from sports sneakers, breathable walking shoes, classic leather formals, stylish ethnic sandals, to kids school & party shoes. Whatever your requirement or budget, you will find multiple options under one roof.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-7 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
                <Tag className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-stone-900">
                2. Fair, Honest & Reasonable Pricing
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Unlike commercial shopping malls with inflated margins, our pricing is straightforward, transparent, and pocket-friendly. We ensure you receive authentic quality without paying extra brand premiums.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-7 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-stone-900">
                3. Durable Quality Tested for Indian Conditions
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Footwear needs to last through daily road conditions, rough playgrounds, and monsoon weather. We hand-select footwear manufactured with reinforced sole bonding, heavy-duty stitching, and slip-resistant grip.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-7 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-stone-900">
                4. Friendly, Helpful & Patient Staff
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Finding the right size for active children or extra-soft orthopedic slippers for parents requires time and patience. Our courteous staff listens attentively and helps you try multiple pairs until you are 100% satisfied.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Complete Family Footwear Department Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-amber-400 font-semibold text-xs uppercase tracking-wider block">
                Everything Under One Roof
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Complete Footwear Solutions for the Entire Family
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed">
                No need to hop from shop to shop. From a toddler’s first steps to senior citizen orthopedic comfort, we have tailored collections for all ages.
              </p>
              
              <div className="pt-2">
                <button
                  id="about-explore-collections-btn"
                  onClick={() => onNavigate('collections')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Explore Shoe Collections</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700 space-y-1.5">
                <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  <span>Men's Footwear</span>
                </div>
                <p className="text-stone-300 text-xs">
                  Formal Oxfords, Derbies, Slip-on Loafers, Casual Canvas, Running Trainers & Ethnic Juttis.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700 space-y-1.5">
                <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  <span>Women's Collection</span>
                </div>
                <p className="text-stone-300 text-xs">
                  Block Heels, Daily Flats, Festive Kolhapuris, Walking Slip-ons, and Cushioned Mules.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700 space-y-1.5">
                <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  <span>Kids & School Shoes</span>
                </div>
                <p className="text-stone-300 text-xs">
                  All-year black uniform shoes, white sports shoes, toddler booties & light-up sneakers.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-stone-800/80 border border-stone-700 space-y-1.5">
                <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  <span>Ortho Slippers & Sandals</span>
                </div>
                <p className="text-stone-300 text-xs">
                  Doctor soft memory-foam slides, acupressure footwear, waterproof monsoon floaters & flip-flops.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Visit Us Callout */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">
          Visit New Rajpal Shoe Co. in Dampier Nagar
        </h2>
        <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
          Near Selection Readymade Family Wear, Dampier Nagar, Mathura, Uttar Pradesh 281001. Open daily 10:00 AM – 9:30 PM.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            id="about-call-store-btn"
            href={`tel:${BUSINESS_INFO.phone}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 text-white font-semibold text-sm hover:bg-stone-800 transition-colors"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>Call {BUSINESS_INFO.formattedPhone}</span>
          </a>

          <a
            id="about-whatsapp-btn"
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20New%20Rajpal%20Shoe%20Co.,%20I%20would%20like%20to%20know%20more%20about%20your%20shoe%20collections.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-500 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>

          <button
            id="about-contact-page-btn"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-50 text-amber-900 font-semibold text-sm hover:bg-amber-100 transition-colors border border-amber-200 cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-amber-700" />
            <span>View Map & Directions</span>
          </button>
        </div>
      </section>

    </div>
  );
};
