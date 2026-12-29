---
name: image-to-animate
description: "Dựng cảnh hoạt hình Remotion bằng code từ ảnh mẫu, concept art hoặc panel truyện tranh. Dùng khi cần phối hợp nhiều phần như nhân vật, bối cảnh, camera và shader hoặc khi yêu cầu image to animate chưa tách rõ các phần."
---

# Từ ảnh mẫu đến cảnh Remotion

Làm việc từ thư mục gốc của project. Khi sửa composition, áp dụng hướng dẫn [Remotion trong project](../remotion-best-practices/SKILL.md). Mục tiêu là một cảnh có thể tua theo frame và tái sử dụng.

## Đọc đúng vai trò của ảnh

- Xem trực tiếp ảnh. Nếu người dùng đã gửi nhiều ảnh, xác định ảnh nào chi phối ngoại hình, tư thế, bối cảnh và chất liệu. Chỉ hỏi lại nếu thiếu nguồn cần thiết hoặc có xung đột làm thay đổi kết quả.
- Tách các đặc điểm cần giữ khỏi những thứ tình cờ xuất hiện trong ảnh. Trong project này, ảnh nhân vật mặc định chỉ dẫn ngoại hình. Giữ bố cục ngang 1920×1080 và hướng di chuyển sang phải như `src/heroes` trừ khi người dùng chỉ định khác. Một ảnh dọc hay chính diện không tự quyết định góc quay.
- Với yêu cầu Code Only, dựng đường nét, lớp cảnh, chuyển động và hiệu ứng bằng code. Giữ ảnh mẫu ngoài bản dựng. Dùng ảnh đính kèm trực tiếp nếu chưa có đường dẫn. Đừng đoán đường dẫn hoặc báo đã phân tích pixel nếu chỉ quan sát bằng mắt.

## Đo màu khi có file cục bộ

Nếu cần đo, dùng Python với Pillow có sẵn trên máy. Script đọc khung đầu, áp dụng hướng EXIF trong bộ nhớ và chỉ in JSON. Ví dụ lấy mẫu bên trái của ảnh hai nhân vật, bỏ hàng tiêu đề.

```powershell
python .agents/skills/image-to-animate/scripts/inspect_reference.py "out/norse/HeroGrid.png" --region 0 0 960 900
```

Bỏ `--region` để đọc toàn ảnh. Tọa độ là x, y, rộng, cao tính bằng pixel từ góc trên trái. `alphaBoundsXYWH` là biên pixel có alpha từ 16/255. Trên ảnh nền đặc nó bao trọn vùng chọn. `palette` là tối đa 10 nhóm màu lấy mẫu có trọng số alpha. `printLumaP10P50P90` ước lượng vùng tối, trung và sáng theo shader của project. Lấy mẫu riêng vùng áo, da hoặc trời nếu nền chiếm nhiều diện tích.

## Chọn phần cần triển khai

| Mục tiêu | Hướng dẫn |
| --- | --- |
| Thêm diện mạo hoặc phụ kiện vào Character Factory | [image-to-character](../image-to-character/SKILL.md) |
| Lấy tư thế từ hình, sửa vị trí tay chân hoặc tiếp đất | [image-to-pose](../image-to-pose/SKILL.md) |
| Dựng địa hình, khoảng sâu và camera | [image-to-environment](../image-to-environment/SKILL.md) |
| Khớp màu, nét viền, mảng bóng và hạt in | [image-to-shader](../image-to-shader/SKILL.md) |

Chỉ đọc phần liên quan. Khi ghép nhiều phần, dùng chung đường chân đất, tỷ lệ, thời gian và hướng sáng. Lấy thời gian từ frame/fps. Dùng `play` trong `src/heroes/factory/spec.ts` và `characterArt` trong `Workshop.tsx` nếu dựng nhân vật factory vào cảnh riêng. Đặt gốc nhân vật ở chân, vẽ trong cặp `save/restore`, xử lý shader sau khi ghép lớp.

## Xác nhận kết quả

So khung trung tính với ảnh mẫu trước khi đánh giá chuyển động. Tua qua bước chạy, đỉnh nhảy, ra đòn và điểm nối vòng lặp nếu có. Kiểm tra lại cùng một frame sau khi tua ngược. Chạy `npm.cmd run check` với mã đã sửa và `npm.cmd run build` khi thay đổi tích hợp. Mở bản xem trước trong Studio. Khi bàn giao nêu đường dẫn composition, các phần đã suy diễn từ ảnh và giới hạn quan sát được.
