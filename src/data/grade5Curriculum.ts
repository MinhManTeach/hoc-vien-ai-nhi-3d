import type {
  ExamQuestion,
  GradeConfig,
  LessonStation,
  ThemeZone
} from './curriculumTypes';

export const GRADE5_ZONES: ThemeZone[] = [
  {
    id: 'theme1',
    code: 'Chủ đề 1',
    title: 'AI trong cuộc sống',
    shortTitle: 'Khu 1: Đạo đức AI',
    colorHex: '#0284c7',
    accentHex: '#38bdf8',
    floorColor: 0xe0f2fe,
    wallColor: 0xbae6fd,
    center: [-16, 0, -14],
    description: 'Sử dụng AI an toàn, có trách nhiệm, công bằng và biết từ chối AI gây hại!'
  },
  {
    id: 'theme2',
    code: 'Chủ đề 2',
    title: 'Lập trình AI đơn giản',
    shortTitle: 'Khu 2: Lập trình AI',
    colorHex: '#059669',
    accentHex: '#34d399',
    floorColor: 0xd1fae5,
    wallColor: 0xa7f3d0,
    center: [0, 0, -26],
    description: 'Lập trình khối lệnh Nếu – Thì với AI và công nghệ chuyển văn bản thành giọng nói!'
  },
  {
    id: 'theme3',
    code: 'Chủ đề 3',
    title: 'Tôi tạo ra AI',
    shortTitle: 'Khu 3: Tạo AI thật',
    colorHex: '#d97706',
    accentHex: '#fbbf24',
    floorColor: 0xfef3c7,
    wallColor: 0xfde68a,
    center: [16, 0, -14],
    description: 'Thu thập dữ liệu, huấn luyện mô hình Teachable Machine & kết nối vào Scratch!'
  }
];

