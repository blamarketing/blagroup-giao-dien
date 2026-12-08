# Bản thiết kế giao diện blagroup.de (để duyệt)

Mở trang **`xem.html`** để xem, sửa chữ và góp ý. Dữ liệu trong các màn hình hệ thống là dữ liệu mẫu.

## Chỉnh sửa

| Muốn sửa | Tệp |
|---|---|
| Câu chữ, bài viết trang công khai (cặp tiếng Đức, tiếng Việt) | `content.mjs` |
| Màn hình đăng nhập, doanh nghiệp, phòng HTQT | `screens.mjs` |
| Đầu trang, chân trang, menu, ảnh | `render.mjs`, `assets/img/` |
| Màu, cỡ chữ, bố cục | `assets/site.css`, `assets/app.css` |

Không sửa trực tiếp các tệp `.html`: chúng được sinh lại bằng lệnh `node build.mjs` (cần Node.js 24).
Sau khi sinh lại, đưa lên GitHub thì link tự cập nhật.
