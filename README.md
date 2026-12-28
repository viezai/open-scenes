# Rooftop · Khung hoạt hình comics

Remotion + TypeScript + Canvas 2D + WebGL2. Nhân vật, bối cảnh, chuyển động và hiệu ứng in được tạo bằng mã nguồn. Cảnh mẫu chạy 8 giây ở 30 fps, 1920 × 1080. Không cần tải tài nguyên khi phát.

## Chạy dự án

Dùng Node 22.13+ dòng 22 hoặc Node 24 trở lên. Ở thư mục gốc, chạy `npm ci` khi cài mới rồi `npm run dev`. Mở địa chỉ Studio ghi trên terminal. Dùng phím Space để phát hoặc dừng, kéo timeline để kiểm tra từng khung.

| Composition | Cách dùng |
| --- | --- |
| Rooftop | Chạy, lấy đà, nhảy qua khoảng trống và tiếp đất. Kiểm tra các frame 0, 94, 120, 146 và 239. |
| RigBuilder | Xem xương trên lưới. Màu vàng chỉ trục thân, xanh là bên gần máy quay, hồng là bên xa. Tắt `showCharacter` để xem riêng khớp. |
| Environment | Chỉnh `sky`, `seed` và `wind` để xem ánh sáng, kiến trúc và gió. |
| PrintLab | Dừng tư thế để so sánh `print` và `dotSize`. Đặt `print` về 0 để bỏ qua shader. |

Trong **Composition → Default Props**, chọn `action = Pose`, chỉnh `stride` từ 0 đến 1, sau đó mở `offsets` và chỉnh x/y của từng cổ tay hoặc cổ chân. Khớp được điều khiển bằng thông số. Chưa có thao tác kéo xương trực tiếp trên canvas. Tọa độ y tăng xuống dưới. Mục tiêu ngoài tầm với được đưa về giới hạn sinh học đơn giản theo chiều dài hai xương. Trong `Run` và `Chase`, chu kỳ tự chạy và bỏ qua offsets. Bốn composition có giá trị ban đầu độc lập.

## Mở rộng

- `src/Root.tsx` đăng ký các composition. Thêm tham số vào `src/settings.ts` và khai báo giá trị ban đầu trong từng composition để sửa được từ Studio.
- `src/Composition.tsx` đổi frame sang giây. `src/scene.ts` điều phối việc vẽ theo thứ tự nền, mặt mái, nhân vật, lớp xương rồi hiệu ứng in. Khung vẽ dùng hệ tọa độ 1280 × 720 và phóng theo tỉ lệ 16∶9.
- `src/motion/runner.ts` sinh Pose theo thời gian. Muốn thêm động tác, tạo hàm trả Pose gồm vị trí hông, góc nghiêng, góc đầu, mục tiêu tay chân và góc giày. Cổ tay tương đối với vai, cổ chân tương đối với hông. Góc trong bộ giải tính bằng radian.
- `src/rig/builder.ts` tạo cấu trúc cơ thể và giải Pose thành Skeleton. `src/rig/solver.ts` giải động học ngược hai đoạn. `src/rig/overlay.ts` vẽ xương để đối chiếu.
- `src/character/` vẽ theo Skeleton. Để thay nhân vật cùng cấu trúc, viết hàm có chữ ký như `drawCourier` rồi thay hàm vẽ trong scene.
- `src/environment/` tạo các lớp kiến trúc từ seed và lưu vào canvas khi seed hoặc bảng màu thay đổi. Trường gió dùng chung cho dây điện, mây, đuôi và khăn. Khi thay thời lượng vòng lặp, đồng bộ tốc độ cuộn, kích thước lớp và chu kỳ gió.
- `src/shaders/print.ts` dùng GLSL tạo chấm theo độ sáng và nhiễu giấy. Khi thiếu WebGL2, Canvas 2D dùng chấm đều và hình sẽ khác đôi chút. Thuộc tính `data-shader` trên canvas cho biết chế độ thực tế.

Mọi tư thế phải tính được từ frame và props mà không phát các frame trước. Tránh thời gian thực và số ngẫu nhiên không có seed. Chạy `npm run check` để kiểm tra ESLint, TypeScript, độ dài xương, điểm đặt chân, giới hạn IK, chuyển động vòng lặp và điều khiển tư thế. `npm run build` tạo bundle trong `build/`, không xuất video.

## Tài liệu

- Skill Remotion cài theo dự án trong [.agents/skills/remotion-best-practices](.agents/skills/remotion-best-practices/SKILL.md), phiên bản nguồn được ghi ở `skills-lock.json`.
- Tham khảo [Code Frames Anime Scenes](https://github.com/code-frames/codeframes-anime-scenes) về phân lớp cảnh, lưu phần tĩnh và gió có độ trễ. Các mô-đun của cảnh này viết riêng cho phong cách comics.
