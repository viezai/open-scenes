---
name: image-to-environment
description: "Dựng môi trường Remotion nhiều lớp từ ảnh phong cảnh, concept background hoặc ảnh địa điểm. Dùng khi cần tách khoảng sâu, parallax, địa hình, thời tiết, gió và camera bằng code."
---

# Từ ảnh phong cảnh đến môi trường có chiều sâu

## Khóa phối cảnh

Xác định đường chân trời, điểm tụ, hướng sáng, mặt phẳng chân và tỷ lệ vật thể so với nhân vật. Đo bằng tỷ lệ trong ảnh để chuyển qua khung ngang. Giữ lớp nền phía sau nhân vật ít tương phản tại vùng mặt và vũ khí. Với ảnh bị nhân vật che, vẽ tiếp cấu trúc bên dưới theo nhịp cột, cửa sổ hoặc đường địa hình.

## Chọn đúng hệ cảnh

| Cảnh đang sửa | Điểm tích hợp |
| --- | --- |
| `HeroGrid` và ID từ factory | `scenery` và `panel` trong `src/heroes/factory/Workshop.tsx`. Panel rộng động `w`, cao 1080, mặt đất do `ground` truyền vào. |
| `Heroes` hoặc bộ ba ban đầu | `arena` và `panel` trong `src/heroes/Stage.tsx` |
| `Environment` hoặc `Rooftop` | `src/environment/city.ts`, `wind.ts`, `src/scene.ts`. Cảnh vẽ theo hệ 1280×720 trước khi scale. |

Đặt môi trường tái sử dụng trong `src/environment/`. Khi thêm lựa chọn cho factory, khai báo trong `stageSchema` của `factory/spec.ts` và nối vào bộ vẽ. Giữ riêng `Grid` và `Transparent`. Kiểm tra điều kiện áp dụng shader theo tên nền.

## Dựng lớp và chuyển động

- Vẽ trời, khối xa, khối trung, mặt đất, rồi vật tiền cảnh nếu cần che nhân vật. Đặt lớp che sau bước vẽ nhân vật. Chỉ các lớp gần cần nhiều chi tiết cạnh.
- Dùng chuyển động camera chung. Nếu nền có chu kỳ ngang P, quãng đường camera D và hệ số sâu d, có thể cuộn theo `progress * round(D*d/P) * P` để đóng vòng. Chọn P phù hợp nếu phép làm tròn làm lớp đứng yên. Với lớp tiếp xúc chân, giữ tốc độ mặt đất khớp chân trụ, chọn chu kỳ theo quãng đường đó.
- Dùng `m.travel / m.cycles` cho cảnh factory theo bước chạy. Không cho nhà cửa tiếp tục trôi khi đứng yên. Gió và mây có thể dùng thời gian riêng. `wind.ts` lặp 8 giây, còn factory lặp 12 giây. Với vòng 12 giây, truyền thời gian đã quy đổi nếu dùng gió 8 giây.
- Cache lớp tĩnh theo kích thước, seed và bảng màu. Đặt độ trễ khác nhau theo khoảng cách khi vẽ cỏ, tóc và vải. Cùng một frame phải cho cùng kết quả khi tua ngược.

So khung đầu và khung ngay trước khi lặp, kiểm tra mối ghép tile ở cả hai mép, bóng tiếp đất, đỉnh nhảy, và độ rõ khi xem panel đơn lẫn cả nhóm. Nếu cần màu trời hoặc đá từ file ảnh, xem [công cụ lấy mẫu](../image-to-animate/SKILL.md).
