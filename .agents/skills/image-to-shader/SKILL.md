---
name: image-to-shader
description: "Tái hiện phong cách hình ảnh tham chiếu bằng màu phẳng, cel shading, nét mực, halftone, hạt giấy hoặc viền sáng trong Canvas 2D và WebGL2 của project Remotion."
---

# Khớp chất liệu với ảnh

## Tách màu vật thể khỏi hiệu ứng in

Xem một vùng sáng, một vùng bóng và một cạnh hình. Ghi lại số bậc sáng, độ cứng ranh giới, hướng sáng, độ dày viền theo bề rộng đầu, kích thước và góc lưới chấm. Nếu có đường dẫn ảnh, dùng [inspect_reference.py](../image-to-animate/scripts/inspect_reference.py) với `--region X Y W H` cho từng vùng. Các mức sáng P10/P50/P90 có cùng trọng số RGB như shader hiện tại. Không lấy chấm in tối làm màu gốc của da hay vải.

## Chọn nơi xử lý

- Màu và chi tiết bám theo cơ thể thuộc bộ vẽ. Trong factory, chỉnh `paints` ở `src/heroes/factory/spec.ts` hoặc thêm bảng màu mới nếu cần giữ mẫu cũ. Đồng bộ lựa chọn `palette` của schema. Vẽ bóng gãy cạnh, đốm sáng và gạch chéo theo hệ tọa độ cục bộ của vật thể.
- Hạt giấy và lưới in phủ khung hình thuộc `src/shaders/print.ts`. Đọc `createPrint` và `fallback`. Dùng `strength` để pha, `spacing` theo pixel của buffer xuất. Shader đang dùng `gl_FragCoord` nên chấm đứng yên theo màn hình. Nếu cần hoa văn đi theo áo, đặt nó trong lớp vẽ áo.
- `src/heroes/factory/Workshop.tsx` đang dùng `print` và khoảng cách 5 pixel cho `Fjord`. `src/scene.ts` dùng `dotSize` theo tỷ lệ khung. Khi thêm tham số, nối schema, giá trị mặc định, nơi gọi và cả hai đường GPU/Canvas. Nếu thay đổi chỉ dành cho một cảnh, tránh làm đổi các mẫu khác.
- Bề mặt WebGL hiện có `alpha: false` và xuất alpha 1. Giữ đường bỏ qua shader cho nền trong suốt. Nếu người dùng cần hiệu ứng trên lớp alpha, bảo toàn alpha đầu vào khi ghép và kiểm tra mép trên cả nền sáng và tối.

## Kiểm tra

So cùng một frame khi tắt, bật vừa và bật mạnh. Xem ở độ phân giải gốc và thu nhỏ để phát hiện moiré, bệt mực hoặc mất mắt. Tua qua vùng chuyển động nhanh để kiểm tra hạt nhấp nháy. Kiểm tra `canvas[data-shader]` trong Studio, thử đường dự phòng nếu đã sửa nó. Giải phóng chương trình, texture và context trong `dispose`. Nêu rõ đường render thực tế đã kiểm chứng.