export const GRADE5_STATIONS: LessonStation[] = [
  {
    id: 'g5-bai-1',
    lessonNumber: 1,
    themeId: 'theme1',
    title: 'Bài 1: AI và cuộc sống con người',
    shortTitle: 'Lợi ích của AI',
    emoji: '🌍',
    robotName: 'Rô-bốt Cộng Đồng',
    robotImage: 'assets/robots/g5-bai-1.webp',
    modelKind: 'home-school-appliances',
    position: [-12, 0, -6],
    rotationY: 0.4,
    summary:
      'AI mang lại lợi ích to lớn cho xã hội: tăng năng suất lao động, hỗ trợ y tế chẩn đoán bệnh, bảo vệ môi trường và nâng cao chất lượng học tập.',
    ttsScript:
      'Chào mừng em đến với Lớp 5, Bài 1: AI và cuộc sống con người! Từ y tế, nông nghiệp thông minh đến giáo dục, AI đang góp phần giải quyết nhiều bài toán lớn của nhân loại!',
    keyPoints: [
      { emoji: '🏥', text: 'Y tế: Phát hiện bệnh sớm, hỗ trợ nghiên cứu thuốc.' },
      { emoji: '🌱', text: 'Môi trường: Giám sát chất lượng không khí, bảo vệ rừng.' }
    ],
    bibiTip: 'Ghép Lĩnh vực đời sống với Ứng dụng AI hữu ích tương ứng nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Lĩnh vực với Lợi ích của AI:',
      pairs: [
        { id: 'a1', leftLabel: 'Y tế & Sức khỏe', leftEmoji: '🏥', rightLabel: 'Hỗ trợ đọc phim chụp phát hiện bệnh sớm', rightEmoji: '🩺' },
        { id: 'a2', leftLabel: 'Môi trường & Rừng', leftEmoji: '🌲', rightLabel: 'Phát hiện sớm cháy rừng qua ảnh vệ tinh', rightEmoji: '🛰️' },
        { id: 'a3', leftLabel: 'Giao thông đô thị', leftEmoji: '🚦', rightLabel: 'Điều chỉnh đèn tín hiệu giảm ùn tắc', rightEmoji: '🚗' }
      ]
    }
  },
  {
    id: 'g5-bai-2',
    lessonNumber: 2,
    themeId: 'theme1',
    title: 'Bài 2: Sử dụng AI hiệu quả và an toàn',
    shortTitle: 'Phát hiện tin giả AI',
    emoji: '🛡️',
    robotName: 'Rô-bốt Cảnh Giác',
    robotImage: 'assets/robots/g5-bai-2.webp',
    modelKind: 'smart-vacuum-lamp',
    position: [-21, 0, -10],
    rotationY: 0.7,
    summary:
      'AI đôi khi tạo ra thông tin sai lệch ("ảo giác AI") hoặc bị kẻ xấu lợi dụng tạo tin giả, ảnh/video giả (Deepfake). Em cần kiểm chứng nguồn tin và báo người lớn khi thấy nội dung đáng ngờ!',
    ttsScript:
      'Bài 2: Sử dụng AI hiệu quả và an toàn! Không phải mọi điều AI nói hay mọi bức ảnh trên mạng đều là sự thật. Hãy kiểm tra chéo nguồn uy tín và báo cho ba mẹ, thầy cô khi gặp tin độc hại!',
    keyPoints: [
      { emoji: '🕵️', text: 'Kiểm chứng thông tin AI tạo ra bằng sách giáo khoa và nguồn chính thống.' },
      { emoji: '🚨', text: 'Báo ngay cho người lớn khi thấy nội dung độc hại, lừa đảo hoặc Deepfake.' }
    ],
    bibiTip: 'Phân loại Tin/Hành động An toàn và Rủi ro tin giả AI nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Cách dùng An toàn hay Nguy cơ mất an toàn?',
      bucketA: { label: 'An toàn & Hiệu quả', emoji: '✅', color: '#16a34a' },
      bucketB: { label: 'Nguy hiểm / Cần cảnh giác', emoji: '🚨', color: '#dc2626' },
      items: [
        { id: '1', label: 'Đối chiếu câu trả lời của AI với sách giáo khoa chính thống', emoji: '📖', correctBucket: 'A', feedback: 'Tuyệt vời! Luôn kiểm chứng thông tin từ nguồn tin cậy.' },
        { id: '2', label: 'Tin ngay video giả giọng người thân gọi điện xin tiền', emoji: '📞', correctBucket: 'B', feedback: 'Cảnh giác cao! Kẻ xấu có thể dùng AI giả giọng nói để lừa đảo.' },
        { id: '3', label: 'Báo thầy cô khi thấy AI gợi ý nội dung bạo lực, sai lệch', emoji: '👩‍🏫', correctBucket: 'A', feedback: 'Rất đúng đắn! Luôn báo người lớn kịp thời.' },
        { id: '4', label: 'Chia sẻ tin đồn chưa kiểm chứng lên nhóm lớp', emoji: '📢', correctBucket: 'B', feedback: 'Không nên! Chia sẻ tin giả gây hoang mang cho mọi người.' }
      ]
    }
  },
  {
    id: 'g5-bai-3',
    lessonNumber: 3,
    themeId: 'theme1',
    title: 'Bài 3: Sử dụng AI có trách nhiệm',
    shortTitle: 'Đạo đức & Trách nhiệm',
    emoji: '⚖️',
    robotName: 'Rô-bốt Trung Thực',
    robotImage: 'assets/robots/g5-bai-3.webp',
    modelKind: 'camera-gate',
    position: [-22, 0, -18],
    rotationY: 1.3,
    summary:
      'Con người luôn là chủ thể chịu trách nhiệm cuối cùng về mọi quyết định và sản phẩm tạo ra với AI. Học sinh trung thực không đạo văn/chép nguyên bài của AI!',
    ttsScript:
      'Bài 3: Sử dụng AI có trách nhiệm! Bác sĩ dùng AI vẫn phải tự kiểm tra phim chụp và chịu trách nhiệm. Học sinh dùng AI để tham khảo ý tưởng, tuyệt đối trung thực không chép nguyên văn nhận là bài của mình!',
    keyPoints: [
      { emoji: '🎓', text: 'Trung thực học tập: Tự viết bằng hiểu biết của em, ghi rõ nếu có tham khảo AI.' },
      { emoji: '⚖️', text: 'Con người chịu trách nhiệm đạo đức và pháp lý cuối cùng.' }
    ],
    bibiTip: 'Chọn cách ứng xử CÓ TRÁCH NHIỆM khi dùng AI làm bài tập nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Khi cần viết bài văn tả ngôi trường, cách sử dụng AI nào thể hiện trách nhiệm và trung thực?',
      options: [
        { id: 'a', label: 'Nhờ AI viết hộ toàn bộ rồi chép y nguyên nộp cho cô giáo', emoji: '📝', isCorrect: false, feedback: 'Như vậy là thiếu trung thực và làm mất khả năng viết văn của em!' },
        { id: 'b', label: 'Tự quan sát ngôi trường, hỏi AI gợi ý dàn ý rồi tự viết bằng cảm xúc thật', emoji: '✨', isCorrect: true, feedback: 'Xuất sắc! Dùng AI làm trợ thủ gợi ý và tự sáng tạo mới là học sinh giỏi!' },
        { id: 'c', label: 'Lấy tranh AI vẽ rồi nói dối là tự tay mình vẽ', emoji: '🎨', isCorrect: false, feedback: 'Không nên nhận vơ sản phẩm của AI là công sức tự vẽ!' }
      ]
    }
  },
  {
    id: 'g5-bai-4',
    lessonNumber: 4,
    themeId: 'theme1',
    title: 'Bài 4: Công bằng và không công bằng',
    shortTitle: 'Tính công bằng AI',
    emoji: '🤝',
    robotName: 'Rô-bốt Bình Đẳng',
    robotImage: 'assets/robots/g5-bai-4.webp',
    modelKind: 'smart-speaker',
    position: [-14, 0, -21],
    rotationY: 2.1,
    summary:
      'AI công bằng phải phục vụ bình đẳng cho tất cả mọi người, không phân biệt giới tính, vùng miền, giọng nói địa phương, lứa tuổi hay hoàn cảnh sống!',
    ttsScript:
      'Bài 4: Công bằng và không công bằng! Nếu trợ lý giọng nói chỉ hiểu giọng thành phố mà không hiểu giọng miền núi hay miền Tây, đó là AI chưa công bằng vì thiếu dữ liệu đa dạng vùng miền!',
    keyPoints: [
      { emoji: '🗺️', text: 'Công bằng: AI phục vụ tốt mọi vùng miền, giới tính, lứa tuổi.' },
      { emoji: '📊', text: 'Cách tạo AI công bằng: Thu thập dữ liệu đại diện đủ mọi nhóm người.' }
    ],
    bibiTip: 'Phân biệt tình huống AI Công bằng và Chưa công bằng nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: AI Công bằng hay AI Chưa công bằng?',
      bucketA: { label: 'AI Công bằng', emoji: '⚖️', color: '#059669' },
      bucketB: { label: 'AI Chưa công bằng', emoji: '⚠️', color: '#d97706' },
      items: [
        { id: '1', label: 'Ứng dụng đọc giọng nói nhận diện tốt cả giọng Bắc, Trung, Nam', emoji: '🎙️', correctBucket: 'A', feedback: 'Chuẩn! Mọi vùng miền đều được hỗ trợ bình đẳng.' },
        { id: '2', label: 'Máy tuyển chọn chỉ gợi ý nghề kỹ sư cho bạn nam, bỏ qua bạn nữ', emoji: '🚫', correctBucket: 'B', feedback: 'Đúng! Đó là thiên vị giới tính cần loại bỏ.' },
        { id: '3', label: 'App học tập có chế độ chữ lớn & đọc âm thanh cho người thị lực kém', emoji: '👓', correctBucket: 'A', feedback: 'Tuyệt vời! Hỗ trợ mọi đối tượng người dùng.' },
        { id: '4', label: 'Camera nhận diện khuôn mặt chỉ hoạt động tốt với người da sáng', emoji: '📷', correctBucket: 'B', feedback: 'Chính xác! Dữ liệu thiếu đa dạng gây bất công cho người khác.' }
      ]
    }
  },
  {
    id: 'g5-bai-5',
    lessonNumber: 5,
    themeId: 'theme1',
    title: 'Bài 5: AI trong tương lai',
    shortTitle: 'Lựa chọn AI thông thái',
    emoji: '🚀',
    robotName: 'Rô-bốt Tương Lai',
    robotImage: 'assets/robots/g5-bai-5.webp',
    modelKind: 'waiter-robot',
    position: [-7, 0, -25],
    rotationY: 0.3,
    summary:
      'Công dân số Lớp 5 biết lựa chọn SỬ DỤNG AI khi mang lại lợi ích an toàn, nhân văn và dứt khoát TỪ CHỐI khi AI tiềm ẩn rủi ro gây hại hoặc xâm phạm quyền riêng tư.',
    ttsScript:
      'Chào mừng tới Khu 2! Bài 5: AI trong tương lai. Tương lai thuộc về những người biết làm chủ công nghệ: biết khi nào nên dùng AI và khi nào cần nói KHÔNG với AI gây hại!',
    keyPoints: [
      { emoji: '👍', text: 'Chọn dùng: Học tập, y tế, bảo vệ thiên nhiên, hỗ trợ người khuyết tật.' },
      { emoji: '✋', text: 'Từ chối: Tạo tin giả, bắt nạt bạn bè, đánh cắp dữ liệu cá nhân.' }
    ],
    bibiTip: 'Chọn tình huống NÊN DÙNG hay TỪ CHỐI AI trong tương lai nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Quyết định thông minh: Nên dùng hay Dứt khoát từ chối?',
      bucketA: { label: 'Chọn sử dụng', emoji: '👍', color: '#0284c7' },
      bucketB: { label: 'Từ chối dứt khoát', emoji: '✋', color: '#dc2626' },
      items: [
        { id: '1', label: 'Dùng AI cảnh báo sớm lũ lụt cho bà con vùng sông nước', emoji: '🌊', correctBucket: 'A', feedback: 'Tuyệt vời! Bảo vệ tính mạng và tài sản nhân dân.' },
        { id: '2', label: 'Dùng AI ghép mặt bạn vào ảnh chế giễu để trêu trên mạng', emoji: '😜', correctBucket: 'B', feedback: 'Chuẩn! Tuyệt đối từ chối bắt nạt qua mạng.' },
        { id: '3', label: 'Dùng AI thiết kế bài thuyết trình bảo vệ biển đảo', emoji: '🏝️', correctBucket: 'A', feedback: 'Rất ý nghĩa! Lan tỏa tình yêu quê hương.' },
        { id: '4', label: 'Cài app AI lạ đòi quyền đọc toàn bộ tin nhắn và danh bạ', emoji: '🔓', correctBucket: 'B', feedback: 'Đúng rồi! Nguy cơ đánh cắp dữ liệu cá nhân.' }
      ]
    }
  },
  {
    id: 'g5-bai-6',
    lessonNumber: 6,
    themeId: 'theme2',
    title: 'Bài 6: Lập trình AI đơn giản',
    shortTitle: 'Lập trình Nếu – Thì',
    emoji: '🧩',
    robotName: 'Rô-bốt Scratch',
    robotImage: 'assets/robots/g5-bai-6.webp',
    modelKind: 'keyword-console',
    position: [-2, 0, -32],
    rotationY: 0.0,
    summary:
      'Trong Scratch kết hợp tiện ích AI, ta dùng khối lệnh điều kiện: "Nếu <kết quả AI nhận dạng = ...> thì <nhân vật thực hiện hành động>"!',
    ttsScript:
      'Bài 6: Lập trình AI đơn giản! Với khối lệnh Nếu kết quả nhận dạng bằng Con Mèo thì nhân vật kêu Meo meo, em có thể tự lập trình chú mèo ảo phản ứng theo ảnh camera!',
    keyPoints: [
      { emoji: '🧱', text: 'Khối điều kiện: Nếu <Nhãn AI = Mèo> thì <Phát âm thanh Meo meo>.' },
      { emoji: '➕', text: 'Mở rộng dễ dàng: Thêm nhân vật mới và thêm khối Nếu – Thì tương ứng.' }
    ],
    bibiTip: 'Ghép điều kiện nhận dạng AI với hành động Scratch tương ứng nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Điều kiện AI trong Scratch với Hành động đúng:',
      pairs: [
        { id: 'sc1', leftLabel: 'Nếu AI nhận dạng = "Mèo"', leftEmoji: '🐱', rightLabel: 'Nhân vật nói "Meo meo!"', rightEmoji: '💬' },
        { id: 'sc2', leftLabel: 'Nếu AI nhận dạng = "Đèn Đỏ"', leftEmoji: '🔴', rightLabel: 'Xe dừng lại 3 giây', rightEmoji: '🛑' },
        { id: 'sc3', leftLabel: 'Nếu AI nhận dạng = "Vẫy tay"', leftEmoji: '👋', rightLabel: 'Nhân vật nhảy múa chào bạn', rightEmoji: '🕺' }
      ]
    }
  },
  {
    id: 'g5-bai-7',
    lessonNumber: 7,
    themeId: 'theme2',
    title: 'Bài 7: Lập trình AI chuyển văn bản thành giọng nói',
    shortTitle: 'Chữ thành Giọng nói',
    emoji: '🔊',
    robotName: 'Rô-bốt Giọng Đọc',
    robotImage: 'assets/robots/g5-bai-7.webp',
    modelKind: 'speech-booth',
    position: [3, 0, -32],
    rotationY: -0.2,
    summary:
      'Công nghệ Text-to-Speech (TTS) chuyển chữ viết thành giọng nói tự nhiên. Trong Scratch, em bật phần mở rộng "Text to Speech", chọn ngôn ngữ Tiếng Việt và giọng đọc yêu thích!',
    ttsScript:
      'Bài 7: Lập trình AI chuyển văn bản thành giọng nói! Chính nút Nghe Tít đọc bài mà em đang nghe đây cũng sử dụng công nghệ Text to Speech đấy! Trong Scratch em có thể chọn giọng nam, nữ hoặc giọng tí hon rất vui!',
    keyPoints: [
      { emoji: '🗣️', text: 'Text-to-Speech (TTS): Biến dòng chữ viết thành giọng nói tự nhiên.' },
      { emoji: '🎛️', text: 'Scratch Text to Speech: Chọn ngôn ngữ (Tiếng Việt / Anh) và kiểu giọng.' }
    ],
    bibiTip: 'Kiểm tra hiểu biết về công nghệ Text-to-Speech cùng Tít nào!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Trong Scratch, phần mở rộng nào giúp nhân vật TỰ ĐỌC TO dòng chữ thành tiếng nói?',
      options: [
        { id: 'a', label: 'Pen (Bút vẽ)', emoji: '✏️', isCorrect: false, feedback: 'Pen dùng để vẽ nét lên sân khấu, không phát ra tiếng nói.' },
        { id: 'b', label: 'Text to Speech (Chuyển văn bản thành giọng nói)', emoji: '🔊', isCorrect: true, feedback: 'Chính xác 100%! Text to Speech giúp máy đọc văn bản thành giọng nói.' },
        { id: 'c', label: 'Video Sensing', emoji: '📷', isCorrect: false, feedback: 'Video Sensing dùng camera bắt chuyển động.' }
      ]
    }
  },
  {
    id: 'g5-bai-8',
    lessonNumber: 8,
    themeId: 'theme3',
    title: 'Bài 8: Vấn đề và ý tưởng (Tạo AI)',
    shortTitle: 'Thu thập dữ liệu TM',
    emoji: '📸',
    robotName: 'Rô-bốt Thu Thập',
    robotImage: 'assets/robots/g5-bai-8.webp',
    modelKind: 'smart-kitchen',
    position: [7, 0, -25],
    rotationY: -0.3,
    summary:
      'Bắt đầu dự án "Tôi tạo ra AI" trên Teachable Machine: xác định vấn đề (như nhận diện biển báo giao thông), tạo các lớp nhãn (Class) và thu thập 15–20 ảnh rõ nét cho mỗi nhãn!',
    ttsScript:
      'Chào mừng tới Khu 3! Bài 8: Vấn đề và ý tưởng. Trên Teachable Machine, em tạo các lớp nhãn như Biển Cấm, Biển Nguy Hiểm rồi nạp từ 15 đến 20 bức ảnh chuẩn cho mỗi lớp nhé!',
    keyPoints: [
      { emoji: '🗂️', text: 'Tạo các lớp nhãn (Class) rõ ràng trên Teachable Machine.' },
      { emoji: '📸', text: 'Thu thập 15–20 ảnh chất lượng cho mỗi nhãn trước khi huấn luyện.' }
    ],
    bibiTip: 'Chọn quy trình ĐÚNG để chuẩn bị dữ liệu trên Teachable Machine nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Khi bắt đầu tạo mô hình nhận diện Biển báo trên Teachable Machine, bước chuẩn bị dữ liệu nào hợp lý nhất?',
      options: [
        { id: 'a', label: 'Tạo các Class (Biển Cấm, Biển Nguy Hiểm, Biển Chỉ Dẫn) và tải 15–20 ảnh rõ mỗi loại', emoji: '📸', isCorrect: true, feedback: 'Tuyệt vời! Số lượng ảnh cân bằng và rõ nét giúp mô hình học cực tốt.' },
        { id: 'b', label: 'Gộp tất cả biển báo vào chung 1 Class duy nhất', emoji: '🗑️', isCorrect: false, feedback: 'Gộp chung 1 Class thì máy không phân biệt được loại biển báo nào với loại nào!' },
        { id: 'c', label: 'Class 1 nạp 50 ảnh, Class 2 nạp 1 ảnh', emoji: '⚖️', isCorrect: false, feedback: 'Lệch dữ liệu quá nhiều sẽ khiến AI bị thiên vị về Class 1!' }
      ]
    }
  },
  {
    id: 'g5-bai-9',
    lessonNumber: 9,
    themeId: 'theme3',
    title: 'Bài 9: Dạy máy học & Kiểm thử',
    shortTitle: 'Huấn luyện & % Tin cậy',
    emoji: '📈',
    robotName: 'Rô-bốt Huấn Luyện',
    robotImage: 'assets/robots/g5-bai-9.webp',
    modelKind: 'buddy-robot-script',
    position: [12, 0, -6],
    rotationY: -0.4,
    summary:
      'Bấm "Train Model" để máy tự trích xuất đặc trưng (màu sắc, viền tròn/tam giác, họa văn). Sau đó kiểm thử với ảnh mới và đọc chỉ số tin cậy (Confidence Score %)!',
    ttsScript:
      'Bài 9: Dạy máy học! Khi bấm Train Model, máy tự tìm ra viền đỏ tròn là biển cấm, viền vàng tam giác là biển nguy hiểm. Khi thử ảnh mới, nếu độ tin cậy hiện 95 phần trăm nghĩa là máy rất chắc chắn!',
    keyPoints: [
      { emoji: '🧠', text: 'Train Model: Máy tự học đặc trưng màu sắc, hình dáng, hoa văn.' },
      { emoji: '📊', text: 'Confidence Score (%): Cho biết mức độ tự tin của AI khi dự đoán ảnh mới.' }
    ],
    bibiTip: 'Đọc hiểu chỉ số tin cậy (Confidence %) cùng Rô-bốt Huấn Luyện nào!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Khi đưa một ảnh Biển Cấm mới vào kiểm thử, máy báo: "Biển Cấm: 96% | Biển Chỉ Dẫn: 4%". Điều này có nghĩa là gì?',
      options: [
        { id: 'a', label: 'Máy dự đoán đây là Biển Cấm với độ tin cậy rất cao (96%)', emoji: '🎯', isCorrect: true, feedback: 'Chính xác! Độ tin cậy 96% cho thấy mô hình nhận diện rất tốt.' },
        { id: 'b', label: 'Máy bị hỏng hoàn toàn', emoji: '💥', isCorrect: false, feedback: 'Không hề hỏng, 96% là kết quả nhận diện xuất sắc đấy!' },
        { id: 'c', label: 'Cần xóa hết ảnh Biển Cấm đi', emoji: '🗑️', isCorrect: false, feedback: 'Đừng xóa, mô hình đang học rất chuẩn rồi!' }
      ]
    }
  },
  {
    id: 'g5-bai-10',
    lessonNumber: 10,
    themeId: 'theme3',
    title: 'Bài 10: Nâng cấp dữ liệu',
    shortTitle: 'Cải thiện độ chính xác',
    emoji: '✨',
    robotName: 'Rô-bốt Tối Ưu',
    robotImage: 'assets/robots/g5-bai-10.webp',
    modelKind: 'safety-shield',
    position: [21, 0, -10],
    rotationY: -0.9,
    summary:
      'Nếu khi kiểm thử ảnh mới mà độ tin cậy còn thấp (ví dụ 55%) hoặc đoán nhầm, em hãy nâng cấp tập dữ liệu: xóa ảnh nhiễu, cân bằng số ảnh và thêm nhiều góc chụp thực tế!',
    ttsScript:
      'Bài 10: Nâng cấp dữ liệu! Một mô hình AI giỏi không tự nhiên mà có — em phải kiểm thử, tìm những trường hợp máy đoán yếu rồi bổ sung đúng ảnh đó để nâng độ tin cậy lên trên 90%!',
    keyPoints: [
      { emoji: '🔍', text: 'Phát hiện lớp nhãn nào có % tin cậy thấp khi kiểm thử.' },
      { emoji: '➕', text: 'Bổ sung ảnh đúng góc khó + xóa ảnh lẫn nền rác → Huấn luyện lại.' }
    ],
    bibiTip: 'Chọn cách xử lý ĐÚNG khi thấy mô hình AI mới đạt độ tin cậy 52% nhé!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Mô hình AI của em nhận diện Biển Nguy Hiểm chỉ đạt 52% khi chụp ngoài nắng. Em nên làm gì?',
      options: [
        { id: 'a', label: 'Chụp bổ sung thêm ảnh Biển Nguy Hiểm dưới ánh sáng ngoài trời rồi Train lại', emoji: '☀️', isCorrect: true, feedback: 'Chuẩn! Bổ sung đúng điều kiện ánh sáng thực tế giúp tăng % tin cậy.' },
        { id: 'b', label: 'Kiểm tra và loại bỏ các ảnh bị mờ hoặc cắt mất góc biển báo', emoji: '🧹', isCorrect: true, feedback: 'Tuyệt vời! Làm sạch dữ liệu nhiễu giúp mô hình sắc bén hơn.' },
        { id: 'c', label: 'Bỏ mặc không sửa vì 52% cũng tạm được', emoji: '🙈', isCorrect: false, feedback: '52% rất dễ đoán sai ngoài đời thực, cần nâng cấp dữ liệu ngay!' }
      ]
    }
  },
  {
    id: 'g5-bai-11',
    lessonNumber: 11,
    themeId: 'theme3',
    title: 'Bài 11: Kết nối mô hình AI với chương trình',
    shortTitle: 'Xuất Link sang Scratch',
    emoji: '🔗',
    robotName: 'Rô-bốt Kết Nối',
    robotImage: 'assets/robots/g5-bai-11.webp',
    modelKind: 'emotion-display',
    position: [20, 0, -19],
    rotationY: -1.7,
    summary:
      'Sau khi hoàn thiện mô hình trên Teachable Machine, em bấm "Export Model" để lấy đường dẫn (Link) rồi dán vào môi trường lập trình Scratch để điều khiển nhân vật!',
    ttsScript:
      'Bài 11: Kết nối mô hình AI với chương trình! Chỉ cần xuất Link mô hình từ Teachable Machine và dán vào khối lệnh mở rộng trong Scratch, phần mềm của em sẽ chính thức có bộ não AI thật!',
    keyPoints: [
      { emoji: '📤', text: 'Bước 1: Nhấn Export Model → Upload my model để lấy Link.' },
      { emoji: '🔗', text: 'Bước 2: Dán Link vào tiện ích Teachable Machine trong Scratch.' },
      { emoji: '🎮', text: 'Bước 3: Viết khối Nếu – Thì để nhân vật phản hồi theo Camera.' }
    ],
    bibiTip: 'Ghép đúng thứ tự 3 bước kết nối AI từ Teachable Machine sang Scratch nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Bước thực hiện với Thao tác đúng:',
      pairs: [
        { id: 'c1', leftLabel: 'Bước 1: Trên Teachable Machine', leftEmoji: '📤', rightLabel: 'Bấm Export Model để lấy đường link', rightEmoji: '🔗' },
        { id: 'c2', leftLabel: 'Bước 2: Trong Scratch', leftEmoji: '🧩', rightLabel: 'Dán link vào tiện ích nhận diện AI', rightEmoji: '📋' },
        { id: 'c3', leftLabel: 'Bước 3: Lập trình hành động', leftEmoji: '⚡', rightLabel: 'Ghép khối Nếu – Thì + Text to Speech', rightEmoji: '🔊' }
      ]
    }
  },
  {
    id: 'g5-bai-12',
    lessonNumber: 12,
    themeId: 'theme3',
    title: 'Bài 12: Trình bày dự án và hướng phát triển',
    shortTitle: 'Tốt nghiệp AI Tiểu học',
    emoji: '🎓',
    robotName: 'Rô-bốt Quán Quân',
    robotImage: 'assets/robots/g5-bai-12.webp',
    modelKind: 'study-companion',
    position: [13, 0, -21],
    rotationY: -2.4,
    summary:
      'Chúc mừng em hoàn thành hành trình AI Tiểu học! Em đã biết dùng AI an toàn – công bằng – có trách nhiệm và tự tay huấn luyện, kết nối mô hình AI thật vào sản phẩm của riêng mình!',
    ttsScript:
      'Chúc mừng em đã tới trạm cuối cùng của bậc Tiểu học! Từ Lớp 1 đến Lớp 5, em đã trở thành công dân số thông thái, biết tự tạo mô hình AI và dùng AI để phụng sự cộng đồng!',
    keyPoints: [
      { emoji: '🏆', text: 'Trình bày: Demo sản phẩm chạy thật + chỉ số tin cậy + lợi ích cộng đồng.' },
      { emoji: '🌟', text: 'Tinh thần Tiểu học: Làm chủ AI – Học tập trung thực – Sáng tạo nhân văn.' }
    ],
    bibiTip: 'Chọn TẤT CẢ phẩm chất của Nhà Sáng Tạo AI Lớp 5 để mở khóa Chứng Nhận nhé!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn những điều em tự hào đã làm được ở Dự án AI Lớp 5:',
      options: [
        { id: 'a', label: 'Thu thập dữ liệu công bằng, đa dạng và huấn luyện thành công trên Teachable Machine', emoji: '🧠', isCorrect: true, feedback: 'Quá đỉnh! Em đã làm chủ quy trình tạo AI.' },
        { id: 'b', label: 'Kết nối mô hình AI sang Scratch và đọc to bằng Text-to-Speech', emoji: '🔗', isCorrect: true, feedback: 'Tuyệt vời! Sản phẩm vừa nhìn được vừa nói được.' },
        { id: 'c', label: 'Luôn kiểm chứng thông tin và chịu trách nhiệm khi sử dụng AI', emoji: '⚖️', isCorrect: true, feedback: 'Xứng đáng danh hiệu Nhà Sáng Tạo AI Xuất Sắc!' }
      ]
    }
  }
];

