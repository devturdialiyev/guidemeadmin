// In production this file is replaced by API calls to the GuideMe backend.
// Shapes here mirror those payloads so swapping in real endpoints is a drop-in change.

// ── Shared region taxonomy ──────────────────────────────────────────
export const REGION_LIST = [
  { id: 'tashkent', name: 'Tashkent' },
  { id: 'samarkand', name: 'Samarkand' },
  { id: 'xorazm', name: 'Xorazm' },
  { id: 'bukhara', name: 'Bukhara' },
  { id: 'fergana', name: 'Fergana Valley' },
];

// ── Regions (detailed) ─────────────────────────────────────────────
export const regions = [
  {
    id: 'tashkent', name: 'Tashkent', visitors: 1820, bookings: 64, trend: 8.2,
    subLocations: [
      { name: 'Amirsoy Resort', visitors: 520, bookings: 25 },
      { name: 'Magic City', visitors: 410, bookings: 14 },
      { name: 'TUIT University', visitors: 340, bookings: 8 },
      { name: 'Beshqozon', visitors: 280, bookings: 10 },
      { name: 'Chimgan Mountains', visitors: 270, bookings: 7 },
    ],
  },
  {
    id: 'samarkand', name: 'Samarkand', visitors: 1540, bookings: 51, trend: 12.5,
    subLocations: [
      { name: 'Registan Square', visitors: 490, bookings: 18 },
      { name: 'Shah-i-Zinda', visitors: 380, bookings: 12 },
      { name: 'Bibi-Khanym Mosque', visitors: 310, bookings: 9 },
      { name: 'Siab Bazaar', visitors: 220, bookings: 7 },
      { name: 'Afrasiab Museum', visitors: 140, bookings: 5 },
    ],
  },
  {
    id: 'xorazm', name: 'Xorazm', visitors: 980, bookings: 33, trend: -3.1,
    subLocations: [
      { name: 'Khiva Itchan Kala', visitors: 420, bookings: 14 },
      { name: 'Ayaz-Kala Fortress', visitors: 230, bookings: 8 },
      { name: 'Mizdakhan Necropolis', visitors: 180, bookings: 5 },
      { name: 'Toprak-Kala', visitors: 150, bookings: 6 },
    ],
  },
  {
    id: 'bukhara', name: 'Bukhara', visitors: 870, bookings: 29, trend: 5.4,
    subLocations: [
      { name: 'Ark Fortress', visitors: 280, bookings: 10 },
      { name: 'Po-i-Kalyan', visitors: 250, bookings: 8 },
      { name: 'Lyab-i Hauz', visitors: 190, bookings: 6 },
      { name: 'Chor Minor', visitors: 150, bookings: 5 },
    ],
  },
  {
    id: 'fergana', name: 'Fergana Valley', visitors: 410, bookings: 14, trend: 1.8,
    subLocations: [
      { name: 'Rishtan Ceramics', visitors: 130, bookings: 4 },
      { name: 'Margilan Silk Factory', visitors: 120, bookings: 5 },
      { name: 'Kokand Palace', visitors: 100, bookings: 3 },
      { name: 'Shakhimardan', visitors: 60, bookings: 2 },
    ],
  },
];

export const regionDemandSupply = [
  { regionId: 'tashkent', demand: 64, capacity: 75, gap: -11 },
  { regionId: 'samarkand', demand: 51, capacity: 40, gap: 11 },
  { regionId: 'xorazm', demand: 33, capacity: 30, gap: 3 },
  { regionId: 'bukhara', demand: 29, capacity: 35, gap: -6 },
  { regionId: 'fergana', demand: 14, capacity: 10, gap: 4 },
];

