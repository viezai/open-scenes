---
name: image-to-pose
description: "Khớp tư thế trong ảnh vào rig hai xương của Character Factory. Dùng cho key pose, cử chỉ, hướng gập khớp, điểm bám vũ khí và sửa trượt chân trên nhân vật đã có."
---

# Từ tư thế mẫu tới IK

Xác định nhân vật đang dùng `src/heroes/factory` hay bộ Courier. Script dưới đây dành cho nhân vật factory. Với Courier, `src/rig/builder.ts` nhận cổ tay tương đối với ổ vai và mắt cá tương đối với hông. Bộ Courier có chiều dài xương khác.

## Đọc mốc từ ảnh

Xem ảnh và tự đánh dấu các điểm trên cùng một hệ tọa độ. Trục X sang phải, Y xuống dưới. `near` là bên gần máy quay, không nhất thiết ở bên trái ảnh. Chọn giữa hai vai và giữa hai khớp háng làm trục thân. Cổ tay nằm ở nếp găng, mắt cá ở khớp giày. Nếu một điểm bị che, ưu tiên hướng xương và vật tiếp xúc rồi ghi nhận ước lượng. Ảnh chỉ có nửa người thì giữ các chuỗi ngoài ảnh theo tư thế sẵn có.

## Tính mục tiêu cho ảnh toàn thân

Từ gốc project, gửi JSON qua stdin hoặc truyền đường dẫn JSON làm đối số. Ví dụ này dùng một tư thế minh họa.

```powershell
'{"id":"Haldor","hip":[200,400],"shoulder":[200,292],"near":{"wrist":[104,369],"ankle":[124,577]},"far":{"wrist":[311,365],"ankle":[278,577]}}' | node --experimental-strip-types .agents/skills/image-to-pose/scripts/fit-pose.mjs
```

- `id` phải có trong `factory/generated.ts`. Tùy chọn `action` và `frame` chọn tư thế nền để lấy độ rộng vai, hông và góc bàn chân. Mặc định là `Idle`, frame 0.
- Có thể thêm `head` là tâm đầu. Mỗi bên nhận thêm `elbow`, `knee` và `footDegrees` theo chiều kim đồng hồ. Nếu có khuỷu hoặc gối, script so hai hướng gập và giữ hướng gần mốc hơn.
- Script dùng chiều dài thân trong rig để quy đổi tỷ lệ. Hông giữ ở vị trí của rig nền. `rig` là nghiệm tĩnh. `report` cho biết đích tương đối với khớp gốc của từng chuỗi, hướng gập và sai số tính bằng pixel ảnh. Sai số đầu chi lớn thường báo đích ngoài tầm với hoặc ảnh có phối cảnh mạnh. Điều chỉnh gốc thân hoặc ưu tiên tay chạm vật trước khi cân nhắc thay chiều dài xương.
- Script không phát hiện mốc tự động và không ghi file. Nếu thiếu mốc, chỉ dùng những bên đo được để sửa đích trong code. Không đưa dữ liệu giả vào các chi khuất.

## Đưa vào diễn hoạt

Trong `src/heroes/motion.ts` hoặc bộ điều khiển chuyển động dùng chung, pha đích theo thời gian rồi gọi `solveLimb` từ `src/rig/solver.ts` tại từng frame. Tránh nội suy trực tiếp ba điểm đã giải vì làm co xương. Giữ dấu gập qua điểm duỗi thẳng. Với cú vung qua đầu, đưa cổ tay theo cung tròn quanh vai. Giữ chân trụ cố định theo mặt đất thế giới, tính cả độ cuộn nền.

So đường bao và hướng nhìn ở key pose, xem các frame trước và sau bằng `showBones`, kiểm tra đầu chi, chiều dài xương, điểm bám và nối vòng lặp trong test.
