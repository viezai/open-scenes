---
name: image-to-character
description: "Dùng khi có ảnh nhân vật hoặc character sheet để dựng ngoại hình, tóc, giáp, phụ kiện và vũ khí bằng code trên rig src/heroes trong Character Factory. Nếu chỉ cần lấy tư thế, dùng image-to-pose."
---

# Dựng nhân vật từ ảnh

Từ gốc project, xem `presets/heroes.json`, `src/heroes/factory/spec.ts` và `src/heroes/factory/Workshop.tsx`. Giữ rig hiện có cho các nhân vật cùng cấu trúc cơ thể.

## Chuyển đặc điểm ảnh thành lựa chọn

1. Xác định đường bao đầu, tỷ lệ vai so với đầu, nét nhận dạng ở mặt, khối áo, màu chủ đạo, vũ khí và bàn tay cầm. Xác định phần nào bị khuất. Nếu cần đo màu, dùng [công cụ đọc vùng ảnh](../image-to-animate/SKILL.md).
2. Tách ngoại hình khỏi hướng nhìn. Mặc định dùng góc ngang chếch như `src/heroes`. Nếu cần nghiêng hẳn, vẽ lại đường trán, sống mũi, cằm và điều chỉnh thứ tự gần/xa. Đừng ép ngang mặt chính diện.
3. So với các lựa chọn trong `spec`. Chọn `build`, `hair`, `beard`, `skin`, `hairColor`, `outfit`, `palette`, `weapon`, `pace` và `jump` theo ảnh và hành động. Khi đã có hình cụ thể, khai báo trực tiếp trong JSON. Lệnh thêm bằng tên tạo tổ hợp theo tên, không biết nội dung ảnh.

## Mở rộng thư viện đúng chỗ

- Dùng ID ổn định. Cập nhật mục hiện có nếu người dùng sửa nhân vật. Thêm nhiều mẫu trong một lần sửa rồi chạy `npm.cmd run heroes` một lần. `generated.ts` là đầu ra. Studio tự đăng ký từng ID cùng `HeroGrid`.
- Nếu thiếu đặc điểm quan trọng, tạo tùy chọn tái sử dụng theo loại bộ phận. Tránh rẽ nhánh theo tên nhân vật. Đồng bộ enum, bộ vẽ và preset. Các trường mới nên có mặc định tương thích với mẫu cũ. Chỉ đưa vào danh sách phối nhanh khi kiểu mới dùng được với các tổ hợp khác.
- Trong `factory/costume.ts`, đặt tóc sau trong `trail`, áo quanh hông trong `coat`, mặt quanh đầu trong `portrait`, giáp vai trong `trim`. Theo thứ tự lớp của `characterArt`. Dùng `local` và `inkPen` của project. Vẽ đường nét ở tọa độ khớp, tránh cố định theo pixel của màn hình.
- Trong `factory/weapons.ts`, neo cán tại `rig.near.arm.tip` hoặc `rig.far.arm.tip`. Đặt bàn tay đúng lớp che cán. Kiểm tra `play` trong `spec.ts` khi thêm đòn mới, vì hiện tại kiểu bổ búa và phép tầm xa dùng hai quỹ đạo khác nhau.
- Nếu muốn lấy cả tư thế, dùng [image-to-pose](../image-to-pose/SKILL.md). Giữ các thay đổi ngoại hình độc lập với chu kỳ chuyển động.

## Thử trong Studio

Xem ID riêng và `HeroGrid`. Thử `Grid` cùng `showBones`, rồi `Transparent` để bắt viền nền và phụ kiện rơi khỏi tay. Với chuỗi mặc định, xem các frame 0, 78, 145, 205 và 214, sau đó kiểm tra lại đỉnh thực tế theo thông số của nhân vật. So nét nhận dạng khi thu nhỏ. Chạy `npm.cmd run check` và báo rõ các chi tiết mới vẽ hoặc suy diễn.
