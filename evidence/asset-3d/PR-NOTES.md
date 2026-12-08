# Nội dung đề xuất PR

Nguồn: `giao-dien/asset-3d`. Đích: `giao-dien/asset-codex` (bản gốc `c42a7cf`).

## Tiêu đề

Thay asset bằng 60 robot GLB Blender, 12 kiểu thân và cảnh quan CC0

## Mô tả

Robot từng bài chuyển sang GLB Blender với 12 khung thân khác nhau: trứng, hộp, ong bay, bánh xích, một bánh, nhện, tàu ngầm, mèo, cú, khủng long, tivi và bóng đèn. 60 bài có 60 GLB riêng và ảnh đại diện render trực tiếp từ GLB. Thêm Tít GLB xanh trắng, ba cổng GLB riêng và 10 model cảnh quan CC0 của Kenney/Quaternius; nguồn và giấy phép trong `public/models/CREDITS.md`.

74 GLB tổng 6.188.260 byte, nén meshopt và bake AO thật vào màu đỉnh. Robot chỉ tải GLB khi cách trạm dưới 21 đơn vị; ảnh LOD đúng robot được giữ ở xa hoặc khi lỗi tải. Giới hạn ba lượt tải đồng thời, cache và InstancedMesh cho cảnh quan lặp lại. Nội dung bài, phần thi, tiến độ, bản đồ nhỏ và chọn lớp giữ nguyên.

Kết quả build/E2E cuối trong `evidence/asset-3d/build.txt` và `evidence/asset-3d/e2e.txt`. Audit 74 GLB tại `glb-audit.json`. Ảnh chụp thực tế trong cùng thư mục: lưới 60 robot, 12 kiểu thân, tám cận cảnh, ba cổng, toàn cảnh và góc người chơi.

Đo bản build local trong Browser Chromium, một lượt điều hướng, cache/revalidation bình thường: DOM 85,5 ms, khung 3D đầu 515,9 ms; lượt đầu chỉ tải hai GLB robot cùng cảnh quan. Không suy ra tốc độ mạng di động hoặc FPS từ phép đo này. Chưa kiểm tra thiết bị thật/Safari/iOS. Không gộp main hoặc triển khai.

## Tình trạng PR

Đã đẩy nhánh lên GitHub. Thử tạo PR trong lượt làm việc này trả HTTP 403 `Resource not accessible by integration`; chưa có PR được tạo. Tài khoản có quyền có thể mở từ trang so sánh hai nhánh. ZIP và bản vá vẫn đầy đủ để chạy hoặc áp dụng độc lập.
