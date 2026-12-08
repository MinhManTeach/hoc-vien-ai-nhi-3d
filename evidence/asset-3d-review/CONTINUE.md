# Sửa ba điểm duyệt — yêu cầu 08/12/2026 21:03

Công việc từ Code Chúa cho anh Đào Ngân, assignment 7800093a-498b-47ac-820d-4e6d2dad2c00. Người dùng đã đồng ý sửa đủ 3 điểm, không cần hỏi lại. Repo tại thư mục academy của cuộc trò chuyện này; nhánh giao-dien/asset-3d, gốc hiện tại 877566c. Chưa sửa mã nguồn trong lượt 21:03, chỉ giữ ảnh trước.

1. Thu nhỏ các lá/cỏ xanh ngọc low-poly quá to ở tiền cảnh; dời khỏi lối đi/tầm camera mặc định hoặc thay CC0 bo tròn. src/three/buildAcademy.ts: bushCoords, flowerCoords, placeScenery. Hiện hoa scale .8, nguồn GLB cao .9, cần giảm mạnh (~.25–.35) và lùi ra hai bên. Không che Tít/lối đi.
2. Sân quảng trường ấm, rõ hoa văn nhẹ và viền lối đi; sửa makePlazaTileTexture trong src/three/textures.ts và vật liệu/sân tại buildAcademy.ts (tileTex hiện #f3f5ed/#dce5df). Giữ độ sáng dễ đọc và màu từng khu.
3. 60 robot đa dạng mặt thực sự, không chỉ biểu cảm: tròn/oval/kính đơn/mắt ống kính/LED, màu mắt riêng, cười/nháy/ngạc nhiên/tò mò/tự hào. Sửa scripts/blender/build_assets.py (face/body/palette), ánh xạ theo kiểu thân/nội dung bài. GIỮ TÍT NGUYÊN: không xuất lại public/models/mascot/tit.glb; khi thay face() cần cờ legacy riêng nếu muốn tái lập Tít bằng script. 12 dáng thân hiện có trong src/data/robotModels.json, đủ60ID. Xuất lại robots bằng Blender --all (không --tit), nén robot, cập nhật ảnh đại diện WebP từ GLB thật bằng model-studio và manifest test.

Dùng Blender miễn phí đã cài. Robot pipeline: blender -b --threads 4 --python scripts/blender/build_assets.py -- --all ; node scripts/compress-models.mjs robots ; node scripts/audit-glb.mjs. Thư viện glTF Transform/meshopt sẵn trong node_modules. Chỉnh giữ dưới20MB, hiện74GLB tổng6188260byte.

Ảnh trước đã sao chép vào thư mục này: truoc-goc-nguoi-choi.png, truoc-toan-canh.png, truoc-luoi-60.png. Chụp sau cùng góc mặc định ngay khi bắt đầu Lớp1; thêm toàn cảnh và lưới60. Xưởng model-studio.html và src/modelStudio.ts phục vụ dev, API window.modelStudio.render(path,true) trả WebP320; danh sách manifest sẵn. Dùng Browser đã gắn (đọc skill built-in-browser trước bước đầu); không dùng đường điều khiển khác. Chạy dev hoặc preview foreground rồi mở đúng cổng.

Kiểm thử cuối: npm run build và npm run test:e2e (19ca). Ghi nhật ký vào evidence/asset-3d-review. Nếu thay portrait thì tests/robots.spec.ts hiện đọc evidence/asset-3d/portrait-manifest.json; đổi sang manifest mới hoặc cập nhật cho đúng. Không khẳng định đạt từ log cũ. Tất cả nội dung chương trình lớp1..5 phải giống hệt877566c, không thay thi/tiến độ/chọn lớp/bản đồ nhỏ.

Commit mới trên giao-dien/asset-3d, push GitHub. Git push hoạt động; quyền tạoPR qua tích hợp trả403 nên không cần hỏi hay chuyển sang màn hình, giao nhánh+ZIP/patch nếu cần. Đính kèm ảnh thật, báo hashcommit, bytesmodel, phầnchưa kiểm tra (thiết bị thật/Safari). Không gộp main, không triển khai. Sau xong kiểm tra automations, dừng continuation tạm nếu còn bật và xác minh đã tắt.
