# Nội dung đề xuất PR

Đích: `giao-dien/hoc-vien-robot-v2`
Nguồn: `giao-dien/asset-codex`

## Tiêu đề

Tạo 60 robot theo bài, trời mây nhiều lớp và ba cổng khu riêng

## Nội dung

Mỗi bài của 5 lớp có robot 3D và ảnh đại diện riêng, thay cho 4 mẫu robot lặp lại. Phụ kiện theo nội dung bài, kết hợp dáng đầu/thân, màu, biểu cảm và mũ theo lớp; giữ mặt kính và ngôi sao của Tít.

Thêm trời chuyển sắc, 16 cụm mây hai lớp, ba lớp đồi xa; ba cổng khu có dáng riêng và bảng tên/màu lấy đúng cấu hình lớp. Gộp hình học theo vật liệu, gồm cả hàng rào. 60 ảnh WebP mới tổng 456.576 byte; ba tệp dựng hình mới 13.980 byte. Nội dung bài, bài thi và logic tiến độ giữ nguyên.

Xem kết quả build/E2E cuối trong `evidence/asset-codex/build.txt` và `evidence/asset-codex/e2e.txt`. Kiểm tra đủ 60 ảnh, hash khác nhau và dữ liệu chương trình gốc: `asset-audit.json`.

Ảnh thật trong `evidence/asset-codex/`: `sau-robot-preview.png`, `du-60-robot.png`, `ba-cong-khu.png`, `toan-canh-troi-may.png`, `trong-hoc-vien.png`, và sáu tệp `robot-*.png`.

Chưa đo FPS trên thiết bị di động thật hoặc kiểm tra Safari/iOS. Không gộp main hoặc triển khai. Hướng dẫn xem xưởng asset ở `evidence/asset-codex/README.md`.

## Tình trạng mở PR

Nhánh đã đẩy lên GitHub. Thử mở PR qua quyền tích hợp hiện tại trả HTTP 403 `Resource not accessible by integration`; chưa có PR được tạo. Có thể mở từ trang so sánh hai nhánh bằng tài khoản có quyền tạo PR. Không cần mở PR để nhận hoặc chạy ZIP bàn giao.
