import React from 'react';
import { X, CheckCircle, Phone, MessageCircle, MapPin, Tag, ShieldCheck } from 'lucide-react';
import { ShoeProduct } from '../types';
import { BUSINESS_INFO } from '../data/storeData';

interface ProductModalProps {
  product: ShoeProduct | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello New Rajpal Shoe Co., I am interested in "${product.name}" (${product.categoryLabel}, Size: ${product.sizes}). Is this in stock?`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        id="product-detail-modal"
        className="relative bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          id="close-product-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-stone-700 hover:text-stone-950 hover:bg-white shadow-md transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative h-64 md:h-full min-h-[260px] bg-stone-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.brandTag && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-800 text-white text-xs font-semibold uppercase tracking-wider shadow-sm">
                {product.brandTag}
              </span>
            )}
          </div>

          {/* Product Info */}
          <div className="p-6 md:p-7 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs text-amber-800 font-semibold mb-1">
                <span>{product.categoryLabel}</span>
                <span className="text-stone-500 font-normal">Sizes: {product.sizes}</span>
              </div>

              <h2 className="text-xl font-bold text-stone-900 font-heading leading-tight mb-2">
                {product.name}
              </h2>

              <p className="text-stone-600 text-sm leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Key Features */}
              <div className="space-y-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block">
                  Key Specifications:
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-stone-700">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* In-store note */}
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Tag className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block">Visit store for exact sizing & trial:</span>
                  <span className="text-amber-800">
                    We offer multiple branded colorways & personalized foot sizing in-store.
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <a
                id="modal-whatsapp-inquire-btn"
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire Availability on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  id="modal-call-store-btn"
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call {BUSINESS_INFO.formattedPhone}</span>
                </a>

                <a
                  id="modal-directions-btn"
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-medium text-xs transition-colors border border-stone-300"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-700" />
                  <span>Get Store Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
