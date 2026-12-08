import { useId } from 'react';
import { Compass, Navigation2 } from 'lucide-react';
import type { LessonStation, ThemeZone } from '../data/curriculumTypes';

interface MinimapProps {
  zones: ThemeZone[];
  stations: LessonStation[];
  playerX: number;
  playerZ: number;
  playerYaw: number;
  completedIds: Set<string>;
}

export function Minimap({ zones, stations, playerX, playerZ, playerYaw, completedIds }: MinimapProps) {
  const id = useId();
  // Giữ đúng tỉ lệ tọa độ thực của khuôn viên, hướng Bắc là trục -Z.
  const mapX = (x: number) => 12 + ((x + 32) / 64) * 176;
  const mapY = (z: number) => 10 + ((z + 40) / 56) * 148;
  const px = Math.max(12,Math.min(188,mapX(playerX)));
  const py = Math.max(10,Math.min(158,mapY(playerZ)));
  const yaw = -playerYaw*180/Math.PI;
  const titleId = `${id}-title`;
  return (
    <div className="minimap-box">
      <div className="minimap-heading"><Compass size={14} aria-hidden="true" /><span>Bản đồ học viện</span><span className="map-north" aria-hidden="true">B</span></div>
      <svg className="campus-map" viewBox="0 0 200 172" role="img" aria-labelledby={titleId}>
        <title id={titleId}>Bản đồ 3 khu, {stations.length} bài học, đã học {completedIds.size} bài. Mũi tên xanh là vị trí và hướng nhìn của em.</title>
        <defs>
          <pattern id={`${id}-grass`} width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r=".8" fill="#b6cdb6" /></pattern>
        </defs>
        <rect x="2" y="2" width="196" height="166" rx="24" fill="#eaf1e3" />
        <rect x="2" y="2" width="196" height="166" rx="24" fill={`url(#${id}-grass)`} />
        <path d="M18 153V25Q18 12 31 12H169Q182 12 182 25V153" fill="none" stroke="#b4c7ac" strokeWidth="1.5" strokeDasharray="3 3" />
        {/* Ba khu vườn có màu và số nhận diện riêng. */}
        {zones.map((zone,i) => (
          <g key={zone.id} data-zone={zone.id}>
            <rect x={mapX(zone.center[0])-34} y={mapY(zone.center[2])-29} width="68" height="58" rx="23" fill={zone.accentHex} fillOpacity=".22" stroke={zone.colorHex} strokeOpacity=".3" />
            <circle cx={mapX(zone.center[0])} cy={mapY(zone.center[2])-23} r="8" fill="white" />
            <text x={mapX(zone.center[0])} y={mapY(zone.center[2])-20} fill={zone.colorHex} textAnchor="middle" fontSize="9" fontWeight="800">{i+1}</text>
          </g>
        ))}
        <path d={`M${mapX(0)} ${mapY(13)} L${mapX(0)} ${mapY(-26)} M${mapX(-16)} ${mapY(-14)} Q${mapX(0)} ${mapY(1)} ${mapX(16)} ${mapY(-14)}`} fill="none" stroke="#fffdf5" strokeWidth="8" strokeLinecap="round" />
        <circle cx={mapX(0)} cy={mapY(3.5)} r="15" fill="#fffdf5" stroke="#dfdbbd" />
        {/* Mỗi điểm ứng với vị trí bài học thật. */}
        {stations.map(station => {
          const done=completedIds.has(station.id);
          const color=zones.find(z=>z.id===station.themeId)?.colorHex ?? '#1173b9';
          return <g key={station.id} data-station-id={station.id} data-completed={done}>
            <title>Bài {station.lessonNumber}: {station.shortTitle}{done ? ' — Đã học' : ''}</title>
            <circle cx={mapX(station.position[0])} cy={mapY(station.position[2])} r="5.7" fill={done ? '#247f64' : '#fff'} stroke={done ? '#247f64' : color} strokeWidth="1.5" />
            <text x={mapX(station.position[0])} y={mapY(station.position[2])+2.2} textAnchor="middle" fill={done ? '#fff' : '#34536a'} fontSize="6.5" fontWeight="800">{done ? '✓' : station.lessonNumber}</text>
          </g>;
        })}
        <g className="map-player" transform={`translate(${px},${py}) rotate(${yaw})`}>
          <path d="M0 0L-10 -20Q0 -27 10 -20Z" fill="#1173b9" fillOpacity=".12" />
          <circle r="7" fill="#fff" />
          <path d="M0 -6L4.7 4L0 2.5L-4.7 4Z" fill="#1173b9" />
        </g>
      </svg>
      <div className="minimap-caption"><span><Navigation2 size={10} aria-hidden="true" /> Vị trí của em</span><span>{completedIds.size}/{stations.length} bài</span></div>
    </div>
  );
}
