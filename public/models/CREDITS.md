# Nguồn mô hình 3D và giấy phép

Kiểm tra nguồn ngày 08/12/2026. Chỉ các model cảnh quan có giấy phép CC0 rõ ràng được dùng. Không dùng dịch vụ tạo model trả phí.

## Kenney — Nature Kit 2.1

- Tác giả: Kenney (https://kenney.nl).
- Trang gốc: https://kenney.nl/assets/nature-kit
- Giấy phép: Creative Commons Zero 1.0 Universal — https://creativecommons.org/publicdomain/zero/1.0/
- Giấy phép gốc trong gói tải xuống được giữ tại `KENNEY-LICENSE.txt` bên cạnh tệp này, xác nhận dùng được cho dự án cá nhân, giáo dục và thương mại.
- Tệp gốc dùng: `tree_default.obj`, `tree_detailed.obj`, `tree_pineTallA.obj`, `tree_default_fall.obj`, `plant_bush.obj`, `flower_purpleC.obj`, `flower_yellowC.obj`, `rock_largeA.obj`, `fence_simpleHigh.obj`, cùng các tệp MTL tương ứng.
- Tệp phân phối: `nature/tree-round.glb`, `tree-tall.glb`, `tree-pine.glb`, `tree-pink.glb`, `bush.glb`, `flower-purple.glb`, `flower-yellow.glb`, `rock.glb`, `fence.glb`.
- Xử lý: nhập OBJ trong Blender, bo cạnh, làm mềm normal, chỉnh vật liệu/màu hồng của cây mùa thu, chuẩn hóa chiều cao và đáy, bake AO vào màu đỉnh; xuất GLB, nén meshopt. Các thay đổi không làm mất quyền CC0 của bản gốc.

## Quaternius — Cloud, qua Poly Pizza

- Tác giả: Quaternius (https://quaternius.com).
- Trang model: https://poly.pizza/m/pjiBiLJwAl
- Trang model ghi **Public Domain (CC0)**, phát hành 18/08/2021, định dạng FBX/GLTF.
- Nguồn GLB mà trang hiển thị sử dụng: https://static.poly.pizza/a5428a3e-de9a-4ff5-831f-8d07bc5db475.glb.br
- Tệp phân phối: `nature/cloud.glb`.
- Xử lý: chia mịn một mức trong Blender, làm mềm normal, chuẩn hóa kích thước và đáy, bake AO vào màu đỉnh; xuất GLB và nén meshopt.

## Robot và cổng của Học Viện AI Nhí

- 60 robot và 3 cổng được dựng riêng bằng Blender Python trong `scripts/blender/`, không lấy từ model bên thứ ba.
- 12 khung thân: hộp, trứng, ong bay, bánh xích, một bánh, nhện, tàu ngầm, mèo, cú, khủng long, tivi và bóng đèn. Mỗi bài có cấu hình dáng, màu, biểu cảm và phụ kiện riêng trong `src/data/robotModels.json`.
- Vật liệu PBR, các mức độ nhám/kim loại/clearcoat; AO được Blender Cycles bake thật vào màu đỉnh (8 mẫu), không cần texture lớn. Màu đỉnh AO nhân với màu vật liệu theo glTF PBR. Không phát sinh giấy phép model bên thứ ba.
- Ảnh đại diện WebP được render trực tiếp từ các GLB này trong trình duyệt, không phải ảnh minh họa thay cho model.

## Phần mềm

Blender (https://blender.org), three.js, glTF Transform và meshoptimizer; giấy phép của phần mềm không chuyển thành giấy phép cho model đầu ra. Các thư viện được khóa phiên bản trong package-lock.json. Không kèm HDRI: ánh sáng môi trường được tạo bằng RoomEnvironment của three.js.
