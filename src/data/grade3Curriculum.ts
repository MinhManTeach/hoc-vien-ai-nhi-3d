import type {
  ExamQuestion,
  GradeConfig,
  LessonStation,
  ThemeZone
} from './curriculumTypes';

export const GRADE3_ZONES: ThemeZone[] = [
  {
    id: 'theme1',
    code: 'Chủ đề 1',
    title: 'Dữ liệu là gì?',
    shortTitle: 'Khu 1: Dữ liệu',
    colorHex: '#0284c7',
    accentHex: '#38bdf8',
    floorColor: 0xe0f2fe,
    wallColor: 0xbae6fd,
    center: [-16, 0, -14],
    description: 'Thu thập dữ liệu cuộc sống, hiểu cách máy sắp xếp & dùng dữ liệu để dự đoán!'
  },
  {
    id: 'theme2',
    code: 'Chủ đề 2',
    title: 'Máy suy nghĩ từ dữ liệu',
    shortTitle: 'Khu 2: Suy luận',
    colorHex: '#059669',
    accentHex: '#34d399',
    floorColor: 0xd1fae5,
    wallColor: 0xa7f3d0,
    center: [0, 0, -26],
    description: 'Khám phá quy tắc Nếu... Thì..., sửa lỗi dự đoán và giúp máy thông minh hơn!'
  },
  {
    id: 'theme3',
    code: 'Chủ đề 3',
    title: 'Máy thông minh và trách nhiệm',
    shortTitle: 'Khu 3: Trách nhiệm',
    colorHex: '#d97706',
    accentHex: '#fbbf24',
    floorColor: 0xfef3c7,
    wallColor: 0xfde68a,
    center: [16, 0, -14],
    description: 'Hiểu ai chịu trách nhiệm khi AI sai và kết hợp nhịp nhàng giữa người & máy!'
  }
];

