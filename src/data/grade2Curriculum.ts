import type {
  ExamQuestion,
  GradeConfig,
  LessonStation,
  ThemeZone
} from './curriculumTypes';

export const GRADE2_ZONES: ThemeZone[] = [
  {
    id: 'theme1',
    code: 'Chủ đề 1',
    title: 'Máy học như thế nào?',
    shortTitle: 'Khu 1: Máy học',
    colorHex: '#0284c7',
    accentHex: '#38bdf8',
    floorColor: 0xe0f2fe,
    wallColor: 0xbae6fd,
    center: [-16, 0, -14],
    description: 'Khám phá cách máy học từ ví dụ, nhận dạng hình học và chọn ảnh rõ nét!'
  },
  {
    id: 'theme2',
    code: 'Chủ đề 2',
    title: 'Máy giúp em phân loại',
    shortTitle: 'Khu 2: Phân loại',
    colorHex: '#059669',
    accentHex: '#34d399',
    floorColor: 0xd1fae5,
    wallColor: 0xa7f3d0,
    center: [0, 0, -26],
    description: 'Thực hành phân loại đồ vật, kiểm tra kết quả của máy và sửa khi máy sai!'
  },
  {
    id: 'theme3',
    code: 'Chủ đề 3',
    title: 'Hiểu đúng dùng đúng',
    shortTitle: 'Khu 3: Dùng AI đúng',
    colorHex: '#d97706',
    accentHex: '#fbbf24',
    floorColor: 0xfef3c7,
    wallColor: 0xfde68a,
    center: [16, 0, -14],
    description: 'Thiết kế máy phân loại, tôn trọng quyền sở hữu, tránh thiên vị & dùng AI hợp lý!'
  }
];

