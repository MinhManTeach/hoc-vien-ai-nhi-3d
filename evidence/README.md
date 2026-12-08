# Làm mới giao diện Học Viện AI Nhí 3D

Nhánh: `giao-dien/hoc-vien-vui-nhon`. Chưa gộp main, chưa triển khai lên lopso.vn.

## Đã thay đổi
- Màn chào chia khu giới thiệu Tít và khu chọn lớp; 5 thẻ lớp xếp 3+2 ở máy tính, 2+2+1 ở điện thoại.
- Nền kem, xanh ngọc, điểm nhấn vàng; thống nhất nút, khoảng cách, viền và trạng thái chọn.
- Nút bắt đầu ghim ở đáy màn chào trên điện thoại; thanh lớp và nút hành động có vùng chạm tối thiểu 44px.
- Làm đồng bộ hộp bài học, danh sách bài, hướng dẫn, bản đồ và phím điều khiển.
- Thêm nhãn truy cập cho hướng dẫn và trạng thái chọn lớp; tôn trọng giảm chuyển động.

Áp dụng skill `om-tailwind-design-system`: token ngữ nghĩa, trạng thái focus và thành phần nhất quán. Dùng CSS thuần sẵn có, không thêm Tailwind hay đổi framework.

Không sửa `src/data`, `src/utils`, các component xử lý bài học, cảnh 3D hoặc chứng nhận. Giữ nguyên sự kiện, lưu tiến độ, bài học và đề thi. Các dòng chữ mới chỉ là nhãn hướng dẫn giao diện.

## Ảnh đối chiếu
Ảnh chụp bằng Chromium tự động trên mã nguồn cục bộ, không phải ảnh dựng. Cùng viewport cho trước/sau, dữ liệu tiến độ trống:

| Khung | Trước | Sau |
| --- | --- | --- |
| Máy tính 1440×1000 | [Màn chào](truoc-may-tinh.png) | [Màn chào](sau-may-tinh.png) |
| Điện thoại 390×844 | [Màn chào](truoc-dien-thoai.png) | [Màn chào](sau-dien-thoai.png) |
| Máy tính 1440×1000 | [Học viện](truoc-may-tinh-hoc-vien.png) | [Học viện](sau-may-tinh-hoc-vien.png) |
| Điện thoại 390×844 | [Học viện](truoc-dien-thoai-hoc-vien.png) | [Học viện](sau-dien-thoai-hoc-vien.png) |

Đã xem bản đang chạy trên lopso.vn trong Browser; Browser không mở được máy chủ cục bộ (ERR_SOCKS_CONNECTION_FAILED), nên ảnh trước/sau được tạo bởi script kiểm tra của dự án.

## Chạy lại
```sh
npm ci
npx playwright install chromium
npm run build
npm run test:e2e
npm run lint
# Ở cửa sổ lệnh riêng: npm run dev -- --host 127.0.0.1
npm run capture -- sau
```

`test:e2e` chạy trên bản production build qua Vite preview, gồm 5 viewport: 1440×1000, 768×1024, 390×844, 320×568, 844×390. Kiểm tra tải trang và canvas, chọn 5 lớp, nút bắt đầu không bị khuất, mở hướng dẫn, 12 bài, tab hoạt động, khóa chứng nhận, lỗi JavaScript/console, tràn ngang, vùng chạm và giảm chuyển động.

Output thật: [build.txt](build.txt), [test.txt](test.txt), [lint.txt](lint.txt).

Giới hạn: chưa kiểm tra thiết bị cảm ứng thật, Safari, đọc giọng tiếng Việt, làm đủ 60 bài hoặc tải chứng nhận sau thi. Build có cảnh báo bundle lớn; lint có 2 cảnh báo ở component gốc không thay đổi. Bộ kiểm tra không coi console.warn là console.error; cảnh 3D có cảnh báo PCFSoftShadowMap sẵn có.
