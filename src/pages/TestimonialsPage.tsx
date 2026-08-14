import React, { useState } from 'react';
import { 
  Star, 
  CheckCircle2, 
  MessageSquare, 
  ThumbsUp, 
  Sparkles, 
  Award, 
  HeartHandshake, 
  ShieldCheck, 
  Tag, 
  Layers,
  Send,
  Check
} from 'lucide-react';
import { Testimonial } from '../types';
import { TESTIMONIALS, BUSINESS_INFO } from '../data/storeData';

export const TestimonialsPage: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useState<string>('all');
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [userRating, setUserRating] = useState<number>(5);
  const [userName, setUserName] = useState<string>('');
  const [userReview, setUserReview] = useState<string>('');
  const [submittedMessage, setSubmittedMessage] = useState<boolean>(false);
  const [reviewsList, setReviewsList] = useState<Testimonial[]>(TESTIMONIALS);

  const themeFilters = [
    { id: 'all', label: 'All Reviews (63+)' },
    { id: 'variety', label: 'Wide Variety & Styles' },
    { id: 'pricing', label: 'Fair & Genuine Pricing' },
    { id: 'durability', label: 'Durable Quality' },
    { id: 'service', label: 'Helpful Staff Behavior' },
    { id: 'experience', label: 'Family Shopping' },
  ];

  const filteredReviews = reviewsList.filter((item) => {
    if (selectedTheme === 'all') return true;
    return item.theme === selectedTheme;
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userReview.trim()) return;

    const newRev: Testimonial = {
      id: `custom-rev-${Date.now()}`,
      author: userName.trim(),
      location: 'Mathura, UP',
      rating: userRating,
      date: 'Just now',
      review: userReview.trim(),
      theme: 'experience',
      purchaseType: 'In-Store Purchase',
      verified: true
    };

    setReviewsList([newRev, ...reviewsList]);
    setSubmittedMessage(true);
    setTimeout(() => {
      setShowReviewModal(false);
      setSubmittedMessage(false);
      setUserName('');
      setUserReview('');
    }, 2000);
  };

  return (
    <div id="testimonials-page-container" className="space-y-16 pb-16">
      
      {/* 1. Header Banner */}
      <section className="bg-stone-900 text-white py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900 to-amber-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-500/30">
            Google Reviews & Feedback
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            What Mathura Says About Us
          </h1>
          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto">
            Honest feedback from our valued customers who shop with us in Dampier Nagar, Mathura.
          </p>
        </div>
      </section>

      {/* 2. Rating Scorecard & Themes Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Score Block */}
            <div className="lg:col-span-4 text-center lg:text-left space-y-3 lg:border-r lg:border-stone-200 lg:pr-8">
              <div className="flex items-baseline justify-center lg:justify-start gap-3">
                <span className="text-5xl sm:text-6xl font-extrabold font-heading text-stone-900">
                  {BUSINESS_INFO.rating}
                </span>
                <span className="text-xl text-stone-400 font-medium">/ 5.0</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start text-amber-500 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <div className="text-stone-600 text-sm font-medium">
                Based on <strong>63 Google Reviews</strong>
              </div>

              <p className="text-xs text-stone-500 leading-relaxed">
                Ranked among Mathura's most trusted shoe & footwear showrooms for quality, variety, and polite service.
              </p>

              <div className="pt-2">
                <button
                  id="open-write-review-modal-btn"
                  onClick={() => setShowReviewModal(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-semibold text-xs transition-colors shadow-2xs cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Share Your Experience</span>
                </button>
              </div>
            </div>

            {/* Right Themes & Progress Bars */}
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-sm font-bold text-stone-900 uppercase tracking-wider font-heading">
                Top Rated Customer Highlights
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                
                {/* Theme 1 */}
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
                  <div className="flex items-center justify-between font-semibold text-stone-900">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-amber-700" />
                      <span>Wide Variety of Footwear Brands</span>
                    </span>
                    <span className="text-amber-800 font-bold">98%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                    <div className="h-full bg-amber-600 rounded-full w-[98%]" />
                  </div>
                  <p className="text-[11px] text-stone-500">
                    Extensive selection in sports, formal, sandals, and kids wear.
                  </p>
                </div>

                {/* Theme 2 */}
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
                  <div className="flex items-center justify-between font-semibold text-stone-900">
                    <span className="flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-amber-700" />
                      <span>Fair & Reasonable Pricing</span>
                    </span>
                    <span className="text-amber-800 font-bold">96%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                    <div className="h-full bg-amber-600 rounded-full w-[96%]" />
                  </div>
                  <p className="text-[11px] text-stone-500">
                    Genuine rates with transparent pricing and zero hidden markups.
                  </p>
                </div>

                {/* Theme 3 */}
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
                  <div className="flex items-center justify-between font-semibold text-stone-900">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-amber-700" />
                      <span>Durable, Long-Lasting Quality</span>
                    </span>
                    <span className="text-amber-800 font-bold">97%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                    <div className="h-full bg-amber-600 rounded-full w-[97%]" />
                  </div>
                  <p className="text-[11px] text-stone-500">
                    High sole durability and resilience for daily Indian terrain.
                  </p>
                </div>

                {/* Theme 4 */}
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1.5">
                  <div className="flex items-center justify-between font-semibold text-stone-900">
                    <span className="flex items-center gap-1.5">
                      <HeartHandshake className="w-4 h-4 text-amber-700" />
                      <span>Friendly, Patient Staff Behavior</span>
                    </span>
                    <span className="text-amber-800 font-bold">99%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                    <div className="h-full bg-amber-600 rounded-full w-[99%]" />
                  </div>
                  <p className="text-[11px] text-stone-500">
                    Courteous fitting assistance for kids, ladies, and seniors.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Filter Review Themes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-stone-200">
          {themeFilters.map((filter) => {
            const isActive = selectedTheme === filter.id;
            return (
              <button
                key={filter.id}
                id={`filter-theme-${filter.id}`}
                onClick={() => setSelectedTheme(filter.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Google Review Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((item) => (
            <div
              key={item.id}
              id={`google-review-card-${item.id}`}
              className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* User Info & Google Icon */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 text-white flex items-center justify-center font-bold text-sm">
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <h2 className="font-bold text-stone-900 text-sm font-heading leading-tight">
                        {item.author}
                      </h2>
                      <span className="text-[11px] text-stone-500 block">
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Google G Logo Badge */}
                  <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-blue-600 shadow-2xs" title="Verified Google Review">
                    G
                  </div>
                </div>

                {/* Star Rating & Date */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-400">{item.date}</span>
                </div>

                {/* Review Text */}
                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed">
                  "{item.review}"
                </p>
              </div>

              {/* Bottom Purchase Badge */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                {item.purchaseType && (
                  <span className="text-[11px] text-amber-900 font-medium bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                    {item.purchaseType}
                  </span>
                )}
                {item.verified && (
                  <span className="flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Shopper</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review Submission Modal Simulator */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-stone-200">
            <h3 className="text-xl font-bold font-heading text-stone-900 mb-1">
              Leave Feedback for New Rajpal Shoe Co.
            </h3>
            <p className="text-xs text-stone-600 mb-4">
              Help your fellow Mathura residents discover genuine footwear!
            </p>

            {submittedMessage ? (
              <div className="p-6 bg-emerald-50 rounded-xl text-center space-y-2 border border-emerald-200">
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-emerald-900 text-base">Thank You for Your Feedback!</h4>
                <p className="text-xs text-emerald-700">Your review has been added to our feedback board.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Your Star Rating
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setUserRating(star)}
                        className="p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star className={`w-6 h-6 ${userRating >= star ? 'fill-amber-400' : 'text-stone-300'}`} />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-stone-700 ml-2">{userRating} / 5 Stars</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Your Review / Experience *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about the shoes you bought, fitting, durability, or staff service..."
                    value={userReview}
                    onChange={(e) => setUserReview(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-800/30"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Review</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
