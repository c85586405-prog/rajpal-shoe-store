import { BusinessInfo, ProductCategory, ShoeProduct, Testimonial } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'New Rajpal Shoe Co.',
  tagline: 'Quality Footwear for the Whole Family in Mathura',
  phone: '09897068683',
  formattedPhone: '098970 68683',
  whatsappNumber: '919897068683',
  address: {
    line1: 'Near Selection Readymade Family Wear',
    landmark: 'Opposite Main Market Lane',
    area: 'Dampier Nagar',
    city: 'Mathura',
    state: 'Uttar Pradesh',
    pincode: '281001',
    full: 'Near Selection Readymade Family Wear, Dampier Nagar, Mathura, Uttar Pradesh 281001'
  },
  rating: 4.7,
  reviewCount: 63,
  openingHours: {
    days: 'Open Daily (Monday – Sunday)',
    hours: '10:00 AM – 9:30 PM',
    note: 'Closes at 9:30 PM everyday'
  },
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3539.814526019318!2d77.6713!3d27.4984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39737119c8f2b485%3A0x6b8f152d113e6d8a!2sDampier%20Nagar%2C%20Mathura%2C%20Uttar%20Pradesh%20281001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  googleMapsDirectionsUrl: 'https://maps.google.com/?q=New+Rajpal+Shoe+Co+Dampier+Nagar+Mathura+Uttar+Pradesh+281001'
};

export const STORE_CATEGORIES: ProductCategory[] = [
  {
    id: 'men',
    name: "Men's Footwear",
    tagline: 'Formal, Casual, Sports & Ethnic',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    itemCount: '150+ Styles',
    description: 'Explore premium leather formal shoes, breathable daily sneakers, tough boots, and ethnic juttis designed for comfort and all-day wear.',
    iconName: 'Footprints'
  },
  {
    id: 'women',
    name: "Women's Collection",
    tagline: 'Flats, Heels, Sandals & Daily Comfort',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
    itemCount: '120+ Styles',
    description: 'Trendy block heels, cushioned daily flats, comfortable ethnic sandals, and stylish slip-ons tailored for every outfit and festive occasion.',
    iconName: 'Sparkles'
  },
  {
    id: 'kids',
    name: "Kids' Footwear",
    tagline: 'School Shoes, Party Wear & Casuals',
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80',
    itemCount: '80+ Styles',
    description: 'Durable school shoes, light-up sneakers, sturdy sports trainers, and soft-sole party shoes built tough for active growing feet.',
    iconName: 'Baby'
  },
  {
    id: 'slippers',
    name: 'Slippers & Daily Sandals',
    tagline: 'Ortho-Comfort, Casual Slides & Clogs',
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=800&q=80',
    itemCount: '90+ Styles',
    description: 'High-grade cushioned slippers, doctor-recommended ortho slides, flip-flops, and all-weather waterproof sandals for superior home and outdoor relaxation.',
    iconName: 'Smile'
  },
  {
    id: 'sports',
    name: 'Sports & Active Sneakers',
    tagline: 'Running, Gym & Walking Shoes',
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
    itemCount: '100+ Styles',
    description: 'High-grip running trainers, lightweight gym sneakers, and breathable mesh shoes providing impact cushioning and foot stability.',
    iconName: 'Zap'
  },
  {
    id: 'formal',
    name: 'Formal & Party Wear',
    tagline: 'Classic Oxfords, Derbies & Loafers',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    itemCount: '70+ Styles',
    description: 'Handcrafted formal shoes in deep tans, classic blacks, and sleek slip-on loafers perfect for office meetings and wedding events.',
    iconName: 'Award'
  }
];

