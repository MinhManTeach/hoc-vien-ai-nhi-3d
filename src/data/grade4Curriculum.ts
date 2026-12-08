import type {
  ExamQuestion,
  GradeConfig,
  LessonStation,
  ThemeZone
} from './curriculumTypes';

export const GRADE4_ZONES: ThemeZone[] = [
  {
    id: 'theme1',
    code: 'Chủ đề 1',
    title: 'AI quanh em',
    shortTitle: 'Khu 1: AI quanh em',
    colorHex: '#0284c7',
    accentHex: '#38bdf8',
    floorColor: 0xe0f2fe,
    wallColor: 0xbae6fd,
    center: [-16, 0, -14],
    description: 'Khám phá AI trong học tập, hỗ trợ người yếu thế và ước mơ nghề nghiệp!'
  },
  {
    id: 'theme2',
    code: 'Chủ đề 2',
    title: 'An toàn với AI',
    shortTitle: 'Khu 2: An toàn AI',
    colorHex: '#059669',
    accentHex: '#34d399',
    floorColor: 0xd1fae5,
    wallColor: 0xa7f3d0,
    center: [0, 0, -26],
    description: 'Bảo vệ bí mật thông tin cá nhân và xây dựng ngôi trường AI an toàn, hạnh phúc!'
  },
  {
    id: 'theme3',
    code: 'Chủ đề 3',
    title: 'Dự án AI của em',
    shortTitle: 'Khu 3: Dự án AI',
    colorHex: '#d97706',
    accentHex: '#fbbf24',
    floorColor: 0xfef3c7,
    wallColor: 0xfde68a,
    center: [16, 0, -14],
    description: 'Lên ý tưởng, tạo nhãn dữ liệu, sửa lỗi logic và trình bày dự án AI của em!'
  }
];

