import React from 'react';
import type { LessonStation, ThemeZone } from '../data/curriculumTypes';

interface MinimapProps {
  zones: ThemeZone[];
  stations: LessonStation[];
  playerX: number;
  playerZ: number;
  playerYaw: number;
  completedIds: Set<string>;
}

export const Minimap: React.FC<MinimapProps> = ({
  zones,
  stations,
  playerX,
  playerZ,
  playerYaw,
  completedIds
}) => {
  // Map world bounds X:[-32, 32], Z:[-40, 16] into 148x130 SVG
  const toSvgX = (x: number) => ((x + 32) / 64) * 148;
  const toSvgY = (z: number) => ((z + 40) / 56) * 130;

  const px = Math.max(8, Math.min(140, toSvgX(playerX)));
  const py = Math.max(8, Math.min(122, toSvgY(playerZ)));
  const deg = (-playerYaw * 180) / Math.PI;

  return (
    <div className="minimap-box" title="Bản đồ Học Viện AI Nhí">
      <svg width="148" height="130" viewBox="0 0 148 130">
        <rect x="0" y="0" width="148" height="130" rx="12" fill="#f0fdf4" stroke="#cbd5e1" strokeWidth="2" />

        {/* 3 Zone circles */}
        {zones.map((z) => (
          <circle
            key={z.id}
            cx={toSvgX(z.center[0])}
            cy={toSvgY(z.center[2])}
            r="24"
            fill={z.accentHex}
            fillOpacity="0.22"
            stroke={z.colorHex}
            strokeWidth="1.5"
          />
        ))}

        {/* 12 Station dots */}
        {stations.map((st) => {
          const done = completedIds.has(st.id);
          return (
            <circle
              key={st.id}
              cx={toSvgX(st.position[0])}
              cy={toSvgY(st.position[2])}
              r={done ? 4 : 3.5}
              fill={done ? '#16a34a' : '#f59e0b'}
              stroke="#ffffff"
              strokeWidth="1"
            />
          );
        })}

        {/* Player directional arrow */}
        <g transform={`translate(${px}, ${py}) rotate(${deg})`}>
          <polygon points="0,-7 5,5 0,2 -5,5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
};