export const PRODUCTS_CATALOG: ShoeProduct[] = [
  {
    id: 'prod-1',
    name: 'Classic Oxford Formal Shoes',
    category: 'formal',
    categoryLabel: "Men's Formal",
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['Genuine Synthetic Leather', 'Padded Insole', 'Anti-Slip TPR Sole', 'Formal High-Shine Finish'],
    sizes: 'UK 6 to 10',
    isPopular: true,
    description: 'Timeless lace-up oxford design suited for office, weddings, and formal ceremonies with long-lasting sole stitching.',
    brandTag: 'Premium Formal'
  },
  {
    id: 'prod-2',
    name: 'Pro-Stride Lightweight Running Shoes',
    category: 'sports',
    categoryLabel: 'Sports & Active',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['High-Rebound EVA Midsole', 'Breathable Flyknit Mesh', 'Sweat-Resistant Lining', 'High Arch Support'],
    sizes: 'UK 6 to 11',
    isPopular: true,
    isNewArrival: true,
    description: 'Ultra-lightweight sports shoes engineered for jogging, morning walks, and gym sessions with superior grip.',
    brandTag: 'Top Seller'
  },
  {
    id: 'prod-3',
    name: 'Doctor Soft Extra-Cushion Ortho Slippers',
    category: 'slippers',
    categoryLabel: 'Slippers & Sandals',
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['Memory Foam Footbed', 'Acupressure Micro-Nodules', 'Water-Resistant Rubber Sole', 'Broad Comfort Strap'],
    sizes: 'UK 5 to 10',
    isPopular: true,
    description: 'Specially designed orthopedic comfort slippers offering heel pain relief and soft arch cushioning for elderly & daily wear.',
    brandTag: 'Comfort Series'
  },
  {
    id: 'prod-4',
    name: "Women's Elegant Block Heel Sandal",
    category: 'women',
    categoryLabel: "Women's Footwear",
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['2-inch Stable Block Heel', 'Cushioned Foot-bed', 'Adjustable Buckle Strap', 'Festive Gold/Tan Accents'],
    sizes: 'UK 4 to 8',
    isPopular: true,
    description: 'Graceful block-heel sandals that balance festive elegance with comfortable wear during weddings, parties, and festive gatherings.',
    brandTag: 'Party Collection'
  },
  {
    id: 'prod-5',
    name: "Kids' Tough-Trek School & Sports Shoes",
    category: 'kids',
    categoryLabel: "Kids' Collection",
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['Double Velcro Strap', 'Reinforced Toe Cap', 'Non-Marking White Sole', 'Lightweight Shock Absorption'],
    sizes: 'Kids UK 9 to Junior 3',
    isPopular: true,
    description: 'Rugged, scuff-resistant school and play shoes that withstand energetic playground activity while keeping feet cozy.',
    brandTag: 'School Essential'
  },
  {
    id: 'prod-6',
    name: "Men's Tan Italian-Cut Slip-On Loafers",
    category: 'men',
    categoryLabel: "Men's Casual & Smart",
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['Flexible Driving Sole', 'Breathable Inner Cushion', 'Stylish Metal Horsebit', 'Easy Slip-On Design'],
    sizes: 'UK 6 to 10',
    isNewArrival: true,
    description: 'Smart casual loafers pairing seamlessly with jeans, chinos, and kurtas. A favorite for casual get-togethers.',
    brandTag: 'Trending'
  },
  {
    id: 'prod-7',
    name: "Women's Daily Comfort Walking Slip-Ons",
    category: 'women',
    categoryLabel: "Women's Footwear",
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['Stretch-Fit Knit Fabric', 'Padded Heel Collar', 'Featherlight Sole', 'Washable Material'],
    sizes: 'UK 4 to 8',
    isNewArrival: true,
    description: 'Effortless slip-on walking shoes for women, offering instant comfort for market errands, daily walking, and teaching duties.',
    brandTag: 'Daily Essential'
  },
  {
    id: 'prod-8',
    name: 'All-Terrain Waterproof Daily Floaters',
    category: 'slippers',
    categoryLabel: 'Slippers & Sandals',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['Triple Adjustable Straps', 'Heavy-Duty Rubber Lug Sole', 'Quick-Dry Nylon Webbing', 'Waterproof Construction'],
    sizes: 'UK 6 to 10',
    description: 'Sturdy all-weather sandals ideal for Mathura monsoon, rough roads, and daily commuting with reliable durability.',
    brandTag: 'All-Weather'
  },
  {
    id: 'prod-9',
    name: 'Dynamic Air-Cushion Street Trainers',
    category: 'sports',
    categoryLabel: 'Sports & Active',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    priceRange: 'Fair In-Store Pricing',
    features: ['Visible Air Cushion Unit', 'Modern Chunky Sole Profile', 'Reflective Night Strips', 'Reinforced Heel Counter'],
    sizes: 'UK 6 to 11',
    isNewArrival: true,
    description: 'Bold, street-style trainers matching youth fashion trends while providing cloud-like bounce throughout the day.',
    brandTag: 'Youth Favorite'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Sharma',
    location: 'Dampier Nagar, Mathura',
    rating: 5,
    date: '2 weeks ago',
    review: 'Best shoe shop in Dampier Nagar! I bought running shoes and formal loafers for my office. The shopkeeper showed multiple branded options patiently and the prices are much more genuine compared to malls in Mathura. Excellent collection and very polite behavior.',
    theme: 'variety',
    purchaseType: "Men's Sports & Formal Shoes",
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Pooja Agarwal',
    location: 'Krishna Nagar, Mathura',
    rating: 5,
    date: '1 month ago',
    review: 'We have been buying footwear for our whole family from New Rajpal Shoe Co. for years. The quality is truly durable — the kids school shoes lasted the entire academic session without tear! Very fair and fixed pricing with zero compromise on comfort.',
    theme: 'durability',
    purchaseType: 'Family Footwear & School Shoes',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Vikram Singh Rawat',
    location: 'Mathura Cantt',
    rating: 5,
    date: '3 weeks ago',
    review: 'Visited specifically for doctor-cushioned orthopedic slippers for my mother. The staff is exceptionally helpful and suggested the exact soft-sole model suited for knee pain. She is very happy with the comfort. Highly recommend this store for genuine quality footwear.',
    theme: 'service',
    purchaseType: 'Ortho Comfort Slippers',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Amitabh Verma',
    location: 'Vrindavan Road, Mathura',
    rating: 5,
    date: '2 months ago',
    review: 'They keep the latest fashionable trends in sneakers and festive wear. What I appreciate most is their honest dealing — they don’t push expensive items unnecessarily and tell you honestly about the sole durability. Great shopping experience every time.',
    theme: 'pricing',
    purchaseType: 'Trendy Sneakers & Daily Sandals',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Sneha Chaturvedi',
    location: 'Dampier Nagar, Mathura',
    rating: 5,
    date: '1 month ago',
    review: 'Found beautiful festive heels and everyday flats in one stop. Right near Selection Readymade, very convenient location. Staff makes you try as many pairs as you want with a smile. 5 stars for customer service!',
    theme: 'experience',
    purchaseType: "Women's Heels & Flats",
    verified: true
  },
  {
    id: 'rev-6',
    author: 'Gaurav Khandelwal',
    location: 'Govind Nagar, Mathura',
    rating: 4,
    date: '3 months ago',
    review: 'Huge variety of branded footwear and slippers under one roof. Reasonable rates and very durable products. One of the oldest trustworthy footwear shops in Mathura market.',
    theme: 'variety',
    purchaseType: 'Casual Shoes & Slippers',
    verified: true
  }
];

