import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, Star, Heart, Navigation } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO } from '../data/storeData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="store-main-footer" className="bg-stone-900 text-stone-300 pt-14 pb-24 md:pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-stone-800">
          
          {/* Column 1: Store Intro & Google Rating */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-700 flex items-center justify-center text-white font-bold text-lg">
                NR
              </div>
              <div>
                <span className="text-xl font-bold text-white font-heading tracking-tight block">
                  New Rajpal Shoe Co.
                </span>
                <span className="text-xs text-amber-400 font-medium">
                  Trusted Footwear in Mathura
                </span>
              </div>
            </div>

            <p className="text-sm text-stone-400 leading-relaxed">
              Your neighborhood family footwear showroom in Dampier Nagar, Mathura. Offering quality branded shoes, stylish sandals, kids school wear, and extra-comfort slippers at honest, fair prices.
            </p>

            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-3 p-3 bg-stone-800/80 rounded-xl border border-stone-700/60">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 font-bold text-lg">
                4.7★
              </div>
              <div>
                <div className="flex items-center text-amber-400 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs text-stone-300 font-medium mt-0.5">
                  63 Google Reviews • Highly Rated
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-white mb-4 font-heading tracking-wide uppercase text-xs text-stone-400">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  id="footer-link-home"
                  onClick={() => handleNav('home')}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  id="footer-link-about"
                  onClick={() => handleNav('about')}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  About Our Store
                </button>
              </li>
              <li>
                <button
                  id="footer-link-collections"
                  onClick={() => handleNav('collections')}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  Shoe Collections & Categories
                </button>
              </li>
              <li>
                <button
                  id="footer-link-testimonials"
                  onClick={() => handleNav('testimonials')}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  Customer Reviews (4.7★)
                </button>
              </li>
              <li>
                <button
                  id="footer-link-contact"
                  onClick={() => handleNav('contact')}
                  className="hover:text-amber-400 transition-colors text-left cursor-pointer"
                >
                  Contact & Google Map
                </button>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-stone-800 text-xs text-stone-400 space-y-1">
              <span className="block font-medium text-stone-300">Footwear Categories:</span>
              <p className="text-stone-500">
                Men's Formal • Women's Heels • Kids School Shoes • Ortho Slippers • Sports Trainers
              </p>
            </div>
          </div>

          {/* Column 3: Store Hours & Service Promise */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-white mb-4 font-heading tracking-wide uppercase text-xs text-stone-400">
              Business Hours
            </h3>

            <div className="bg-stone-800/60 p-4 rounded-xl border border-stone-700/60 space-y-2 text-sm">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Monday – Sunday</span>
                  <span className="text-amber-300 font-medium text-xs">10:00 AM – 9:30 PM</span>
                </div>
              </div>
              <p className="text-xs text-stone-400 pt-1 border-t border-stone-700/50">
                Open all 7 days a week including Sundays & festivals for family shopping.
              </p>
            </div>

            <div className="space-y-1 text-xs text-stone-400">
              <span className="font-medium text-stone-300">Payment Methods Accepted:</span>
              <p className="text-stone-400">
                Cash • Google Pay • PhonePe • Paytm • UPI • Debit / Credit Cards
              </p>
            </div>
          </div>

          {/* Column 4: Contact & Directions */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-white mb-4 font-heading tracking-wide uppercase text-xs text-stone-400">
              Store Address & Contact
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5 text-stone-300">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  {BUSINESS_INFO.address.full}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a
                  id="footer-call-link"
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="hover:text-amber-400 transition-colors font-medium text-stone-200"
                >
                  {BUSINESS_INFO.formattedPhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  id="footer-whatsapp-link"
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20New%20Rajpal%20Shoe%20Co.,%20I%20have%20an%20inquiry.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors font-medium text-stone-200"
                >
                  WhatsApp: +91 {BUSINESS_INFO.formattedPhone}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                id="footer-get-directions-btn"
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Local SEO keywords */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} New Rajpal Shoe Co., Dampier Nagar, Mathura. All rights reserved.</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Serving Mathura, Vrindavan, & nearby UP regions with genuine footwear</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
