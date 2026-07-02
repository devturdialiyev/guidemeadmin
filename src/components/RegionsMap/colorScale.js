// Maps a visitor count to a blue fill on the brand scale (light -> navy),
// using a simple linear interpolation against the dataset's min/max.

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex([r, g, b]) {
  return (
    '#' +
    [r, g, b]
      .map((c) => Math.round(Math.max(0, Math.min(255, c))).toString(16).padStart(2, '0'))
      .join('')
  );
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Light blue -> brand navy, matching --blue-100 / --navy-950 tokens
const SCALE_LIGHT = hexToRgb('#e7f3fd');
const SCALE_DARK = hexToRgb('#0e1a3a');

export function makeVisitorColorScale(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  return (value) => {
    const t = (value - min) / span;
    const rgb = SCALE_LIGHT.map((c, i) => lerp(c, SCALE_DARK[i], t));
    return rgbToHex(rgb);
  };
}
