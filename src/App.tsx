import { useCallback, useState } from 'react';
import { Award, Compass, HelpCircle, Map as MapIcon, Sparkles } from 'lucide-react';
import {
  LESSON_STATIONS,
  type LessonStation,
  THEME_ZONES,
  type ThemeZone
} from './data/grade1Curriculum';
import { AcademyCanvas } from './components/AcademyCanvas';
import { LessonModal } from './components/LessonModal';
import { ExamCertificateModal } from './components/ExamCertificateModal';
import { Minimap } from './components/Minimap';
import './App.css';

const STORAGE_KEY = 'hoc_vien_ai_lop1_completed_v1';

function loadCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : new Set();
  } catch {
    return new Set();
  }
}

export function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showGuide, setShowGuide] = useState(false);
  const [showLessonList, setShowLessonList] = useState(false);
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompleted());
  const [activeStation, setActiveStation] = useState<LessonStation | null>(null);
  const [showExamModal, setShowExamModal] = useState(false);

  const [playerPos, setPlayerPos] = useState({ x: 0, z: 8.5, yaw: 0 });
  const [teleportTarget, setTeleportTarget] = useState<{
    x: number;
    z: number;
    yaw: number;
    seq: number;
  } | null>(null);

  const handlePlayerMove = useCallback((x: number, z: number, yaw: number) => {
    setPlayerPos({ x, z, yaw });
  }, []);

  const handleCompleteStation = (stationId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      next.add(stationId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const teleportToZone = (zone: ThemeZone) => {
    let x = zone.center[0];
    let z = zone.center[2] + 7;
    let yaw = 0;
    if (zone.id === 'theme1') {
      x = -8;
      z = -6;
      yaw = Math.PI / 2;
    } else if (zone.id === 'theme2') {
      x = 0;
      z = -18;
      yaw = 0;
    } else if (zone.id === 'theme3') {
      x = 8;
      z = -6;
      yaw = -Math.PI / 2;
    }
    setTeleportTarget((prev) => ({ x, z, yaw, seq: (prev?.seq ?? 0) + 1 }));
  };

  const jumpToStation = (st: LessonStation) => {
    const dx = st.position[0] > 0 ? -3.2 : 3.2;
    const dz = 3.2;
    const tx = st.position[0] + dx * 0.4;
    const tz = st.position[2] + dz;
    const yaw = Math.atan2(tx - st.position[0], tz - st.position[2]);
    setTeleportTarget((prev) => ({ x: tx, z: tz, yaw, seq: (prev?.seq ?? 0) + 1 }));
    setActiveStation(st);
  };

  const modalOpen = showWelcome || showGuide || Boolean(activeStation) || showExamModal;

  return (
    <div className="app-shell">
      <AcademyCanvas
        completedIds={completedIds}
        activeModalOpen={modalOpen}
        teleportTarget={teleportTarget}
        onSelectStation={(st) => setActiveStation(st)}
        onPlayerMove={handlePlayerMove}
      />

      {/* Top Navigation HUD */}
      <header className="top-hud">
        <div className="brand-pill">
          <span className="brand-emoji">🤖</span>
          <div>
            <div className="brand-title">HỌC VIỆN AI NHÍ 3D</div>
            <div className="brand-sub">Lớp 1 · Bộ GD&ĐT (QĐ 2422)</div>
          </div>
        </div>

        <nav className="zone-pills" aria-label="Chuyển nhanh khu vực">
          {THEME_ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              className="zone-pill-btn"
              style={{ borderColor: zone.colorHex, color: zone.colorHex }}
              onClick={() => teleportToZone(zone)}
            >
              <Compass size={15} />
              <span>{zone.shortTitle}</span>
            </button>
          ))}
        </nav>

        <div className="hud-actions">
          <button
            type="button"
            className="progress-pill-btn"
            onClick={() => setShowLessonList((v) => !v)}
            title="Xem danh sách 12 bài học"
          >
            <MapIcon size={17} />
            <span>
              ⭐ {completedIds.size}/{LESSON_STATIONS.length} Bài
            </span>
          </button>

          <button
            type="button"
            className={`exam-pill-btn ${completedIds.size >= LESSON_STATIONS.length ? 'ready' : ''}`}
            onClick={() => setShowExamModal(true)}
          >
            <Award size={18} />
            <span>Thi & Chứng nhận</span>
          </button>

          <button
            type="button"
            className="help-circle-btn"
            onClick={() => setShowGuide(true)}
            title="Hướng dẫn điều khiển"
          >
            <HelpCircle size={20} />
          </button>
        </div>
      </header>

      {/* Collapsible 12-Lesson Quick Drawer */}
      {showLessonList && !modalOpen && (
        <aside className="lesson-drawer">
          <div className="drawer-header">
            <strong>📚 Danh sách 12 Bài Lớp 1</strong>
            <button type="button" onClick={() => setShowLessonList(false)}>
              ✕
            </button>
          </div>
          <div className="drawer-list">
            {LESSON_STATIONS.map((st) => {
              const done = completedIds.has(st.id);
              return (
                <button
                  key={st.id}
                  type="button"
                  className={`drawer-item ${done ? 'done' : ''}`}
                  onClick={() => {
                    setShowLessonList(false);
                    jumpToStation(st);
                  }}
                >
                  <span>{st.emoji}</span>
                  <span className="drawer-item-title">
                    Bài {st.lessonNumber}: {st.shortTitle}
                  </span>
                  <span className="drawer-status">{done ? '✓' : '→'}</span>
                </button>
              );
            })}
          </div>
        </aside>
      )}

      {/* Bottom-left Minimap */}
      {!modalOpen && (
        <div className="hud-bottom-left">
          <Minimap
            playerX={playerPos.x}
            playerZ={playerPos.z}
            playerYaw={playerPos.yaw}
            completedIds={completedIds}
          />
          <div className="controls-mini-hint">
            Kéo màn hình để xoay • Chạm đất để đi • Chạm bục để học
          </div>
        </div>
      )}

      {/* Welcome Screen */}
      {showWelcome && (
        <div className="modal-backdrop">
          <div className="welcome-card">
            <img
              src="/assets/welcome-banner.jpg"
              alt="Trụ sở Ban Chỉ huy Quân sự xã Thạnh An"
              className="welcome-banner-img"
            />
            <div className="welcome-badge">CHƯƠNG TRÌNH GIÁO DỤC AI · LỚP 1</div>
            <h1>Chào mừng đến với Học Viện AI Nhí 3D!</h1>
            <p className="welcome-lead">
              Cùng người bạn <strong>Tít</strong> đi dạo quanh khu học viện 3D rực rỡ sắc màu, khám phá <strong>12 bài học Trí tuệ Nhân tạo</strong> siêu vui và nhận <strong>Giấy Chứng Nhận Học Sinh Tiên Phong AI</strong>!
            </p>

            <div className="welcome-zones-grid">
              {THEME_ZONES.map((z) => (
                <div
                  key={z.id}
                  className="welcome-zone-item"
                  style={{ borderTop: `4px solid ${z.colorHex}` }}
                >
                  <strong style={{ color: z.colorHex }}>{z.shortTitle}</strong>
                  <p>{z.description}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="success-kid-btn welcome-start-btn"
              onClick={() => setShowWelcome(false)}
            >
              <Sparkles size={22} />
              <span>Bắt đầu khám phá Lớp 1 ngay!</span>
            </button>
          </div>
        </div>
      )}

      {/* Guide Modal */}
      {showGuide && (
        <div className="modal-backdrop">
          <div className="welcome-card guide-card">
            <h2>🎮 Hướng dẫn điều khiển dễ dàng</h2>
            <ul className="guide-list">
              <li>
                <strong>Trên máy tính:</strong> Dùng phím <code>W A S D</code> hoặc các phím mũi tên để đi bộ; giữ chuột kéo để xoay góc nhìn; nhấp vào bất kỳ <strong>bục bài học 3D</strong> nào để mở bài.
              </li>
              <li>
                <strong>Trên điện thoại / máy tính bảng:</strong> Chạm cụm nút mũi tên góc dưới phải để đi; vuốt màn hình để nhìn xung quanh; chạm thẳng vào bục bài học để mở bài.
              </li>
              <li>
                <strong>Nghe đọc bài:</strong> Trong mỗi bài học đều có nút <strong>🔊 Nghe BiBi đọc bài</strong> hỗ trợ các em Lớp 1!
              </li>
              <li>
                <strong>Hoàn thành 12/12 bài:</strong> Bấm nút <strong>🏆 Thi & Chứng nhận</strong> ở góc trên để làm 10 câu đố vui và tải Giấy Chứng Nhận PNG!
              </li>
            </ul>
            <button
              type="button"
              className="primary-kid-btn"
              onClick={() => setShowGuide(false)}
            >
              Đã hiểu, tiếp tục chơi!
            </button>
          </div>
        </div>
      )}

      {/* Interactive Lesson Modal */}
      {activeStation && (
        <LessonModal
          station={activeStation}
          isCompleted={completedIds.has(activeStation.id)}
          onComplete={handleCompleteStation}
          onClose={() => setActiveStation(null)}
        />
      )}

      {/* Final Exam & Certificate Modal */}
      {showExamModal && (
        <ExamCertificateModal
          completedIds={completedIds}
          onJumpToStation={jumpToStation}
          onClose={() => setShowExamModal(false)}
        />
      )}
    </div>
  );
}

export default App;
