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

export const THEME_ZONES: ThemeZone[] = [
  {
    id: 'theme1',
    code: 'Chủ đề 1',
    title: 'Máy móc có thể "Nhìn" và "Nghe"',
    shortTitle: 'Khu 1: Nhìn & Nghe',
    colorHex: '#0284c7',
    accentHex: '#38bdf8',
    floorColor: 0xe0f2fe,
    wallColor: 0xbae6fd,
    center: [-16, 0, -14],
    description: 'Khám phá máy móc quanh em, máy thông minh và "Mắt" Ca-mê-ra, "Tai" Mi-crô!'
  },
  {
    id: 'theme2',
    code: 'Chủ đề 2',
    title: 'Em và máy cùng trò chuyện',
    shortTitle: 'Khu 2: Trò chuyện',
    colorHex: '#059669',
    accentHex: '#34d399',
    floorColor: 0xd1fae5,
    wallColor: 0xa7f3d0,
    center: [0, 0, -26],
    description: 'Học cách nói từ khoá ngắn gọn, rõ ràng và dạy máy trả lời theo kịch bản!'
  },
  {
    id: 'theme3',
    code: 'Chủ đề 3',
    title: 'Máy có giống mình không nhỉ?',
    shortTitle: 'Khu 3: An toàn & Cảm xúc',
    colorHex: '#d97706',
    accentHex: '#fbbf24',
    floorColor: 0xfef3c7,
    wallColor: 0xfde68a,
    center: [16, 0, -14],
    description: 'Tìm hiểu quy tắc an toàn, cảm xúc thật của con người và dùng AI đúng cách!'
  }
];

