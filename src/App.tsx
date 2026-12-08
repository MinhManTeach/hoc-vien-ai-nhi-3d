import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Compass, HelpCircle, Map as MapIcon, Sparkles, ArrowRight, Check, Bot, Eye, MessageCircle, ShieldCheck } from 'lucide-react';
import type { GradeConfig, GradeLevel, LessonStation, ThemeZone } from './data/curriculumTypes';
import { GRADE_1_CONFIG } from './data/grade1Curriculum';
import { GRADE_2_CONFIG } from './data/grade2Curriculum';
import { GRADE_3_CONFIG } from './data/grade3Curriculum';
import { GRADE_4_CONFIG } from './data/grade4Curriculum';
import { GRADE_5_CONFIG } from './data/grade5Curriculum';
import { AcademyCanvas } from './components/AcademyCanvas';
import { LessonModal } from './components/LessonModal';
import { ExamCertificateModal } from './components/ExamCertificateModal';
import { Minimap } from './components/Minimap';
import { playPop } from './utils/sfx';
import './App.css';
import './academy-theme.css';

const GRADE_CONFIGS: Record<GradeLevel, GradeConfig> = {
  1: GRADE_1_CONFIG,
  2: GRADE_2_CONFIG,
  3: GRADE_3_CONFIG,
  4: GRADE_4_CONFIG,
  5: GRADE_5_CONFIG
};

const ALL_GRADES: GradeLevel[] = [1, 2, 3, 4, 5];

function loadCompleted(storageKey: string): Set<string> {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : new Set();
  } catch {
    return new Set();
  }
}

