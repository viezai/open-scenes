# Rooftop · Khung hoạt hình comics

Remotion + TypeScript + Canvas 2D + WebGL2. Nhân vật, bối cảnh, chuyển động và hiệu ứng in được tạo bằng mã nguồn. Cảnh mẫu chạy 8 giây ở 30 fps, 1920 × 1080. Không cần tải tài nguyên khi phát.

## Tạo nhân vật theo nhóm

Mở [HeroGrid](http://localhost:3000/HeroGrid) sau khi chạy `npm run dev`. Bấm Space để xem cả nhóm đứng, chạy, nhảy và tấn công trong 12 giây. Có thể xem riêng [Haldor](http://localhost:3000/Haldor) hoặc [Veyra](http://localhost:3000/Veyra).

Thêm nhiều nhân vật bằng tên trong một lệnh, ví dụ

```powershell
npm.cmd run heroes -- "Sơn Đá" Yrsa Eirik
```

Lệnh này phối các bộ phận có sẵn theo tên và lưu cấu hình vào [presets/heroes.json](presets/heroes.json). Mỗi tên có một ID riêng, ví dụ `Son-Da`. Nếu trùng ID, cả lượt thêm sẽ dừng trước khi ghi file. Để chỉnh mẫu hiện có, sửa JSON rồi chạy `npm.cmd run heroes` không kèm tên. Xóa một mục trong JSON và chạy lại để bỏ nhân vật đó khỏi Studio. Giữ ít nhất một nhân vật trong danh sách.

| Thuộc tính | Giá trị |
| --- | --- |
| `id`, `name` | ID bắt đầu bằng chữ Latin, gồm chữ không dấu, số hoặc gạch nối. Tên hiển thị hỗ trợ dấu. |
| `build` | `Heavy`, `Balanced`, `Agile` |
| `hair`, `beard` | `Crest`, `Plait`, `Short` và râu bật/tắt bằng `true` hoặc `false` |
| `skin`, `hairColor` | Mã màu sáu chữ số, ví dụ `#ee5026` |
| `outfit`, `palette` | Áo lông `Frost` hoặc lông quạ `Raven`. Bảng màu `Glacier`, `Ember`, `Pine` |
| `weapon` | `Maul` cho đòn bổ búa, `Flock` cho phép gọi đàn quạ |
| `pace`, `jump` | 14–28 chu kỳ chạy mỗi 12 giây, độ cao nhảy từ 80 đến 160 đơn vị |

Trong Studio, đổi `background` sang `Grid` và bật `showBones` để kiểm tra khớp. Chọn `Transparent` để ghép cảnh. Chọn `action` để lặp riêng một động tác. Mỗi mẫu dùng chung rig trong `src/heroes/motion.ts`. Chi tiết bộ phận và hiệu ứng nằm trong `src/heroes/factory/`. Muốn thêm kiểu vũ khí hoặc trang phục mới ngoài danh sách, cần vẽ bộ phận đó bằng code một lần. File `generated.ts` được tạo lại tự động.

## Bộ ba nhân vật

Sau khi chạy `npm run dev`, mở [Heroes](http://localhost:3000/Heroes) để so sánh ba nhân vật hoặc xem riêng [Vanguard](http://localhost:3000/Vanguard), [Tempest](http://localhost:3000/Tempest), [Sovereign](http://localhost:3000/Sovereign). Nhấn Space để phát. Mỗi bản thử dài 12 giây ở 30 fps.

Trong bảng Props, chọn `view` để đổi nhân vật. Chọn `action` để lặp một động tác (`Idle`, `Run`, `Jump`, `Attack`) hoặc phát cả chuỗi (`Showcase`). Ở chế độ Showcase, thử các frame 0, 80, 147 và 211 để xem tư thế đứng, chạy, nhảy và ra đòn. Đòn thứ hai bắt đầu ở giây 9.

- `expression` điều khiển biểu cảm. `Auto` đổi theo động tác.
- `showBones` hiện các khớp. `effects` bật vệt chém, tia năng lượng, bụi và rung khi ra đòn.
- `print` điều chỉnh độ đậm của lớp chấm in. `titles` ẩn hoặc hiện tên và động tác.
- Chọn một nhân vật và đặt `background` thành `Transparent` để ghép cảnh. Chế độ này giữ khung máy cố định, bỏ nền, tiêu đề và shader toàn màn hình.

Trong `src/heroes/`, hàm `perform(hero, action, seconds)` trong `motion.ts` trả về tư thế IK và các tham số diễn hoạt. Hàm `drawActor` trong `Stage.tsx` vẽ nhân vật quanh gốc tọa độ ở mặt đất. Khi dùng lại trong một cảnh khác, đặt vị trí nhân vật bằng phép dịch canvas trước khi gọi hàm. Các khớp, trang phục và vũ khí được tính bằng code theo frame, không phải từng layer kéo thả trong Studio.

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
