# Asset 3D GLB — Học Viện AI Nhí

Nhánh `giao-dien/asset-3d`, tách từ `c42a7cf` của `giao-dien/asset-codex`. Không gộp main, không triển khai.

## Kết quả

60 tệp robot GLB riêng cho 60 bài, **12 khung thân khác nhau**, mỗi kiểu xuất hiện 5 lần với biểu cảm, màu và phụ kiện theo từng bài: hộp, trứng, ong bay/cánh quạt, bánh xích, một bánh, nhện sáu chân, tàu ngầm, mèo bốn chân, cú, khủng long có đuôi, tivi, bóng đèn. Đây là lưới xuất từ Blender, không đóng gói lại mô hình three.js cũ thành GLB. Các tệp dựng lại từ nguồn bằng `scripts/blender/`.

Tít được dựng GLB xanh trắng riêng, mặt kính tối, mắt cyan và huy hiệu sao vàng. Ba cổng khu là ba GLB Blender khác nhau; cổng chính dùng lại kiểu đài quan sát, với bảng tên riêng. Bảng tên tiếng Việt hai mặt lấy đúng cấu hình từng lớp.

Cảnh quan gồm 9 model Kenney Nature Kit và mây Quaternius, đều CC0. Bản gốc chọn lọc, giấy phép và hash được giữ để tái lập. Nguồn/giấy phép chính xác trong `public/models/CREDITS.md`.

Vật liệu PBR có nhựa phủ bóng, nhựa mềm, kính, kim loại và cao su; Blender Cycles bake AO thật vào màu đỉnh, 8 mẫu. Không cần tải texture PBR lớn. GLB dùng meshopt; texture nguồn ảnh đại diện dùng WebP. Mây được hàn đỉnh trước khi chia mịn để không hở mặt. Loại tam giác diện tích bằng 0 sau lượng tử hóa, đặc biệt ở cạnh siêu nhỏ của hoa CC0.

## Tải và hiệu năng

- 60 robot, 3 cổng, Tít và 10 model cảnh quan: **74 GLB, tổng 6.188.260 byte** (~5,90 MiB), dưới 20 MB.
- 60 ảnh đại diện WebP 320×320: **610.786 byte**, render trực tiếp từ GLB mới.
- Chỉ tải GLB robot khi người học cách trạm dưới 21 đơn vị. Từ điểm xuất phát tải hai robot gần nhất, không tải cả 12 hoặc 60 GLB.
- Robot ở xa dùng ảnh LOD của chính GLB đó, vì vậy vẫn khác dáng từ xa. Khi đến gần, GLB thay ảnh LOD. Nếu GLB lỗi, giữ ảnh đúng robot và tiếp tục mở bài học.
- Tối đa 3 lượt tải model đồng thời, dùng cache và chung geometry/material. Cây, hoa, đá và hàng rào lặp lại được gom bằng InstancedMesh; mây không đổ bóng. Chỉ 12 trạm của lớp đang chọn tồn tại trong cảnh.
- Chơi bình thường vẽ mỗi khung hình, cập nhật shadow khoảng 8 lần/giây. Khi hộp bài/màn chào che cảnh, nền 3D vẽ 5 lần/giây để nhường GPU cho giao diện; chuyển động/tương tác và tiến độ không đổi.
- Đo tải local bản chốt trong Browser Chromium trên máy hiện tại: DOM **85,5 ms**, khung 3D đầu **515,9 ms**, phản hồi model cuối lượt đầu **577,2 ms**; 16 yêu cầu model, tổng 854.308 byte (gồm cảnh quan, cổng, Tít và 2 robot). Xem `load-performance.json`. Thời gian là một lượt điều hướng vào bản production preview trên 127.0.0.1, không giả lập 3G/4G. Không suy ra tốc độ điện thoại từ phép đo này.

## Kiểm chứng

- `build.txt`: `npm run build` **ĐẠT** trên bản chốt.
- `e2e.txt`: `npm run test:e2e` **19/19 ĐẠT** trên bản chốt. Bộ kiểm tra gồm 15 ca giao diện có sẵn, một ca ảnh/ánh xạ 60 bài, và ba ca mới: tải GLB thật có meshopt; tải dần theo vị trí; vẫn mở bài khi cố ý làm GLB lỗi.
- `glb-audit.json`: giải nén và đọc lại 74 GLB; kiểm tra số lưới, normal, màu AO, kích thước hữu hạn, nền robot ở Y≈0, chiều cao robot 2,55, tam giác không suy biến và SHA-256. 60 robot có 60 hash khác nhau.
- `portrait-manifest.json`: hash và dung lượng từng ảnh mới.
- Dữ liệu cả 5 chương trình được đối chiếu nguyên văn với `c42a7cf`, không thay một ký tự. Bài thi, lưu tiến độ, bản đồ nhỏ và màn chọn lớp giữ nguyên.
- `source-provenance.json`: hash file nguồn CC0 đã dùng. `blender-*.txt`, `compress-all.txt`: nhật ký xuất/nén thực tế.

## Ảnh chạy thật

- `12-kieu-than.png`: so sánh 12 kiểu thân.
- `luoi-60-robot.png`: đủ 60 robot, kèm lớp/bài.
- `robot-*.png`: cận cảnh ít nhất 8 kiểu thân.
- `kiem-tra-*.png`: góc sau/góc bên để duyệt hình khối và tiếp đất.
- `ba-cong-glb.png`, `toan-canh-glb.png`, `goc-nguoi-choi.png`: ba cổng, toàn cảnh và giao diện người chơi thật.

Xưởng xem model dùng cùng GLTFLoader và meshopt decoder như ứng dụng. Ảnh lưới là ảnh render của chính các GLB, không phải ảnh dùng để che model thiếu.

## Tái lập

Cần Blender 5.x và Node theo package-lock:

```
npm ci
blender -b --threads 4 --python scripts/blender/build_assets.py -- --all --tit
blender -b --threads 3 --python scripts/blender/build_environment.py -- --gates --nature --cloud
node scripts/compress-models.mjs
node scripts/audit-glb.mjs
npm run build
npm run test:e2e
```

Tệp CC0 cần thiết đã có trong `source-assets/kenney/`, không cần dịch vụ trả phí. GLB thô được tạo tại `source-assets/raw-glb/` và bỏ qua khi commit; bản nén nằm trong `public/models/`.

`npm run dev` rồi mở `/model-studio.html?id=bai-3` để xem một robot; đổi `id` theo `robotModels.json`. `?mode=gallery&all=1` xem 60 ảnh, `?mode=gates` xem ba cổng, `?mode=world&grade=5` xem cả cảnh lớp 5; thêm `?id=bai-12&angle=side` hoặc `angle=back` để xem bên/sau. Xưởng phục vụ phát triển, không thêm vào bản build sản phẩm. API xưởng `window.modelStudio.render('robots/bai-1.glb', true)` render ảnh WebP 320×320 từ GLB để cập nhật ảnh đại diện nếu sửa model.

## Chưa kiểm tra

Chưa đo FPS trên thiết bị di động thật, Safari/iOS hoặc máy Android yếu; các ca responsive dùng Chromium ở kích thước di động. Chưa chạy trên lopso.vn/VPS. Không khẳng định đã hoàn thành tay toàn bộ hoạt động của 60 bài hoặc thi lấy chứng nhận; phần logic đó không sửa. Build còn cảnh báo bundle JS lớn; lint còn hai cảnh báo React có sẵn.
