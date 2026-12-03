import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX, CheckCircle2, Sparkles, X, ArrowRight } from 'lucide-react';
import type {
  LessonStation,
  SortActivity,
  PairMatchActivity,
  MultiChoiceActivity,
  ThemeZone
} from '../data/curriculumTypes';
import { speakVietnamese, stopSpeaking } from '../utils/tts';
import { playCorrect, playFanfare, playPop, playWrong } from '../utils/sfx';

interface LessonModalProps {
  station: LessonStation;
  zones: ThemeZone[];
  isCompleted: boolean;
  onComplete: (stationId: string) => void;
  onClose: () => void;
}

export const LessonModal: React.FC<LessonModalProps> = ({
  station,
  zones,
  isCompleted,
  onComplete,
  onClose
}) => {
  const theme = zones.find((t) => t.id === station.themeId) ?? zones[0];
  const [tab, setTab] = useState<'learn' | 'play'>('learn');
  const [speaking, setSpeaking] = useState(false);
  const [activitySolved, setActivitySolved] = useState(isCompleted);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // State for sort-two
  const [sortPlacements, setSortPlacements] = useState<Record<string, 'A' | 'B'>>({});
  const [selectedSortItem, setSelectedSortItem] = useState<string | null>(null);

  // State for pair-match
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Set<string>>(new Set());

  // State for choice
  const [selectedChoices, setSelectedChoices] = useState<Set<string>>(new Set());

  const shuffledRightPairs = useMemo(() => {
    if (station.activity.type !== 'pair-match') return [];
    const arr = [...station.activity.pairs];
    // Deterministic kid-friendly shuffle based on lessonNumber
    return arr.sort((a, b) => ((a.id.charCodeAt(1) + station.lessonNumber) % 5) - ((b.id.charCodeAt(1) + station.lessonNumber) % 5));
  }, [station]);

  useEffect(() => {
    setTab('learn');
    setActivitySolved(isCompleted);
    setFeedbackMsg(null);
    setSortPlacements({});
    setSelectedSortItem(null);
    setSelectedLeft(null);
    setMatchedPairs(new Set());
    setSelectedChoices(new Set());

    return () => {
      stopSpeaking();
    };
  }, [station, isCompleted]);

  const toggleSpeak = (text: string) => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      speakVietnamese(text, () => setSpeaking(false));
    }
  };

  const handleSortBucketClick = (bucket: 'A' | 'B', activity: SortActivity) => {
    const targetId =
      selectedSortItem ||
      activity.items.find((it) => !sortPlacements[it.id])?.id ||
      null;
    if (!targetId) return;

    const item = activity.items.find((it) => it.id === targetId);
    if (!item) return;

    if (item.correctBucket === bucket) {
      const next = { ...sortPlacements, [item.id]: bucket };
      setSortPlacements(next);
      setSelectedSortItem(null);
      setFeedbackMsg(`🌟 ${item.feedback}`);
      if (Object.keys(next).length === activity.items.length) {
        setActivitySolved(true);
        playFanfare();
      } else {
        playCorrect();
      }
    } else {
      playWrong();
      setFeedbackMsg(`🤔 Chưa đúng rồi! Bạn thử nghĩ xem "${item.label}" thuộc nhóm nào nhé!`);
    }
  };

  const handlePairRightClick = (rightPairId: string, activity: PairMatchActivity) => {
    if (!selectedLeft) {
      setFeedbackMsg('👉 Bước 1: Chạm một thẻ bên TRÁI trước nhé!');
      return;
    }
    if (selectedLeft === rightPairId) {
      const next = new Set(matchedPairs);
      next.add(rightPairId);
      setMatchedPairs(next);
      setSelectedLeft(null);
      setFeedbackMsg('🎉 Tuyệt vời! Ghép cặp chuẩn xác!');
      if (next.size === activity.pairs.length) {
        setActivitySolved(true);
        playFanfare();
      } else {
        playCorrect();
      }
    } else {
      playWrong();
      setFeedbackMsg('😅 Chưa khớp rồi, thử chọn thẻ khác bên phải nhé!');
    }
  };

  const handleChoiceClick = (optionId: string, activity: MultiChoiceActivity) => {
    const opt = activity.options.find((o) => o.id === optionId)!;
    if (!activity.multiSelect) {
      setSelectedChoices(new Set([optionId]));
      setFeedbackMsg(opt.isCorrect ? `🌟 ${opt.feedback}` : `🤔 ${opt.feedback}`);
      if (opt.isCorrect) {
        setActivitySolved(true);
        playFanfare();
      } else {
        playWrong();
      }
      return;
    }

    const next = new Set(selectedChoices);
    if (next.has(optionId)) {
      next.delete(optionId);
      playPop();
    } else {
      next.add(optionId);
      if (opt.isCorrect) playCorrect();
      else playWrong();
    }
    setSelectedChoices(next);
    setFeedbackMsg(opt.isCorrect ? `🌟 ${opt.feedback}` : `⚠️ ${opt.feedback}`);

    const correctIds = activity.options.filter((o) => o.isCorrect).map((o) => o.id);
    const allCorrectPicked = correctIds.every((id) => next.has(id));
    const anyWrongPicked = activity.options.some((o) => !o.isCorrect && next.has(o.id));
    if (allCorrectPicked && !anyWrongPicked) {
      setActivitySolved(true);
      playFanfare();
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="kid-modal">
        <div className="kid-modal-header" style={{ background: theme.colorHex }}>
          <div className="modal-header-hero">
            <img
              src={station.robotImage}
              alt={station.robotName}
              className="modal-header-robot"
            />
            <div>
              <span className="kid-badge">{theme.code} • {station.robotName}</span>
              <h2>
                {station.emoji} {station.title}
              </h2>
            </div>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Đóng">
            <X size={22} />
          </button>
        </div>

        <div className="kid-tabs">
          <button
            type="button"
            className={`kid-tab ${tab === 'learn' ? 'active' : ''}`}
            onClick={() => setTab('learn')}
          >
            📖 1. Nghe & Khám phá
          </button>
          <button
            type="button"
            className={`kid-tab ${tab === 'play' ? 'active' : ''}`}
            onClick={() => setTab('play')}
          >
            🎮 2. Thực hành cùng Tít {activitySolved ? '✓' : ''}
          </button>
        </div>

        <div className="kid-modal-body">
          {tab === 'learn' ? (
            <div className="learn-pane">
              <div className="tts-bar">
                <button
                  type="button"
                  className={`tts-btn ${speaking ? 'speaking' : ''}`}
                  onClick={() => toggleSpeak(station.ttsScript)}
                >
                  {speaking ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  <span>{speaking ? 'Dừng đọc' : '🔊 Nghe Tít đọc bài'}</span>
                </button>
              </div>

              <p className="lesson-summary">{station.summary}</p>

              <div className="keypoints-list">
                {station.keyPoints.map((kp, idx) => (
                  <div key={idx} className="keypoint-card">
                    <span className="kp-emoji">{kp.emoji}</span>
                    <span>{kp.text}</span>
                  </div>
                ))}
              </div>

              <div className="bibi-tip-box">
                <img
                  src={station.robotImage}
                  alt={station.robotName}
                  className="bibi-avatar-sm"
                />
                <p>
                  <strong>{station.robotName}:</strong> {station.bibiTip}
                </p>
              </div>

              <div className="modal-footer-actions">
                <button
                  type="button"
                  className="primary-kid-btn"
                  onClick={() => {
                    stopSpeaking();
                    setSpeaking(false);
                    setTab('play');
                  }}
                >
                  <span>Chơi thử thách ngay</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          ) : (
            <div className="play-pane">
              <div className="activity-header">
                <p className="activity-instruction">{station.activity.instruction}</p>
                <button
                  type="button"
                  className="tts-mini-btn"
                  onClick={() => toggleSpeak(station.activity.instruction)}
                  title="Nghe hướng dẫn"
                >
                  <Volume2 size={18} />
                </button>
              </div>

              {station.activity.type === 'sort-two' && (() => {
                const act = station.activity;
                const remaining = act.items.filter((it) => !sortPlacements[it.id]);
                const activeId = selectedSortItem || remaining[0]?.id || null;

                return (
                  <div className="sort-game">
                    {remaining.length > 0 ? (
                      <div className="sort-items-tray">
                        {remaining.map((it) => (
                          <button
                            key={it.id}
                            type="button"
                            className={`sort-chip ${activeId === it.id ? 'selected' : ''}`}
                            onClick={() => setSelectedSortItem(it.id)}
                          >
                            <span>{it.emoji}</span>
                            <span>{it.label}</span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="sort-all-done">🎉 Đã xếp xong tất cả các thẻ!</div>
                    )}

                    <div className="sort-buckets">
                      <button
                        type="button"
                        className="sort-bucket"
                        style={{ borderColor: act.bucketA.color }}
                        onClick={() => handleSortBucketClick('A', act)}
                      >
                        <div className="bucket-title" style={{ color: act.bucketA.color }}>
                          {act.bucketA.emoji} {act.bucketA.label}
                        </div>
                        <div className="bucket-items">
                          {act.items
                            .filter((it) => sortPlacements[it.id] === 'A')
                            .map((it) => (
                              <span key={it.id} className="placed-chip">
                                {it.emoji} {it.label}
                              </span>
                            ))}
                        </div>
                      </button>

                      <button
                        type="button"
                        className="sort-bucket"
                        style={{ borderColor: act.bucketB.color }}
                        onClick={() => handleSortBucketClick('B', act)}
                      >
                        <div className="bucket-title" style={{ color: act.bucketB.color }}>
                          {act.bucketB.emoji} {act.bucketB.label}
                        </div>
                        <div className="bucket-items">
                          {act.items
                            .filter((it) => sortPlacements[it.id] === 'B')
                            .map((it) => (
                              <span key={it.id} className="placed-chip">
                                {it.emoji} {it.label}
                              </span>
                            ))}
                        </div>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {station.activity.type === 'pair-match' && (() => {
                const act = station.activity;
                return (
                  <div className="pair-game">
                    <div className="pair-col">
                      {act.pairs.map((p) => {
                        const done = matchedPairs.has(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            disabled={done}
                            className={`pair-card ${selectedLeft === p.id ? 'selected' : ''} ${done ? 'done' : ''}`}
                            onClick={() => setSelectedLeft(p.id)}
                          >
                            <span>{p.leftEmoji}</span>
                            <span>{p.leftLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="pair-col">
                      {shuffledRightPairs.map((p) => {
                        const done = matchedPairs.has(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            disabled={done}
                            className={`pair-card ${done ? 'done' : ''}`}
                            onClick={() => handlePairRightClick(p.id, act)}
                          >
                            <span>{p.rightEmoji}</span>
                            <span>{p.rightLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {station.activity.type === 'choice' && (() => {
                const act = station.activity;
                return (
                  <div className="choice-game">
                    {act.options.map((opt) => {
                      const picked = selectedChoices.has(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`choice-card ${picked ? (opt.isCorrect ? 'correct' : 'wrong') : ''}`}
                          onClick={() => handleChoiceClick(opt.id, act)}
                        >
                          <span className="choice-emoji">{opt.emoji}</span>
                          <span className="choice-text">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })()}

              {feedbackMsg && <div className="activity-feedback">{feedbackMsg}</div>}

              <div className="modal-footer-actions">
                {activitySolved ? (
                  <button
                    type="button"
                    className="success-kid-btn"
                    onClick={() => {
                      onComplete(station.id);
                      onClose();
                    }}
                  >
                    <CheckCircle2 size={22} />
                    <span>Hoàn thành Bài {station.lessonNumber}!</span>
                    <Sparkles size={20} />
                  </button>
                ) : (
                  <p className="hint-complete">
                    Hoàn thành thử thách nhỏ ở trên để nhận Huy hiệu Bài {station.lessonNumber} nhé!
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