export const LESSON_STATIONS: LessonStation[] = [
  // ==================== CHỦ ĐỀ 1 (BÀI 1 - 5) ====================
  {
    id: 'bai-1',
    lessonNumber: 1,
    themeId: 'theme1',
    title: 'Bài 1: Con người và máy móc',
    shortTitle: 'Máy móc quanh em',
    emoji: '🏠',
    robotName: 'Rô-bốt Việc Nhà',
    robotImage: '/assets/robot-bai-1.jpg',
    modelKind: 'home-school-appliances',
    position: [-12, 0, -6],
    rotationY: 0.4,
    summary:
      'Xung quanh chúng ta có rất nhiều máy móc ở nhà, ở trường và nơi công cộng giúp con người làm việc nhanh hơn và đỡ mệt hơn!',
    ttsScript:
      'Chào mừng bạn đến với Bài 1: Con người và máy móc! Ở nhà có quạt điện, máy giặt; ở trường có ti vi, cổng tự động; ngoài đường có đèn giao thông, thang cuốn. Máy móc giúp con người rất nhiều việc đấy!',
    keyPoints: [
      { emoji: '🏡', text: 'Ở nhà: Quạt điện, máy giặt, máy hút bụi, điện thoại.' },
      { emoji: '🏫', text: 'Ở trường: Cổng tự động, ti vi, cây nước nóng lạnh, ca-mê-ra.' },
      { emoji: '🚦', text: 'Nơi công cộng: Đèn giao thông, cần cẩu, tàu điện, thang cuốn.' }
    ],
    bibiTip: 'Tít đố bạn: Hãy phân loại xem món đồ nào ở NHÀ và món đồ nào ở NƠI CÔNG CỘNG nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Chạm từng thẻ để xếp đúng: Máy ở Nhà hay Máy ở Nơi công cộng?',
      bucketA: { label: 'Ở Nhà', emoji: '🏡', color: '#0ea5e9' },
      bucketB: { label: 'Nơi công cộng', emoji: '🚦', color: '#f97316' },
      items: [
        { id: '1', label: 'Máy giặt', emoji: '🧺', correctBucket: 'A', feedback: 'Đúng rồi! Máy giặt giúp ba mẹ giặt quần áo ở nhà.' },
        { id: '2', label: 'Đèn giao thông', emoji: '🚦', correctBucket: 'B', feedback: 'Chính xác! Đèn giao thông giúp xe đi an toàn trên đường.' },
        { id: '3', label: 'Thang cuốn', emoji: '🪜', correctBucket: 'B', feedback: 'Tuyệt vời! Thang cuốn thường có ở siêu thị hoặc sân bay.' },
        { id: '4', label: 'Quạt điện', emoji: '🌀', correctBucket: 'A', feedback: 'Chuẩn luôn! Quạt điện làm mát cho cả nhà.' }
      ]
    }
  },
  {
    id: 'bai-2',
    lessonNumber: 2,
    themeId: 'theme1',
    title: 'Bài 2: Máy thông minh',
    shortTitle: 'Máy thông minh',
    emoji: '🤖',
    robotName: 'Rô-bốt Hút Bụi',
    robotImage: '/assets/robot-bai-2.jpg',
    modelKind: 'smart-vacuum-lamp',
    position: [-20, 0, -9],
    rotationY: 0.7,
    summary:
      'Máy thông minh khác máy thường ở chỗ: nó có thể tự cảm nhận, hiểu lệnh của con người và tự làm việc mà không cần bấm nút liên tục.',
    ttsScript:
      'Bài 2: Máy thông minh! Quạt thường phải bấm nút mới quay. Còn rô-bốt hút bụi tự tránh vật cản, đèn cảm ứng tự bật khi có người đi qua, loa thông minh hiểu lời nói của em!',
    keyPoints: [
      { emoji: '🧹', text: 'Rô-bốt hút bụi: Tự di chuyển lau nhà và tránh bàn ghế.' },
      { emoji: '💡', text: 'Đèn cảm ứng: Tự sáng lên khi thấy có người bước tới.' },
      { emoji: '🔊', text: 'Loa thông minh: Nghe lời em nói để mở nhạc hoặc báo giờ.' }
    ],
    bibiTip: 'Thử phân biệt Máy thường (phải tự bấm tay) và Máy thông minh cùng Tít nào!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Đâu là Máy thường và đâu là Máy thông minh?',
      bucketA: { label: 'Máy thường', emoji: '🔌', color: '#64748b' },
      bucketB: { label: 'Máy thông minh', emoji: '✨', color: '#8b5cf6' },
      items: [
        { id: '1', label: 'Đèn bàn công tắc tay', emoji: '🛋️', correctBucket: 'A', feedback: 'Đúng! Phải gạt công tắc tay đèn mới sáng.' },
        { id: '2', label: 'Rô-bốt hút bụi tự tránh ghế', emoji: '🤖', correctBucket: 'B', feedback: 'Giỏi quá! Rô-bốt tự cảm nhận đường đi để dọn nhà.' },
        { id: '3', label: 'Loa thông minh nghe lệnh', emoji: '📢', correctBucket: 'B', feedback: 'Chính xác! Loa thông minh hiểu được giọng nói của em.' },
        { id: '4', label: 'Chổi quét nhà', emoji: '🧹', correctBucket: 'A', feedback: 'Đúng rồi! Chổi là đồ dùng thường, cần người cầm quét.' }
      ]
    }
  },
  {
    id: 'bai-3',
    lessonNumber: 3,
    themeId: 'theme1',
    title: 'Bài 3: Máy có nhìn được không?',
    shortTitle: '"Mắt" Ca-mê-ra',
    emoji: '📷',
    robotName: 'Rô-bốt Mắt Thần',
    robotImage: '/assets/robot-bai-3.jpg',
    modelKind: 'camera-gate',
    position: [-22, 0, -16],
    rotationY: 1.3,
    summary:
      'Máy móc không có mắt thật như người, nhưng nhờ có Ca-mê-ra làm "đôi mắt", máy có thể nhận ra khuôn mặt, biển số xe hay mở cửa tự động!',
    ttsScript:
      'Bài 3: Máy có nhìn được không? Ca-mê-ra chính là đôi mắt của máy thông minh! Nhờ ca-mê-ra, máy nhận ra khuôn mặt để mở khóa điện thoại, đọc biển số ở trạm thu phí và mở cửa siêu thị!',
    keyPoints: [
      { emoji: '📷', text: 'Ca-mê-ra đóng vai trò là "Mắt" của máy thông minh.' },
      { emoji: '😊', text: 'Nhận diện khuôn mặt: Mở khóa điện thoại khi nhìn thấy chủ nhân.' },
      { emoji: '🚪', text: 'Cửa siêu thị, thùng rác thông minh: Thấy người tới là tự mở.' }
    ],
    bibiTip: 'Hãy chọn những thiết bị có dùng "Mắt" Ca-mê-ra để nhìn nhé!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn TẤT CẢ những máy dùng "Mắt" Ca-mê-ra để nhìn:',
      options: [
        { id: 'a', label: 'Cổng nhận diện khuôn mặt', emoji: '😊', isCorrect: true, feedback: 'Chuẩn! Cổng dùng ca-mê-ra để nhìn mặt bạn.' },
        { id: 'b', label: 'Trạm thu phí tự động đọc biển số', emoji: '🚗', isCorrect: true, feedback: 'Đúng rồi! Ca-mê-ra nhìn biển số xe rất nhanh.' },
        { id: 'c', label: 'Bàn là (bàn ủi) thường', emoji: '🔥', isCorrect: false, feedback: 'Ôi, bàn là thường không có ca-mê-ra để nhìn đâu!' },
        { id: 'd', label: 'Thùng rác tự mở nắp khi lại gần', emoji: '🗑️', isCorrect: true, feedback: 'Chính xác! Cảm biến / mắt thần thấy tay bạn đưa tới.' }
      ]
    }
  },
  {
    id: 'bai-4',
    lessonNumber: 4,
    themeId: 'theme1',
    title: 'Bài 4: Máy có nghe được không?',
    shortTitle: '"Tai" Mi-crô',
    emoji: '🎙️',
    robotName: 'Rô-bốt Tai Thính',
    robotImage: '/assets/robot-bai-4.jpg',
    modelKind: 'smart-speaker',
    position: [-17, 0, -21],
    rotationY: 2.0,
    summary:
      'Nhờ có Mi-crô làm "đôi tai", máy thông minh có thể nghe giọng nói của em để bật nhạc, chuyển kênh ti vi hoặc kéo rèm cửa.',
    ttsScript:
      'Bài 4: Máy có nghe được không? Mi-crô chính là đôi tai của máy thông minh! Khi em nói với loa thông minh hay ti vi có mi-crô, máy sẽ nghe và làm theo đấy!',
    keyPoints: [
      { emoji: '🎙️', text: 'Mi-crô là "Tai" giúp máy thu âm thanh và giọng nói.' },
      { emoji: '📺', text: 'Ti vi thông minh nghe lệnh: "Mở hoạt hình!"' },
      { emoji: '🪟', text: 'Rèm cửa, điều hòa thông minh nghe lệnh bật/tắt bằng giọng nói.' }
    ],
    bibiTip: 'Phân biệt giúp Tít: Thiết bị nào dùng "Mắt" Ca-mê-ra, thiết bị nào dùng "Tai" Mi-crô?',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp bộ phận phù hợp: Máy dùng "Mắt" Ca-mê-ra hay "Tai" Mi-crô?',
      bucketA: { label: 'Mắt (Ca-mê-ra)', emoji: '📷', color: '#0284c7' },
      bucketB: { label: 'Tai (Mi-crô)', emoji: '🎙️', color: '#10b981' },
      items: [
        { id: '1', label: 'Mở khóa bằng khuôn mặt', emoji: '📱', correctBucket: 'A', feedback: 'Đúng! Phải dùng Mắt Ca-mê-ra để nhìn khuôn mặt.' },
        { id: '2', label: 'Nói "Mở nhạc thiếu nhi!" cho loa', emoji: '🔊', correctBucket: 'B', feedback: 'Tuyệt vời! Loa dùng Tai Mi-crô để nghe lời em.' },
        { id: '3', label: 'Đọc biển số xe ở bãi đỗ', emoji: '🚙', correctBucket: 'A', feedback: 'Chính xác! Đọc biển số là việc của Mắt Ca-mê-ra.' },
        { id: '4', label: 'Ra lệnh bằng giọng nói cho ti vi', emoji: '📺', correctBucket: 'B', feedback: 'Chuẩn luôn! Điều khiển ti vi có Mi-crô để nghe.' }
      ]
    }
  },
  {
    id: 'bai-5',
    lessonNumber: 5,
    themeId: 'theme1',
    title: 'Bài 5: Máy làm theo yêu cầu',
    shortTitle: 'Nhìn + Nghe',
    emoji: '🦾',
    robotName: 'Rô-bốt Phục Vụ',
    robotImage: '/assets/robot-bai-5.jpg',
    modelKind: 'waiter-robot',
    position: [-10, 0, -18],
    rotationY: 2.6,
    summary:
      'Nhiều máy thông minh kết hợp cả "Mắt" Ca-mê-ra và "Tai" Mi-crô để vừa nhìn thấy em, vừa nghe em nói rồi thực hiện yêu cầu!',
    ttsScript:
      'Bài 5: Máy làm theo yêu cầu! Rô-bốt phục vụ vừa dùng mắt ca-mê-ra để tránh bàn ghế, vừa dùng tai mi-crô để nghe khách gọi món. Thật kỳ diệu phải không nào?',
    keyPoints: [
      { emoji: '👀', text: 'Kết hợp Nhìn + Nghe giúp máy thông minh hoạt động chính xác hơn.' },
      { emoji: '🍽️', text: 'Rô-bốt phục vụ: Nhìn đường đi + nghe lời cảm ơn/gọi món.' },
      { emoji: '📺', text: 'Ti vi thông minh: Nghe giọng nói + nhìn cử chỉ vẫy tay.' }
    ],
    bibiTip: 'Bạn hãy chọn đúng cách Rô-bốt phục vụ làm việc nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Khi Rô-bốt mang nước tới bàn cho em, nó cần dùng bộ phận nào?',
      options: [
        { id: 'a', label: 'Chỉ dùng bánh xe, không cần nhìn hay nghe', emoji: '🛞', isCorrect: false, feedback: 'Nếu không nhìn đường, rô-bốt sẽ va vào bàn ghế mất!' },
        { id: 'b', label: 'Dùng cả Mắt (Ca-mê-ra) để tránh vật cản và Tai (Mi-crô) để nghe lệnh', emoji: '🤖', isCorrect: true, feedback: 'Xuất sắc! Kết hợp cả Mắt và Tai giúp rô-bốt phục vụ rất giỏi!' },
        { id: 'c', label: 'Chỉ dùng đèn nhấp nháy', emoji: '💡', isCorrect: false, feedback: 'Đèn chỉ để trang trí hoặc báo hiệu thôi bạn ơi.' }
      ]
    }
  },

  // ==================== CHỦ ĐỀ 2 (BÀI 6 - 9) ====================
  {
    id: 'bai-6',
    lessonNumber: 6,
    themeId: 'theme2',
    title: 'Bài 6: Máy hiểu em qua từ khoá',
    shortTitle: 'Từ khoá bí mật',
    emoji: '🔑',
    robotName: 'Rô-bốt Từ Khoá',
    robotImage: '/assets/robot-bai-6.jpg',
    modelKind: 'keyword-console',
    position: [-6, 0, -26],
    rotationY: 0.3,
    summary:
      'Máy thông minh hiểu yêu cầu của em nhanh nhất qua những "Từ khoá" ngắn gọn như: Bật đèn, Tắt quạt, Mở nhạc, Chụp ảnh!',
    ttsScript:
      'Chào mừng tới Khu 2! Bài 6: Máy hiểu em qua từ khoá. Thay vì nói dài dòng, em chỉ cần nói đúng từ khoá như Bật đèn, Tắt quạt, Mở nhạc để máy làm ngay lập tức!',
    keyPoints: [
      { emoji: '💡', text: '"Bật đèn" / "Tắt đèn" — điều khiển ánh sáng.' },
      { emoji: '🎵', text: '"Mở nhạc" / "Chuyển kênh" — giải trí cùng loa, ti vi.' },
      { emoji: '📸', text: '"Chụp ảnh" / "Dọn nhà" — ra lệnh cho điện thoại, rô-bốt.' }
    ],
    bibiTip: 'Ghép đúng Từ khoá với hành động của máy thông minh nào!',
    activity: {
      type: 'pair-match',
      instruction: 'Chạm 1 Từ khoá bên trái rồi chạm Hành động đúng bên phải:',
      pairs: [
        { id: 'p1', leftLabel: 'Bật đèn', leftEmoji: '🔑', rightLabel: 'Phòng sáng rực rỡ', rightEmoji: '💡' },
        { id: 'p2', leftLabel: 'Tắt quạt', leftEmoji: '🔑', rightLabel: 'Quạt ngừng quay', rightEmoji: '🌀' },
        { id: 'p3', leftLabel: 'Mở nhạc', leftEmoji: '🔑', rightLabel: 'Loa phát bài hát vui', rightEmoji: '🎵' },
        { id: 'p4', leftLabel: 'Chụp ảnh', leftEmoji: '🔑', rightLabel: 'Lưu lại bức hình đẹp', rightEmoji: '📸' }
      ]
    }
  },
  {
    id: 'bai-7',
    lessonNumber: 7,
    themeId: 'theme2',
    title: 'Bài 7: Nói cho máy hiểu',
    shortTitle: 'Nói rõ & Ngắn gọn',
    emoji: '🗣️',
    robotName: 'Rô-bốt Phát Thanh',
    robotImage: '/assets/robot-bai-7.svg',
    modelKind: 'speech-booth',
    position: [-2, 0, -32],
    rotationY: 0.0,
    summary:
      'Để máy thông minh nghe chuẩn xác, em hãy nhớ 3 bí quyết vàng: Nói RÕ RÀNG – NGẮN GỌN – DỨT KHOÁT!',
    ttsScript:
      'Bài 7: Nói cho máy hiểu! Khi nói chuyện với máy, đừng nói quá nhỏ hay ấp úng dài dòng. Hãy nói thật rõ ràng, ngắn gọn và dứt khoát nhé!',
    keyPoints: [
      { emoji: '1️⃣', text: 'Rõ ràng: Phát âm tròn chữ, không nói lí nhí.' },
      { emoji: '2️⃣', text: 'Ngắn gọn: Vào thẳng từ khoá muốn làm.' },
      { emoji: '3️⃣', text: 'Dứt khoát: Không ngập ngừng "ờ... à..." quá lâu.' }
    ],
    bibiTip: 'Thử chọn câu nói giúp máy hiểu nhanh nhất nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Bạn muốn nhờ Loa thông minh bật bài hát "Chú voi con". Câu nào tốt nhất?',
      options: [
        { id: 'a', label: '"Ờ... loa ơi... hình như hôm nay... ờ... mở giùm mình bài gì đó..."', emoji: '😵', isCorrect: false, feedback: 'Câu này dài dòng và ngập ngừng quá, máy khó hiểu lắm!' },
        { id: 'b', label: '"Mở bài Chú voi con ở Bản Đôn!" (nói to, rõ ràng)', emoji: '🌟', isCorrect: true, feedback: 'Quá chuẩn! Ngắn gọn, rõ ràng, dứt khoát — máy mở nhạc ngay!' },
        { id: 'c', label: '(Nói thầm thật nhỏ không ra tiếng)', emoji: '🤫', isCorrect: false, feedback: 'Nói nhỏ quá thì Tai Mi-crô không nghe thấy đâu!' }
      ]
    }
  },
  {
    id: 'bai-8',
    lessonNumber: 8,
    themeId: 'theme2',
    title: 'Bài 8: Cách em trò chuyện với máy',
    shortTitle: 'Trò chuyện lịch sự',
    emoji: '💬',
    robotName: 'Rô-bốt Đầu Bếp',
    robotImage: '/assets/robot-bai-8.jpg',
    modelKind: 'smart-kitchen',
    position: [3, 0, -32],
    rotationY: -0.2,
    summary:
      'Em có thể ra lệnh cho lò vi sóng, máy giặt, tủ lạnh hay trợ lý ảo. Nói câu lịch sự như "Làm ơn", "Cảm ơn" còn giúp em rèn thói quen giao tiếp thật ngoan!',
    ttsScript:
      'Bài 8: Cách em trò chuyện với máy! Dù máy móc không biết giận, nhưng khi trò chuyện lịch sự với trợ lý ảo hay thiết bị trong nhà, em sẽ hình thành thói quen nói năng lễ phép mỗi ngày!',
    keyPoints: [
      { emoji: '🥣', text: 'Lò vi sóng thông minh: "Hâm nóng thức ăn giúp mình!"' },
      { emoji: '❄️', text: 'Tủ lạnh thông minh: "Kiểm tra xem còn sữa không?"' },
      { emoji: '🙏', text: 'Luôn dùng từ ngữ lễ phép, văn minh khi giao tiếp.' }
    ],
    bibiTip: 'Chọn cách nói vừa lịch sự vừa giúp máy hiểu đúng việc cần làm!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn những câu trò chuyện VỪA ĐÚNG Ý MÁY VỪA LỊCH SỰ:',
      options: [
        { id: 'a', label: '"Trợ lý ơi, bật đèn bàn học giúp mình nhé!"', emoji: '💡', isCorrect: true, feedback: 'Tuyệt vời! Rõ ràng và rất lịch sự!' },
        { id: 'b', label: '"Cảm ơn bạn đã nhắc giờ học bài!"', emoji: '😊', isCorrect: true, feedback: 'Rất ngoan! Thói quen cảm ơn thật đáng khen.' },
        { id: 'c', label: '(Quát mắng ầm ĩ vào mi-crô)', emoji: '😠', isCorrect: false, feedback: 'Không nên quát mắng đâu nhé, nói nhẹ nhàng rõ ràng máy nghe tốt hơn!' }
      ]
    }
  },
  {
    id: 'bai-9',
    lessonNumber: 9,
    themeId: 'theme2',
    title: 'Bài 9: Dạy máy trả lời theo kịch bản',
    shortTitle: 'Kịch bản Hỏi – Đáp',
    emoji: '📜',
    robotName: 'Rô-bốt Kịch Bản',
    robotImage: '/assets/robot-bai-9.svg',
    modelKind: 'buddy-robot-script',
    position: [6, 0, -26],
    rotationY: -0.4,
    summary:
      'Máy trả lời được là vì con người đã dạy sẵn "Kịch bản": Nếu hỏi câu A thì đáp câu B. Nếu hỏi câu chưa dạy, máy sẽ không biết trả lời!',
    ttsScript:
      'Bài 9: Dạy máy trả lời theo kịch bản! Rô-bốt chỉ biết trả lời những gì đã được lập trình sẵn. Nếu em dạy đúng, máy trả lời đúng. Nếu dạy sai, máy cũng trả lời sai theo đấy!',
    keyPoints: [
      { emoji: '❓', text: 'Kịch bản: Nếu hỏi "Tên bạn là gì?" → Đáp "Mình là Tít!"' },
      { emoji: '🤐', text: 'Câu chưa có trong kịch bản → Máy im lặng hoặc báo chưa hiểu.' },
      { emoji: '🎯', text: 'Dạy đúng thì máy làm đúng; dạy sai thì máy làm sai.' }
    ],
    bibiTip: 'Hãy ghép cặp Kịch bản Hỏi – Đáp cho bạn Rô-bốt Tít nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Câu hỏi của em với Câu trả lời đúng trong kịch bản của Tít:',
      pairs: [
        { id: 'q1', leftLabel: 'Bạn tên là gì?', leftEmoji: '❓', rightLabel: 'Mình là Rô-bốt Tít!', rightEmoji: '🤖' },
        { id: 'q2', leftLabel: 'Mấy giờ rồi?', leftEmoji: '⏰', rightLabel: 'Bây giờ là 8 giờ sáng!', rightEmoji: '🌞' },
        { id: 'q3', leftLabel: 'Chào buổi sáng!', leftEmoji: '👋', rightLabel: 'Chúc bạn một ngày vui!', rightEmoji: '🌈' }
      ]
    }
  },

  // ==================== CHỦ ĐỀ 3 (BÀI 10 - 12) ====================
  {
    id: 'bai-10',
    lessonNumber: 10,
    themeId: 'theme3',
    title: 'Bài 10: Máy thông minh không gây hại',
    shortTitle: 'An toàn với AI',
    emoji: '🛡️',
    robotName: 'Rô-bốt Hiệp Sĩ',
    robotImage: '/assets/robot-bai-10.svg',
    modelKind: 'safety-shield',
    position: [12, 0, -6],
    rotationY: -0.4,
    summary:
      'Chúng ta chỉ dạy và dùng máy thông minh để làm việc tốt, giúp đỡ mọi người — tuyệt đối KHÔNG trêu chọc, nói xấu hay làm hại ai!',
    ttsScript:
      'Chào mừng tới Khu 3! Bài 10: Máy thông minh không gây hại. Không bao giờ dùng máy hay AI để trêu bạn, làm hỏng đồ hay nói dối. Hãy luôn giữ Thẻ Xanh an toàn nhé!',
    keyPoints: [
      { emoji: '💚', text: 'Thẻ Xanh: Dùng máy để học bài, nhắc giờ, giúp gia đình.' },
      { emoji: '❤️', text: 'Thẻ Đỏ: Dạy máy nói lời xấu, trêu chọc hoặc làm đau bạn.' },
      { emoji: '🛡️', text: 'Khi thấy máy làm điều lạ hoặc sai, báo ngay cho thầy cô, ba mẹ!' }
    ],
    bibiTip: 'Phân loại Thẻ Xanh (Nên làm) và Thẻ Đỏ (Không được làm) cùng Tít!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp hành động vào Thẻ Xanh (An toàn) hoặc Thẻ Đỏ (Không an toàn):',
      bucketA: { label: 'Thẻ Xanh (Nên làm)', emoji: '💚', color: '#16a34a' },
      bucketB: { label: 'Thẻ Đỏ (Tránh xa)', emoji: '❤️', color: '#dc2626' },
      items: [
        { id: '1', label: 'Nhờ máy đọc truyện cổ tích trước khi ngủ', emoji: '📖', correctBucket: 'A', feedback: 'Tuyệt vời! Thẻ Xanh giúp em học thêm nhiều điều hay.' },
        { id: '2', label: 'Dạy máy nói lời trêu chọc bạn cùng lớp', emoji: '😜', correctBucket: 'B', feedback: 'Đúng rồi, đây là Thẻ Đỏ! Không bao giờ làm bạn buồn.' },
        { id: '3', label: 'Hỏi người lớn khi thấy màn hình hiện lạ', emoji: '👨‍👩‍👧', correctBucket: 'A', feedback: 'Rất thông minh! Luôn hỏi ba mẹ hoặc thầy cô khi gặp điều lạ.' },
        { id: '4', label: 'Tự ý bấm nghịch máy đang cắm điện ướt tay', emoji: '⚡', correctBucket: 'B', feedback: 'Nguy hiểm lắm! Tuyệt đối không chạm đồ điện khi tay ướt.' }
      ]
    }
  },
  {
    id: 'bai-11',
    lessonNumber: 11,
    themeId: 'theme3',
    title: 'Bài 11: Máy thông minh có cảm xúc không?',
    shortTitle: 'Cảm xúc thật & Lập trình',
    emoji: '💖',
    robotName: 'Rô-bốt Mặt Cười',
    robotImage: '/assets/robot-bai-11.svg',
    modelKind: 'emotion-display',
    position: [20, 0, -11],
    rotationY: -0.9,
    summary:
      'Con người có trái tim biết vui, buồn, yêu thương thật sự. Máy thông minh KHÔNG có cảm xúc thật — mặt cười trên màn hình chỉ là do con người lập trình!',
    ttsScript:
      'Bài 11: Máy thông minh có cảm xúc không? Khi em thấy máy lọc không khí hay rô-bốt hiện mặt cười, đó chỉ là hình vẽ được cài sẵn thôi. Chỉ có con người mới có tình cảm yêu thương thật sự!',
    keyPoints: [
      { emoji: '❤️', text: 'Con người: Biết vui, buồn, nhớ nhung, yêu thương ba mẹ và bạn bè.' },
      { emoji: '🖥️', text: 'Máy móc: Hiện mặt cười hay mặt mếu là do được lập trình sẵn.' },
      { emoji: '🤗', text: 'Hãy quan tâm và chia sẻ cảm xúc với người thân, bạn bè ngoài đời!' }
    ],
    bibiTip: 'Phân biệt giúp Tít đâu là Cảm xúc thật của người và đâu là Hình lập trình của máy!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Cảm xúc thật của Con người hay Hình lập trình của Máy?',
      bucketA: { label: 'Cảm xúc thật (Người)', emoji: '❤️', color: '#e11d48' },
      bucketB: { label: 'Lập trình (Máy)', emoji: '🖥️', color: '#0284c7' },
      items: [
        { id: '1', label: 'Em vui mừng khi được cô giáo khen', emoji: '🥰', correctBucket: 'A', feedback: 'Đúng! Niềm vui từ trái tim là cảm xúc thật của con người.' },
        { id: '2', label: 'Máy lọc không khí hiện mặt cười khi phòng sạch', emoji: '🌫️', correctBucket: 'B', feedback: 'Chính xác! Máy chỉ hiện biểu tượng theo mức độ bụi đã cài sẵn.' },
        { id: '3', label: 'Rô-bốt hiện trái tim trên màn hình khi bấm nút', emoji: '🤖', correctBucket: 'B', feedback: 'Đúng rồi! Đó là hình ảnh được lập trình, rô-bốt không có tim thật.' },
        { id: '4', label: 'Em thương bạn khi bạn bị ngã đau', emoji: '🫂', correctBucket: 'A', feedback: 'Thật ấm áp! Lòng nhân ái chỉ có ở con người.' }
      ]
    }
  },
  {
    id: 'bai-12',
    lessonNumber: 12,
    themeId: 'theme3',
    title: 'Bài 12: Máy thông minh giúp gì cho em?',
    shortTitle: 'Người bạn hỗ trợ',
    emoji: '🎓',
    robotName: 'Rô-bốt Thủ Khoa',
    robotImage: '/assets/robot-bai-12.svg',
    modelKind: 'study-companion',
    position: [17, 0, -20],
    rotationY: -2.0,
    summary:
      'Máy thông minh giúp em học tiếng Anh, tìm hiểu thiên nhiên và dọn nhà — nhưng CON NGƯỜI mới là người làm chủ! Không ỷ lại chép bài và nhớ nghỉ ngơi bảo vệ mắt.',
    ttsScript:
      'Bài 12: Máy thông minh giúp gì cho em? Máy là trợ thủ tuyệt vời giúp em học tập, nhưng em tự suy nghĩ làm bài, không chép nguyên văn, và chỉ dùng màn hình 30 đến 45 phút mỗi ngày để bảo vệ đôi mắt!',
    keyPoints: [
      { emoji: '📚', text: 'Giúp học tập: Nghe phát âm, giải thích từ mới, gợi ý cách làm.' },
      { emoji: '🧠', text: 'Con người là chủ: Tự suy nghĩ làm bài, không ỷ lại máy làm hộ.' },
      { emoji: '👀', text: 'Bảo vệ mắt: Dùng máy khoảng 30–45 phút/ngày rồi ra ngoài vui chơi!' }
    ],
    bibiTip: 'Chọn tất cả thói quen TỐT khi sử dụng máy thông minh để nhận huy hiệu tốt nghiệp nào!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn những cách dùng máy thông minh ĐÚNG ĐẮN của học sinh Lớp 1:',
      options: [
        { id: 'a', label: 'Nghe máy đọc mẫu để luyện phát âm tiếng Việt / tiếng Anh', emoji: '🎧', isCorrect: true, feedback: 'Chuẩn luôn! Dùng máy hỗ trợ luyện đọc rất tốt.' },
        { id: 'b', label: 'Chỉ dùng máy 30–45 phút mỗi ngày rồi vận động, nghỉ mắt', emoji: '⚽', isCorrect: true, feedback: 'Tuyệt vời! Vừa học giỏi vừa giữ mắt sáng khỏe!' },
        { id: 'c', label: 'Bắt máy làm hết bài tập rồi chép y nguyên không cần nghĩ', emoji: '🙅', isCorrect: false, feedback: 'Không nên! Nếu không tự suy nghĩ, bộ não sẽ lười đi đấy.' },
        { id: 'd', label: 'Nhờ ba mẹ hướng dẫn khi dùng ứng dụng học tập mới', emoji: '👨‍👩‍👧', isCorrect: true, feedback: 'Rất ngoan! Luôn đồng hành cùng người lớn khi học online.' }
      ]
    }
  }
];