export const STORE_HIGHLIGHTS = [
  {
    id: 'variety',
    title: 'Extensive Footwear Range',
    description: 'Over 500+ curated styles across Men, Women, Kids, Sports, Formals, and Daily Slippers from trusted Indian & global brands.',
    iconName: 'Layers'
  },
  {
    id: 'pricing',
    title: 'Fair & Transparent Pricing',
    description: 'Honest rates with genuine value-for-money pricing. No inflated price tags or deceptive gimmicks.',
    iconName: 'Tag'
  },
  {
    id: 'durability',
    title: 'Durable, Long-Lasting Quality',
    description: 'Every shoe is selected for solid stitching, anti-slip soles, and resilient materials built to endure Indian terrains.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'service',
    title: 'Helpful & Friendly Staff',
    description: 'Warm, patient assistance to help you and your family find the ideal fit, size, and comfort level with a smile.',
    iconName: 'HeartHandshake'
  }
];

export const STORE_FAQS = [
  {
    question: 'Where is New Rajpal Shoe Co. located in Mathura?',
    answer: 'We are located Near Selection Readymade Family Wear in Dampier Nagar, Mathura, Uttar Pradesh 281001. We are easily accessible from all major areas of Mathura.'
  },
  {
    question: 'What are the store opening hours?',
    answer: 'We are open all 7 days a week from 10:00 AM to 9:30 PM.'
  },
  {
    question: 'Do you offer shoes for all age groups?',
    answer: 'Yes! We carry complete footwear collections for Men, Women, Boys, Girls, Toddlers, and Senior citizens, including school shoes, party heels, sneakers, and orthopedic soft slippers.'
  },
  {
    question: 'Can I check size and style availability over phone or WhatsApp before visiting?',
    answer: 'Absolutely! You can call us at 098970 68683 or message us on WhatsApp with the style or size you are looking for, and our staff will gladly assist you.'
  },
  {
    question: 'What payment methods do you accept at the store?',
    answer: 'We accept Cash, all major UPI apps (Google Pay, PhonePe, Paytm, BHIM), and Debit/Credit cards for your convenience.'
  },
  {
    question: 'Do you stock school shoes and white sports PT shoes?',
    answer: 'Yes, we stock durable black leather/action-style school shoes and white canvas/sports shoes throughout the year in all standard child and teenage sizes.'
  }
];
