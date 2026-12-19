# Quyết định dự án

Ngày 2026-12-19, Quang duyệt các lựa chọn triển khai dưới đây và hiến pháp bảy nguyên tắc tại `356ec22`, theo ủy quyền của Jiro trong tin nhắn nhóm `fd47c439-f1c3-41f5-aa09-c3c6f806d332`.

## Quyết định triển khai đã duyệt

| Mục | Quyết định | Áp dụng |
| --- | --- | --- |
| 03 §7.1 | Next.js full-stack TypeScript, Supabase PostgreSQL/Auth/Realtime và Cloudflare R2 cho lưu trữ ảnh. | Nền tảng và các đặc tả MVP |
| 03 §7.2 | Vercel để chạy ứng dụng. Thiết kế môi trường thử dùng URL preview HTTPS do Vercel cấp. Cấu hình domain production khi Go-Live. | Hạ tầng và webhook |
| 03 §7.3 | VietQR và webhook giao dịch ngân hàng SePay. Dùng mock khi phát triển, dùng SePay Test Mode khi tài khoản thử đủ quyền. Chỉ liên kết tài khoản ngân hàng đúng môi trường sau này. | Bước 3 và 5 |
| 03 §7.4 | Admin cấu hình bảng phí theo khu vực. Chỉ nhận ca trong khu vực được bật. Dữ liệu vùng và giá demo dùng giá trị giả, cấu hình bên ngoài code. | Bước 2 |
| 03 §7.5 | Mức cọc mặc định 30%, cửa sổ QR 10 phút, đều cấu hình được. Tính bằng số nguyên VND, làm tròn tiền cọc lên bội số 1.000 VND theo 03 §5.1. Mặc định Admin xác nhận lịch sau khi nhận cọc, có thể cấu hình tự xác nhận khi đủ điều kiện của đặc tả. | Bước 2 và 3 |
| 03 §7.6 | Giờ và đệm di chuyển do Admin thiết lập. Chưa cấu hình thì đóng lịch. Demo chỉ dùng giá trị giả. | Bước 2 |
| 03 §7.7 | Mặc định demo MVP, khách hủy ít nhất 24 giờ trước giờ hẹn thì hoàn đủ cọc, dưới 24 giờ chuyển Admin xử lý. Admin hủy thì hoàn đủ cọc. Mọi khoản hoàn xử lý thủ công. | Bước 2 và luồng xử lý sau cọc |
| 03 §7.8 | Admin nhận thông báo trong app và qua email. Email là kênh ngoài app. | Bước 3 và 4 |
| 03 §7.10 và Bước 0 | Danh mục demo giả, giao diện mobile-first, tên tạm **Piercing From Home** và thương hiệu cấu hình được. | Demo MVP |
| 03 §7.11 | Trợ lý AI thuộc Phát hành 1.1, Bước 6. | Sau MVP |

### Căn cứ SePay cho Bước 3

Test Mode của webhook giao dịch ngân hàng tách tài khoản thử, webhook và dữ liệu giao dịch giả. Token Test Mode chỉ dùng với API v2 Sandbox. Khả năng bật Test Mode phụ thuộc cấu hình công ty và quyền tài khoản. Tài liệu hướng dẫn gửi tới URL hoặc nhận cục bộ qua SePay CLI. CLI thiếu tùy chọn OAuth 2.0. Tài liệu webhook ngân hàng liệt kê HMAC-SHA256, API Key và OAuth 2.0. Bước 3 phải chốt và thử cơ chế xác thực theo cổng, loại webhook và môi trường thực tế. [Test Mode](https://docs.sepay.vn/test-mode.html) · [Tạo webhook test](https://developer.sepay.vn/vi/tien-ich-khac/test-mode/tao-webhook) · [Xác thực](https://developer.sepay.vn/vi/sepay-webhooks/xac-thuc)

## B1-Q1 — Hướng xác thực Google

Quang chốt giữ Google trong B1 qua Google OIDC tại server ứng dụng, giữ Supabase Auth cho email/mật khẩu và Admin seed. Khi email Google trùng tài khoản thường, giữ phương thức email và hoãn liên kết. Mọi luồng tạo tài khoản dùng cùng quyền sở hữu email, bao gồm email đang chờ xác minh. Quyết định chốt hướng thiết kế. Cách chặn các đường ghi trực tiếp và cấp email an toàn trên preview còn chờ chứng minh trước khi chốt kế hoạch triển khai. [Bản thiết kế nháp và tiêu chí preview](../specs/001-accounts-catalog-cart/google-identity-design.md).

## Mốc vận hành còn mở

| Mốc | Việc cần xác nhận | Trạng thái |
| --- | --- | --- |
| Trước thử với SePay | Quyền Test Mode, tài khoản và webhook thử, cơ chế xác thực thực tế. Fixture mock dùng dữ liệu giả trong lúc chờ. | NEED CONFIRM |
| 03 §7.9 | Soạn nội dung sức khỏe, độ tuổi, đồng ý và quyền riêng tư ở Bước liên quan. Người vận hành xác nhận trước khi công khai. | NEED CONFIRM |
| Trước khách thật | Nhập dữ liệu vận hành thật gồm vùng, phí, danh mục, giờ, đệm và cấu hình đặt lịch. Duyệt và công bố chính sách hủy/hoàn áp dụng. | NEED CONFIRM |
| 04 Bước 5 | Cấu hình domain/HTTPS production, dịch vụ vận hành và tài khoản ngân hàng đúng môi trường. Jiro tự thực hiện giao dịch thật số tiền nhỏ trước Go-Live. | NEED CONFIRM |
| 04 Bước 6 | Chốt nơi chạy và ngân sách trợ lý AI. | NEED CONFIRM |

Đặc tả từng Bước phải dẫn tới quyết định liên quan và giữ `NEED CONFIRM` cho điều kiện vận hành chưa được xác nhận. Chỉ ghi kết quả kiểm thử dịch vụ sau khi thực hiện trong môi trường tương ứng.
