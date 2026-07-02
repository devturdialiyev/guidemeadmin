// Canonical region + attraction dataset for the Regions choropleth map.
// `coords` are [lon, lat] in WGS84 — used to project attraction markers
// onto the map once real region GeoJSON is loaded (see uzbekistanGeo.js).
// Visitor numbers extend the existing 5-region mock data (mockData.js)
// to all 14 administrative units so the map has full coverage.

export const regionStats = [
  {
    id: 'tashkent-city',
    name: 'Tashkent',
    geoMatch: ['Toshkent shahri', 'Tashkent city', 'Tashkent'],
    visitors: 1820,
    bookings: 64,
    trend: 8.2,
    attractions: [
      { name: 'TV Tower', coords: [69.2787, 41.3111], icon: '📡' },
      { name: 'Chorsu Bazaar', coords: [69.2342, 41.3261], icon: '🧺' },
    ],
  },
  {
    id: 'samarkand',
    name: 'Samarkand',
    geoMatch: ['Samarqand', 'Samarkand'],
    visitors: 1540,
    bookings: 51,
    trend: 12.5,
    attractions: [
      { name: 'Registan Square', coords: [66.9750, 39.6542], icon: '🕌' },
      { name: 'Imam Bukhariy Mosque', coords: [66.8908, 39.5764], icon: '🕋' },
    ],
  },
  {
    id: 'xorazm',
    name: 'Xorazm',
    geoMatch: ['Khorezm', 'Xorazm'],
    visitors: 980,
    bookings: 33,
    trend: -3.1,
    attractions: [
      { name: 'Itchan Kala', coords: [60.3639, 41.3786], icon: '🏰' },
    ],
  },
  {
    id: 'bukhara',
    name: 'Bukhara',
    geoMatch: ['Bukhoro', 'Bukhara'],
    visitors: 870,
    bookings: 29,
    trend: 5.4,
    attractions: [
      { name: 'Po-i-Kalyan', coords: [64.4157, 39.7747], icon: '🕌' },
      { name: 'Ark Fortress', coords: [64.4119, 39.7766], icon: '🏯' },
    ],
  },
  {
    id: 'fergana',
    name: 'Fergana Valley',
    geoMatch: ['Fergana', 'Farg\'ona', 'Ferghana'],
    visitors: 410,
    bookings: 14,
    trend: 1.8,
    attractions: [
      { name: 'Margilan Silk', coords: [71.7245, 40.4716], icon: '🧵' },
      { name: 'Rishtan Ceramics', coords: [71.2767, 40.3589], icon: '🏺' },
    ],
  },
  {
    id: 'andijan',
    name: 'Andijan',
    geoMatch: ['Andijon', 'Andijan'],
    visitors: 260,
    bookings: 7,
    trend: 4.0,
    attractions: [
      { name: 'Babur Memorial Complex', coords: [72.3442, 40.7833], icon: '👑' },
      { name: 'Jami Madrasa', coords: [72.3439, 40.7822], icon: '📖' },
    ],
  },
  {
    id: 'namangan',
    name: 'Namangan',
    geoMatch: ['Namangan'],
    visitors: 210,
    bookings: 5,
    trend: 2.2,
    attractions: [
      { name: 'Babur Amusement Park', coords: [71.6726, 41.0058], icon: '🎡' },
    ],
  },
  {
    id: 'navoiy',
    name: 'Navoiy',
    geoMatch: ['Navoiy', 'Navoi'],
    visitors: 180,
    bookings: 4,
    trend: 6.7,
    attractions: [
      { name: 'Sarmyshsai Petroglyphs', coords: [65.6167, 40.4167], icon: '🪨' },
      { name: 'Rabat-i-Malik Caravanserai', coords: [65.6333, 40.0500], icon: '🐫' },
    ],
  },
  {
    id: 'kashkadarya',
    name: 'Kashkadarya',
    geoMatch: ['Qashqadaryo', 'Kashkadarya'],
    visitors: 340,
    bookings: 11,
    trend: 9.1,
    attractions: [
      { name: 'Ak-Saray Palace', coords: [66.8333, 39.0500], icon: '🏛️' },
      { name: "Timur's Cave, Shahrisabz", coords: [66.8347, 39.0531], icon: '⛰️' },
    ],
  },
  {
    id: 'surkhandarya',
    name: 'Surkhandarya',
    geoMatch: ['Surxondaryo', 'Surkhandarya'],
    visitors: 150,
    bookings: 3,
    trend: -1.5,
    attractions: [
      { name: 'Termez Archaeological Museum', coords: [67.2783, 37.2242], icon: '🏺' },
      { name: 'Sultan-Saadat Complex', coords: [67.2706, 37.2189], icon: '🕌' },
    ],
  },
  {
    id: 'jizzakh',
    name: 'Jizzakh',
    geoMatch: ['Jizzax', 'Jizzakh'],
    visitors: 120,
    bookings: 2,
    trend: 3.3,
    attractions: [
      { name: 'Zaamin Mountains', coords: [68.4167, 39.9500], icon: '🏔️' },
    ],
  },
  {
    id: 'sirdaryo',
    name: 'Sirdaryo',
    geoMatch: ['Sirdaryo', 'Syrdarya'],
    visitors: 95,
    bookings: 2,
    trend: 1.0,
    attractions: [
      { name: 'Syr Darya Riverside', coords: [68.7806, 40.4897], icon: '🛶' },
    ],
  },
  {
    id: 'karakalpakstan',
    name: 'Karakalpakstan',
    geoMatch: ['Qoraqalpogʻiston', 'Karakalpakstan', 'Республика Каракалпакстан'],
    visitors: 140,
    bookings: 3,
    trend: 7.5,
    attractions: [
      { name: 'Savitsky Museum, Nukus', coords: [59.6103, 42.4600], icon: '🖼️' },
      { name: 'Aral Sea Ship Graveyard', coords: [58.5833, 43.7167], icon: '⚓' },
    ],
  },
  {
    id: 'tashkent-region',
    name: 'Tashkent Region',
    geoMatch: ['Toshkent viloyati', 'Tashkent Region'],
    visitors: 300,
    bookings: 9,
    trend: 10.2,
    attractions: [
      { name: 'Chimgan Mountains', coords: [70.0500, 41.5333], icon: '⛷️' },
      { name: 'Charvak Reservoir', coords: [70.0833, 41.6333], icon: '🏞️' },
    ],
  },
];

// Convenience lookup by id
export const regionStatsById = Object.fromEntries(regionStats.map((r) => [r.id, r]));

// Sub-location detail tables for the drill-down view (extends what already
// exists for Tashkent in mockData.js to a couple more regions as examples;
// extend this object as real data comes in for the rest).
export const subLocations = {
  tashkent: [
    { location: 'Amirsoy Resort', visitors: 520, bookings: 25, conversion: 5 },
    { location: 'Magic City', visitors: 410, bookings: 14, conversion: 3 },
    { location: 'TUIT University', visitors: 340, bookings: 8, conversion: 2 },
    { location: 'Beshqozon', visitors: 280, bookings: 10, conversion: 4 },
    { location: 'Chimgan Mountains', visitors: 270, bookings: 7, conversion: 3 },
  ],
  samarkand: [
    { location: 'Registan Square', visitors: 690, bookings: 28, conversion: 4 },
    { location: 'Shah-i-Zinda', visitors: 410, bookings: 14, conversion: 3 },
    { location: 'Gur-e-Amir', visitors: 280, bookings: 6, conversion: 2 },
    { location: 'Imam Bukhariy Mosque', visitors: 160, bookings: 3, conversion: 2 },
  ],
};