export const GRADE2_STATIONS: LessonStation[] = [
  // ==================== CHỦ ĐỀ 1: MÁY HỌC NHƯ THẾ NÀO? (BÀI 1 - 4) ====================
  {
    id: 'g2-bai-1',
    lessonNumber: 1,
    themeId: 'theme1',
    title: 'Bài 1: Máy học từ ví dụ',
    shortTitle: 'Máy học từ ví dụ',
    emoji: '🎨',
    robotName: 'Rô-bốt Sắc Màu',
    robotImage: 'assets/robots/g2-bai-1.webp',
    modelKind: 'home-school-appliances',
    position: [-12, 0, -6],
    rotationY: 0.4,
    summary:
      'Máy tính có thể học nhận biết màu sắc hay đồ vật từ các VÍ DỤ kèm tên gọi do con người cung cấp — giống như khi bố mẹ chỉ quả táo đỏ cho em vậy!',
    ttsScript:
      'Chào mừng em đến với Lớp 2, Bài 1: Máy học từ ví dụ! Khi em đưa nhiều hình quả dâu, ô tô, chiếc mũ màu đỏ và nói "Đây là màu đỏ", máy sẽ ghi nhớ và tự đoán đúng chiếc nơ màu đỏ mới đấy!',
    keyPoints: [
      { emoji: '🍎', text: 'Ví dụ là những hình ảnh/đồ vật mẫu kèm tên gọi đúng mà con người đưa cho máy.' },
      { emoji: '🔁', text: 'Máy cần học nhiều ví dụ và luyện tập nhiều lần để nhận biết thật chuẩn.' },
      { emoji: '👩‍🏫', text: 'Con người có trách nhiệm đưa ví dụ đúng để máy không bị học sai.' }
    ],
    bibiTip: 'Tít đố em: Hãy nạp đúng ví dụ màu ĐỎ và màu XANH cho Rô-bốt Sắc Màu học nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Chạm từng thẻ để nạp đúng ví dụ vào Nhãn "Màu Đỏ" hoặc "Màu Xanh":',
      bucketA: { label: 'Nhãn: Màu Đỏ', emoji: '🔴', color: '#dc2626' },
      bucketB: { label: 'Nhãn: Màu Xanh', emoji: '🔵', color: '#0284c7' },
      items: [
        { id: '1', label: 'Quả dâu tây chín', emoji: '🍓', correctBucket: 'A', feedback: 'Chuẩn! Quả dâu tây là ví dụ tuyệt vời cho Màu Đỏ.' },
        { id: '2', label: 'Cá voi đại dương', emoji: '🐳', correctBucket: 'B', feedback: 'Đúng rồi! Cá voi giúp máy học Màu Xanh.' },
        { id: '3', label: 'Quả táo đỏ', emoji: '🍎', correctBucket: 'A', feedback: 'Tuyệt vời! Càng nhiều ví dụ màu đỏ, máy học càng giỏi!' },
        { id: '4', label: 'Bông hoa xanh', emoji: '💠', correctBucket: 'B', feedback: 'Chính xác! Rô-bốt đã nhớ thêm một ví dụ Màu Xanh!' }
      ]
    }
  },
  {
    id: 'g2-bai-2',
    lessonNumber: 2,
    themeId: 'theme1',
    title: 'Bài 2: Dạy máy nhận dạng hình',
    shortTitle: 'Nhận dạng hình',
    emoji: '🔺',
    robotName: 'Rô-bốt Hình Học',
    robotImage: 'assets/robots/g2-bai-2.webp',
    modelKind: 'smart-vacuum-lamp',
    position: [-21, 0, -10],
    rotationY: 0.7,
    summary:
      'Để máy nhận ra hình tròn, hình vuông, hình tam giác, con người phải gắn đúng NHÃN (tên gọi) cho từng hình mẫu khi dạy máy!',
    ttsScript:
      'Bài 2: Dạy máy nhận dạng hình! Hình tròn lăn được không có góc; hình vuông có 4 cạnh bằng nhau; hình tam giác có 3 cạnh. Gắn đúng nhãn cho hình mẫu thì máy sẽ nhận dạng chính xác!',
    keyPoints: [
      { emoji: '⭕', text: 'Hình tròn: Đường cong khép kín, không có cạnh góc.' },
      { emoji: '🟦', text: 'Hình vuông: Có 4 cạnh bằng nhau và 4 góc vuông.' },
      { emoji: '🔺', text: 'Hình tam giác: Có 3 cạnh và 3 góc nhọn.' }
    ],
    bibiTip: 'Hãy gắn đúng NHÃN tên hình học cho từng đồ vật quen thuộc nhé!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Đồ vật bên trái với Nhãn hình học đúng bên phải:',
      pairs: [
        { id: 'h1', leftLabel: 'Bánh xe đạp', leftEmoji: '🛞', rightLabel: 'Hình tròn', rightEmoji: '⭕' },
        { id: 'h2', leftLabel: 'Ô cửa sổ vuông', leftEmoji: '🪟', rightLabel: 'Hình vuông', rightEmoji: '🟦' },
        { id: 'h3', leftLabel: 'Miếng bánh pizza', leftEmoji: '🍕', rightLabel: 'Hình tam giác', rightEmoji: '🔺' },
        { id: 'h4', leftLabel: 'Chiếc đồng hồ tròn', leftEmoji: '🕒', rightLabel: 'Hình tròn', rightEmoji: '⭕' }
      ]
    }
  },
  {
    id: 'g2-bai-3',
    lessonNumber: 3,
    themeId: 'theme1',
    title: 'Bài 3: Máy cần nhiều ví dụ',
    shortTitle: 'Cần nhiều ví dụ',
    emoji: '📚',
    robotName: 'Rô-bốt Chăm Chỉ',
    robotImage: 'assets/robots/g2-bai-3.webp',
    modelKind: 'camera-gate',
    position: [-22, 0, -18],
    rotationY: 1.3,
    summary:
      'Nếu chỉ học 1–2 ví dụ giống hệt nhau, máy rất dễ đoán sai khi gặp hình mới! Máy cần NHIỀU ví dụ ĐA DẠNG (nhiều góc chụp, kích thước, màu sắc).',
    ttsScript:
      'Bài 3: Máy cần nhiều ví dụ! Nếu em chỉ cho máy xem 1 bức ảnh con mèo trắng nhìn thẳng, khi gặp con mèo vàng nằm nghiêng, máy sẽ không nhận ra. Dữ liệu càng nhiều và đa dạng, máy càng thông minh!',
    keyPoints: [
      { emoji: '1️⃣', text: 'Quá ít ví dụ → Máy dễ nhầm lẫn, đoán sai.' },
      { emoji: '🌈', text: 'Ví dụ đa dạng (nhiều góc nhìn, màu sắc, kích thước) → Máy nhận diện chính xác.' },
      { emoji: '📈', text: 'Càng luyện tập nhiều ví dụ chuẩn, AI càng giỏi.' }
    ],
    bibiTip: 'Chọn cách dạy giúp Rô-bốt nhận ra "Con Mèo" chuẩn nhất nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Để dạy máy nhận ra TẤT CẢ các chú mèo ngoài đời, em nên làm cách nào?',
      options: [
        { id: 'a', label: 'Chỉ cho máy xem đúng 1 tấm ảnh con mèo trắng', emoji: '🖼️', isCorrect: false, feedback: 'Ít quá! Gặp mèo đen hoặc mèo mướp là máy chịu thua ngay.' },
        { id: 'b', label: 'Nạp nhiều ảnh mèo khác nhau: mèo trắng, mèo vàng, đang ngồi, đang chạy', emoji: '🐱', isCorrect: true, feedback: 'Xuất sắc! Ví dụ nhiều và đa dạng giúp máy học cực kỳ chính xác!' },
        { id: 'c', label: 'Cho máy xem ảnh con chó rồi bảo đó là con mèo', emoji: '🐶', isCorrect: false, feedback: 'Ôi! Dạy sai nhãn như vậy thì máy sẽ bị học nhầm mất!' }
      ]
    }
  },
  {
    id: 'g2-bai-4',
    lessonNumber: 4,
    themeId: 'theme1',
    title: 'Bài 4: Tìm ví dụ cho máy học',
    shortTitle: 'Chọn ảnh rõ nét',
    emoji: '🔍',
    robotName: 'Rô-bốt Ảnh Đẹp',
    robotImage: 'assets/robots/g2-bai-4.webp',
    modelKind: 'smart-speaker',
    position: [-14, 0, -21],
    rotationY: 2.1,
    summary:
      'Không phải ảnh nào cũng đưa cho máy học được! Em cần chọn ảnh RÕ NÉT, ĐỦ SÁNG, ĐÚNG ĐỐI TƯỢNG và loại bỏ ảnh mờ nhòe, tối om hay bị che khuất.',
    ttsScript:
      'Bài 4: Tìm ví dụ cho máy học! Ví dụ tốt là bức ảnh rõ nét, sáng sủa, thấy rõ vật cần học. Còn ảnh bị mờ rung tay, tối đen hay lẫn quá nhiều vật khác thì nên loại bỏ nhé!',
    keyPoints: [
      { emoji: '✨', text: 'Ảnh Tốt: Rõ nét, đủ ánh sáng, nhìn rõ đối tượng chính.' },
      { emoji: '🌫️', text: 'Ảnh Xấu: Mờ nhòe, quá tối, bị ngón tay che khuất hoặc sai vật.' },
      { emoji: '🧹', text: 'Dữ liệu sạch giúp máy học nhanh và ít mắc lỗi.' }
    ],
    bibiTip: 'Lọc giúp Tít xem bức ảnh nào NÊN GIỮ và bức ảnh nào CẦN LOẠI BỎ nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Phân loại ảnh để dạy máy nhận diện "Quả Cam":',
      bucketA: { label: 'Ảnh Tốt (Giữ lại)', emoji: '✅', color: '#16a34a' },
      bucketB: { label: 'Ảnh Xấu (Loại bỏ)', emoji: '❌', color: '#dc2626' },
      items: [
        { id: '1', label: 'Ảnh quả cam vàng rõ nét trên bàn sáng', emoji: '🍊', correctBucket: 'A', feedback: 'Tuyệt vời! Ảnh sáng và rõ nét giúp máy học rất tốt.' },
        { id: '2', label: 'Ảnh chụp rung tay mờ tịt không thấy rõ', emoji: '🌫️', correctBucket: 'B', feedback: 'Đúng rồi! Ảnh mờ làm máy khó nhận biết hình dáng.' },
        { id: '3', label: 'Ảnh quả cam bị tối đen thui ban đêm', emoji: '🌑', correctBucket: 'B', feedback: 'Chính xác! Ảnh thiếu sáng nên loại bỏ khỏi tập ví dụ.' },
        { id: '4', label: 'Ảnh quả cam bổ đôi rõ múi cam tươi', emoji: '✨', correctBucket: 'A', feedback: 'Chuẩn luôn! Thêm góc nhìn rõ nét giúp máy càng thông minh.' }
      ]
    }
  },

  // ==================== CHỦ ĐỀ 2: MÁY GIÚP EM PHÂN LOẠI (BÀI 5 - 8) ====================
  {
    id: 'g2-bai-5',
    lessonNumber: 5,
    themeId: 'theme2',
    title: 'Bài 5: Phân loại đồ vật',
    shortTitle: 'Tiêu chí phân loại',
    emoji: '🗂️',
    robotName: 'Rô-bốt Ngăn Nắp',
    robotImage: 'assets/robots/g2-bai-5.webp',
    modelKind: 'waiter-robot',
    position: [-7, 0, -25],
    rotationY: 0.3,
    summary:
      'Phân loại là xếp các đồ vật có điểm chung vào cùng một nhóm dựa theo TIÊU CHÍ (như màu sắc, hình dạng, kích thước hoặc công dụng).',
    ttsScript:
      'Chào mừng tới Khu 2! Bài 5: Phân loại đồ vật. Em có thể chia đồ dùng theo nhiều tiêu chí khác nhau: theo công dụng như đồ học tập và đồ chơi, hoặc theo màu sắc, kích thước!',
    keyPoints: [
      { emoji: '📏', text: 'Tiêu chí phân loại: Màu sắc, hình dạng, kích thước hoặc công dụng.' },
      { emoji: '✏️', text: 'Nhóm Đồ học tập: Bút chì, thước kẻ, quyển vở, cục tẩy.' },
      { emoji: '🧸', text: 'Nhóm Đồ chơi: Gấu bông, quả bóng, ô tô đồ chơi.' }
    ],
    bibiTip: 'Hãy phân loại đồ vật theo tiêu chí CÔNG DỤNG giúp Rô-bốt Ngăn Nắp nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp đồ vật vào đúng nhóm theo tiêu chí Công dụng:',
      bucketA: { label: 'Đồ dùng học tập', emoji: '🎒', color: '#0284c7' },
      bucketB: { label: 'Đồ chơi giải trí', emoji: '🧸', color: '#f97316' },
      items: [
        { id: '1', label: 'Quyển vở ô li', emoji: '📓', correctBucket: 'A', feedback: 'Đúng rồi! Quyển vở dùng để viết bài học tập.' },
        { id: '2', label: 'Chú gấu bông', emoji: '🧸', correctBucket: 'B', feedback: 'Chính xác! Gấu bông là món đồ chơi dễ thương.' },
        { id: '3', label: 'Cây thước kẻ', emoji: '📏', correctBucket: 'A', feedback: 'Chuẩn! Thước kẻ giúp em kẻ thẳng trong giờ học.' },
        { id: '4', label: 'Quả bóng đá', emoji: '⚽', correctBucket: 'B', feedback: 'Tuyệt vời! Quả bóng dùng để vui chơi vận động.' }
      ]
    }
  },
  {
    id: 'g2-bai-6',
    lessonNumber: 6,
    themeId: 'theme2',
    title: 'Bài 6: Máy phân loại giống con người',
    shortTitle: 'Kiểm tra kết quả máy',
    emoji: '🤖',
    robotName: 'Rô-bốt Kiểm Tra',
    robotImage: 'assets/robots/g2-bai-6.webp',
    modelKind: 'keyword-console',
    position: [-2, 0, -32],
    rotationY: 0.0,
    summary:
      'Máy thông minh có thể phân loại ảnh rất nhanh giống con người, nhưng đôi khi máy vẫn nhầm! Em cần QUAN SÁT VÀ KIỂM TRA lại kết quả của máy thay vì tin ngay 100%.',
    ttsScript:
      'Bài 6: Máy phân loại giống con người! Máy giúp phân loại hàng trăm bức ảnh trong nháy mắt, nhưng có lúc máy xếp nhầm quả bóng bay vào nhóm quả táo đỏ. Con người phải kiểm tra lại nhé!',
    keyPoints: [
      { emoji: '⚡', text: 'Ưu điểm: Máy phân loại số lượng ảnh lớn rất nhanh.' },
      { emoji: '👀', text: 'Lưu ý: Không tin tưởng máy hoàn toàn mà không kiểm tra.' },
      { emoji: '✅', text: 'Con người luôn rà soát xem máy xếp Đúng hay Sai.' }
    ],
    bibiTip: 'Rô-bốt vừa phân loại 3 món sau. Em kiểm tra xem câu nào máy làm SAI nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Máy đang xếp vào giỏ "TRÁI CÂY ĂN ĐƯỢC". Kết quả nào máy xếp BỊ SAI?',
      options: [
        { id: 'a', label: 'Quả chuối chín vàng 🍌 → Giỏ Trái cây', emoji: '🍌', isCorrect: false, feedback: 'Chuối đúng là trái cây rồi, máy xếp đúng câu này!' },
        { id: 'b', label: 'Quả bóng bay màu đỏ 🎈 → Giỏ Trái cây', emoji: '🎈', isCorrect: true, feedback: 'Phát hiện chuẩn quá! Máy nhìn màu đỏ tròn nên nhầm bóng bay thành trái cây!' },
        { id: 'c', label: 'Chùm nho tím 🍇 → Giỏ Trái cây', emoji: '🍇', isCorrect: false, feedback: 'Nho đúng là trái cây rồi bạn ơi!' }
      ]
    }
  },
  {
    id: 'g2-bai-7',
    lessonNumber: 7,
    themeId: 'theme2',
    title: 'Bài 7: Khi nào máy phân loại sai?',
    shortTitle: 'Sửa lỗi cho máy',
    emoji: '🛠️',
    robotName: 'Rô-bốt Sửa Lỗi',
    robotImage: 'assets/robots/g2-bai-7.webp',
    modelKind: 'speech-booth',
    position: [3, 0, -32],
    rotationY: -0.2,
    summary:
      'Máy phân loại sai khi gặp vật chưa từng học, góc chụp lạ hoặc thiếu ví dụ mẫu. Để sửa lỗi, ta cần BỔ SUNG thêm ví dụ chuẩn cho máy học lại!',
    ttsScript:
      'Bài 7: Khi nào máy phân loại sai? Khi máy nhìn nhầm con vịt nhựa đồ chơi thành con vịt thật, lý do là máy chưa được học đủ ảnh vịt đồ chơi. Em hãy bổ sung ví dụ đúng để giúp máy sửa sai!',
    keyPoints: [
      { emoji: '❓', text: 'Nguyên nhân sai: Thiếu ví dụ mẫu, ảnh mờ, hoặc 2 vật trông hơi giống nhau.' },
      { emoji: '➕', text: 'Cách khắc phục: Bổ sung thêm nhiều ảnh ví dụ rõ nét và gắn đúng nhãn.' },
      { emoji: '🔄', text: 'Cho máy học lại rồi kiểm tra thử nghiệm lần nữa.' }
    ],
    bibiTip: 'Ghép đúng Lỗi của máy với Cách sửa giúp Rô-bốt thông minh hơn nào!',
    activity: {
      type: 'pair-match',
      instruction: 'Ghép Tình huống máy sai bên trái với Cách sửa đúng bên phải:',
      pairs: [
        { id: 's1', leftLabel: 'Máy chưa biết phân biệt Cam và Quýt', leftEmoji: '🍊', rightLabel: 'Nạp thêm nhiều ảnh Cam & Quýt rõ nét', rightEmoji: '📸' },
        { id: 's2', leftLabel: 'Máy nhầm ảnh chụp tối om', leftEmoji: '🌑', rightLabel: 'Xóa ảnh tối, thay bằng ảnh đủ sáng', rightEmoji: '💡' },
        { id: 's3', leftLabel: 'Máy gắn nhầm nhãn Chó thành Mèo', leftEmoji: '🏷️', rightLabel: 'Sửa lại đúng nhãn tên cho ảnh mẫu', rightEmoji: '✏️' }
      ]
    }
  },
  {
    id: 'g2-bai-8',
    lessonNumber: 8,
    themeId: 'theme2',
    title: 'Bài 8: Thực hành phân loại hình ảnh',
    shortTitle: 'Phân loại động vật',
    emoji: '🦋',
    robotName: 'Rô-bốt Thiên Nhiên',
    robotImage: 'assets/robots/g2-bai-8.webp',
    modelKind: 'smart-kitchen',
    position: [7, 0, -25],
    rotationY: -0.3,
    summary:
      'Con người và máy phối hợp nhịp nhàng: máy gợi ý phân loại ảnh động vật theo đặc điểm (như biết bay vs chạy 4 chân), còn em kiểm tra và chỉnh sửa chỗ chưa đúng!',
    ttsScript:
      'Bài 8: Thực hành phân loại hình ảnh cùng với máy! Hãy cùng Rô-bốt Thiên Nhiên chia các bạn động vật thành 2 nhóm: Động vật có cánh biết bay và Động vật 4 chân nhé!',
    keyPoints: [
      { emoji: '🕊️', text: 'Nhóm Có cánh biết bay: Chim bồ câu, bươm bướm, chim đại bàng.' },
      { emoji: '🐾', text: 'Nhóm 4 chân: Con chó, con mèo, con voi.' },
      { emoji: '🤝', text: 'Người và máy hợp tác: Máy làm nhanh, người kiểm tra chuẩn.' }
    ],
    bibiTip: 'Cùng Rô-bốt Thiên Nhiên xếp đúng các bạn động vật vào 2 nhóm nào!',
    activity: {
      type: 'sort-two',
      instruction: 'Phân loại động vật vào đúng nhóm đặc điểm:',
      bucketA: { label: 'Có cánh biết bay', emoji: '🦋', color: '#0ea5e9' },
      bucketB: { label: 'Động vật 4 chân', emoji: '🐾', color: '#10b981' },
      items: [
        { id: '1', label: 'Chim bồ câu', emoji: '🕊️', correctBucket: 'A', feedback: 'Đúng rồi! Chim bồ câu có đôi cánh bay lượn.' },
        { id: '2', label: 'Chú mèo con', emoji: '🐱', correctBucket: 'B', feedback: 'Chính xác! Mèo con đi bằng 4 chân.' },
        { id: '3', label: 'Bạn bướm xinh', emoji: '🦋', correctBucket: 'A', feedback: 'Tuyệt vời! Bươm bướm bay rất đẹp.' },
        { id: '4', label: 'Chú voi to lớn', emoji: '🐘', correctBucket: 'B', feedback: 'Chuẩn luôn! Voi có 4 chân to khỏe.' }
      ]
    }
  },

  // ==================== CHỦ ĐỀ 3: HIỂU ĐÚNG DÙNG ĐÚNG (BÀI 9 - 12) ====================
  {
    id: 'g2-bai-9',
    lessonNumber: 9,
    themeId: 'theme3',
    title: 'Bài 9: Thiết kế máy phân loại',
    shortTitle: 'Thiết kế máy AI',
    emoji: '⚙️',
    robotName: 'Rô-bốt Kỹ Sư',
    robotImage: 'assets/robots/g2-bai-9.webp',
    modelKind: 'buddy-robot-script',
    position: [12, 0, -6],
    rotationY: -0.4,
    summary:
      'Khi thiết kế một chiếc máy phân loại thông minh (như máy phân loại rác tái chế), em cần xác định 3 bước: Đầu vào (ảnh) → Bộ não AI học ví dụ → Đầu ra (xếp đúng thùng)!',
    ttsScript:
      'Chào mừng tới Khu 3! Bài 9: Thiết kế máy phân loại. Ví dụ máy phân loại rác thông minh: Ca-mê-ra nhìn chai nhựa hay vỏ chuối, bộ não AI nhận diện rồi mở đúng nắp thùng Rác tái chế hoặc Rác hữu cơ!',
    keyPoints: [
      { emoji: '📷', text: 'Bước 1 (Đầu vào): Ca-mê-ra nhìn món đồ cần phân loại.' },
      { emoji: '🧠', text: 'Bước 2 (Xử lý): Máy so sánh với các ví dụ đã học.' },
      { emoji: '♻️', text: 'Bước 3 (Đầu ra): Đưa vật vào đúng nhóm/thùng tương ứng.' }
    ],
    bibiTip: 'Thử điều khiển Máy phân loại rác thông minh do em thiết kế nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Máy phân loại rác của em sẽ bỏ món nào vào Thùng Tái chế hay Thùng Hữu cơ?',
      bucketA: { label: 'Rác Tái chế (Nhựa/Giấy)', emoji: '♻️', color: '#0284c7' },
      bucketB: { label: 'Rác Hữu cơ (Dễ phân hủy)', emoji: '🍌', color: '#16a34a' },
      items: [
        { id: '1', label: 'Chai nước nhựa rỗng', emoji: '🧴', correctBucket: 'A', feedback: 'Chuẩn! Chai nhựa có thể tái chế thành đồ dùng mới.' },
        { id: '2', label: 'Vỏ quả chuối', emoji: '🍌', correctBucket: 'B', feedback: 'Đúng rồi! Vỏ chuối là rác hữu cơ.' },
        { id: '3', label: 'Thùng giấy các-tông cũ', emoji: '📦', correctBucket: 'A', feedback: 'Tuyệt vời! Giấy các-tông thuộc nhóm tái chế.' },
        { id: '4', label: 'Lá cây rụng trong sân', emoji: '🍂', correctBucket: 'B', feedback: 'Chính xác! Lá cây là rác hữu cơ.' }
      ]
    }
  },
  {
    id: 'g2-bai-10',
    lessonNumber: 10,
    themeId: 'theme3',
    title: 'Bài 10: Quyền sở hữu',
    shortTitle: 'Quyền sở hữu',
    emoji: '🔐',
    robotName: 'Rô-bốt Lịch Thiệp',
    robotImage: 'assets/robots/g2-bai-10.webp',
    modelKind: 'safety-shield',
    position: [21, 0, -10],
    rotationY: -0.9,
    summary:
      'Đồ dùng, tranh vẽ và ảnh chụp của ai thì thuộc QUYỀN SỞ HỮU của người đó. Muốn dùng ảnh hay đồ của bạn để dạy máy học, em PHẢI XIN PHÉP và được đồng ý!',
    ttsScript:
      'Bài 10: Quyền sở hữu! Em có quyền giữ bí mật và đồng ý hoặc từ chối khi người khác muốn dùng ảnh của mình. Ngược lại, khi muốn lấy bức ảnh của bạn để nạp cho máy học, em nhớ hỏi xin phép bạn trước nhé!',
    keyPoints: [
      { emoji: '🙋', text: 'Phải XIN PHÉP trước khi dùng đồ dùng, tranh ảnh của người khác.' },
      { emoji: '🛡️', text: 'Em có quyền đồng ý hoặc từ chối khi ai đó mượn ảnh của em.' },
      { emoji: '🤝', text: 'Tôn trọng quyền sở hữu giúp mọi người vui vẻ và an toàn.' }
    ],
    bibiTip: 'Phân biệt hành động Tôn trọng quyền sở hữu và Không nên làm cùng Tít nhé!',
    activity: {
      type: 'sort-two',
      instruction: 'Xếp hành động vào nhóm Đúng (Nên làm) hoặc Sai (Không nên làm):',
      bucketA: { label: 'Nên làm (Tôn trọng)', emoji: '💚', color: '#16a34a' },
      bucketB: { label: 'Không nên làm', emoji: '❤️', color: '#dc2626' },
      items: [
        { id: '1', label: 'Xin phép bạn trước khi chụp ảnh bức tranh của bạn', emoji: '🎨', correctBucket: 'A', feedback: 'Rất lịch sự! Xin phép trước là tôn trọng quyền sở hữu.' },
        { id: '2', label: 'Tự ý lấy ảnh khuôn mặt bạn nạp vào máy mà không hỏi', emoji: '🙅', correctBucket: 'B', feedback: 'Đúng rồi, không được tự ý lấy ảnh của người khác!' },
        { id: '3', label: 'Từ chối khéo và báo ba mẹ nếu người lạ xin ảnh em', emoji: '🛡️', correctBucket: 'A', feedback: 'Rất thông minh và an toàn!' },
        { id: '4', label: 'Lấy bút màu của bạn bỏ vào cặp mình không nói tiếng nào', emoji: '🖍️', correctBucket: 'B', feedback: 'Không nên chút nào! Muốn mượn phải hỏi bạn trước.' }
      ]
    }
  },
  {
    id: 'g2-bai-11',
    lessonNumber: 11,
    themeId: 'theme3',
    title: 'Bài 11: Sự thiên vị của AI',
    shortTitle: 'Tránh thiên vị AI',
    emoji: '⚖️',
    robotName: 'Rô-bốt Công Bằng',
    robotImage: 'assets/robots/g2-bai-11.webp',
    modelKind: 'emotion-display',
    position: [20, 0, -19],
    rotationY: -1.7,
    summary:
      'AI không có cảm xúc, nhưng nếu con người dạy dữ liệu bị THIẾU hoặc BỊ LỆCH về một phía, máy sẽ đưa ra kết quả THIÊN VỊ (không công bằng)!',
    ttsScript:
      'Bài 11: Sự thiên vị của AI! Nếu em chỉ nạp toàn ảnh bác sĩ là nam giới, máy sẽ tưởng chỉ nam giới mới làm bác sĩ và bỏ sót nữ bác sĩ! Hãy dạy máy dữ liệu công bằng và đa dạng để AI không thiên vị!',
    keyPoints: [
      { emoji: '⚠️', text: 'Dữ liệu thiếu hoặc lệch → Máy học bị thiên vị, không công bằng.' },
      { emoji: '⚖️', text: 'Bổ sung ví dụ đa dạng, cân bằng giữa các nhóm để máy công bằng hơn.' },
      { emoji: '🔍', text: 'Luôn kiểm tra lại kết quả của AI xem có công bằng với tất cả mọi người không.' }
    ],
    bibiTip: 'Giúp Rô-bốt Công Bằng sửa lỗi thiên vị nhé!',
    activity: {
      type: 'choice',
      multiSelect: false,
      instruction: 'Vì sao chiếc máy phân loại chỉ nhận ra quả táo ĐỎ mà bỏ qua quả táo XANH?',
      options: [
        { id: 'a', label: 'Vì máy ghét màu xanh', emoji: '😠', isCorrect: false, feedback: 'Máy không có cảm xúc ghét hay thích đâu!' },
        { id: 'b', label: 'Vì con người chỉ nạp ví dụ táo đỏ, thiếu ví dụ táo xanh (dữ liệu bị lệch)', emoji: '🍏', isCorrect: true, feedback: 'Chính xác 100%! Bổ sung thêm ảnh táo xanh sẽ giúp máy hết thiên vị ngay!' },
        { id: 'c', label: 'Vì táo xanh không phải trái cây', emoji: '❓', isCorrect: false, feedback: 'Táo xanh cũng là táo ngon tuyệt mà!' }
      ]
    }
  },
  {
    id: 'g2-bai-12',
    lessonNumber: 12,
    themeId: 'theme3',
    title: 'Bài 12: Khi nào nên dùng máy thông minh?',
    shortTitle: 'Dùng AI hợp lý',
    emoji: '🏆',
    robotName: 'Rô-bốt Thông Thái',
    robotImage: 'assets/robots/g2-bai-12.webp',
    modelKind: 'study-companion',
    position: [13, 0, -21],
    rotationY: -2.4,
    summary:
      'Hãy nhớ 4 Quy Tắc Vàng Lớp 2: Dùng máy để hỗ trợ học tốt; tối đa 30–40 phút/ngày; tự suy nghĩ trước khi hỏi máy; luôn hỏi người lớn khi gặp trang lạ!',
    ttsScript:
      'Chúc mừng em tới Bài 12: Khi nào nên dùng máy thông minh! Em luôn là người làm chủ: tự làm bài tập rèn trí não, chỉ dùng máy 30 đến 40 phút mỗi ngày, và luôn xin phép ba mẹ, thầy cô!',
    keyPoints: [
      { emoji: '🧠', text: 'Tự suy nghĩ làm bài tập để rèn trí não, không chép hộ.' },
      { emoji: '⏰', text: 'Dùng máy tối đa 30–40 phút/ngày rồi nghỉ mắt, vận động.' },
      { emoji: '👨‍👩‍👧', text: 'Hỏi người lớn ngay khi thấy trang web lạ hoặc muốn cài phần mềm mới.' }
    ],
    bibiTip: 'Chọn TẤT CẢ những thói quen NÊN LÀM để nhận danh hiệu Công dân số Nhí Lớp 2 nhé!',
    activity: {
      type: 'choice',
      multiSelect: true,
      instruction: 'Chọn những việc NÊN LÀM khi sử dụng máy thông minh:',
      options: [
        { id: 'a', label: 'Nhờ máy phát âm mẫu từ tiếng Anh mới để luyện đọc theo', emoji: '🎧', isCorrect: true, feedback: 'Tuyệt vời! Máy hỗ trợ học ngoại ngữ rất hiệu quả.' },
        { id: 'b', label: 'Chơi game liên tục 3 tiếng đồng hồ không nghỉ', emoji: '🎮', isCorrect: false, feedback: 'Ôi, hại mắt và mệt não lắm! Chỉ dùng 30–40 phút thôi nhé.' },
        { id: 'c', label: 'Để máy làm hộ hết bài tập rồi chép vào vở', emoji: '📝', isCorrect: false, feedback: 'Không nên! Tự suy nghĩ mới giúp em thông minh hơn.' },
        { id: 'd', label: 'Nhờ rô-bốt hút bụi dọn sàn trong khi em ngồi ôn bài', emoji: '🤖', isCorrect: true, feedback: 'Quá giỏi! Biết tận dụng máy làm việc nhà hợp lý.' }
      ]
    }
  }
];

