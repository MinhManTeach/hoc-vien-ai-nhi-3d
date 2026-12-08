# Bộ robot và cảnh quan Học Viện AI Nhí

Bản gốc: `14647de5e9bf4804daeb49b13457938c7814a4ce`, nhánh đích `giao-dien/hoc-vien-robot-v2`. Nhánh thay đổi: `giao-dien/asset-codex`. Không triển khai hoặc gộp main.

## Thay đổi

- 60 cấu hình robot 3D riêng, gắn theo ID bài của 5 lớp; lớp 1 dùng `bai-N`, lớp 2–5 dùng `gX-bai-N`. 5 dáng đầu, 4 thân/chân, 5 biểu cảm, mũ theo lớp, màu và phụ kiện theo từng bài. Ngôi sao ngực, vỏ trắng và mặt kính giữ phong cách Tít. Robot quay về hướng người học khi chuyển nhanh đến bài.
- Camera, micro, tai nghe, loa, chìa khóa, khiên, trái tim, sách, thẻ dữ liệu, cờ lê, mèo, cân, tên lửa, biểu đồ, liên kết... được dựng trực tiếp bằng hình học. Chỉ 12 robot của lớp đang chọn được tạo trong học viện.
- 60 ảnh WebP trong hộp bài học được xuất từ chính mô hình 3D, không dùng chung 12 ảnh cũ. Mỗi ảnh 320×320, nền trong suốt.
- Bầu trời chuyển sắc, 16 cụm mây 3D có hai lớp sáng/tối và ba lớp đồi xa. Mây trôi quanh vị trí gốc để không nhảy đột ngột từ rìa xa vào sân.
- Ba cổng khu có hình dáng riêng: đài quan sát với hai mắt kính; phòng trò chuyện với bong bóng thoại; mái nhà an toàn với khiên/trái tim. Màu và tên bảng lấy từ cấu hình khu của lớp đang chọn, chữ ở cả hai mặt.
- Gộp hình học theo vật liệu cho robot, cổng, mây, đồi và hàng rào để giảm lượt vẽ. Không có model GLB hoặc texture lớn tải từ bên ngoài.

## Dung lượng

60 ảnh mới: **456.576 byte** (~446 KiB). Ba tệp nguồn dựng robot/cổng/mây mới: **13.980 byte**. Tổng ảnh + ba tệp nguồn: **470.556 byte**, dưới 15 MB. Kích thước tải JS thực tế xem `build.txt`; tổng gói mã nguồn gồm cả ảnh/bằng chứng cũ nên không bằng kích thước asset mới.

## Kiểm chứng

- `build.txt`: `npm run build` **ĐẠT** trên bản chốt.
- `e2e.txt`: `npm run test:e2e` **16/16 ĐẠT** trên bản chốt, gồm 15 ca có sẵn ở 5 kích thước màn hình và một ca asset mới. Ca mới kiểm tra 60 file qua HTTP, SHA-256 khác nhau, 60 ánh xạ trong dữ liệu, rồi mở bài đầu/cuối mỗi lớp để kiểm tra ảnh trong giao diện. Không khẳng định đã thao tác thủ công toàn bộ 60 bài.
- `lint.txt`: kết quả `npm run lint`; hai cảnh báo React có sẵn tại LessonModal/AcademyCanvas, không có lỗi lint.
- `asset-audit.json`: đối chiếu đủ 60 file và xác nhận toàn bộ dữ liệu chương trình giống commit gốc sau khi chuẩn hóa riêng đường dẫn ảnh. Chạy lại với `python3 scripts/audit-robot-assets.py` trong repo có commit gốc.
- `portrait-manifest.json`: SHA-256, số byte và ID của từng ảnh.
- Thời gian chờ kiểm thử giao diện nâng từ mặc định 30 lên 60 giây: bản chạy phần mềm có ca tổng hợp mất gần 30 giây; giữ nguyên các điều kiện kiểm tra.

## Ảnh thật trong trình duyệt

- `robot-*.png`: sáu ảnh cận cảnh mô hình ở các bài/lớp khác nhau.
- `sau-robot-preview.png`: sáu ảnh đại diện lấy từ mô hình mới.
- `du-60-robot.png`: bảng đối chiếu đầy đủ 60 robot và tên bài.
- `ba-cong-khu.png`: cả ba cổng khu, chụp chính diện.
- `toan-canh-troi-may.png`: toàn cảnh học viện với trời/mây/đồi.
- `trong-hoc-vien.png`: robot trong giao diện học viện thật, kèm HUD và bản đồ nhỏ.

Ảnh chụp tại bản chạy Vite cục bộ ngày 08/12/2026, không phải hình minh họa thay cho kết quả chạy. Các ảnh ở xưởng xem asset dùng trực tiếp cùng hàm tạo mô hình với học viện.

## Xem lại

Chạy `npm ci`, `npm run dev`. Mở địa chỉ Vite in ra. Xưởng xem thử chỉ có ở máy phát triển, không được thêm vào bản build sản phẩm:

- `/asset-studio.html?mode=gallery&all=1`: đủ 60 robot.
- `/asset-studio.html?mode=robots&id=g4-bai-4`: cận cảnh một robot; thay ID theo bảng kiểm.
- `/asset-studio.html?mode=gates`: ba cổng lớp 1.
- `/asset-studio.html?mode=world&grade=5`: toàn cảnh lớp 5.

## Chưa kiểm tra

Chưa đo FPS trên điện thoại/máy tính bảng vật lý, Safari/iOS hoặc thiết bị Android yếu. Kiểm thử di động là kích thước màn hình Chromium, không thay cho thiết bị thật. Chưa kiểm tra ngoài production lopso.vn/VPS vì không triển khai. Kiểm thử hiện có không hoàn thành toàn bộ hoạt động của 60 bài hoặc thi lấy chứng nhận; phần logic đó không sửa. Build còn cảnh báo bundle JS trên 500 KB (có sẵn từ bản gốc).