export const GRADE4_STATIONS: LessonStation[] = [
  {
    id: 'g4-bai-1',
    lessonNumber: 1,
    themeId: 'theme1',
    title: 'Bài 1: AI xung quanh chúng ta',
    shortTitle: 'AI quanh ta',
    emoji: '🌐',
    robotName: 'Rô-bốt Đời Sống',
    robotImage: 'assets/robots/g4-bai-1.webp',
    modelKind: 'home-school-appliances',
    position: [-12, 0, -6],
    rotationY: 0.4,
    summary:
      'AI hiện diện quanh ta qua nhận diện khuôn mặt, trợ lý giọng nói, gợi ý đường đi, giúp tiết kiệm thời gian và luôn hoạt động dưới sự kiểm soát của con người.',
    ttsScript:
      'Chào mừng em đến với Lớp 4, Bài 1: AI xung quanh chúng ta! Từ mở khóa khuôn mặt trên điện thoại đến loa thông minh hỏi thời tiết, AI giúp cuộc sống tiện lợi hơn nhưng con người luôn là người kiểm soát!',
    keyPoints: [
      { emoji: '📱', text: 'Nhận diện khuôn mặt, giọng nói, chỉ đường thông minh.' },
      { emoji: '⏱️', text: 'Lợi ích: Tiết kiệm thời gian, công sức cho con người.' }
    ],
    bibiTip: 'Phân loại giúp Tít thiết bị nào CÓ ứng dụng AI và đồ dùng nào KHÔNG có AI nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Thiết bị có AI hay Đồ dùng thường?',
      bucketA: { label: 'Có ứng dụng AI', emoji: '🤖', color: '#0284c7' },
      bucketB: { label: 'Đồ dùng thường', emoji: '🔧', color: '#64748b' },
      items: [
        { id: '1', label: 'Bản đồ thông minh tự tìm đường tránh tắc xe', emoji: '🗺️', correctBucket: 'A', feedback: 'Đúng! Bản đồ dùng AI dự đoán giao thông.' },
        { id: '2', label: 'Chiếc compa vẽ hình tròn bằng tay', emoji: '📐', correctBucket: 'B', feedback: 'Chính xác! Compa là dụng cụ cơ học thường.' },
        { id: '3', label: 'Camera nhận diện khuôn mặt mở cổng trường', emoji: '📷', correctBucket: 'A', feedback: 'Tuyệt vời! Nhận diện khuôn mặt là tính năng AI.' },
        { id: '4', label: 'Quyển sách giáo khoa in giấy', emoji: '📖', correctBucket: 'B', feedback: 'Chuẩn! Sách giấy không có vi xử lý AI.' }
      ]
    }
  },
  {
    id: 'g4-bai-2',
    lessonNumber: 2,
    themeId: 'theme1',
    title: 'Bài 2: Cùng AI học tập và khám phá thế giới',
    shortTitle: 'Học tập cùng AI',
    emoji: '🔭',
    robotName: 'Rô-bốt Tri Thức',
    robotImage: 'assets/robots/g4-bai-2.webp',
    modelKind: 'smart-vacuum-lamp',
    position: [-21, 0, -10],
    rotationY: 0.7,
    summary:
      'AI hỗ trợ học tập siêu đỉnh qua công cụ dịch đa ngôn ngữ (Google Dịch), nhận diện cây cối/động vật qua ảnh (Google Lens) và giải thích kiến thức khó.',
    ttsScript:
      'Bài 2: Cùng AI học tập và khám phá thế giới! Khi đi tham quan vườn sinh vật, em có thể dùng ứng dụng nhận diện ảnh để biết ngay tên loài hoa lạ dưới sự hướng dẫn của thầy cô!',
    keyPoints: [
      { emoji: '🌍', text: 'Công cụ dịch thuật đa ngôn ngữ giúp học ngoại ngữ.' },
      { emoji: '🌿', text: 'Nhận diện hình ảnh khám phá loài cây, côn trùng, di tích.' }
    ],
    bibiTip: 'Ghép Công cụ AI với Tác dụng hỗ trợ học tập tương ứng nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Công cụ AI bên trái với Lợi ích học tập bên phải:',
      pairs: [
        { id: 'k1', leftLabel: 'Công cụ dịch thuật AI', leftEmoji: '🗣️', rightLabel: 'Dịch từ mới & luyện phát âm ngoại ngữ', rightEmoji: '🇬🇧' },
        { id: 'k2', leftLabel: 'Nhận diện ảnh (Google Lens)', leftEmoji: '📷', rightLabel: 'Chụp ảnh lá cây để biết tên loài thực vật', rightEmoji: '🍃' },
        { id: 'k3', leftLabel: 'Trợ lý giải thích kiến thức', leftEmoji: '💡', rightLabel: 'Gợi ý từng bước khi gặp bài khó', rightEmoji: '📚' }
      ]
    }
  },
  {
    id: 'g4-bai-3',
    lessonNumber: 3,
    themeId: 'theme1',
    title: 'Bài 3: AI hỗ trợ con người',
    shortTitle: 'AI giúp cộng đồng',
    emoji: '🤝',
    robotName: 'Rô-bốt Nhân Ái',
    robotImage: 'assets/robots/g4-bai-3.webp',
    modelKind: 'camera-gate',
    position: [-22, 0, -18],
    rotationY: 1.3,
    summary:
      'AI đặc biệt ý nghĩa khi hỗ trợ người lao động nặng nhọc (rô-bốt cứu hỏa, vận chuyển) và người yếu thế (kính đọc chữ cho người khiếm thị, phụ đề cho người khiếm thính).',
    ttsScript:
      'Bài 3: AI hỗ trợ con người! Công nghệ AI giúp người khiếm thị nghe được mô tả thế giới xung quanh, giúp người khiếm thính đọc phụ đề trực tiếp và giúp bác nông dân chăm sóc mùa màng!',
    keyPoints: [
      { emoji: '🦯', text: 'Hỗ trợ người khiếm thị: Đọc to văn bản và cảnh báo vật cản.' },
      { emoji: '💬', text: 'Hỗ trợ người khiếm thính: Chuyển giọng nói thành chữ phụ đề tức thì.' },
      { emoji: '🚒', text: 'Thay người làm việc nguy hiểm: Rô-bốt chữa cháy, dò tìm cứu nạn.' }
    ],
    bibiTip: 'Chọn tất cả ứng dụng AI nhân văn giúp đỡ người yếu thế và người lao động nhé!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn những ứng dụng AI hỗ trợ đắc lực cho cộng đồng:',
      options: [
        { id: 'a', label: 'Ứng dụng đọc to sách báo cho người khiếm thị', emoji: '👁️', isCorrect: true, feedback: 'Tuyệt vời! AI mang ánh sáng tri thức tới người khiếm thị.' },
        { id: 'b', label: 'Hệ thống tạo phụ đề tự động cho người khiếm thính', emoji: '👂', isCorrect: true, feedback: 'Rất nhân văn! Giúp mọi người giao tiếp dễ dàng hơn.' },
        { id: 'c', label: 'Rô-bốt làm giả chữ ký trốn học', emoji: '🚫', isCorrect: false, feedback: 'Sai hoàn toàn! Không được dùng AI để gian lận.' }
      ]
    }
  },
  {
    id: 'g4-bai-4',
    lessonNumber: 4,
    themeId: 'theme1',
    title: 'Bài 4: AI và mơ ước của em',
    shortTitle: 'Ước mơ cùng AI',
    emoji: '🌟',
    robotName: 'Rô-bốt Ước Mơ',
    robotImage: 'assets/robots/g4-bai-4.webp',
    modelKind: 'smart-speaker',
    position: [-14, 0, -21],
    rotationY: 2.1,
    summary:
      'Trong mọi nghề nghiệp tương lai (bác sĩ, giáo viên, nông dân, họa sĩ, kỹ sư), AI là người bạn đồng hành giúp con người làm việc sáng tạo và hiệu quả hơn.',
    ttsScript:
      'Bài 4: AI và mơ ước của em! Dù em ước mơ làm bác sĩ, kỹ sư hay cô giáo, hiểu biết về AI sẽ giúp em có thêm trợ thủ đắc lực để cống hiến cho xã hội!',
    keyPoints: [
      { emoji: '🩺', text: 'Bác sĩ + AI: Đọc phim chụp X-quang nhanh, phát hiện bệnh sớm.' },
      { emoji: '🌾', text: 'Nông dân + AI: Máy bay không người lái tưới nước, kiểm tra sâu bệnh.' }
    ],
    bibiTip: 'Ghép Nghề nghiệp mơ ước với Trợ thủ AI tương ứng nào!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Nghề nghiệp với Trợ thủ AI phù hợp:',
      pairs: [
        { id: 'm1', leftLabel: 'Bác sĩ khám bệnh', leftEmoji: '🩺', rightLabel: 'AI phân tích ảnh chụp X-quang', rightEmoji: '🩻' },
        { id: 'm2', leftLabel: 'Kỹ sư môi trường', leftEmoji: '🌊', rightLabel: 'Rô-bốt vớt rác trên sông biển', rightEmoji: '♻️' },
        { id: 'm3', leftLabel: 'Giáo viên Tiểu học', leftEmoji: '👩‍🏫', rightLabel: 'Trò chơi 3D trực quan giúp học sinh hứng thú', rightEmoji: '🎮' }
      ]
    }
  },
  {
    id: 'g4-bai-5',
    lessonNumber: 5,
    themeId: 'theme2',
    title: 'Bài 5: Một ngày cùng AI',
    shortTitle: 'Một ngày cùng AI',
    emoji: '☀️',
    robotName: 'Rô-bốt Thời Gian',
    robotImage: 'assets/robots/g4-bai-5.webp',
    modelKind: 'waiter-robot',
    position: [-7, 0, -25],
    rotationY: 0.3,
    summary:
      'AI giúp ích cả ngày từ báo thức buổi sáng, nhắc lịch học đến gợi ý bài tập, nhưng em cần cân bằng thời gian nghỉ ngơi, vận động và trò chuyện trực tiếp cùng gia đình!',
    ttsScript:
      'Chào mừng tới Khu 2! Bài 5: Một ngày cùng AI. Biết sắp xếp giờ học với máy hợp lý và dành thời gian chơi thể thao, giúp ba mẹ mới là học sinh Lớp 4 thông minh!',
    keyPoints: [
      { emoji: '⏰', text: 'Dùng AI đúng khung giờ học tập, không lệ thuộc suốt cả ngày.' },
      { emoji: '⚽', text: 'Ưu tiên vận động ngoài trời và giao tiếp trực tiếp với bạn bè, gia đình.' }
    ],
    bibiTip: 'Xếp hoạt động trong ngày vào nhóm Dùng AI hợp lý hoặc Cần tránh nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Phân loại thói quen Một ngày cùng AI:',
      bucketA: { label: 'Hợp lý & Khỏe mạnh', emoji: '💚', color: '#16a34a' },
      bucketB: { label: 'Nên tránh', emoji: '❤️', color: '#dc2626' },
      items: [
        { id: '1', label: 'Hỏi từ mới tiếng Anh 20 phút rồi ra sân đá bóng', emoji: '⚽', correctBucket: 'A', feedback: 'Tuyệt vời! Cân bằng học tập và vận động rất tốt.' },
        { id: '2', label: 'Vừa ăn cơm vừa dán mắt xem video AI gợi ý', emoji: '🍚', correctBucket: 'B', feedback: 'Không nên! Bữa cơm nên trò chuyện vui vẻ cùng gia đình.' },
        { id: '3', label: 'Đặt nhắc nhở giờ đi ngủ đúng lúc 21h30', emoji: '😴', correctBucket: 'A', feedback: 'Chuẩn luôn! Ngủ đúng giờ giúp não bộ khỏe mạnh.' },
        { id: '4', label: 'Thức khuya đến 12h đêm trò chuyện với chatbot', emoji: '🌙', correctBucket: 'B', feedback: 'Hại sức khỏe lắm, tuyệt đối tránh nhé!' }
      ]
    }
  },
  {
    id: 'g4-bai-6',
    lessonNumber: 6,
    themeId: 'theme2',
    title: 'Bài 6: Hạnh phúc và an toàn cùng AI',
    shortTitle: 'Bảo mật thông tin',
    emoji: '🔒',
    robotName: 'Rô-bốt Bảo Mật',
    robotImage: 'assets/robots/g4-bai-6.webp',
    modelKind: 'keyword-console',
    position: [-2, 0, -32],
    rotationY: 0.0,
    summary:
      'TUYỆT ĐỐI giữ bí mật thông tin cá nhân (họ tên đầy đủ, số điện thoại, địa chỉ nhà, mật khẩu, vị trí thực, ảnh riêng tư) — không chia sẻ cho các ứng dụng AI công cộng!',
    ttsScript:
      'Bài 6: Hạnh phúc và an toàn cùng AI! Thông tin cá nhân như địa chỉ nhà, số điện thoại ba mẹ, mật khẩu hay ảnh riêng tư phải luôn giữ bí mật tuyệt đối để tránh kẻ xấu giả mạo lừa gạt!',
    keyPoints: [
      { emoji: '🔐', text: 'Thông tin MẬT: Họ tên, SĐT, địa chỉ nhà, mật khẩu, vị trí, ảnh riêng tư.' },
      { emoji: '🛡️', text: 'Không nhập thông tin cá nhân lên chatbot hay web lạ.' }
    ],
    bibiTip: 'Phân loại giúp Tít thông tin nào CẦN GIỮ BÍ MẬT và thông tin nào có thể hỏi AI!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Thông tin MẬT (Không chia sẻ) hay Câu hỏi An toàn?',
      bucketA: { label: 'Bí mật (Cấm đưa lên AI)', emoji: '🔒', color: '#dc2626' },
      bucketB: { label: 'An toàn (Có thể hỏi AI)', emoji: '✅', color: '#16a34a' },
      items: [
        { id: '1', label: 'Địa chỉ nhà riêng và số điện thoại của mẹ', emoji: '🏠', correctBucket: 'A', feedback: 'Đúng rồi! Địa chỉ và SĐT là thông tin mật tuyệt đối.' },
        { id: '2', label: 'Giải thích vì sao bầu trời có màu xanh', emoji: '🌤️', correctBucket: 'B', feedback: 'Chuẩn! Câu hỏi kiến thức khoa học hoàn toàn an toàn.' },
        { id: '3', label: 'Mật khẩu tài khoản học tập của em', emoji: '🔑', correctBucket: 'A', feedback: 'Chính xác! Không bao giờ tiết lộ mật khẩu cho ai hoặc AI.' },
        { id: '4', label: 'Gợi ý 5 cách bảo vệ môi trường xanh sạch', emoji: '🌱', correctBucket: 'B', feedback: 'Tuyệt vời! Hỏi ý tưởng học tập rất an toàn.' }
      ]
    }
  },
  {
    id: 'g4-bai-7',
    lessonNumber: 7,
    themeId: 'theme2',
    title: 'Bài 7: AI và ngôi trường mơ ước',
    shortTitle: 'Trường học thông minh',
    emoji: '🏫',
    robotName: 'Rô-bốt Học Đường',
    robotImage: 'assets/robots/g4-bai-7.webp',
    modelKind: 'speech-booth',
    position: [3, 0, -32],
    rotationY: -0.2,
    summary:
      'Ngôi trường mơ ước ứng dụng AI văn minh: điểm danh tự động an toàn, thùng rác thông minh phân loại rác, thư viện gợi ý sách hay và không gian xanh thân thiện!',
    ttsScript:
      'Bài 7: AI và ngôi trường mơ ước! Một ngôi trường thông minh không chỉ hiện đại với thư viện AI, vườn cây tưới tự động mà còn phải an toàn, ấm áp tình thầy trò và bạn bè!',
    keyPoints: [
      { emoji: '📚', text: 'Thư viện thông minh gợi ý sách phù hợp lứa tuổi.' },
      { emoji: '🌿', text: 'Vườn trường tự động tưới cây, thùng rác phân loại tái chế.' }
    ],
    bibiTip: 'Chọn những ý tưởng XANH – AN TOÀN – THÔNG MINH cho ngôi trường mơ ước nhé!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn các ý tưởng phù hợp cho Ngôi trường mơ ước với AI:',
      options: [
        { id: 'a', label: 'Thùng rác thông minh tự phân loại chai nhựa và vỏ trái cây', emoji: '♻️', isCorrect: true, feedback: 'Ý tưởng xanh tuyệt vời!' },
        { id: 'b', label: 'Hệ thống tưới cây tự động khi đất trong vườn trường bị khô', emoji: '🌱', isCorrect: true, feedback: 'Rất tiết kiệm nước và thông minh!' },
        { id: 'c', label: 'Camera quay lén nhật ký riêng tư của học sinh', emoji: '🚫', isCorrect: false, feedback: 'Vi phạm quyền riêng tư, không được làm vậy!' }
      ]
    }
  },
  {
    id: 'g4-bai-8',
    lessonNumber: 8,
    themeId: 'theme3',
    title: 'Bài 8: Vấn đề và ý tưởng',
    shortTitle: 'Ý tưởng dự án AI',
    emoji: '💡',
    robotName: 'Rô-bốt Sáng Tạo',
    robotImage: 'assets/robots/g4-bai-8.webp',
    modelKind: 'smart-kitchen',
    position: [7, 0, -25],
    rotationY: -0.3,
    summary:
      'Mỗi dự án AI bắt đầu từ một VẤN ĐỀ thực tế quanh em (như rác bừa bãi, quên tưới cây, học sinh quên mang khăn quàng) rồi đề xuất ý tưởng AI giải quyết!',
    ttsScript:
      'Chào mừng tới Khu 3! Bài 8: Vấn đề và ý tưởng. Để làm một dự án AI hay, trước tiên em hãy quan sát xem lớp mình hoặc trường mình đang gặp vấn đề gì cần giúp đỡ nhé!',
    keyPoints: [
      { emoji: '🔎', text: 'Bước 1: Quan sát tìm vấn đề thực tế quanh em.' },
      { emoji: '💡', text: 'Bước 2: Nghĩ ý tưởng máy AI có thể nhận diện và hỗ trợ giải quyết.' }
    ],
    bibiTip: 'Ghép Vấn đề thực tế với Ý tưởng dự án AI tương ứng nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Vấn đề ở trường với Ý tưởng dự án AI giải quyết:',
      pairs: [
        { id: 'y1', leftLabel: 'Các bạn hay bỏ nhầm rác nhựa vào thùng hữu cơ', leftEmoji: '🗑️', rightLabel: 'Máy AI nhận diện chai nhựa & nhắc đúng thùng', rightEmoji: '♻️' },
        { id: 'y2', leftLabel: 'Vườn hoa sân trường hay bị héo vì quên tưới', leftEmoji: '🥀', rightLabel: 'Cảm biến độ ẩm tự động tưới cây', rightEmoji: '💧' },
        { id: 'y3', leftLabel: 'Học sinh Lớp 1 đọc tiếng Anh còn ngại', leftEmoji: '📖', rightLabel: 'Trợ lý AI đọc mẫu phát âm vui nhộn', rightEmoji: '🎧' }
      ]
    }
  },
  {
    id: 'g4-bai-9',
    lessonNumber: 9,
    themeId: 'theme3',
    title: 'Bài 9: Mô hình sản phẩm',
    shortTitle: 'Mô hình vs Thiết bị thật',
    emoji: '🏗️',
    robotName: 'Rô-bốt Chế Tạo',
    robotImage: 'assets/robots/g4-bai-9.webp',
    modelKind: 'buddy-robot-script',
    position: [12, 0, -6],
    rotationY: -0.4,
    summary:
      'Phân biệt rõ: Mô hình minh họa (làm bằng bìa carton, giấy màu để trình bày ý tưởng) và Thiết bị AI thật (hoạt động tự động bằng camera, cảm biến và vi mạch).',
    ttsScript:
      'Bài 9: Mô hình sản phẩm! Khi làm dự án trên lớp, các em có thể dựng mô hình bằng bìa cứng để giới thiệu ý tưởng trước, sau này nâng cấp thêm vi mạch và camera thành máy thật!',
    keyPoints: [
      { emoji: '📦', text: 'Mô hình minh họa: Bằng bìa carton/nhựa, dùng để giới thiệu hình dáng & cách hoạt động.' },
      { emoji: '🔌', text: 'Thiết bị AI thật: Có vi mạch, cảm biến, camera và phần mềm AI chạy tự động.' }
    ],
    bibiTip: 'Phân biệt Mô hình minh họa và Thiết bị AI thật cùng Tít nào!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đúng: Mô hình minh họa hay Thiết bị AI thật?',
      bucketA: { label: 'Mô hình minh họa', emoji: '📦', color: '#f59e0b' },
      bucketB: { label: 'Thiết bị AI thật', emoji: '🤖', color: '#0284c7' },
      items: [
        { id: '1', label: 'Thùng rác làm bằng bìa các-tông vẽ nút bấm bằng bút màu', emoji: '🖍️', correctBucket: 'A', feedback: 'Đúng! Đây là mô hình minh họa ý tưởng.' },
        { id: '2', label: 'Rô-bốt hút bụi có cảm biến tự tránh chân bàn và chạy pin', emoji: '🔋', correctBucket: 'B', feedback: 'Chính xác! Rô-bốt hoạt động tự động bằng vi mạch thật.' },
        { id: '3', label: 'Mô hình đèn giao thông gắn giấy màu thủ công', emoji: '✂️', correctBucket: 'A', feedback: 'Chuẩn! Sản phẩm thủ công giúp trình bày ý tưởng trực quan.' },
        { id: '4', label: 'Camera cổng trường tự nhận diện khuôn mặt học sinh', emoji: '📷', correctBucket: 'B', feedback: 'Tuyệt vời! Camera kết hợp phần mềm AI hoạt động thật.' }
      ]
    }
  },
  {
    id: 'g4-bai-10',
    lessonNumber: 10,
    themeId: 'theme3',
    title: 'Bài 10: Hoạt động của máy thông minh',
    shortTitle: 'Đặt tên nhãn dữ liệu',
    emoji: '🏷️',
    robotName: 'Rô-bốt Nhãn Dữ Liệu',
    robotImage: 'assets/robots/g4-bai-10.webp',
    modelKind: 'safety-shield',
    position: [21, 0, -10],
    rotationY: -0.9,
    summary:
      'Đặt tên NHÃN (Class label) ngắn gọn, rõ ràng, đúng mục đích dự án (ví dụ: [RÁC TÁI CHẾ] và [RÁC HỮU CƠ]) giúp máy thông minh phân loại chính xác!',
    ttsScript:
      'Bài 10: Hoạt động của máy thông minh! Khi dạy máy phân loại rác, em phải đặt tên nhãn thật chuẩn như Rác tái chế và Rác hữu cơ, không đặt tên chung chung khó hiểu!',
    keyPoints: [
      { emoji: '🏷️', text: 'Tên nhãn phải rõ nghĩa, phân biệt rạch ròi giữa các nhóm.' },
      { emoji: '♻️', text: 'Ví dụ chuẩn: [RÁC TÁI CHẾ] vs [RÁC HỮU CƠ].' }
    ],
    bibiTip: 'Chọn cặp tên NHÃN dữ liệu chuẩn nhất cho dự án Thùng rác AI nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Khi tạo lớp nhãn trên Teachable Machine cho dự án phân loại rác trường học, cặp tên nhãn nào chuẩn nhất?',
      options: [
        { id: 'a', label: 'Nhóm 1 và Nhóm 2', emoji: '🔢', isCorrect: false, feedback: 'Tên chung chung quá, người dùng nhìn không biết nhóm nào là rác gì!' },
        { id: 'b', label: '[RÁC TÁI CHẾ] và [RÁC HỮU CƠ]', emoji: '♻️', isCorrect: true, feedback: 'Quá chuẩn! Ngắn gọn, rõ nghĩa và đúng mục tiêu dự án.' },
        { id: 'c', label: 'Thứ màu xanh và Thứ màu vàng', emoji: '🎨', isCorrect: false, feedback: 'Chai nhựa có thể nhiều màu khác nhau nên đặt theo màu sẽ bị sai!' }
      ]
    }
  },
  {
    id: 'g4-bai-11',
    lessonNumber: 11,
    themeId: 'theme3',
    title: 'Bài 11: Thực hành dựng sản phẩm',
    shortTitle: 'Chạy thử & Sửa lỗi',
    emoji: '🔧',
    robotName: 'Rô-bốt Gỡ Lỗi',
    robotImage: 'assets/robots/g4-bai-11.webp',
    modelKind: 'emotion-display',
    position: [20, 0, -19],
    rotationY: -1.7,
    summary:
      'Sau khi lắp/viết chương trình cho sản phẩm AI, em cần CHẠY THỬ ở nhiều tình huống khác nhau để phát hiện và sửa các lỗi logic đơn giản!',
    ttsScript:
      'Bài 11: Thực hành dựng sản phẩm! Đừng quên chạy thử chương trình thật kỹ: thử đưa chai nhựa, thử đưa vỏ chuối xem máy có mở đúng nắp thùng hay bị ngược lệnh không nhé!',
    keyPoints: [
      { emoji: '🧪', text: 'Chạy thử (Testing) với nhiều tình huống thực tế khác nhau.' },
      { emoji: '🐞', text: 'Phát hiện lỗi logic (ví dụ: nhầm điều kiện Nếu – Thì) và sửa ngay.' }
    ],
    bibiTip: 'Tìm lỗi logic trong đoạn mã của bạn Tít và chọn cách sửa đúng nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Khi chạy thử Thùng rác AI, cứ thấy "Rác Tái Chế" thì máy lại mở nhầm nắp "Thùng Hữu Cơ". Lỗi ở đâu?',
      options: [
        { id: 'a', label: 'Do màu sơn của thùng rác chưa đẹp', emoji: '🎨', isCorrect: false, feedback: 'Màu sơn không làm đảo ngược lệnh lập trình đâu!' },
        { id: 'b', label: 'Bị gắn nhầm hành động đầu ra trong câu lệnh Nếu – Thì', emoji: '🔧', isCorrect: true, feedback: 'Chính xác! Chỉ cần đổi lại đúng thùng trong khối lệnh Nếu – Thì là chạy chuẩn!' },
        { id: 'c', label: 'Do chưa tắt màn hình máy tính', emoji: '🖥️', isCorrect: false, feedback: 'Không phải lỗi màn hình đâu bạn ơi!' }
      ]
    }
  },
  {
    id: 'g4-bai-12',
    lessonNumber: 12,
    themeId: 'theme3',
    title: 'Bài 12: Hoàn thiện sản phẩm và trình bày dự án',
    shortTitle: 'Thuyết trình dự án AI',
    emoji: '🎤',
    robotName: 'Rô-bốt Thuyết Trình',
    robotImage: 'assets/robots/g4-bai-12.webp',
    modelKind: 'study-companion',
    position: [13, 0, -21],
    rotationY: -2.4,
    summary:
      'Khi trình bày dự án AI trước lớp, em nêu rõ: Sản phẩm giúp ích gì, giới hạn hiện tại của mô hình mô phỏng và hướng nâng cấp thành hệ thống AI thật trong tương lai!',
    ttsScript:
      'Chúc mừng em tới Bài 12: Hoàn thiện sản phẩm và trình bày dự án! Hãy tự tin giới thiệu ý tưởng, nêu trung thực điểm còn hạn chế và ước mơ nâng cấp sản phẩm trong tương lai nhé!',
    keyPoints: [
      { emoji: '🌟', text: 'Nêu rõ ích lợi thực tế của sản phẩm đối với lớp học/cộng đồng.' },
      { emoji: '🚀', text: 'Nhìn nhận giới hạn mô hình hiện tại và đề xuất hướng nâng cấp.' }
    ],
    bibiTip: 'Ghép 3 phần của bài thuyết trình Dự án AI chuẩn chỉnh nào!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Phần thuyết trình với Nội dung phù hợp:',
      pairs: [
        { id: 'p1', leftLabel: '1. Giới thiệu vấn đề & ích lợi', leftEmoji: '💡', rightLabel: 'Giúp lớp học sạch đẹp, phân loại rác đúng', rightEmoji: '🌱' },
        { id: 'p2', leftLabel: '2. Giới hạn của mô hình', leftEmoji: '⚠️', rightLabel: 'Hiện mới chạy thử trên bìa carton & webcam', rightEmoji: '📦' },
        { id: 'p3', leftLabel: '3. Hướng phát triển tương lai', leftEmoji: '🚀', rightLabel: 'Gắn cảm biến & động cơ tự mở nắp thật', rightEmoji: '⚙️' }
      ]
    }
  }
];

