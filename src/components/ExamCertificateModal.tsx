import React, { useEffect, useRef, useState } from 'react';
import { Award, Download, RotateCcw, Share2, Volume2, X } from 'lucide-react';
import type { GradeConfig, LessonStation } from '../data/curriculumTypes';
import { speakVietnamese, stopSpeaking } from '../utils/tts';

interface ExamCertificateModalProps {
  gradeConfig: GradeConfig;
  completedIds: Set<string>;
  onJumpToStation: (station: LessonStation) => void;
  onClose: () => void;
}

export const ExamCertificateModal: React.FC<ExamCertificateModalProps> = ({
  gradeConfig,
  completedIds,
  onJumpToStation,
  onClose
}) => {
  const allDone = completedIds.size >= gradeConfig.stations.length;
  const examQuestions = gradeConfig.examQuestions;

  const [step, setStep] = useState<'form' | 'quiz' | 'result'>('form');
  const [studentName, setStudentName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [classSchool, setClassSchool] = useState(`${gradeConfig.label} - Trường Tiểu học `);
  const [formError, setFormError] = useState('');

  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [certDataUrl, setCertDataUrl] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const currentQ = examQuestions[qIndex];

  const correctCount = examQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const passed = correctCount >= 8;

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setFormError('Em hãy nhập Họ và tên nhé!');
      return;
    }
    setFormError('');
    setQIndex(0);
    setAnswers({});
    setStep('quiz');
  };

  const handleAnswer = (optIdx: number) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const generateCertificate = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1130;
    canvasRef.current = canvas;
    const ctx = canvas.getContext('2d')!;

    // Warm cream background
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer double border (sky blue & warm gold)
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 18;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 6;
    ctx.strokeRect(62, 62, canvas.width - 124, canvas.height - 124);

    // Corner star accents
    ctx.fillStyle = '#f59e0b';
    ctx.font = '46px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', 100, 114);
    ctx.fillText('★', canvas.width - 100, 114);
    ctx.fillText('★', 100, canvas.height - 84);
    ctx.fillText('★', canvas.width - 100, canvas.height - 84);

    // Top Header
    ctx.fillStyle = '#0284c7';
    ctx.font = '800 32px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(`HỌC VIỆN AI NHÍ 3D · CHƯƠNG TRÌNH ${gradeConfig.label.toUpperCase()}`, canvas.width / 2, 165);

    ctx.fillStyle = '#64748b';
    ctx.font = '600 24px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText('Theo Khung Giáo dục AI Tiểu học (QĐ 2422/QĐ-BGDĐT)', canvas.width / 2, 210);

    // Main Certificate Title
    ctx.fillStyle = '#b45309';
    ctx.font = '900 66px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText('GIẤY CHỨNG NHẬN', canvas.width / 2, 315);

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 38px "Be Vietnam Pro", "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(gradeConfig.certTitle, canvas.width / 2, 375);

    // Divider line
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(420, 415);
    ctx.lineTo(canvas.width - 420, 415);
    ctx.stroke();

    // Recipient label
    ctx.fillStyle = '#475569';
    ctx.font = '600 28px "Segoe UI", system-ui, sans-serif';
    ctx.fillText('Trân trọng trao tặng em:', canvas.width / 2, 480);

    // Student Name
    ctx.fillStyle = '#0284c7';
    ctx.font = '900 68px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(studentName.trim().toUpperCase(), canvas.width / 2, 570, 1280);

    // DOB & Class
    const detailsParts: string[] = [];
    if (birthDate.trim()) detailsParts.push(`Ngày sinh: ${birthDate.trim()}`);
    if (classSchool.trim()) detailsParts.push(classSchool.trim());

    ctx.fillStyle = '#334155';
    ctx.font = '700 28px "Segoe UI", system-ui, sans-serif';
    if (detailsParts.length > 0) {
      ctx.fillText(detailsParts.join('   •   '), canvas.width / 2, 635, 1300);
    }

    // Achievement statement
    ctx.fillStyle = '#1e293b';
    ctx.font = '600 30px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      gradeConfig.certSubtitle,
      canvas.width / 2,
      720
    );
    ctx.fillText(
      `và hoàn thành bài thi tổng kết đạt ${correctCount}/10 điểm!`,
      canvas.width / 2,
      768
    );

    // Badge Ribbon
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(canvas.width / 2, 910, 82, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = '#d97706';
    ctx.font = '900 44px "Segoe UI", sans-serif';
    ctx.fillText('🤖', canvas.width / 2, 904);
    ctx.font = '800 20px "Segoe UI", sans-serif';
    ctx.fillText('AI NHÍ 2026', canvas.width / 2, 948);

    // Footer Date
    const now = new Date();
    const dateStr = `Ngày ${now.getDate()} tháng ${now.getMonth() + 1} năm ${now.getFullYear()}`;
    ctx.fillStyle = '#64748b';
    ctx.font = '600 24px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(dateStr, canvas.width - 130, 995);

    ctx.textAlign = 'left';
    ctx.fillText('Bạn đồng hành: Rô-bốt Tít', 130, 995);

    setCertDataUrl(canvas.toDataURL('image/png'));
  };

  const handleFinishQuiz = () => {
    stopSpeaking();
    setStep('result');
    if (correctCount >= 8) {
      setTimeout(() => generateCertificate(), 50);
    }
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Chung-nhan-AI-Lop${gradeConfig.grade}-${studentName.trim().replace(/\s+/g, '-') || 'HocSinh'}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }, 'image/png');
  };

  const handleSharePng = () => {
    const canvas = canvasRef.current;
    if (!canvas || !navigator.share) return;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], `chung-nhan-ai-lop${gradeConfig.grade}.png`, { type: 'image/png' });
      try {
        await navigator.share({
          title: `Giấy Chứng Nhận ${gradeConfig.label}`,
          text: `${studentName} đã hoàn thành Học Viện AI Nhí 3D ${gradeConfig.label}!`,
          files: [file]
        });
      } catch {
        // User cancelled share
      }
    }, 'image/png');
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="kid-modal cert-modal">
        <div className="kid-modal-header" style={{ background: '#f59e0b' }}>
          <div>
            <span className="kid-badge">TỐT NGHIỆP {gradeConfig.label.toUpperCase()}</span>
            <h2>🏆 Thử Thách & Giấy Chứng Nhận AI Nhí</h2>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={22} />
          </button>
        </div>

        <div className="kid-modal-body">
          {!allDone ? (
            <div className="gate-box">
              <div className="gate-emoji">🗺️</div>
              <h3>Em đã học được {completedIds.size}/12 bài rồi!</h3>
              <p>
                Hãy hoàn thành đủ <strong>12 trạm bài học</strong> trong Học Viện 3D để mở khóa Bài thi tốt nghiệp và nhận Giấy Chứng Nhận nhé!
              </p>
              <div className="remaining-chips">
                {gradeConfig.stations.filter((st) => !completedIds.has(st.id)).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className="jump-chip"
                    onClick={() => {
                      onJumpToStation(st);
                      onClose();
                    }}
                  >
                    {st.emoji} Bài {st.lessonNumber}: {st.shortTitle} →
                  </button>
                ))}
              </div>
            </div>
          ) : step === 'form' ? (
            <form className="student-form" onSubmit={handleStartQuiz}>
              <div className="form-intro">
                <span>🎓</span>
                <p>
                  Tuyệt vời! Em đã hoàn thành cả <strong>12/12 bài học AI {gradeConfig.label}</strong>! Hãy điền thông tin để ghi lên Giấy Chứng Nhận rồi làm bài thi 10 câu cùng Tít nhé!
                </p>
              </div>

              <label className="form-field">
                <span>Họ và tên học sinh *</span>
                <input
                  type="text"
                  placeholder="Ví dụ: Nguyễn Minh An"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Ngày sinh (không bắt buộc)</span>
                <input
                  type="text"
                  placeholder="Ví dụ: 15/05/2020"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                />
              </label>

              <label className="form-field">
                <span>Lớp / Trường</span>
                <input
                  type="text"
                  placeholder="Ví dụ: Lớp 1A - Trường Tiểu học Thạnh An"
                  value={classSchool}
                  onChange={(e) => setClassSchool(e.target.value)}
                />
              </label>

              {formError && <p className="form-error">{formError}</p>}

              <div className="modal-footer-actions">
                <button type="submit" className="success-kid-btn">
                  <Award size={22} />
                  <span>Bắt đầu Thi Tốt Nghiệp (10 câu)</span>
                </button>
              </div>
            </form>
          ) : step === 'quiz' ? (
            <div className="quiz-pane">
              <div className="quiz-progress">
                <span>
                  Câu {qIndex + 1} / {examQuestions.length}
                </span>
                <button
                  type="button"
                  className="tts-mini-btn"
                  onClick={() => speakVietnamese(currentQ.question)}
                  title="Nghe đọc câu hỏi"
                >
                  <Volume2 size={18} />
                </button>
              </div>

              <h3 className="quiz-question">
                {currentQ.emoji} {currentQ.question}
              </h3>

              <div className="choice-game">
                {currentQ.options.map((opt, idx) => {
                  const picked = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`choice-card ${picked ? 'selected-neutral' : ''}`}
                      onClick={() => handleAnswer(idx)}
                    >
                      <span className="choice-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="choice-text">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="quiz-nav">
                <button
                  type="button"
                  className="secondary-kid-btn"
                  disabled={qIndex === 0}
                  onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                >
                  ← Câu trước
                </button>

                {qIndex < examQuestions.length - 1 ? (
                  <button
                    type="button"
                    className="primary-kid-btn"
                    disabled={answers[currentQ.id] === undefined}
                    onClick={() => setQIndex((i) => i + 1)}
                  >
                    Câu tiếp theo →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="success-kid-btn"
                    disabled={Object.keys(answers).length < examQuestions.length}
                    onClick={handleFinishQuiz}
                  >
                    Nộp bài & Xem kết quả 🏆
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="result-pane">
              {passed ? (
                <>
                  <div className="pass-banner">
                    🎉 Chúc mừng <strong>{studentName}</strong> đạt <strong>{correctCount}/10 điểm</strong>!
                  </div>
                  {certDataUrl && (
                    <div className="cert-preview-wrap">
                      <img
                        src={certDataUrl}
                        alt="Giấy chứng nhận Học sinh Tiên phong AI Lớp 1"
                        className="cert-preview-img"
                      />
                      <p className="mobile-hint">
                        (Trên điện thoại: có thể nhấn giữ ảnh để lưu vào Thư viện ảnh)
                      </p>
                    </div>
                  )}
                  <div className="modal-footer-actions cert-actions">
                    <button type="button" className="success-kid-btn" onClick={handleDownloadPng}>
                      <Download size={20} />
                      <span>Tải Giấy Chứng Nhận (PNG)</span>
                    </button>
                    {typeof navigator !== 'undefined' && 'share' in navigator && (
                      <button type="button" className="primary-kid-btn" onClick={handleSharePng}>
                        <Share2 size={20} />
                        <span>Chia sẻ / Lưu ảnh</span>
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="gate-box">
                  <div className="gate-emoji">💪</div>
                  <h3>Em đạt {correctCount}/10 điểm!</h3>
                  <p>
                    Cần đạt từ <strong>8/10 điểm</strong> để nhận Giấy Chứng Nhận. Cố lên, hãy thử làm lại một lần nữa nhé!
                  </p>
                  <button
                    type="button"
                    className="primary-kid-btn"
                    onClick={() => {
                      setQIndex(0);
                      setAnswers({});
                      setStep('quiz');
                    }}
                  >
                    <RotateCcw size={18} />
                    <span>Làm lại bài thi</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