// ── Tour products (simple, used by Overview chart) ─────────────────
export const tourProducts = [
  { id: 'tp-1', name: 'Samarkand Heritage Tour', region: 'Samarkand', capacity: 40, booked: 36 },
  { id: 'tp-2', name: 'Toshkent City & TUIT Loop', region: 'Tashkent', capacity: 50, booked: 47 },
  { id: 'tp-3', name: 'Xorazm Ancient Cities', region: 'Xorazm', capacity: 30, booked: 11 },
  { id: 'tp-4', name: 'Amirsoy Resort Getaway', region: 'Tashkent', capacity: 25, booked: 25 },
  { id: 'tp-5', name: 'Bukhara Silk Road Walk', region: 'Bukhara', capacity: 35, booked: 18 },
];

// ── Full tour packages (for Bookings page) ─────────────────────────
let nextPackageId = 6;
export const getNextPackageId = () => `tp-${nextPackageId++}`;

export const tourPackages = [
  {
    id: 'tp-1', name: 'Samarkand Heritage Tour', region: 'Samarkand', status: 'active',
    coverPhoto: null,
    description: 'Explore the ancient Silk Road cities of Samarkand with expert local guides. Visit Registan Square, Shah-i-Zinda, and the bustling Siab Bazaar.',
    howToGetThere: 'High-speed train from Tashkent (2h) or private transfer via M39 highway.',
    duration: 8, durationUnit: 'hours',
    baseTransport: 'Public transport',
    basePrice: 120,
    vehicleModifiers: [
      { transport: 'Public transport', delta: 0 },
      { transport: 'Private car', delta: 80 },
      { transport: 'Minivan', delta: 45 },
    ],
    capacity: 40,
    placesIncluded: [
      { name: 'Registan Square', description: 'Iconic plaza with three madrasahs', cost: 15 },
      { name: 'Shah-i-Zinda', description: 'Necropolis with stunning tilework', cost: 10 },
      { name: 'Siab Bazaar', description: 'Local market for souvenirs and spices', cost: 0 },
    ],
    serviceFee: 5,
    bookedThisMonth: 36,
  },
  {
    id: 'tp-2', name: 'Toshkent City & TUIT Loop', region: 'Tashkent', status: 'active',
    coverPhoto: null,
    description: 'A modern city tour combining Tashkent landmarks, TUIT University campus, and the vibrant Magic City entertainment complex.',
    howToGetThere: 'Walking + metro; starting point is Amir Temur Square.',
    duration: 6, durationUnit: 'hours',
    baseTransport: 'Public transport',
    basePrice: 85,
    vehicleModifiers: [
      { transport: 'Public transport', delta: 0 },
      { transport: 'Private car', delta: 55 },
      { transport: 'Minivan', delta: 30 },
    ],
    capacity: 50,
    placesIncluded: [
      { name: 'TUIT University', description: 'Technical university campus tour', cost: 5 },
      { name: 'Magic City', description: 'Entertainment and shopping complex', cost: 12 },
      { name: 'Beshqozon', description: 'Traditional restaurant district', cost: 0 },
    ],
    serviceFee: 5,
    bookedThisMonth: 47,
  },
  {
    id: 'tp-3', name: 'Xorazm Ancient Cities', region: 'Xorazm', status: 'active',
    coverPhoto: null,
    description: 'Journey through the ancient fortresses of Xorazm, including the UNESCO-listed Itchan Kala in Khiva.',
    howToGetThere: 'Flight from Tashkent to Urgench (1.5h), then local taxi to Khiva.',
    duration: 10, durationUnit: 'hours',
    baseTransport: 'Private car',
    basePrice: 200,
    vehicleModifiers: [
      { transport: 'Private car', delta: 0 },
      { transport: 'Minivan', delta: 35 },
    ],
    capacity: 30,
    placesIncluded: [
      { name: 'Khiva Itchan Kala', description: 'UNESCO walled city', cost: 25 },
      { name: 'Ayaz-Kala Fortress', description: 'Ancient desert fortress', cost: 15 },
      { name: 'Mizdakhan Necropolis', description: 'Historic burial complex', cost: 10 },
    ],
    serviceFee: 8,
    bookedThisMonth: 11,
  },
  {
    id: 'tp-4', name: 'Amirsoy Resort Getaway', region: 'Tashkent', status: 'active',
    coverPhoto: null,
    description: 'A luxury mountain getaway at Amirsoy Resort with skiing in winter and hiking trails in summer.',
    howToGetThere: 'Private transfer from Tashkent city center (1h drive via M39).',
    duration: 2, durationUnit: 'days',
    baseTransport: 'Private car',
    basePrice: 250,
    vehicleModifiers: [
      { transport: 'Private car', delta: 0 },
      { transport: 'Minivan', delta: 40 },
    ],
    capacity: 25,
    placesIncluded: [
      { name: 'Amirsoy Resort', description: 'Mountain resort with cable car', cost: 30 },
      { name: 'Chimgan Mountains', description: 'Hiking trails and views', cost: 0 },
    ],
    serviceFee: 10,
    bookedThisMonth: 25,
  },
  {
    id: 'tp-5', name: 'Bukhara Silk Road Walk', region: 'Bukhara', status: 'active',
    coverPhoto: null,
    description: 'Walk the ancient Silk Road through Bukhara visiting the Ark Fortress, Po-i-Kalyan, and the charming Lyab-i Hauz plaza.',
    howToGetThere: 'High-speed train from Samarkand (1.5h) or direct flight from Tashkent.',
    duration: 7, durationUnit: 'hours',
    baseTransport: 'Walking',
    basePrice: 90,
    vehicleModifiers: [
      { transport: 'Walking', delta: 0 },
      { transport: 'Private car', delta: 50 },
      { transport: 'Minivan', delta: 30 },
    ],
    capacity: 35,
    placesIncluded: [
      { name: 'Ark Fortress', description: 'Historic royal fortress', cost: 12 },
      { name: 'Po-i-Kalyan', description: 'Religious complex with minaret', cost: 10 },
      { name: 'Lyab-i Hauz', description: 'Historic pool and plaza', cost: 0 },
      { name: 'Chor Minor', description: 'Distinctive four-tower gate', cost: 5 },
    ],
    serviceFee: 5,
    bookedThisMonth: 18,
  },
];

