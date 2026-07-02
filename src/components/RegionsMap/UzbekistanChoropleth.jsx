import React, { useMemo, useState } from 'react';
import { regionShapes, regionOrder } from './regionShapes.js';
import { makeVisitorColorScale } from './colorScale.js';
import AttractionHoverCard from './AttractionHoverCard.jsx';

export default function UzbekistanChoropleth({ regionStats, onSelectRegion }) {
  const [hovered, setHovered] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const statsById = useMemo(
    () => Object.fromEntries(regionStats.map((r) => [r.id, r])),
    [regionStats]
  );

  const colorFor = useMemo(
    () => makeVisitorColorScale(regionStats.map((r) => r.visitors)),
    [regionStats]
  );

  const handleMouseMove = (e, id) => {
    const rect = e.currentTarget.closest('svg').getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setHovered(id);
  };

  const hoveredStats = hovered ? statsById[hovered] : null;

  return (
    <div style={styles.wrapper}>
      <div style={styles.mapArea}>
        <svg viewBox="0 0 1000 620" style={styles.svg}>
          {regionOrder.map((id) => {
            const shape = regionShapes[id];
            const stats = statsById[id];
            const fill = stats ? colorFor(stats.visitors) : '#e6e9f0';
            const isHovered = hovered === id;

            return (
              <g key={id}>
                <path
                  d={shape.path}
                  fill={fill}
                  stroke={isHovered ? 'var(--blue-500)' : '#ffffff'}
                  strokeWidth={isHovered ? 2.5 : 1.5}
                  style={styles.regionPath}
                  onMouseMove={(e) => handleMouseMove(e, id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => onSelectRegion?.(id)}
                />
                {stats?.attractions?.map((a, i) => {
                  // Place attraction icons in a small cluster near the
                  // region's label point rather than true geocoordinates,
                  // since this map is stylized rather than geo-projected.
                  const [lx, ly] = shape.labelPos;
                  const ox = (i % 2 === 0 ? -1 : 1) * 16;
                  const oy = 18 + Math.floor(i / 2) * 16;
                  return (
                    <text
                      key={a.name}
                      x={lx + ox}
                      y={ly + oy}
                      fontSize="11"
                      textAnchor="middle"
                      style={{ pointerEvents: 'none' }}
                    >
                      {a.icon}
                    </text>
                  );
                })}
                <text
                  x={shape.labelPos[0]}
                  y={shape.labelPos[1]}
                  fontSize={id === 'tashkent-city' ? 9 : 11}
                  fontWeight="700"
                  fill="#ffffff"
                  textAnchor="middle"
                  style={{ pointerEvents: 'none', textShadow: '0 1px 2px rgba(0,0,0,0.35)' }}
                >
                  {shape.label}
                </text>
              </g>
            );
          })}
        </svg>

        <AttractionHoverCard region={hoveredStats} x={mousePos.x} y={mousePos.y} />
      </div>

      <div style={styles.legend}>
        <span style={styles.legendLabel}>Fewer visitors</span>
        <div style={styles.legendGradient} />
        <span style={styles.legendLabel}>More visitors</span>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    padding: '20px 24px',
  },
  mapArea: {
    position: 'relative',
    width: '100%',
  },
  svg: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  regionPath: {
    cursor: 'pointer',
    transition: 'stroke 0.15s ease, stroke-width 0.15s ease',
  },
  legend: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
  },
  legendLabel: {
    fontSize: 11,
    color: 'var(--ink-500)',
  },
  legendGradient: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    background: 'linear-gradient(90deg, #e7f3fd, #0e1a3a)',
  },
};
