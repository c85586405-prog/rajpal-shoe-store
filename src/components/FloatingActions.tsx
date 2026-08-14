import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Navigation, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/storeData';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Bottom Quick Action Bar for Mobile View */}
      <div
        id="mobile-floating-action-bar"
        className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-stone-200 p-2.5 px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden"
      >
        <div className="grid grid-cols-3 gap-2">
          {/* Call Button */}
          <a
            id="mobile-float-call-btn"
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-stone-900 text-white font-semibold text-xs text-center shadow-xs active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>Call Now</span>
          </a>

          {/* WhatsApp Button */}
          <a
            id="mobile-float-whatsapp-btn"
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hello%20New%20Rajpal%20Shoe%20Co.,%20I%20saw%20your%20website%20and%20want%20to%20inquire%20about%20shoes.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-600 text-white font-semibold text-xs text-center shadow-xs active:scale-95 transition-transform"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          {/* Directions Button */}
          <a
            id="mobile-float-directions-btn"
            href={BUSINESS_INFO.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-amber-700 text-white font-semibold text-xs text-center shadow-xs active:scale-95 transition-transform"
          >
            <Navigation className="w-4 h-4" />
            <span>Directions</span>
          </a>
        </div>
      </div>

      {/* Floating Buttons on Desktop (Bottom Right) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-3">
        {showScrollTop && (
          <button
            id="desktop-scroll-top-btn"
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white text-stone-700 hover:text-amber-800 shadow-md border border-stone-200 hover:bg-stone-50 transition-all hover:scale-105"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* WhatsApp Desktop Floating Pill */}
        <a
          id="desktop-floating-whatsapp-btn"
          href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hello%20New%20Rajpal%20Shoe%20Co.,%20I%20have%20an%20inquiry%20regarding%20footwear.`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          title="Chat with us on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
          <span>Chat on WhatsApp</span>
        </a>

        {/* Call Now Desktop Floating Pill */}
        <a
          id="desktop-floating-call-btn"
          href={`tel:${BUSINESS_INFO.phone}`}
          className="group flex items-center gap-2.5 py-3 px-4 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 border border-stone-700"
          title="Call 098970 68683"
        >
          <Phone className="w-5 h-5 text-amber-400" />
          <span>{BUSINESS_INFO.formattedPhone}</span>
        </a>
      </div>
    </>
  );
};