// ── Partner places (for Regions page) ──────────────────────────────
let nextPlaceId = 6;
export const getNextPlaceId = () => `pl-${nextPlaceId++}`;

export const partnerPlaces = [
  {
    id: 'pl-1', name: 'Amirsoy Resort 5*', region: 'Tashkent', type: 'Resort',
    description: 'Premium mountain resort with ski slopes, spa, and panoramic views of the Chimgan range.',
    pricePerNight: 180, rooms: 120,
    amenities: ['Ski slopes', 'Spa', 'Indoor pool', 'Restaurant', 'Free Wi-Fi'],
    coordinates: { lat: 41.5568, lng: 69.8772 },
    partnerContact: 'Ministry of Tourism',
    status: 'active',
  },
  {
    id: 'pl-2', name: 'Registon Palace Hotel', region: 'Samarkand', type: 'Hotel',
    description: 'Luxury hotel steps from Registan Square with rooftop terrace and traditional decor.',
    pricePerNight: 120, rooms: 85,
    amenities: ['Rooftop terrace', 'Restaurant', 'Free Wi-Fi', 'Airport shuttle'],
    coordinates: { lat: 39.6542, lng: 66.9755 },
    partnerContact: 'Samarkand Tourism Board',
    status: 'active',
  },
  {
    id: 'pl-3', name: 'Khiva Moon Hostel', region: 'Xorazm', type: 'Hotel',
    description: 'Boutique guesthouse inside Itchan Kala with authentic Khivan architecture.',
    pricePerNight: 45, rooms: 12,
    amenities: ['Traditional breakfast', 'Free Wi-Fi', 'Courtyard', 'Bicycle rental'],
    coordinates: { lat: 41.3787, lng: 60.3574 },
    partnerContact: 'Xorazm Heritage Association',
    status: 'active',
  },
  {
    id: 'pl-4', name: 'Bukhara Boutique Inn', region: 'Bukhara', type: 'Hotel',
    description: 'Charming inn near Lyab-i Hauz with a tranquil courtyard and handcrafted furnishings.',
    pricePerNight: 65, rooms: 18,
    amenities: ['Courtyard', 'Restaurant', 'Free Wi-Fi', 'Laundry service'],
    coordinates: { lat: 39.7740, lng: 64.4240 },
    partnerContact: 'Ministry of Tourism',
    status: 'active',
  },
  {
    id: 'pl-5', name: 'Rishtan Ceramic Workshop', region: 'Fergana Valley', type: 'Attraction',
    description: 'Visit master potters at work in the centuries-old ceramics center of Rishtan.',
    pricePerNight: 15, rooms: null,
    amenities: ['Workshop tours', 'Hands-on pottery', 'Gift shop'],
    coordinates: { lat: 40.3456, lng: 71.2876 },
    partnerContact: 'Fergana Crafts Union',
    status: 'pending review',
  },
];

