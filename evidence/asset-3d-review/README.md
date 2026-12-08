# Sửa sân, tiền cảnh và mặt robot — 08/12/2026

Nhánh `giao-dien/asset-3d`; gốc so sánh `877566c`. Đã fetch trước khi sửa; remote không có commit mới ngoài gốc.

- Hoa giảm scale .8 → .28. Bụi giới hạn .35–.4; các bụi sát camera chuyển ra mép quảng trường, không che Tít hoặc lối đi giữa sân.
- Gạch lát màu cát/kem ấm, ron rõ nhẹ, xếp so le và họa tiết hình thoi. Các khu giữ màu nền và viền xanh dương/xanh lá/cam, bổ sung hoa văn gạch.
- 60 robot giữ 12 dáng thân và phụ kiện bài học, có mặt tròn, oval, kính đơn, kính đôi/ống kính và LED. Thay biểu cảm và màu mắt theo lớp/bài; mặt cú giữ kiểu mắt ống kính riêng. Ảnh WebP 320×320 xuất từ GLB mới bằng model-studio, không dùng ảnh vẽ thay thế. Giảm phát sáng LED từ 1.7 xuống .45 cho robot bài học để màu mắt không bị trắng dưới ánh sáng sân; Tít giữ thông số cũ.
- Model Tít và toàn bộ chương trình 5 lớp đối chiếu byte với `877566c`, không thay đổi.

## Ảnh kiểm chứng

`truoc-*` là ảnh lưu từ lượt trước; `sau-*` chụp mới bằng trình duyệt tích hợp. Góc người chơi 1280×720, ngay sau bắt đầu Lớp 1, không xoay/di chuyển camera. Toàn cảnh dùng model-studio `mode=world`, lưới 60 dùng `mode=gallery&all`; đã kiểm tra đủ 60 ảnh tải thành công.

`so-sanh-truoc-sau.png`: ảnh trước ở trên, ảnh sau ở dưới, cùng camera 1280×720.

## Tái lập

1. `blender -b --threads 4 --python scripts/blender/build_assets.py -- --all` (không dùng `--tit`).
2. `node scripts/compress-models.mjs robots` và `node scripts/audit-glb.mjs`.
3. Chạy Vite cổng 5174 và `node scripts/receive-portraits.mjs`. Trong trang model-studio ở trình duyệt tích hợp, render từng phần tử `window.modelStudio.manifest` bằng `render('robots/'+id+'.glb',true)`, giải mã WebP data URI thành Uint8Array và POST tới `http://127.0.0.1:5175/<id>`. Chỉ ghi ảnh robot tại `public/assets/robots`. Cập nhật SHA256 trong `evidence/asset-3d/portrait-manifest.json`.
4. `npm run build`, `npm run test:e2e`.

Các log trong thư mục này là lần chạy mới; kết quả cuối được ghi riêng trong `verification.json`. Chưa kiểm tra thiết bị thật, Safari hoặc cảm ứng trên thiết bị thật. Không merge main hoặc triển khai VPS/lopso.vn.
