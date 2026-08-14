export type PageId = 'home' | 'about' | 'collections' | 'testimonials' | 'contact';

export interface ProductCategory {
  id: string;
  name: string;
  tagline: string;
  image: string;
  itemCount: string;
  description: string;
  iconName: string;
}

export interface ShoeProduct {
  id: string;
  name: string;
  category: 'men' | 'women' | 'kids' | 'slippers' | 'sports' | 'formal';
  categoryLabel: string;
  image: string;
  priceRange: string;
  features: string[];
  sizes: string;
  isPopular?: boolean;
  isNewArrival?: boolean;
  description: string;
  brandTag?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  review: string;
  theme: 'variety' | 'pricing' | 'durability' | 'service' | 'experience';
  purchaseType?: string;
  verified: boolean;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  phone: string;
  formattedPhone: string;
  whatsappNumber: string;
  address: {
    line1: string;
    landmark: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  rating: number;
  reviewCount: number;
  openingHours: {
    days: string;
    hours: string;
    note: string;
  };
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
}