export const GRADE4_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'g4-q1',
    emoji: '🌐',
    question: 'Vai trò đúng nhất của AI đối với con người là gì?',
    options: [
      'Thay thế hoàn toàn con người mọi việc',
      'Giúp tiết kiệm thời gian, công sức và hoạt động dưới sự kiểm soát của con người',
      'Tự quyết định mọi việc không cần hỏi ai',
      'Chỉ dùng để chơi game'
    ],
    correctIndex: 1,
    explanation: 'AI là công cụ hỗ trợ con người và luôn chịu sự kiểm soát của con người.'
  },
  {
    id: 'g4-q2',
    emoji: '🔭',
    question: 'Ứng dụng nào giúp em chụp ảnh một loài hoa lạ để biết tên của nó?',
    options: ['Máy tính bỏ túi', 'Công cụ nhận diện hình ảnh AI (như Google Lens)', 'Đồng hồ báo thức', 'Ứng dụng gõ văn bản'],
    correctIndex: 1,
    explanation: 'Công cụ nhận diện hình ảnh AI giúp tìm hiểu thế giới tự nhiên rất nhanh.'
  },
  {
    id: 'g4-q3',
    emoji: '🤝',
    question: 'AI hỗ trợ người khiếm thị bằng cách nào?',
    options: [
      'Đọc to văn bản và mô tả vật cản xung quanh qua giọng nói',
      'Chỉ hiện chữ thật nhỏ trên màn hình',
      'Tắt hết âm thanh điện thoại',
      'Khóa màn hình lại'
    ],
    correctIndex: 0,
    explanation: 'AI chuyển văn bản/hình ảnh thành giọng nói giúp người khiếm thị tiếp cận thông tin.'
  },
  {
    id: 'g4-q4',
    emoji: '🩺',
    question: 'Trong y tế, AI hỗ trợ bác sĩ như thế nào?',
    options: [
      'Thay bác sĩ phẫu thuật hoàn toàn không cần người kiểm tra',
      'Hỗ trợ phân tích nhanh phim X-quang để bác sĩ chẩn đoán chính xác hơn',
      'Bán thuốc tự do không cần đơn',
      'Đóng cửa bệnh viện'
    ],
    correctIndex: 1,
    explanation: 'AI hỗ trợ bác sĩ phân tích hình ảnh y tế nhanh, còn bác sĩ quyết định cuối cùng.'
  },
  {
    id: 'g4-q5',
    emoji: '☀️',
    question: 'Thói quen nào thể hiện việc dùng AI cân bằng, khỏe mạnh trong ngày?',
    options: [
      'Thức khuya đến nửa đêm trò chuyện với chatbot',
      'Vừa ăn cơm vừa xem video gợi ý',
      'Dùng máy học bài 20–30 phút rồi nghỉ mắt vận động ngoài trời',
      'Dán mắt vào điện thoại cả ngày chủ nhật'
    ],
    correctIndex: 2,
    explanation: 'Cân bằng thời gian dùng máy và vận động giúp khỏe mạnh và học tốt.'
  },
  {
    id: 'g4-q6',
    emoji: '🔒',
    question: 'Thông tin nào tuyệt đối KHÔNG được nhập lên các ứng dụng AI công cộng?',
    options: [
      'Câu hỏi "Vì sao lá cây có màu xanh?"',
      'Họ tên đầy đủ, số điện thoại, địa chỉ nhà, mật khẩu và ảnh riêng tư',
      'Đề bài toán đố vui về hình học',
      'Tên một loài khủng long thời tiền sử'
    ],
    correctIndex: 1,
    explanation: 'Thông tin cá nhân nhạy cảm phải luôn giữ bí mật để tránh rủi ro lừa đảo.'
  },
  {
    id: 'g4-q7',
    emoji: '🏫',
    question: 'Ý tưởng nào phù hợp với "Ngôi trường mơ ước cùng AI"?',
    options: [
      'Camera quay lén nhật ký của học sinh',
      'Thùng rác AI phân loại rác tái chế và hệ thống tưới cây tự động',
      'Máy làm hộ bài kiểm tra cho học sinh',
      'Loa phát nhạc ồn ào trong giờ ngủ trưa'
    ],
    correctIndex: 1,
    explanation: 'AI xanh – an toàn – thân thiện giúp ngôi trường sạch đẹp hơn.'
  },
  {
    id: 'g4-q8',
    emoji: '🏗️',
    question: 'Điểm khác biệt chính giữa Mô hình minh họa và Thiết bị AI thật là gì?',
    options: [
      'Mô hình làm bằng vật liệu thủ công minh họa ý tưởng; Thiết bị thật có vi mạch, cảm biến chạy tự động',
      'Mô hình đắt tiền hơn thiết bị thật',
      'Không có điểm nào khác nhau',
      'Mô hình dùng được dưới nước còn thiết bị thật thì không'
    ],
    correctIndex: 0,
    explanation: 'Mô hình minh họa giúp trình bày ý tưởng; thiết bị thật cần vi mạch và phần mềm AI.'
  },
  {
    id: 'g4-q9',
    emoji: '🏷️',
    question: 'Khi đặt tên nhãn dữ liệu (Class label) cho dự án phân loại rác, nên đặt như thế nào?',
    options: [
      'Đặt ngắn gọn, rõ nghĩa như [RÁC TÁI CHẾ] và [RÁC HỮU CƠ]',
      'Đặt là A, B, C cho bí mật',
      'Đặt tên thật dài 20 chữ',
      'Không cần đặt tên'
    ],
    correctIndex: 0,
    explanation: 'Tên nhãn chuẩn xác, rõ nghĩa giúp cả người và máy phân biệt rạch ròi.'
  },
  {
    id: 'g4-q10',
    emoji: '🔧',
    question: 'Vì sao phải chạy thử (Test) sản phẩm AI nhiều lần trước khi trình bày?',
    options: [
      'Để phát hiện và sửa kịp thời các lỗi logic hoặc lỗi nhận diện',
      'Để làm hết pin máy tính',
      'Cho vui thôi không có tác dụng gì',
      'Để xóa hết dữ liệu vừa làm'
    ],
    correctIndex: 0,
    explanation: 'Chạy thử ở nhiều tình huống giúp tìm ra lỗi logic để sửa cho hoàn chỉnh.'
  }
];

export const GRADE_4_CONFIG: GradeConfig = {
  grade: 4,
  label: 'Lớp 4',
  subtitle: 'AI quanh em, Bảo mật thông tin cá nhân & Thiết kế Dự án AI',
  certTitle: 'KIẾN TRÚC SƯ AI NHÍ – LỚP 4',
  certSubtitle: 'Đã khám phá xuất sắc 12/12 trạm bài học Trí tuệ Nhân tạo Lớp 4',
  storageKey: 'hoc_vien_ai_lop4_completed_v1',
  zones: GRADE4_ZONES,
  stations: GRADE4_STATIONS,
  examQuestions: GRADE4_EXAM_QUESTIONS
};