export const GRADE3_STATIONS: LessonStation[] = [
  {
    id: 'g3-bai-1',
    lessonNumber: 1,
    themeId: 'theme1',
    title: 'Bài 1: Dữ liệu trong cuộc sống',
    shortTitle: 'Dữ liệu quanh ta',
    emoji: '📊',
    robotName: 'Rô-bốt Thống Kê',
    robotImage: 'assets/robots/g3-bai-1.webp',
    modelKind: 'home-school-appliances',
    position: [-12, 0, -6],
    rotationY: 0.4,
    summary:
      'Dữ liệu là những con số, chữ viết, hình ảnh hay bảng biểu thu thập được từ cuộc sống (như đếm số học sinh thích môn Toán, đo chiều cao, ghi nhiệt độ).',
    ttsScript:
      'Chào mừng em đến với Lớp 3, Bài 1: Dữ liệu trong cuộc sống! Khi em khảo sát xem các bạn trong tổ thích ăn quả gì rồi ghi vào bảng số liệu hay vẽ biểu đồ cột, em đang thu thập dữ liệu đấy!',
    keyPoints: [
      { emoji: '📝', text: 'Thu thập dữ liệu: Đếm số lượng, khảo sát sở thích, đo đạc thực tế.' },
      { emoji: '📊', text: 'Biểu diễn dữ liệu: Bằng số, chữ, bảng số liệu hoặc biểu đồ cột.' },
      { emoji: '🌍', text: 'Dữ liệu là nguyên liệu đầu vào giúp con người và AI hiểu thế giới.' }
    ],
    bibiTip: 'Phân loại giúp Tít đâu là Dữ liệu Số và đâu là Dữ liệu Chữ nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Dữ liệu Số (đo đếm) hay Dữ liệu Chữ (tên gọi/mô tả)?',
      bucketA: { label: 'Dữ liệu Số', emoji: '🔢', color: '#0284c7' },
      bucketB: { label: 'Dữ liệu Chữ', emoji: '🔤', color: '#059669' },
      items: [
        { id: '1', label: 'Chiều cao 132 cm', emoji: '📏', correctBucket: 'A', feedback: 'Chuẩn! Số đo chiều cao là dữ liệu số.' },
        { id: '2', label: 'Màu yêu thích: Xanh dương', emoji: '🎨', correctBucket: 'B', feedback: 'Đúng rồi! Tên màu sắc là dữ liệu chữ.' },
        { id: '3', label: 'Số bạn thích môn Tin học: 18 bạn', emoji: '👩‍💻', correctBucket: 'A', feedback: 'Chính xác! Số lượng đếm được là dữ liệu số.' },
        { id: '4', label: 'Tên trường: Tiểu học Thạnh An', emoji: '🏫', correctBucket: 'B', feedback: 'Tuyệt vời! Tên riêng là dữ liệu chữ.' }
      ]
    }
  },
  {
    id: 'g3-bai-2',
    lessonNumber: 2,
    themeId: 'theme1',
    title: 'Bài 2: Máy hiểu dữ liệu',
    shortTitle: 'Máy xử lý dữ liệu',
    emoji: '⚡',
    robotName: 'Rô-bốt Sắp Xếp',
    robotImage: 'assets/robots/g3-bai-2.webp',
    modelKind: 'smart-vacuum-lamp',
    position: [-21, 0, -10],
    rotationY: 0.7,
    summary:
      'Máy tính có khả năng ghi nhớ lượng lớn dữ liệu, sắp xếp (tăng dần, giảm dần, theo bảng chữ cái) và tìm giá trị lớn nhất/nhỏ nhất chỉ trong chớp mắt!',
    ttsScript:
      'Bài 2: Máy hiểu dữ liệu! Nếu phải sắp xếp tên 500 học sinh theo bảng chữ cái A B C bằng tay sẽ rất lâu, nhưng máy tính làm chỉ trong chưa tới một giây!',
    keyPoints: [
      { emoji: '💾', text: 'Lưu trữ khổng lồ: Nhớ hàng triệu con số, bức ảnh không bị quên.' },
      { emoji: '🔠', text: 'Sắp xếp siêu nhanh: Theo bảng chữ cái, từ nhỏ đến lớn hoặc ngược lại.' },
      { emoji: '🔎', text: 'Tìm kiếm tức thì: Tìm điểm cao nhất, thấp nhất trong bảng dữ liệu.' }
    ],
    bibiTip: 'Chọn việc mà máy tính xử lý dữ liệu NHANH HƠN con người rất nhiều nhé!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn TẤT CẢ những việc máy tính xử lý dữ liệu nhanh vượt trội:',
      options: [
        { id: 'a', label: 'Sắp xếp tên 1.000 học sinh theo thứ tự bảng chữ cái trong 1 giây', emoji: '⚡', isCorrect: true, feedback: 'Chuẩn! Máy sắp xếp dữ liệu cực nhanh.' },
        { id: 'b', label: 'Tìm điểm cao nhất trong bảng điểm của cả trường', emoji: '🏆', isCorrect: true, feedback: 'Đúng rồi! Tìm giá trị lớn nhất là thế mạnh của máy.' },
        { id: 'c', label: 'Cảm nhận hương vị ngọt ngào của quả xoài chín', emoji: '🥭', isCorrect: false, feedback: 'Máy tính không có vị giác để nếm đồ ăn đâu!' }
      ]
    }
  },
  {
    id: 'g3-bai-3',
    lessonNumber: 3,
    themeId: 'theme1',
    title: 'Bài 3: Dữ liệu giúp máy dự đoán',
    shortTitle: 'Dữ liệu & Dự đoán',
    emoji: '🔮',
    robotName: 'Rô-bốt Dự Báo',
    robotImage: 'assets/robots/g3-bai-3.webp',
    modelKind: 'camera-gate',
    position: [-22, 0, -18],
    rotationY: 1.3,
    summary:
      'Máy móc học từ dữ liệu quan sát trong QUÁ KHỨ để đưa ra DỰ ĐOÁN về tương lai (như dự báo thời tiết, gợi ý video em thích). Dữ liệu càng đúng thì dự đoán càng chuẩn!',
    ttsScript:
      'Bài 3: Dữ liệu giúp máy dự đoán! Nhờ ghi lại dữ liệu mây, gió, nhiệt độ nhiều năm qua, máy tính dự đoán được ngày mai trời nắng hay mưa để em mang áo mưa kịp thời!',
    keyPoints: [
      { emoji: '📜', text: 'Dữ liệu quá khứ là cơ sở để máy tìm ra quy luật.' },
      { emoji: '🌦️', text: 'Ứng dụng: Dự báo thời tiết, dự đoán kẹt xe, gợi ý bài học phù hợp.' },
      { emoji: '🎯', text: 'Tập dữ liệu huấn luyện đầy đủ & chính xác → Dự đoán đúng đắn.' }
    ],
    bibiTip: 'Ghép Dữ liệu quá khứ bên trái với Dự đoán hợp lý bên phải nào!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Dữ liệu quan sát với Dự đoán đúng:',
      pairs: [
        { id: 'd1', leftLabel: 'Mây đen dày đặc, gió lạnh thổi mạnh', leftEmoji: '🌩️', rightLabel: 'Sắp có mưa to, nên mang áo mưa', rightEmoji: '☔' },
        { id: 'd2', leftLabel: '7 ngày qua em hay nghe nhạc thiếu nhi', leftEmoji: '🎵', rightLabel: 'Gợi ý thêm bài hát thiếu nhi mới', rightEmoji: '🎧' },
        { id: 'd3', leftLabel: 'Lúc 7h sáng cổng trường luôn đông xe', leftEmoji: '🚲', rightLabel: 'Nên đi sớm 10 phút tránh tắc đường', rightEmoji: '⏰' }
      ]
    }
  },
  {
    id: 'g3-bai-4',
    lessonNumber: 4,
    themeId: 'theme1',
    title: 'Bài 4: Bảng ghim dự đoán',
    shortTitle: 'Biểu đồ 2 thuộc tính',
    emoji: '📌',
    robotName: 'Rô-bốt Tọa Độ',
    robotImage: 'assets/robots/g3-bai-4.webp',
    modelKind: 'smart-speaker',
    position: [-14, 0, -21],
    rotationY: 2.1,
    summary:
      'Ta có thể đặt dữ liệu có 2 thuộc tính (ví dụ: Nhiệt độ °C và Độ ẩm %) lên mặt phẳng bảng ghim. Những điểm nằm gần nhau thường có kết quả dự đoán giống nhau!',
    ttsScript:
      'Bài 4: Bảng ghim dự đoán! Khi chấm các ngày nắng và ngày mưa lên bảng theo 2 trục Nhiệt độ và Độ ẩm, em sẽ thấy các ngày mưa tụ lại một vùng, giúp máy đoán ngày mới rất dễ!',
    keyPoints: [
      { emoji: '🌡️', text: 'Biểu diễn 2 thuộc tính: Trục ngang (Nhiệt độ °C) và Trục dọc (Độ ẩm %).' },
      { emoji: '📌', text: 'Các điểm cùng loại (Nắng hoặc Mưa) thường gom thành từng cụm gần nhau.' },
      { emoji: '🧭', text: 'Điểm mới rơi vào cụm nào → Dự đoán thuộc nhóm đó.' }
    ],
    bibiTip: 'Thử đóng vai máy học đoán thời tiết trên Bảng ghim nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Trên bảng ghim, cụm "Nắng" ở vùng 33°C – Độ ẩm 55%, cụm "Mưa" ở vùng 24°C – Độ ẩm 90%. Hôm nay 25°C và Độ ẩm 88%, máy dự đoán thế nào?',
      options: [
        { id: 'a', label: 'Trời nắng gắt ☀️', emoji: '☀️', isCorrect: false, feedback: '25°C và độ ẩm 88% nằm xa cụm Nắng rồi!' },
        { id: 'b', label: 'Có khả năng Mưa 🌧️ (vì nằm sát cụm Mưa)', emoji: '🌧️', isCorrect: true, feedback: 'Chuẩn xác! Điểm mới nằm ngay gần cụm dữ liệu Mưa.' },
        { id: 'c', label: 'Tuyết rơi dày ❄️', emoji: '❄️', isCorrect: false, feedback: '25°C ấm lắm, không có tuyết rơi đâu!' }
      ]
    }
  },
  {
    id: 'g3-bai-5',
    lessonNumber: 5,
    themeId: 'theme2',
    title: 'Bài 5: Quyết định dựa trên dữ liệu',
    shortTitle: 'Đặc điểm & Quyết định',
    emoji: '🧩',
    robotName: 'Rô-bốt Thám Tử',
    robotImage: 'assets/robots/g3-bai-5.webp',
    modelKind: 'waiter-robot',
    position: [-7, 0, -25],
    rotationY: 0.3,
    summary:
      'Để nhận dạng đồ vật chính xác, máy dựa vào nhiều đặc điểm dữ liệu cùng lúc: hình dạng, màu sắc, kích thước, bề mặt, chất liệu và họa tiết.',
    ttsScript:
      'Chào mừng tới Khu 2! Bài 5: Quyết định dựa trên dữ liệu. Quả bóng rổ màu cam, hình cầu, bề mặt sần sùi, chất liệu cao su — càng nhiều đặc điểm rõ ràng, máy quyết định càng đúng!',
    keyPoints: [
      { emoji: '🔍', text: 'Tập hợp đặc điểm: Hình dạng, màu sắc, kích thước, chất liệu, bề mặt.' },
      { emoji: '⚖️', text: 'Kết hợp nhiều đặc điểm giúp phân biệt các vật gần giống nhau.' }
    ],
    bibiTip: 'Ghép Bộ đặc điểm dữ liệu với Đồ vật tương ứng nào!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Đặc điểm dữ liệu với Đồ vật đúng:',
      pairs: [
        { id: 'v1', leftLabel: 'Hình cầu, màu cam, bề mặt có rãnh sần', leftEmoji: '🟠', rightLabel: 'Quả bóng rổ', rightEmoji: '🏀' },
        { id: 'v2', leftLabel: 'Hình chữ nhật, bằng gỗ/nhựa, có vạch chia cm', leftEmoji: '📐', rightLabel: 'Cây thước kẻ', rightEmoji: '📏' },
        { id: 'v3', leftLabel: 'Mềm mại, có lông bông, hình chú gấu', leftEmoji: '🧶', rightLabel: 'Gấu bông', rightEmoji: '🧸' }
      ]
    }
  },
  {
    id: 'g3-bai-6',
    lessonNumber: 6,
    themeId: 'theme2',
    title: 'Bài 6: Máy quyết định có giống em không?',
    shortTitle: 'Người vs Máy nhận dạng',
    emoji: '🤔',
    robotName: 'Rô-bốt So Sánh',
    robotImage: 'assets/robots/g3-bai-6.webp',
    modelKind: 'keyword-console',
    position: [-2, 0, -32],
    rotationY: 0.0,
    summary:
      'Con người nhận ra đồ vật dù bị lật ngược, che khuất một phần hay hơi biến dạng. Máy tính dễ bị lúng túng và quyết định sai trước hình mới lạ hoặc bị xoay ngược!',
    ttsScript:
      'Bài 6: Máy quyết định có giống em không? Em nhìn chiếc cốc đặt úp ngược vẫn nhận ra là chiếc cốc. Còn máy tính nếu chưa học ảnh cốc úp ngược sẽ rất dễ đoán nhầm đấy!',
    keyPoints: [
      { emoji: '🧠', text: 'Con người: Linh hoạt, nhận ra vật dù xoay ngược hoặc che khuất.' },
      { emoji: '🤖', text: 'Máy tính: Dễ nhầm khi vật bị biến dạng, lật ngược hoặc góc nhìn lạ.' }
    ],
    bibiTip: 'Chọn nhận xét ĐÚNG về sự khác biệt giữa Em và Máy tính nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Khi đưa một chiếc ô tô đồ chơi đặt LẬT NGƯỢC cho máy chưa từng học góc này, điều gì dễ xảy ra?',
      options: [
        { id: 'a', label: 'Máy vẫn hiểu ngay vì máy thông minh hơn con người mọi mặt', emoji: '🚀', isCorrect: false, feedback: 'Máy phụ thuộc dữ liệu đã học nên góc lật ngược rất dễ làm máy nhầm!' },
        { id: 'b', label: 'Máy dễ đoán sai hoặc bối rối, còn con người vẫn nhận ra ngay', emoji: '💡', isCorrect: true, feedback: 'Chính xác! Con người suy luận linh hoạt hơn máy khi gặp góc nhìn lạ.' },
        { id: 'c', label: 'Máy tự chạy đi mua ô tô mới', emoji: '🛒', isCorrect: false, feedback: 'Haha, máy không tự làm vậy đâu!' }
      ]
    }
  },
  {
    id: 'g3-bai-7',
    lessonNumber: 7,
    themeId: 'theme2',
    title: 'Bài 7: Máy có dự đoán sai không?',
    shortTitle: 'Vì sao máy đoán sai?',
    emoji: '⚠️',
    robotName: 'Rô-bốt Sửa Sai',
    robotImage: 'assets/robots/g3-bai-7.webp',
    modelKind: 'speech-booth',
    position: [3, 0, -32],
    rotationY: -0.2,
    summary:
      'Máy tính hoàn toàn có thể dự đoán sai khi tập dữ liệu huấn luyện có quá ít mẫu, bị mờ, sai nhãn hoặc thiếu sự đa dạng!',
    ttsScript:
      'Bài 7: Máy có dự đoán sai không? Câu trả lời là CÓ! Nếu dữ liệu đầu vào ít ỏi, chụp tối hoặc bị gắn nhầm tên, máy sẽ đưa ra kết quả sai ngay!',
    keyPoints: [
      { emoji: '📉', text: 'Quá ít dữ liệu mẫu → Máy đoán mò, độ chính xác thấp.' },
      { emoji: '🏷️', text: 'Gắn sai nhãn hoặc thiếu đa dạng → Máy học lệch và dự đoán nhầm.' }
    ],
    bibiTip: 'Phân loại giúp Tít đâu là Nguyên nhân làm máy đoán sai và đâu là Cách làm đúng!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Nguyên nhân gây SAI hay Cách dạy ĐÚNG?',
      bucketA: { label: 'Làm máy đoán SAI', emoji: '⚠️', color: '#dc2626' },
      bucketB: { label: 'Giúp máy đoán ĐÚNG', emoji: '✅', color: '#16a34a' },
      items: [
        { id: '1', label: 'Chỉ nạp 2 tấm ảnh mờ cho mỗi loại quả', emoji: '🌫️', correctBucket: 'A', feedback: 'Đúng! Quá ít ảnh mờ làm máy đoán sai.' },
        { id: '2', label: 'Nạp 30 ảnh rõ nét ở nhiều góc chụp khác nhau', emoji: '📸', correctBucket: 'B', feedback: 'Tuyệt vời! Dữ liệu nhiều và đa dạng giúp máy chuẩn xác.' },
        { id: '3', label: 'Gắn nhầm nhãn Quả Lê thành Quả Táo', emoji: '🏷️', correctBucket: 'A', feedback: 'Chính xác! Sai nhãn khiến máy học sai theo.' },
        { id: '4', label: 'Kiểm tra kỹ nhãn tên trước khi cho máy học', emoji: '🔍', correctBucket: 'B', feedback: 'Chuẩn luôn! Kiểm tra dữ liệu sạch rất quan trọng.' }
      ]
    }
  },
  {
    id: 'g3-bai-8',
    lessonNumber: 8,
    themeId: 'theme2',
    title: 'Bài 8: Em giúp máy thông minh hơn',
    shortTitle: 'Nâng cấp dữ liệu',
    emoji: '🚀',
    robotName: 'Rô-bốt Huấn Luyện',
    robotImage: 'assets/robots/g3-bai-8.webp',
    modelKind: 'smart-kitchen',
    position: [7, 0, -25],
    rotationY: -0.3,
    summary:
      'Em có thể nâng cấp độ thông minh cho máy (như trên Teachable Machine) bằng cách bổ sung nhiều hình ảnh đa dạng về kiểu dáng, góc chụp và ánh sáng!',
    ttsScript:
      'Bài 8: Em giúp máy thông minh hơn! Muốn máy nhận ra bàn tay kéo-búa-bao của mọi bạn trong lớp, em cần chụp bàn tay ở nhiều góc nghiêng, ánh sáng và khoảng cách khác nhau!',
    keyPoints: [
      { emoji: '📸', text: 'Bổ sung ảnh đa dạng góc chụp (thẳng, nghiêng trái, nghiêng phải).' },
      { emoji: '💡', text: 'Đa dạng ánh sáng và phông nền để máy nhận diện tốt ngoài đời thật.' }
    ],
    bibiTip: 'Chọn những cách giúp nâng cấp tập dữ liệu cho mô hình AI thật xịn!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn TẤT CẢ cách giúp máy nhận dạng "Kéo – Búa – Bao" thông minh hơn:',
      options: [
        { id: 'a', label: 'Chụp thêm ảnh bàn tay của nhiều bạn khác nhau trong lớp', emoji: '🖐️', isCorrect: true, feedback: 'Chuẩn! Nhiều người làm mẫu giúp máy nhận diện tốt hơn.' },
        { id: 'b', label: 'Chụp ở nhiều góc nghiêng và khoảng cách gần – xa', emoji: '📐', isCorrect: true, feedback: 'Tuyệt vời! Đa dạng góc chụp giúp giảm lỗi.' },
        { id: 'c', label: 'Tắt hết đèn chụp trong bóng tối cho nhanh', emoji: '🌑', isCorrect: false, feedback: 'Chụp tối om máy không thấy rõ ngón tay đâu!' }
      ]
    }
  },
  {
    id: 'g3-bai-9',
    lessonNumber: 9,
    themeId: 'theme2',
    title: 'Bài 9: Mô hình máy suy luận',
    shortTitle: 'Quy tắc Nếu... Thì...',
    emoji: '⚙️',
    robotName: 'Rô-bốt Logic',
    robotImage: 'assets/robots/g3-bai-9.webp',
    modelKind: 'buddy-robot-script',
    position: [12, 0, -6],
    rotationY: -0.4,
    summary:
      'Máy suy luận hoạt động theo 3 bước logic: Đầu vào (Nếu có điều kiện...) → Xử lý theo quy tắc → Đầu ra (Thì thực hiện hành động...).',
    ttsScript:
      'Chào mừng tới Khu 3! Bài 9: Mô hình máy suy luận. Ví dụ: Nếu trời mưa và độ ẩm cao, Thì máy nhắc em mang áo mưa. Quy tắc Nếu - Thì càng rõ ràng, máy chạy càng chuẩn!',
    keyPoints: [
      { emoji: '➡️', text: 'Đầu vào (Nếu...): Tín hiệu cảm biến hoặc thông tin người dùng nhập.' },
      { emoji: '⚙️', text: 'Xử lý: Kiểm tra quy tắc logic được cài đặt.' },
      { emoji: '✅', text: 'Đầu ra (Thì...): Hành động hoặc lời khuyên máy đưa ra.' }
    ],
    bibiTip: 'Ghép vế NẾU (Đầu vào) với vế THÌ (Đầu ra) đúng quy tắc logic nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép điều kiện NẾU với kết quả THÌ phù hợp:',
      pairs: [
        { id: 'l1', leftLabel: 'Nếu nhiệt độ phòng > 32°C', leftEmoji: '🥵', rightLabel: 'Thì tự động bật quạt mát', rightEmoji: '🌀' },
        { id: 'l2', leftLabel: 'Nếu đèn giao thông màu ĐỎ', leftEmoji: '🔴', rightLabel: 'Thì các xe phải dừng lại', rightEmoji: '🛑' },
        { id: 'l3', leftLabel: 'Nếu đất chậu cây bị khô', leftEmoji: '🌱', rightLabel: 'Thì mở vòi tưới nước cho cây', rightEmoji: '🚿' }
      ]
    }
  },
  {
    id: 'g3-bai-10',
    lessonNumber: 10,
    themeId: 'theme3',
    title: 'Bài 10: Hoạt động của máy suy luận',
    shortTitle: 'Suy luận chuẩn xác',
    emoji: '🧠',
    robotName: 'Rô-bốt Quy Tắc',
    robotImage: 'assets/robots/g3-bai-10.webp',
    modelKind: 'safety-shield',
    position: [21, 0, -10],
    rotationY: -0.9,
    summary:
      'Máy tính bắt chước khả năng suy luận logic của con người. Khi các quy tắc Nếu – Thì được viết rõ ràng và đầy đủ, máy sẽ phản hồi chính xác tuyệt đối!',
    ttsScript:
      'Bài 10: Hoạt động của máy suy luận! Nếu quy tắc viết mơ hồ thì máy sẽ lúng túng; còn khi quy tắc rõ ràng từng bước, máy suy luận cực nhanh và chuẩn!',
    keyPoints: [
      { emoji: '📋', text: 'Quy tắc càng rõ ràng, không mâu thuẫn → Kết quả càng chuẩn.' },
      { emoji: '🔄', text: 'Máy kiểm tra lần lượt từng điều kiện từ trên xuống dưới.' }
    ],
    bibiTip: 'Thử làm Máy Suy Luận giải bài toán chọn trang phục nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Quy tắc của máy: "Nếu trời lạnh < 18°C thì mặc áo ấm; Nếu trời mưa thì mang ô". Hôm nay 15°C và trời không mưa, máy khuyên gì?',
      options: [
        { id: 'a', label: 'Mặc áo ấm 🧥', emoji: '🧥', isCorrect: true, feedback: 'Chuẩn xác! 15°C nhỏ hơn 18°C và không mưa nên chỉ cần mặc áo ấm.' },
        { id: 'b', label: 'Mang ô đi che nắng ☂️', emoji: '☂️', isCorrect: false, feedback: 'Trời không mưa mà, điều kiện mang ô chưa kích hoạt!' },
        { id: 'c', label: 'Mặc áo cộc tay đi bơi 🏊', emoji: '🏊', isCorrect: false, feedback: '15°C lạnh lắm, phải mặc áo ấm chứ!' }
      ]
    }
  },
  {
    id: 'g3-bai-11',
    lessonNumber: 11,
    themeId: 'theme3',
    title: 'Bài 11: AI hay con người chịu trách nhiệm?',
    shortTitle: 'Con người chịu trách nhiệm',
    emoji: '⚖️',
    robotName: 'Rô-bốt Trách Nhiệm',
    robotImage: 'assets/robots/g3-bai-11.webp',
    modelKind: 'emotion-display',
    position: [20, 0, -19],
    rotationY: -1.7,
    summary:
      'Khi máy thông minh AI hoạt động sai hoặc gây sự cố, CON NGƯỜI (người lập trình tạo ra AI và người sử dụng AI) mới là chủ thể phải chịu trách nhiệm, máy móc không thể chịu trách nhiệm thay!',
    ttsScript:
      'Bài 11: AI hay con người chịu trách nhiệm? Máy móc không có ý thức hay trách nhiệm pháp lý. Nếu người dùng tin mù quáng vào kết quả sai của AI gây hậu quả, người dùng và người chế tạo phải chịu trách nhiệm!',
    keyPoints: [
      { emoji: '👨‍💻', text: 'Người tạo/dạy AI: Chịu trách nhiệm về dữ liệu và thuật toán an toàn.' },
      { emoji: '🙋', text: 'Người sử dụng AI: Phải kiểm tra kết quả trước khi dùng, không đổ lỗi cho máy.' }
    ],
    bibiTip: 'Chọn đáp án ĐÚNG về trách nhiệm khi dùng AI nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Bạn Nam dùng AI dịch sai một câu tiếng Anh rồi nộp bài luôn không kiểm tra, bị điểm kém. Ai là người chịu trách nhiệm?',
      options: [
        { id: 'a', label: 'Chiếc máy tính phải chịu trách nhiệm vì máy dịch sai', emoji: '💻', isCorrect: false, feedback: 'Máy tính không biết tự kiểm tra hay chịu trách nhiệm thay em đâu!' },
        { id: 'b', label: 'Bạn Nam (người sử dụng không kiểm tra kỹ) phải chịu trách nhiệm', emoji: '🙋', isCorrect: true, feedback: 'Chính xác! Con người luôn chịu trách nhiệm cuối cùng khi dùng AI.' },
        { id: 'c', label: 'Không ai chịu trách nhiệm cả', emoji: '🤷', isCorrect: false, feedback: 'Mọi hành động đều cần người chịu trách nhiệm rõ ràng.' }
      ]
    }
  },
  {
    id: 'g3-bai-12',
    lessonNumber: 12,
    themeId: 'theme3',
    title: 'Bài 12: Con người và máy thông minh cùng kết hợp',
    shortTitle: 'Hợp tác Người & Máy',
    emoji: '🤝',
    robotName: 'Rô-bốt Đồng Hành',
    robotImage: 'assets/robots/g3-bai-12.webp',
    modelKind: 'study-companion',
    position: [13, 0, -21],
    rotationY: -2.4,
    summary:
      'Máy tính giỏi tính toán, ghi nhớ và làm việc lặp lại; còn CON NGƯỜI giỏi yêu thương, thấu cảm, sáng tạo sâu sắc và ứng biến linh hoạt. Hai bên kết hợp sẽ tạo nên điều kỳ diệu!',
    ttsScript:
      'Bài 12: Con người và máy thông minh cùng kết hợp! Máy là trợ thủ tuyệt vời nhưng không bao giờ thay thế được trái tim yêu thương, sự sáng tạo và tình bạn giữa con người với nhau!',
    keyPoints: [
      { emoji: '⚡', text: 'Thế mạnh của Máy: Tính nhanh, nhớ lâu, tìm kiếm, làm việc lặp đi lặp lại.' },
      { emoji: '❤️', text: 'Thế mạnh của Con người: Yêu thương, thấu cảm, sáng tạo, đạo đức, ứng biến.' }
    ],
    bibiTip: 'Phân loại việc nào là Thế mạnh của Máy, việc nào chỉ Con người làm được!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng thế mạnh của Máy hay thế mạnh riêng của Con người:',
      bucketA: { label: 'Thế mạnh của Máy', emoji: '🤖', color: '#0284c7' },
      bucketB: { label: 'Thế mạnh Con người', emoji: '❤️', color: '#e11d48' },
      items: [
        { id: '1', label: 'Tính cộng trừ 10.000 phép tính trong 1 giây', emoji: '🧮', correctBucket: 'A', feedback: 'Đúng! Tính toán siêu tốc là thế mạnh của máy.' },
        { id: '2', label: 'An ủi, ôm bạn thật chặt khi bạn đang buồn', emoji: '🫂', correctBucket: 'B', feedback: 'Ấm áp quá! Chỉ con người mới có sự thấu cảm thật sự.' },
        { id: '3', label: 'Sáng tác bài thơ tặng mẹ bằng tình cảm chân thành', emoji: '💐', correctBucket: 'B', feedback: 'Tuyệt vời! Sáng tạo xuất phát từ trái tim thuộc về con người.' },
        { id: '4', label: 'Tìm một từ khóa trong cuốn từ điển dày 1.000 trang', emoji: '🔎', correctBucket: 'A', feedback: 'Chính xác! Máy tìm kiếm dữ liệu rất nhanh.' }
      ]
    }
  }
];