// ── Bookings ───────────────────────────────────────────────────────
export const bookings = [
  {
    id: 'BK-10482',
    touristName: 'Liu Wei',
    country: 'China',
    tourProduct: 'Samarkand Heritage Tour',
    region: 'Samarkand',
    guests: 2,
    amount: 470,
    paymentStatus: 'paid',
    status: 'pending',
    createdAt: '2026-06-28T09:14:00Z',
  },
  {
    id: 'BK-10483',
    touristName: 'James Okafor',
    country: 'Nigeria',
    tourProduct: 'Amirsoy Resort Getaway',
    region: 'Tashkent',
    guests: 5,
    amount: 394,
    paymentStatus: 'paid',
    status: 'pending',
    createdAt: '2026-06-28T11:02:00Z',
  },
  {
    id: 'BK-10484',
    touristName: 'Sofia Marchetti',
    country: 'Italy',
    tourProduct: 'Toshkent City & TUIT Loop',
    region: 'Tashkent',
    guests: 1,
    amount: 165,
    paymentStatus: 'pending',
    status: 'pending',
    createdAt: '2026-06-28T13:40:00Z',
  },
  {
    id: 'BK-10485',
    touristName: 'David Kim',
    country: 'South Korea',
    tourProduct: 'Bukhara Silk Road Walk',
    region: 'Bukhara',
    guests: 3,
    amount: 312,
    paymentStatus: 'paid',
    status: 'approved',
    createdAt: '2026-06-27T16:21:00Z',
  },
  {
    id: 'BK-10486',
    touristName: 'Anna Kowalski',
    country: 'Poland',
    tourProduct: 'Xorazm Ancient Cities',
    region: 'Xorazm',
    guests: 2,
    amount: 220,
    paymentStatus: 'failed',
    status: 'pending',
    createdAt: '2026-06-28T08:05:00Z',
  },
  {
    id: 'BK-10487',
    touristName: 'Carlos Méndez',
    country: 'Mexico',
    tourProduct: 'Samarkand Heritage Tour',
    region: 'Samarkand',
    guests: 4,
    amount: 510,
    paymentStatus: 'paid',
    status: 'cancelled',
    createdAt: '2026-06-26T10:11:00Z',
  },
  {
    id: 'BK-10488',
    touristName: 'Aisha Al-Rashid',
    country: 'UAE',
    tourProduct: 'Amirsoy Resort Getaway',
    region: 'Tashkent',
    guests: 3,
    amount: 620,
    paymentStatus: 'paid',
    status: 'approved',
    createdAt: '2026-06-29T08:30:00Z',
  },
  {
    id: 'BK-10489',
    touristName: 'Liam O\'Brien',
    country: 'Ireland',
    tourProduct: 'Xorazm Ancient Cities',
    region: 'Xorazm',
    guests: 1,
    amount: 195,
    paymentStatus: 'paid',
    status: 'pending',
    createdAt: '2026-06-29T10:15:00Z',
  },
];