export function App() {
  const [activeGrade, setActiveGrade] = useState<GradeLevel>(1);
  const gradeConfig = GRADE_CONFIGS[activeGrade];

  const [showWelcome, setShowWelcome] = useState(true);
  const welcomeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!showWelcome) return;
    const dialog = welcomeRef.current;
    dialog?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
    const keepFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !dialog) return;
      const buttons = Array.from(dialog.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', keepFocus);
    return () => document.removeEventListener('keydown', keepFocus);
  }, [showWelcome]);
  const [showGuide, setShowGuide] = useState(false);
  const [showLessonList, setShowLessonList] = useState(false);
  const [completedByGrade, setCompletedByGrade] = useState<Record<GradeLevel, Set<string>>>(() => ({
    1: loadCompleted(GRADE_1_CONFIG.storageKey),
    2: loadCompleted(GRADE_2_CONFIG.storageKey),
    3: loadCompleted(GRADE_3_CONFIG.storageKey),
    4: loadCompleted(GRADE_4_CONFIG.storageKey),
    5: loadCompleted(GRADE_5_CONFIG.storageKey)
  }));
  const [activeStation, setActiveStation] = useState<LessonStation | null>(null);
  const [showExamModal, setShowExamModal] = useState(false);

  const [playerPos, setPlayerPos] = useState({ x: 0, z: 8.5, yaw: 0 });
  const [teleportTarget, setTeleportTarget] = useState<{
    x: number;
    z: number;
    yaw: number;
    seq: number;
  } | null>(null);

  const completedIds = completedByGrade[activeGrade];

  const handleSelectGrade = (grade: GradeLevel) => {
    if (grade === activeGrade) return;
    setActiveGrade(grade);
    setActiveStation(null);
    setShowExamModal(false);
    setShowLessonList(false);
    setPlayerPos({ x: 0, z: 8.5, yaw: 0 });
    setTeleportTarget(null);
  };

  const handlePlayerMove = useCallback((x: number, z: number, yaw: number) => {
    setPlayerPos({ x, z, yaw });
  }, []);

  const handleCompleteStation = (stationId: string) => {
    setCompletedByGrade((prev) => {
      const nextSet = new Set(prev[activeGrade]);
      nextSet.add(stationId);
      try {
        localStorage.setItem(gradeConfig.storageKey, JSON.stringify([...nextSet]));
      } catch {
        // ignore storage quota errors
      }
      return { ...prev, [activeGrade]: nextSet };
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeStation) setActiveStation(null);
      else if (showExamModal) setShowExamModal(false);
      else if (showGuide) setShowGuide(false);
      else if (showLessonList) setShowLessonList(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStation, showExamModal, showGuide, showLessonList]);

  return (
    <div className="app-shell">
      <AcademyCanvas
        key={activeGrade}
        gradeConfig={gradeConfig}
        completedIds={completedIds}
        activeModalOpen={modalOpen}
        teleportTarget={teleportTarget}
        onSelectStation={(st) => setActiveStation(st)}
        onPlayerMove={handlePlayerMove}
      />

      {/* Top Navigation HUD */}
      <header className="top-hud" inert={modalOpen}>
        <div className="brand-pill">
          <span className="brand-emoji"><Bot size={24} aria-hidden="true" /></span>
          <div>
            <div className="brand-title">Học Viện AI Nhí 3D</div>
            <div className="brand-sub">{gradeConfig.label} · Bộ GD&ĐT (QĐ 2422)</div>
          </div>
          <div className="grade-switch-group" role="group" aria-label="Chọn khối lớp">
            {ALL_GRADES.map((g) => (
              <button
                key={g}
                type="button"
                className={`grade-chip-btn ${activeGrade === g ? 'active' : ''}`}
                aria-pressed={activeGrade === g}
                onClick={() => handleSelectGrade(g)}
              >
                Lớp {g}
              </button>
            ))}
          </div>
        </div>

        <nav className="zone-pills" aria-label="Chuyển nhanh khu vực">
          {gradeConfig.zones.map((zone) => (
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
            title={`Xem danh sách 12 bài học ${gradeConfig.label}`}
          >
            <MapIcon size={17} aria-hidden="true" />
            <span>
              {completedIds.size}/{gradeConfig.stations.length} Bài
            </span>
          </button>

          <button
            type="button"
            className={`exam-pill-btn ${completedIds.size >= gradeConfig.stations.length ? 'ready' : ''}`}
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
            aria-label="Hướng dẫn điều khiển"
          >
            <HelpCircle size={20} />
          </button>
        </div>
      </header>

      {/* Collapsible 12-Lesson Quick Drawer */}
      {showLessonList && !modalOpen && (
        <aside className="lesson-drawer">
          <div className="drawer-header">
            <div>
              <strong>📚 Danh sách 12 Bài {gradeConfig.label}</strong>
              <div className="drawer-progress-track" aria-hidden="true">
                <div
                  className="drawer-progress-fill"
                  style={{ width: `${(completedIds.size / gradeConfig.stations.length) * 100}%` }}
                />
              </div>
            </div>
            <button type="button" onClick={() => setShowLessonList(false)} aria-label="Đóng danh sách">
              ✕
            </button>
          </div>
          <div className="drawer-list">
            {gradeConfig.stations.map((st) => {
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
            zones={gradeConfig.zones}
            stations={gradeConfig.stations}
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
          <div className="welcome-card storybook-welcome" ref={welcomeRef} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
            <div className="welcome-intro">
              <div className="welcome-brand"><Bot size={23} aria-hidden="true" /> Học Viện AI Nhí 3D</div>
              <h1 id="welcome-title">Thế giới AI,<br />chờ em khám phá!</h1>
              <p className="welcome-lead">Một chuyến phiêu lưu nhỏ.<br />Muôn điều mới cùng Tít.</p>
              <div className="mascot-stage">
                <span className="mascot-orbit" aria-hidden="true" />
                <span className="mascot-spark spark-one" aria-hidden="true">✦</span>
                <span className="mascot-spark spark-two" aria-hidden="true">✧</span>
                <img src="assets/tit-explorer.webp" alt="Tít, bạn rô-bốt đồng hành của em" className="welcome-bibi-img" />
                <span className="mascot-hello">Xin chào! Mình là Tít.</span>
              </div>
              <div className="welcome-adventure"><span><Bot size={18} aria-hidden="true" />12 bạn rô-bốt</span><span><Award size={18} aria-hidden="true" />Giấy chứng nhận</span></div>
            </div>
            <div className="welcome-body">
              <div className="welcome-section-heading"><h2>Em đang học lớp mấy?</h2><p>Chọn lớp để bắt đầu hành trình của riêng em.</p></div>

              {/* Grade Picker */}
              <div className="welcome-grade-picker" role="group" aria-label="Chọn khối lớp">
                {ALL_GRADES.map((g) => {
                  const cfg = GRADE_CONFIGS[g];
                  const isSelected = activeGrade === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      className={`welcome-grade-card ${isSelected ? 'selected' : ''}`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        playPop();
                        handleSelectGrade(g);
                      }}
                    >
                      <span className="grade-card-title"><span className="grade-number" aria-hidden="true">{g}</span><span>{cfg.label}</span><span className="grade-check" aria-hidden="true">{isSelected && <Check size={14} />}</span></span>
                    </button>
                  );
                })}
              </div>

              <div className="selected-grade-detail" aria-live="polite"><span className="selected-grade-label">Hành trình {gradeConfig.label}</span><p>{gradeConfig.subtitle}</p></div>
              <div className="welcome-section-heading journey-heading"><h2>Ba khu vườn kiến thức</h2><p>Gặp gỡ, thử sức và học thêm điều mới mỗi ngày.</p></div>
              <div className="welcome-zones-grid">
                {gradeConfig.zones.map((z, i) => (
                  <div
                    key={z.id}
                    className="welcome-zone-item"
                    data-zone={i + 1}
                  >
                    <span className="zone-illustration" aria-hidden="true">{i === 0 ? <Eye size={23} /> : i === 1 ? <MessageCircle size={23} /> : <ShieldCheck size={23} />}</span><strong>{z.shortTitle}</strong>
                    <p>{z.description}</p>
                  </div>
                ))}
              </div>

            </div>
            <div className="welcome-footer"><span className="welcome-footer-note"><Sparkles size={16} aria-hidden="true" /> Sẵn sàng cho một điều mới?</span>
              <button
                type="button"
                className="success-kid-btn welcome-start-btn"
                onClick={() => {
                  playPop();
                  setShowWelcome(false);
                }}
              >
                <Compass size={22} aria-hidden="true" />
                <span>Bắt đầu khám phá {gradeConfig.label} ngay!</span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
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
                <strong>Chọn khối lớp:</strong> Em có thể chuyển đổi nhanh giữa <strong>Lớp 1</strong> và <strong>Lớp 2</strong> ngay trên thanh góc trái phía trên.
              </li>
              <li>
                <strong>Trên máy tính:</strong> Dùng phím <code>W A S D</code> hoặc các phím mũi tên để đi bộ; giữ chuột kéo để xoay góc nhìn; nhấp vào bất kỳ <strong>bục bài học 3D</strong> nào để mở bài.
              </li>
              <li>
                <strong>Trên điện thoại / máy tính bảng:</strong> Chạm cụm nút mũi tên góc dưới phải để đi; vuốt màn hình để nhìn xung quanh; chạm thẳng vào bục bài học để mở bài.
              </li>
              <li>
                <strong>Nghe đọc bài:</strong> Trong mỗi bài học đều có nút <strong>🔊 Nghe Tít đọc bài</strong> hỗ trợ các em nghe hiểu dễ dàng!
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
          zones={gradeConfig.zones}
          isCompleted={completedIds.has(activeStation.id)}
          onComplete={handleCompleteStation}
          onClose={() => setActiveStation(null)}
        />
      )}

      {/* Final Exam & Certificate Modal */}
      {showExamModal && (
        <ExamCertificateModal
          gradeConfig={gradeConfig}
          completedIds={completedIds}
          onJumpToStation={jumpToStation}
          onClose={() => setShowExamModal(false)}
        />
      )}
    </div>
  );
}

export default App;
