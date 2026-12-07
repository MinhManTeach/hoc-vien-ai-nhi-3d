export type GradeLevel = 1 | 2 | 3 | 4 | 5;

export type ThemeId = 'theme1' | 'theme2' | 'theme3';

export type StationModelKind =
  | 'home-school-appliances'
  | 'smart-vacuum-lamp'
  | 'camera-gate'
  | 'smart-speaker'
  | 'waiter-robot'
  | 'keyword-console'
  | 'speech-booth'
  | 'smart-kitchen'
  | 'buddy-robot-script'
  | 'safety-shield'
  | 'emotion-display'
  | 'study-companion';

export interface ThemeZone {
  id: ThemeId;
  code: string;
  title: string;
  shortTitle: string;
  colorHex: string;
  accentHex: string;
  floorColor: number;
  wallColor: number;
  center: [number, number, number];
  description: string;
}

export interface SortActivity {
  type: 'sort-two';
  instruction: string;
  bucketA: { label: string; emoji: string; color: string };
  bucketB: { label: string; emoji: string; color: string };
  items: {
    id: string;
    label: string;
    emoji: string;
    correctBucket: 'A' | 'B';
    feedback: string;
  }[];
}

export interface PairMatchActivity {
  type: 'pair-match';
  instruction: string;
  pairs: {
    id: string;
    leftLabel: string;
    leftEmoji: string;
    rightLabel: string;
    rightEmoji: string;
  }[];
}

export interface MultiChoiceActivity {
  type: 'choice';
  instruction: string;
  multiSelect?: boolean;
  options: {
    id: string;
    label: string;
    emoji: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export type LessonActivity = SortActivity | PairMatchActivity | MultiChoiceActivity;

export interface LessonStation {
  id: string;
  lessonNumber: number;
  themeId: ThemeId;
  title: string;
  shortTitle: string;
  emoji: string;
  robotName: string;
  robotImage: string;
  modelKind: StationModelKind;
  position: [number, number, number];
  rotationY: number;
  summary: string;
  ttsScript: string;
  keyPoints: { emoji: string; text: string }[];
  bibiTip: string;
  activity: LessonActivity;
}

export interface ExamQuestion {
  id: string;
  question: string;
  emoji: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GradeConfig {
  grade: GradeLevel;
  label: string;
  subtitle: string;
  certTitle: string;
  certSubtitle: string;
  storageKey: string;
  zones: ThemeZone[];
  stations: LessonStation[];
  examQuestions: ExamQuestion[];
}