// ── Chatbot logs ───────────────────────────────────────────────────
export const chatbotLogs = [
  {
    id: 'CL-2231',
    touristCountry: 'France',
    lastMessage: 'Can you suggest a cheaper, customizable option?',
    intent: 'price_inquiry',
    category: 'Budget',
    timestamp: '2026-06-28T14:02:00Z',
  },
  {
    id: 'CL-2232',
    touristCountry: 'USA',
    lastMessage: 'What documents do I need at Amirsoy resort check-in?',
    intent: 'logistics',
    category: 'Adventure',
    timestamp: '2026-06-28T13:58:00Z',
  },
  {
    id: 'CL-2233',
    touristCountry: 'Japan',
    lastMessage: 'Is the Samarkand tour suitable for families with kids?',
    intent: 'tour_suitability',
    category: 'History',
    timestamp: '2026-06-28T12:30:00Z',
  },
  {
    id: 'CL-2234',
    touristCountry: 'Germany',
    lastMessage: 'Are there vegetarian options on the Bukhara tour?',
    intent: 'food_inquiry',
    category: 'Culinary',
    timestamp: '2026-06-28T11:45:00Z',
  },
  {
    id: 'CL-2235',
    touristCountry: 'South Korea',
    lastMessage: 'Can I book the Samarkand tour for next week?',
    intent: 'booking_request',
    category: 'History',
    timestamp: '2026-06-28T10:20:00Z',
  },
  {
    id: 'CL-2236',
    touristCountry: 'UK',
    lastMessage: 'What hiking trails are near Tashkent?',
    intent: 'activity_inquiry',
    category: 'Nature',
    timestamp: '2026-06-27T16:30:00Z',
  },
  {
    id: 'CL-2237',
    touristCountry: 'Turkey',
    lastMessage: 'Are there any cultural festivals this month?',
    intent: 'event_inquiry',
    category: 'Cultural events',
    timestamp: '2026-06-27T14:00:00Z',
  },
  {
    id: 'CL-2238',
    touristCountry: 'China',
    lastMessage: 'Do you have halal food options on tours?',
    intent: 'food_inquiry',
    category: 'Culinary',
    timestamp: '2026-06-26T09:15:00Z',
  },
];

// ── AI suggestions data ────────────────────────────────────────────
export const interestCategories = [
  { name: 'History', pct: 32, color: '#2da4f0' },
  { name: 'Nature', pct: 24, color: '#1f9d55' },
  { name: 'Culinary', pct: 18, color: '#b8790a' },
  { name: 'Adventure', pct: 14, color: '#d9332f' },
  { name: 'Cultural events', pct: 8, color: '#7c3aed' },
  { name: 'Relaxation', pct: 4, color: '#0e1a3a' },
];

export const eventInterest = [
  { name: 'Food markets', count: 28 },
  { name: 'Music festivals', count: 19 },
  { name: 'Historical reenactments', count: 15 },
  { name: 'Cultural parades', count: 12 },
  { name: 'Art exhibitions', count: 8 },
];

export const mostWantedRegions = [
  { name: 'Samarkand', pct: 32, trend: 12.5 },
  { name: 'Tashkent', pct: 28, trend: 8.2 },
  { name: 'Bukhara', pct: 18, trend: 5.4 },
  { name: 'Xorazm', pct: 14, trend: -3.1 },
  { name: 'Fergana Valley', pct: 8, trend: 1.8 },
];

