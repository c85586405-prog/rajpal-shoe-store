import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Menu, X, Star, Sparkles } from 'lucide-react';
import { PageId } from '../types';
import { BUSINESS_INFO } from '../data/storeData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Check if store is open (10:00 AM to 9:30 PM IST)
    const checkOpenStatus = () => {
      const now = new Date();
      // IST is UTC+5:30
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const istTime = new Date(utc + 3600000 * 5.5);
      const hours = istTime.getHours();
      const minutes = istTime.getMinutes();
      const timeInMinutes = hours * 60 + minutes;
      
      const openTime = 10 * 60; // 10:00 AM
      const closeTime = 21 * 60 + 30; // 9:30 PM
      setIsOpenNow(timeInMinutes >= openTime && timeInMinutes <= closeTime);
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'collections', label: 'Collections' },
    { id: 'testimonials', label: 'Reviews (4.7★)' },
    { id: 'contact', label: 'Contact & Location' },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-stone-900 text-stone-200 text-xs sm:text-sm py-2 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>4.7 / 5.0 on Google (63+ Reviews)</span>
            </span>
            <span className="hidden md:inline text-stone-500">•</span>
            <span className="flex items-center gap-1 text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="truncate">Dampier Nagar, Mathura (Near Selection Readymade)</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
              <span className="text-stone-300 text-xs">
                {isOpenNow ? 'Open Now • Closes 9:30 PM' : 'Opens Daily at 10:00 AM'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header
        id="main-sticky-header"
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-white py-4 border-b border-stone-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo / Brand Name */}
            <button
              id="header-brand-logo-btn"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center text-white shadow-sm font-bold text-lg sm:text-xl tracking-tight group-hover:scale-105 transition-transform">
                NR
              </div>
              <div>
                <span className="block text-lg sm:text-xl font-bold tracking-tight text-stone-900 font-heading leading-tight group-hover:text-amber-800 transition-colors">
                  New Rajpal Shoe Co.
                </span>
                <span className="block text-xs text-stone-700 font-medium tracking-wide">
                  Footwear & Slipper Store • Mathura
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 font-medium text-sm text-stone-700">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3.5 py-2 rounded-lg transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-amber-50 text-amber-900 font-semibold shadow-xs'
                        : 'hover:text-amber-800 hover:bg-stone-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Header Action Buttons (Click-to-call & WhatsApp) */}
            <div className="hidden sm:flex items-center gap-2.5">
              <a
                id="header-call-btn"
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-900 text-sm font-semibold transition-colors border border-stone-300 shadow-2xs"
                title="Call New Rajpal Shoe Co."
              >
                <Phone className="w-4 h-4 text-amber-700" />
                <span className="hidden md:inline">{BUSINESS_INFO.formattedPhone}</span>
                <span className="md:hidden">Call</span>
              </a>

              <a
                id="header-whatsapp-btn"
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hello%20New%20Rajpal%20Shoe%20Co.,%20I%20would%20like%20to%20inquire%20about%20footwear%20collection.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors shadow-xs"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                id="mobile-header-quick-call"
                href={`tel:${BUSINESS_INFO.phone}`}
                className="p-2 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors border border-amber-200"
                aria-label="Call Store"
              >
                <Phone className="w-5 h-5" />
              </a>

              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-stone-700 hover:text-stone-900 hover:bg-stone-100 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-navigation-drawer" className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-150">
            <div className="space-y-1 py-2">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium text-base transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-amber-50 text-amber-900 font-semibold'
                        : 'text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-amber-600" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-stone-100 grid grid-cols-2 gap-2 mt-2">
              <a
                id="drawer-call-btn"
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-stone-900 text-white font-medium text-sm text-center shadow-xs"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Store</span>
              </a>

              <a
                id="drawer-whatsapp-btn"
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hello%20New%20Rajpal%20Shoe%20Co.,%20I%20have%20an%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-emerald-600 text-white font-medium text-sm text-center shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-4 p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-600 space-y-1">
              <div className="font-semibold text-stone-800 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-700" />
                <span>Store Hours: 10:00 AM – 9:30 PM (Daily)</span>
              </div>
              <div className="text-stone-500 pl-5">
                Dampier Nagar, Mathura (Near Selection Readymade)
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