export const GRADE2_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'g2-q1',
    emoji: '🎨',
    question: 'Máy thông minh học nhận biết màu sắc hay đồ vật bằng cách nào?',
    options: [
      'Tự đoán mò không cần học',
      'Học từ nhiều ví dụ kèm tên gọi (nhãn) đúng do con người cung cấp',
      'Đọc suy nghĩ của con người',
      'Chỉ cần cắm điện là tự biết hết mọi thứ'
    ],
    correctIndex: 1,
    explanation: 'Máy học (Machine Learning) tiếp thu tri thức từ các ví dụ mẫu do con người cung cấp.'
  },
  {
    id: 'g2-q2',
    emoji: '🔺',
    question: 'Khi dạy máy nhận dạng hình tam giác, em cần làm gì?',
    options: [
      'Đưa nhiều hình tam giác và gắn đúng nhãn "Hình tam giác"',
      'Đưa hình tròn nhưng lại gắn nhãn "Hình tam giác"',
      'Không cần gắn tên gì cả',
      'Chỉ đưa mỗi hình vuông'
    ],
    correctIndex: 0,
    explanation: 'Phải cung cấp hình mẫu kèm nhãn tên gọi chính xác để máy ghi nhớ đúng.'
  },
  {
    id: 'g2-q3',
    emoji: '📚',
    question: 'Vì sao máy cần được học NHIỀU ví dụ ĐA DẠNG?',
    options: [
      'Để máy tốn nhiều điện hơn',
      'Để máy nhận diện chính xác hơn khi gặp vật ở góc nhìn, màu sắc, kích thước mới',
      'Để màn hình máy sáng hơn',
      'Không cần nhiều, chỉ 1 ví dụ là đủ cho mọi trường hợp'
    ],
    correctIndex: 1,
    explanation: 'Ví dụ càng nhiều và đa dạng, máy càng ít bị nhầm lẫn trước tình huống mới.'
  },
  {
    id: 'g2-q4',
    emoji: '🔍',
    question: 'Bức ảnh nào TỐT NHẤT để đưa vào dạy máy học nhận diện Quả Cam?',
    options: [
      'Ảnh chụp bị rung tay mờ nhòe',
      'Ảnh chụp ban đêm tối đen thui',
      'Ảnh quả cam rõ nét, đủ ánh sáng, nhìn rõ hình dáng',
      'Ảnh quả cam bị ngón tay che kín'
    ],
    correctIndex: 2,
    explanation: 'Ví dụ tốt phải rõ nét, đủ sáng và thấy rõ đối tượng chính.'
  },
  {
    id: 'g2-q5',
    emoji: '🗂️',
    question: 'Khi xếp Bút chì, Thước kẻ vào một nhóm và Gấu bông, Bóng đá vào nhóm kia, em đang phân loại theo tiêu chí nào?',
    options: ['Kích thước', 'Công dụng', 'Mùi hương', 'Cân nặng'],
    correctIndex: 1,
    explanation: 'Chia thành nhóm Đồ dùng học tập và Đồ chơi là phân loại theo công dụng.'
  },
  {
    id: 'g2-q6',
    emoji: '👀',
    question: 'Sau khi máy phân loại xong một bộ ảnh, em nên làm gì?',
    options: [
      'Tin tưởng 100%, không cần xem lại',
      'Quan sát, kiểm tra lại xem máy xếp Đúng hay Sai',
      'Tắt máy đi ngay lập tức',
      'Xóa hết toàn bộ ảnh'
    ],
    correctIndex: 1,
    explanation: 'Máy vẫn có thể nhầm lẫn nên con người luôn cần kiểm tra lại kết quả.'
  },
  {
    id: 'g2-q7',
    emoji: '🛠️',
    question: 'Khi thấy máy phân loại bị sai (ví dụ nhầm quả bóng đỏ thành quả táo), cách khắc phục tốt nhất là gì?',
    options: [
      'Bổ sung thêm nhiều ảnh ví dụ rõ nét của cả quả bóng và quả táo rồi dạy lại',
      'Mắng chiếc máy tính',
      'Đập nhẹ vào màn hình',
      'Kệ cho máy tiếp tục làm sai'
    ],
    correctIndex: 0,
    explanation: 'Bổ sung dữ liệu mẫu đa dạng và đúng nhãn giúp máy sửa sai.'
  },
  {
    id: 'g2-q8',
    emoji: '🔐',
    question: 'Nếu muốn dùng bức ảnh của bạn cùng lớp để dạy máy học, em phải làm gì?',
    options: [
      'Lén lấy dùng luôn không cần hỏi',
      'Hỏi xin phép và chỉ dùng khi bạn đồng ý',
      'Đăng ảnh bạn lên mạng trước',
      'Đổi tên bạn thành tên khác'
    ],
    correctIndex: 1,
    explanation: 'Tôn trọng quyền sở hữu: luôn xin phép trước khi sử dụng hình ảnh, đồ dùng của người khác.'
  },
  {
    id: 'g2-q9',
    emoji: '⚖️',
    question: 'Vì sao AI đôi khi đưa ra kết quả "thiên vị" (chưa công bằng)?',
    options: [
      'Vì AI biết ghét bỏ một số người',
      'Vì dữ liệu con người dạy bị thiếu hoặc bị lệch về một phía',
      'Vì AI bị hết pin',
      'Vì màn hình bị bụi'
    ],
    correctIndex: 1,
    explanation: 'AI không có cảm xúc; sự thiên vị xuất phát từ dữ liệu huấn luyện bị thiếu hoặc lệch.'
  },
  {
    id: 'g2-q10',
    emoji: '🏆',
    question: 'Theo 4 Quy Tắc Vàng Lớp 2, mỗi ngày em nên dùng máy tính/điện thoại tối đa khoảng bao lâu?',
    options: [
      '30 đến 40 phút mỗi ngày rồi nghỉ mắt, tập thể dục',
      '3 tiếng liên tục không nghỉ',
      'Cả buổi tối trước khi ngủ',
      'Càng lâu càng tốt'
    ],
    correctIndex: 0,
    explanation: 'Dùng hợp lý 30–40 phút/ngày giúp bảo vệ đôi mắt và cân bằng cuộc sống.'
  }
];

export const GRADE_2_CONFIG: GradeConfig = {
  grade: 2,
  label: 'Lớp 2',
  subtitle: 'Máy học từ ví dụ, Phân loại hình ảnh, Sửa lỗi & Dùng AI công bằng',
  certTitle: 'CÔNG DÂN SỐ NHÍ XUẤT SẮC – LỚP 2',
  certSubtitle: 'Đã khám phá xuất sắc 12/12 trạm bài học Trí tuệ Nhân tạo Lớp 2',
  storageKey: 'hoc_vien_ai_lop2_completed_v1',
  zones: GRADE2_ZONES,
  stations: GRADE2_STATIONS,
  examQuestions: GRADE2_EXAM_QUESTIONS
};
