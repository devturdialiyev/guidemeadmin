// Stylized (not survey-accurate) region shapes for the Regions choropleth.
// These are deliberately simplified, smooth landmass-like polygons rather
// than precise administrative borders — chosen after repeated attempts to
// fetch a real GeoJSON boundary file failed in this environment (blocked by
// robots.txt / unreachable / multi-MB). Positions and relative sizes are
// modeled on Uzbekistan's actual geography: Karakalpakstan large in the
// northwest with the Aral coastline notch, the Tashkent/Samarkand/Bukhara
// belt across the center, Kashkadarya/Surkhandarya to the south, and the
// Fergana Valley cluster (Andijan/Namangan/Fergana) isolated to the east.
//
// viewBox: 0 0 1000 620
//
// Each path shares an edge length with its neighbors so the map reads as
// contiguous territory rather than scattered islands.

export const regionShapes = {
  karakalpakstan: {
    label: 'Karakalpakstan',
    path: 'M40,40 L260,30 L300,120 L260,150 L230,140 L190,180 L150,170 L120,220 L80,260 L60,220 L40,180 Z',
    labelPos: [140, 130],
  },
  xorazm: {
    label: 'Xorazm',
    path: 'M260,150 L300,120 L340,150 L330,200 L290,210 L255,190 Z',
    labelPos: [295, 175],
  },
  navoiy: {
    label: 'Navoiy',
    path: 'M300,120 L470,90 L520,160 L480,230 L420,250 L380,220 L340,150 Z',
    labelPos: [420, 170],
  },
  bukhara: {
    label: 'Bukhara',
    path: 'M290,210 L330,200 L380,220 L420,250 L400,300 L350,320 L300,290 L270,250 Z',
    labelPos: [350, 260],
  },
  kashkadarya: {
    label: 'Kashkadarya',
    path: 'M350,320 L400,300 L460,310 L500,350 L480,410 L420,430 L370,400 L340,360 Z',
    labelPos: [420, 365],
  },
  surkhandarya: {
    label: 'Surkhandarya',
    path: 'M420,430 L480,410 L540,430 L560,480 L520,520 L460,510 L430,470 Z',
    labelPos: [490, 465],
  },
  samarkand: {
    label: 'Samarkand',
    path: 'M420,250 L480,230 L530,250 L560,290 L540,330 L500,350 L460,310 L400,300 Z',
    labelPos: [490, 285],
  },
  jizzakh: {
    label: 'Jizzakh',
    path: 'M480,230 L520,160 L580,150 L610,200 L580,250 L560,290 L530,250 Z',
    labelPos: [555, 215],
  },
  sirdaryo: {
    label: 'Sirdaryo',
    path: 'M580,150 L620,120 L660,150 L650,190 L610,200 Z',
    labelPos: [620, 165],
  },
  'tashkent-region': {
    label: 'Tashkent Region',
    path: 'M620,120 L660,70 L710,80 L730,140 L700,180 L660,150 Z',
    labelPos: [670, 125],
  },
  'tashkent-city': {
    label: 'Tashkent',
    path: 'M660,150 L700,180 L690,210 L650,200 L650,190 Z',
    labelPos: [672, 183],
  },
  namangan: {
    label: 'Namangan',
    path: 'M730,140 L780,130 L810,160 L790,190 L750,185 L700,180 Z',
    labelPos: [765, 160],
  },
  andijan: {
    label: 'Andijan',
    path: 'M810,160 L860,165 L880,200 L850,225 L800,210 L790,190 Z',
    labelPos: [840, 195],
  },
  fergana: {
    label: 'Fergana Valley',
    path: 'M750,185 L800,210 L790,240 L740,245 L710,215 L690,210 Z',
    labelPos: [755, 220],
  },
};

export const regionOrder = [
  'karakalpakstan',
  'xorazm',
  'navoiy',
  'bukhara',
  'kashkadarya',
  'surkhandarya',
  'samarkand',
  'jizzakh',
  'sirdaryo',
  'tashkent-region',
  'tashkent-city',
  'namangan',
  'andijan',
  'fergana',
];