export const GRADE5_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'g5-q1',
    emoji: '🌍',
    question: 'Ví dụ nào thể hiện lợi ích tích cực của AI đối với cộng đồng?',
    options: [
      'Phát hiện sớm cháy rừng qua ảnh vệ tinh và hỗ trợ chẩn đoán y tế',
      'Tạo tin giả gây hoang mang dư luận',
      'Giả giọng nói để lừa đảo',
      'Xâm phạm dữ liệu cá nhân'
    ],
    correctIndex: 0,
    explanation: 'AI phục vụ y tế, bảo vệ môi trường và cộng đồng mang lại giá trị to lớn.'
  },
  {
    id: 'g5-q2',
    emoji: '🛡️',
    question: 'Khi gặp một thông tin hoặc video nghi là tin giả do AI tạo ra, em nên làm gì?',
    options: [
      'Chia sẻ ngay cho thật nhiều người xem',
      'Kiểm chứng bằng nguồn chính thống và báo ngay cho thầy cô, ba mẹ',
      'Tin tuyệt đối không cần kiểm tra',
      'Lưu về máy để trêu bạn'
    ],
    correctIndex: 1,
    explanation: 'Cần kiểm chứng đa nguồn và báo người lớn khi gặp thông tin độc hại/nghi vấn.'
  },
  {
    id: 'g5-q3',
    emoji: '⚖️',
    question: 'Khi bác sĩ dùng AI gợi ý đọc phim X-quang, ai chịu trách nhiệm cuối cùng về kết quả chẩn đoán?',
    options: [
      'Bác sĩ (con người kiểm tra và ra quyết định cuối)',
      'Công ty bán màn hình máy tính',
      'Phần mềm AI tự chịu trách nhiệm',
      'Bệnh nhân tự chịu hết'
    ],
    correctIndex: 0,
    explanation: 'Con người luôn là chủ thể chịu trách nhiệm đạo đức và pháp lý cuối cùng.'
  },
  {
    id: 'g5-q4',
    emoji: '🤝',
    question: 'Thế nào là một hệ thống AI "Công bằng"?',
    options: [
      'Chỉ phục vụ tốt người sống ở thành phố lớn',
      'Phục vụ bình đẳng cho mọi người, không phân biệt giới tính, vùng miền, lứa tuổi hay hoàn cảnh',
      'Chỉ hiểu một giọng nói duy nhất',
      'Ưu tiên người trả nhiều tiền hơn trong bài thi'
    ],
    correctIndex: 1,
    explanation: 'AI công bằng phải phục vụ bình đẳng mọi nhóm người trong xã hội.'
  },
  {
    id: 'g5-q5',
    emoji: '🚀',
    question: 'Trong các tình huống sau, tình huống nào em cần DỨT KHOÁT TỪ CHỐI dùng AI?',
    options: [
      'Dùng AI luyện phát âm tiếng Anh',
      'Dùng AI ghép ảnh trêu chọc, bôi nhọ bạn cùng lớp',
      'Dùng AI tìm hiểu lịch sử Việt Nam',
      'Dùng AI cảnh báo thời tiết xấu'
    ],
    correctIndex: 1,
    explanation: 'Tuyệt đối không dùng AI gây hại, xúc phạm hay bắt nạt người khác.'
  },
  {
    id: 'g5-q6',
    emoji: '🧩',
    question: 'Khối lệnh nào đúng để điều khiển nhân vật trong Scratch theo kết quả AI?',
    options: [
      'Nếu <kết quả AI nhận dạng = "Biển Cấm"> thì <nói "Dừng lại!">',
      'Chỉ đặt mỗi hình nền sân khấu',
      'Xóa toàn bộ nhân vật',
      'Tắt loa máy tính'
    ],
    correctIndex: 0,
    explanation: 'Cấu trúc điều kiện Nếu... Thì... kết nối nhận dạng AI với hành động nhân vật.'
  },
  {
    id: 'g5-q7',
    emoji: '🔊',
    question: 'Công nghệ Text-to-Speech (TTS) trong AI dùng để làm gì?',
    options: [
      'Biến văn bản chữ viết thành giọng nói tự nhiên',
      'Biến nước thành hơi',
      'Vẽ tranh 3D tự động',
      'Nén tệp hình ảnh'
    ],
    correctIndex: 0,
    explanation: 'Text-to-Speech chuyển đổi văn bản thành âm thanh giọng nói.'
  },
  {
    id: 'g5-q8',
    emoji: '📸',
    question: 'Trên Teachable Machine, mỗi lớp nhãn (Class) ban đầu nên thu thập khoảng bao nhiêu ảnh chất lượng?',
    options: ['15–20 ảnh rõ nét, đa dạng góc chụp', 'Chỉ đúng 1 ảnh duy nhất', '0 ảnh cũng chạy được', '100 ảnh giống hệt nhau copy-paste'],
    correctIndex: 0,
    explanation: '15–20 ảnh rõ nét và đa dạng cho mỗi nhãn là mức khởi đầu tốt trên Teachable Machine.'
  },
  {
    id: 'g5-q9',
    emoji: '📈',
    question: 'Chỉ số Confidence Score (%) khi kiểm thử mô hình AI cho biết điều gì?',
    options: [
      'Mức độ chắc chắn (độ tin cậy) của mô hình khi dự đoán hình ảnh mới',
      'Phần trăm pin còn lại của laptop',
      'Tốc độ mạng Wi-Fi',
      'Dung lượng ổ cứng'
    ],
    correctIndex: 0,
    explanation: 'Confidence Score (%) thể hiện mức độ tin cậy của AI đối với nhãn dự đoán.'
  },
  {
    id: 'g5-q10',
    emoji: '🔗',
    question: 'Để đưa mô hình AI từ Teachable Machine vào chạy trong Scratch, em cần làm thao tác nào?',
    options: [
      'Xuất liên kết (Export Model → Link) rồi nhập link đó vào tiện ích AI trong Scratch',
      'Chụp ảnh màn hình Teachable Machine rồi in ra giấy',
      'Gửi email cho bạn bè',
      'Đổi tên file ảnh thành .mp3'
    ],
    correctIndex: 0,
    explanation: 'Export Link từ Teachable Machine là cầu nối trực tiếp sang Scratch.'
  }
];

export const GRADE_5_CONFIG: GradeConfig = {
  grade: 5,
  label: 'Lớp 5',
  subtitle: 'Đạo đức AI, Lập trình Scratch AI, Text-to-Speech & Tạo mô hình Teachable Machine',
  certTitle: 'NHÀ SÁNG TẠO AI XUẤT SẮC – LỚP 5',
  certSubtitle: 'Đã khám phá xuất sắc 12/12 trạm bài học Trí tuệ Nhân tạo Lớp 5',
  storageKey: 'hoc_vien_ai_lop5_completed_v1',
  zones: GRADE5_ZONES,
  stations: GRADE5_STATIONS,
  examQuestions: GRADE5_EXAM_QUESTIONS
};
