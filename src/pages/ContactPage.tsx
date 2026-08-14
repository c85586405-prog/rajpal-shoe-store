import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Send, 
  Navigation, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  CreditCard,
  Building,
  Sparkles,
  Info
} from 'lucide-react';
import { BUSINESS_INFO, STORE_FAQS } from '../data/storeData';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    categoryInterest: "Men's Footwear",
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [isOpenNow, setIsOpenNow] = useState<boolean>(true);

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 800);
  };

  const handleSendToWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello New Rajpal Shoe Co.,\nName: ${formData.name || 'Shopper'}\nPhone: ${formData.phone || 'N/A'}\nInterested in: ${formData.categoryInterest}\nMessage: ${formData.message || 'I would like to inquire about shoe collections in Mathura.'}`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div id="contact-page-container" className="space-y-16 pb-16">
      
      {/* 1. Header Banner */}
      <section className="bg-stone-900 text-white py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-500/30">
            Store Location & Inquiry
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Visit Us in Dampier Nagar, Mathura
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto">
            Get directions, call our showroom directly, or send us a message on WhatsApp for instant footwear guidance.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Cards & Information Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Details, Hours & Map */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone Card */}
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center border border-amber-200">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-stone-900 font-heading">
                    Call Store Directly
                  </h2>
                  <p className="text-xs text-stone-500 mb-2">
                    For stock check, size guidance & directions:
                  </p>
                  <a
                    id="contact-phone-link"
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="text-base font-bold text-amber-800 hover:text-amber-900 block"
                  >
                    {BUSINESS_INFO.formattedPhone}
                  </a>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-stone-900 font-heading">
                    Chat on WhatsApp
                  </h2>
                  <p className="text-xs text-stone-500 mb-2">
                    Send shoe photos & check instant availability:
                  </p>
                  <a
                    id="contact-whatsapp-link"
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20New%20Rajpal%20Shoe%20Co.,%20I%20have%20an%20inquiry%20regarding%20footwear.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    <span>+91 {BUSINESS_INFO.formattedPhone}</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Address & Hours Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">
                    Showroom Address
                  </span>
                  <h2 className="text-lg font-bold text-stone-900 font-heading">
                    New Rajpal Shoe Co.
                  </h2>
                  <p className="text-stone-700 text-sm leading-relaxed">
                    {BUSINESS_INFO.address.full}
                  </p>
                  <p className="text-xs text-stone-500">
                    <strong>Landmark:</strong> Near Selection Readymade Family Wear, Dampier Nagar, Mathura (Opposite Main Market Lane).
                  </p>
                </div>

                <a
                  id="contact-get-directions-btn"
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 p-3 rounded-xl bg-amber-800 text-white hover:bg-amber-900 transition-colors shadow-2xs"
                  title="Open Navigation in Google Maps"
                >
                  <Navigation className="w-5 h-5" />
                </a>
              </div>

              {/* Hours Table */}
              <div className="pt-4 border-t border-stone-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-700" />
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-700">
                      Store Hours & Schedule
                    </span>
                  </div>
                  
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                    isOpenNow ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-600 animate-pulse' : 'bg-rose-600'}`} />
                    <span>{isOpenNow ? 'Open Today' : 'Opens 10:00 AM'}</span>
                  </span>
                </div>

                <div className="bg-stone-50 rounded-xl p-3 border border-stone-200 text-xs space-y-2">
                  <div className="flex items-center justify-between py-1 border-b border-stone-200/60 font-medium">
                    <span className="text-stone-700">Monday – Sunday (All 7 Days)</span>
                    <span className="text-stone-900 font-bold">10:00 AM – 9:30 PM</span>
                  </div>
                  <div className="text-stone-500 text-[11px] pt-1">
                    * Open throughout the festive season and public holidays for convenient family shopping.
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps */}
            <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-xs bg-stone-100">
              <div className="p-3 bg-stone-900 text-white flex items-center justify-between text-xs px-4">
                <span className="font-semibold flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Dampier Nagar, Mathura (281001)</span>
                </span>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 font-medium underline"
                >
                  View Large Map
                </a>
              </div>
              <div className="h-72 w-full">
                <iframe
                  title="New Rajpal Shoe Co Store Location Dampier Nagar Mathura"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Inquiry / Contact Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
              
              <div>
                <span className="text-amber-800 font-bold text-xs uppercase tracking-wider block mb-1">
                  Have a Question?
                </span>
                <h2 className="text-2xl font-bold font-heading text-stone-900">
                  Send Store Inquiry
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Fill in your details and our team will get back to you, or send directly via WhatsApp.
                </p>
              </div>

              {submitSuccess ? (
                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-emerald-950 text-lg">Inquiry Received!</h3>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Thank you, {formData.name}. Our staff will assist you with footwear sizing and availability shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setFormData({ name: '', phone: '', categoryInterest: "Men's Footwear", message: '' });
                    }}
                    className="px-4 py-2 bg-emerald-700 text-white text-xs font-semibold rounded-xl hover:bg-emerald-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      id="contact-form-name"
                      type="text"
                      required
                      placeholder="e.g. Anand Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800/30 text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="contact-form-phone"
                      type="tel"
                      required
                      placeholder="e.g. 098970 68683 / 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800/30 text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Footwear Category Interest
                    </label>
                    <select
                      id="contact-form-category"
                      value={formData.categoryInterest}
                      onChange={(e) => setFormData({ ...formData, categoryInterest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800/30 text-stone-900 cursor-pointer"
                    >
                      <option value="Men's Footwear">Men's Formal & Casual Shoes</option>
                      <option value="Women's Collection">Women's Flats, Heels & Sandals</option>
                      <option value="Kids' Collection">Kids & School Uniform Shoes</option>
                      <option value="Slippers & Sandals">Ortho & Daily Slippers</option>
                      <option value="Sports Shoes">Sports & Running Sneakers</option>
                      <option value="General Inquiry">General Store Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Message / Requirement
                    </label>
                    <textarea
                      id="contact-form-message"
                      rows={3}
                      placeholder="e.g. Looking for black formal leather shoes size UK 8 or ortho slippers..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-stone-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800/30 text-stone-900"
                    />
                  </div>

                  <div className="space-y-2 pt-2">
                    <button
                      id="submit-contact-form-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-4 h-4 text-amber-400" />
                      <span>{isSubmitting ? 'Sending...' : 'Submit Inquiry'}</span>
                    </button>

                    <button
                      id="direct-whatsapp-send-btn"
                      type="button"
                      onClick={handleSendToWhatsApp}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Direct via WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-500 space-y-1">
                <span className="font-semibold text-stone-700 block">Immediate Assistance?</span>
                <p>
                  Call us at <a href={`tel:${BUSINESS_INFO.phone}`} className="font-bold text-amber-900 underline">{BUSINESS_INFO.formattedPhone}</a> during store hours (10:00 AM – 9:30 PM).
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. Frequently Asked Questions Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 space-y-2">
          <span className="text-amber-800 font-bold text-xs uppercase tracking-wider block">
            Common Inquiries
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-stone-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Quick answers about shopping at New Rajpal Shoe Co. in Dampier Nagar, Mathura.
          </p>
        </div>

        <div className="space-y-3">
          {STORE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs transition-all"
              >
                <button
                  id={`faq-toggle-${idx}`}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50 transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base text-stone-900 font-heading">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-amber-800 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-stone-100 bg-stone-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