export const GRADE1_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'q1',
    emoji: '🤖',
    question: 'Máy nào dưới đây là MÁY THÔNG MINH?',
    options: [
      'Cái chổi quét nhà',
      'Rô-bốt hút bụi tự tránh bàn ghế',
      'Đèn pin bấm nút bằng tay',
      'Cái thước kẻ'
    ],
    correctIndex: 1,
    explanation: 'Rô-bốt hút bụi tự cảm nhận vật cản và tự di chuyển làm việc!'
  },
  {
    id: 'q2',
    emoji: '📷',
    question: 'Bộ phận nào đóng vai trò là "MẮT" giúp máy thông minh nhìn thấy?',
    options: ['Bánh xe', 'Cái loa', 'Ca-mê-ra', 'Dây điện'],
    correctIndex: 2,
    explanation: 'Ca-mê-ra giúp máy nhận ra khuôn mặt, biển số xe và vật cản.'
  },
  {
    id: 'q3',
    emoji: '🎙️',
    question: 'Bộ phận nào là "TAI" giúp loa thông minh nghe được lời em nói?',
    options: ['Mi-crô', 'Màn hình', 'Bàn phím', 'Cánh quạt'],
    correctIndex: 0,
    explanation: 'Mi-crô thu âm thanh giọng nói để máy hiểu yêu cầu của em.'
  },
  {
    id: 'q4',
    emoji: '🔑',
    question: 'Để ra lệnh cho đèn thông minh sáng lên, từ khoá nào ngắn gọn và đúng nhất?',
    options: [
      'Hôm nay trời tối quá nhỉ',
      'Bật đèn',
      'Mở nhạc thiếu nhi',
      'Chụp ảnh'
    ],
    correctIndex: 1,
    explanation: '"Bật đèn" là từ khoá ngắn gọn, rõ ràng để máy hiểu ngay.'
  },
  {
    id: 'q5',
    emoji: '🗣️',
    question: 'Khi nói chuyện để máy thông minh hiểu rõ, em cần nói như thế nào?',
    options: [
      'Nói thật nhỏ như thì thầm',
      'Nói thật dài và ấp úng',
      'Nói rõ ràng, ngắn gọn, dứt khoát',
      'Vừa ăn kẹo vừa nói'
    ],
    correctIndex: 2,
    explanation: '3 bí quyết vàng: Rõ ràng – Ngắn gọn – Dứt khoát!'
  },
  {
    id: 'q6',
    emoji: '📜',
    question: 'Vì sao Rô-bốt trả lời được câu hỏi "Bạn tên là gì?" của em?',
    options: [
      'Vì rô-bốt biết suy nghĩ như người',
      'Vì con người đã dạy sẵn cho nó theo kịch bản Hỏi – Đáp',
      'Vì rô-bốt tự đoán mò',
      'Vì rô-bốt biết đọc suy nghĩ'
    ],
    correctIndex: 1,
    explanation: 'Máy trả lời theo kịch bản Hỏi – Đáp được con người dạy sẵn.'
  },
  {
    id: 'q7',
    emoji: '🛡️',
    question: 'Hành động nào mang "Thẻ Xanh" an toàn khi sử dụng máy thông minh?',
    options: [
      'Dạy máy nói lời trêu chọc bạn',
      'Nhờ máy mở bài hát thiếu nhi và học tiếng Anh',
      'Chạm vào ổ điện khi tay đang ướt',
      'Giấu ba mẹ khi thấy hình ảnh đáng sợ'
    ],
    correctIndex: 1,
    explanation: 'Dùng máy vào việc học tập, giải trí lành mạnh là Thẻ Xanh an toàn.'
  },
  {
    id: 'q8',
    emoji: '💖',
    question: 'Khi máy lọc không khí hiện hình mặt cười trên màn hình, điều đó có nghĩa là gì?',
    options: [
      'Máy đang rất vui vì được khen',
      'Máy có trái tim giống con người',
      'Đó là hình ảnh được lập trình sẵn để báo hiệu không khí sạch',
      'Máy sắp biết nói chuyện buồn vui'
    ],
    correctIndex: 2,
    explanation: 'Máy không có cảm xúc thật; mặt cười là biểu tượng được lập trình sẵn.'
  },
  {
    id: 'q9',
    emoji: '👀',
    question: 'Mỗi ngày học sinh Lớp 1 nên dùng máy tính bảng hoặc điện thoại tối đa khoảng bao lâu để bảo vệ mắt?',
    options: [
      'Cả ngày không cần nghỉ',
      '30 đến 45 phút mỗi ngày',
      '5 tiếng liên tục',
      'Thức khuya xem suốt đêm'
    ],
    correctIndex: 1,
    explanation: 'Chỉ nên dùng khoảng 30–45 phút/ngày và nghỉ mắt, vui chơi vận động!'
  },
  {
    id: 'q10',
    emoji: '🎓',
    question: 'Giữa CON NGƯỜI và MÁY THÔNG MINH, ai là người làm chủ?',
    options: [
      'Máy thông minh làm chủ con người',
      'Con người làm chủ, máy là trợ thủ hỗ trợ',
      'Không ai làm chủ cả',
      'Rô-bốt quyết định hết mọi việc'
    ],
    correctIndex: 1,
    explanation: 'Con người sáng tạo và làm chủ máy thông minh để cuộc sống tốt đẹp hơn!'
  }
];