export const GRADE3_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'g3-q1',
    emoji: '📊',
    question: 'Hoạt động nào sau đây là thu thập dữ liệu trong cuộc sống?',
    options: [
      'Đếm số bạn thích bóng đá trong lớp và ghi vào bảng',
      'Ngồi mơ mộng không ghi chép gì',
      'Tắt máy tính đi ngủ',
      'Giấu quyển vở vào cặp'
    ],
    correctIndex: 0,
    explanation: 'Đo đếm, khảo sát và ghi lại vào bảng là thu thập dữ liệu.'
  },
  {
    id: 'g3-q2',
    emoji: '⚡',
    question: 'Máy tính có khả năng vượt trội nào khi làm việc với dữ liệu?',
    options: [
      'Nếm vị ngọt của hoa quả',
      'Lưu trữ lượng lớn, sắp xếp và tìm giá trị lớn nhất/nhỏ nhất cực nhanh',
      'Biết buồn vui giống hệt con người',
      'Tự lớn lên như cây cối'
    ],
    correctIndex: 1,
    explanation: 'Máy tính lưu trữ, sắp xếp và tìm kiếm dữ liệu chỉ trong nháy mắt.'
  },
  {
    id: 'g3-q3',
    emoji: '🔮',
    question: 'Máy tính dựa vào đâu để dự đoán thời tiết ngày mai?',
    options: [
      'Đoán bừa ngẫu nhiên',
      'Dữ liệu quan sát nhiệt độ, độ ẩm, mây gió trong quá khứ',
      'Hỏi bạn học sinh lớp 1',
      'Xem màu áo của người dùng'
    ],
    correctIndex: 1,
    explanation: 'Dữ liệu quá khứ chính xác giúp máy tìm quy luật và dự đoán tương lai.'
  },
  {
    id: 'g3-q4',
    emoji: '📌',
    question: 'Trên biểu đồ Bảng ghim 2 thuộc tính (Nhiệt độ & Độ ẩm), một ngày mới nằm ngay trong cụm "Mưa" thì máy sẽ dự đoán gì?',
    options: ['Trời nắng nóng', 'Khả năng có Mưa', 'Không dự đoán được', 'Trời có cầu vồng'],
    correctIndex: 1,
    explanation: 'Điểm dữ liệu rơi gần cụm nào thì có xu hướng thuộc nhóm đó.'
  },
  {
    id: 'g3-q5',
    emoji: '🧩',
    question: 'Để nhận dạng chính xác một đồ vật, máy dựa vào yếu tố nào?',
    options: [
      'Chỉ dựa vào tên của chủ sở hữu',
      'Tập hợp nhiều đặc điểm: hình dạng, màu sắc, kích thước, chất liệu, bề mặt',
      'Giá tiền của món đồ',
      'Ngày sản xuất'
    ],
    correctIndex: 1,
    explanation: 'Càng nhiều đặc điểm dữ liệu rõ ràng, máy phân biệt càng chuẩn.'
  },
  {
    id: 'g3-q6',
    emoji: '🤔',
    question: 'So với con người, máy tính dễ bị sai khi nào?',
    options: [
      'Khi gặp đồ vật bị lật ngược, che khuất hoặc góc nhìn mới lạ chưa từng học',
      'Khi thực hiện phép cộng 2 + 3',
      'Khi sắp xếp 10 số theo thứ tự tăng dần',
      'Khi lưu một bức ảnh rõ nét'
    ],
    correctIndex: 0,
    explanation: 'Máy dễ nhầm trước các tình huống biến dạng, lật ngược chưa có trong dữ liệu học.'
  },
  {
    id: 'g3-q7',
    emoji: '⚠️',
    question: 'Vì sao tập dữ liệu quá ít mẫu lại khiến máy dự đoán sai?',
    options: [
      'Vì máy chưa đủ ví dụ đa dạng để hiểu hết các trường hợp thực tế',
      'Vì ít mẫu nên máy chạy quá nhanh',
      'Vì màn hình bị tối',
      'Vì bàn phím bị kẹt'
    ],
    correctIndex: 0,
    explanation: 'Dữ liệu ít và thiếu đa dạng làm máy học phiến diện và dễ nhầm.'
  },
  {
    id: 'g3-q8',
    emoji: '🚀',
    question: 'Để giúp mô hình AI nhận diện ảnh thông minh hơn, em nên làm gì?',
    options: [
      'Xóa bớt ảnh đi chỉ giữ lại 1 tấm',
      'Bổ sung nhiều ảnh đa dạng về góc chụp, kiểu dáng và ánh sáng',
      'Gắn nhầm nhãn cho vui',
      'Chụp toàn ảnh mờ'
    ],
    correctIndex: 1,
    explanation: 'Dữ liệu phong phú về góc chụp và ánh sáng giúp AI chính xác hơn.'
  },
  {
    id: 'g3-q9',
    emoji: '⚙️',
    question: 'Mô hình máy suy luận hoạt động theo cấu trúc logic nào?',
    options: [
      'Đầu vào (Nếu...) → Xử lý theo quy tắc → Đầu ra (Thì...)',
      'Đầu ra → Bỏ qua quy tắc → Đầu vào',
      'Không cần đầu vào cũng tự ra kết quả',
      'Chỉ cần trang trí đẹp'
    ],
    correctIndex: 0,
    explanation: 'Quy tắc logic Nếu... Thì... là nền tảng của máy suy luận.'
  },
  {
    id: 'g3-q10',
    emoji: '⚖️',
    question: 'Khi hệ thống AI mắc lỗi hoặc gây sự cố, ai là người phải chịu trách nhiệm?',
    options: [
      'Con người (người lập trình tạo ra AI và người sử dụng)',
      'Bản thân con rô-bốt hoặc phần mềm AI',
      'Dây cáp mạng',
      'Không ai cả'
    ],
    correctIndex: 0,
    explanation: 'Chỉ con người mới có trách nhiệm đạo đức và pháp lý; AI chỉ là công cụ.'
  }
];

export const GRADE_3_CONFIG: GradeConfig = {
  grade: 3,
  label: 'Lớp 3',
  subtitle: 'Dữ liệu, Biểu đồ dự đoán, Quy tắc Nếu – Thì & Trách nhiệm AI',
  certTitle: 'NHÀ KHOA HỌC DỮ LIỆU NHÍ – LỚP 3',
  certSubtitle: 'Đã khám phá xuất sắc 12/12 trạm bài học Trí tuệ Nhân tạo Lớp 3',
  storageKey: 'hoc_vien_ai_lop3_completed_v1',
  zones: GRADE3_ZONES,
  stations: GRADE3_STATIONS,
  examQuestions: GRADE3_EXAM_QUESTIONS
};