export const aiRecommendations = [
  {
    id: 'rec-1',
    type: 'maximize',
    title: 'Culinary-focused short tours',
    description: '34% of chatbot sessions this month mentioned food, markets, or "try local dishes," but only 2 active packages center on culinary experiences.',
    action: 'Consider adding 1–2 half-day culinary tours in Tashkent and Samarkand.',
    evidence: 'Based on 47 conversations about food across 8 countries',
    confidence: 'high',
  },
  {
    id: 'rec-2',
    type: 'minimize',
    title: 'Long multi-day Xorazm packages',
    description: 'Xorazm packages over 5 days have a 22% cancellation rate, nearly double the average. Tourists who inquire about Xorazm in chat skew toward 1–2 day visits.',
    action: 'Consider offering a shorter, lower-cost variant of the Xorazm Ancient Cities tour.',
    evidence: 'Based on 31 booking records and 14 chat inquiries',
    confidence: 'high',
  },
  {
    id: 'rec-3',
    type: 'opportunity',
    title: 'Bundle Amirsoy + Chimgan nature add-on',
    description: 'Tourists booking Amirsoy Resort frequently ask the chatbot about nearby hiking or nature spots afterward.',
    action: 'Bundling a short nature add-on could lift average order value by 25–30%.',
    evidence: 'Based on 22 chat follow-ups after Amirsoy bookings',
    confidence: 'medium',
  },
  {
    id: 'rec-4',
    type: 'maximize',
    title: 'East Asian heritage packages',
    description: 'Tourists from China, Japan, and South Korea over-index on heritage sites vs. nature — 68% of their inquiries are about historical/cultural tours.',
    action: 'Create dedicated East Asian market packages with translated guides.',
    evidence: 'Based on 84 inquiries from East Asian tourists this month',
    confidence: 'medium',
  },
];

export const regionItineraries = {
  tashkent: {
    places: [
      { name: 'TUIT University', reason: 'Start here in the morning light when the campus is quiet and the lighting is best for photos.', whyAttractive: 'Free entry, architectural interest, 15 min walk to next stop' },
      { name: 'Beshqozon', reason: 'Walk 15 min south for lunch at the traditional restaurant district — authentic Uzbek cuisine at local prices.', whyAttractive: 'Lunch spot, cultural experience, no transport cost' },
      { name: 'Magic City', reason: 'Finish at Magic City in the evening when the entertainment complex is lit up and the fountain show begins at 7pm.', whyAttractive: 'Evening entertainment, shopping, covers nature, food and culture in one day' },
    ],
    estimatedCost: 45,
    rationale: 'These three stops share a walking route, keeping the package under $50/person while covering education (TUIT), food (Beshqozon), and entertainment (Magic City) in a single day with zero transport costs.',
  },
  samarkand: {
    places: [
      { name: 'Registan Square', reason: 'Begin at the crown jewel of Samarkand early before crowds gather — the morning light on the tilework is spectacular.', whyAttractive: 'Iconic photo spot, UNESCO site, central location' },
      { name: 'Shah-i-Zinda', reason: 'A 10-minute walk from Registan. The tilework here is even more intricate, and the narrow alleys give a peaceful contrast to the open plaza.', whyAttractive: 'Stunning necropolis, quieter mid-morning, free with combo ticket' },
      { name: 'Siab Bazaar', reason: 'Adjacent to Shah-i-Zinda exit. Perfect for souvenir shopping and tasting local bread and dried fruits.', whyAttractive: 'No entrance fee, local interaction, walking distance from previous stops' },
    ],
    estimatedCost: 35,
    rationale: 'All three UNESCO-adjacent sites are within a 15-minute walking radius. This is the most cost-efficient way to experience Samarkand\'s highlights — under $40 per person with a local guide included.',
  },
};

// ── Summary stats ──────────────────────────────────────────────────
export const summaryStats = {
  totalBookingsToday: 18,
  pendingApprovals: bookings.filter((b) => b.status === 'pending').length,
  paymentSuccessRate: 0.91,
  activeChatSessions: 7,
};
