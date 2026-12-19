# 03. ĐẶC TẢ THÔNG TIN, CHỨC NĂNG & NỘI DUNG ỨNG DỤNG — v2

**Tên dự án:** Ứng dụng Đặt Commission Xỏ Khuyên Tại Nhà (Piercing Home Commission)
**Đối tượng sử dụng:** Khách hàng (tài khoản thường / Google OAuth) và Chủ tiệm (`ADMIN`).
**Đội thực hiện:** **Quang** (Leader/Backend/DB/Auth), **Linh** (Frontend/UI-UX), **Vân** (Payment & AI), **Tài** (QA/Security). Chạy trong Cindy bằng Codex (xem file 02).

## 1. Mục tiêu và phạm vi phát hành

Quy trình trọn vẹn: **tư vấn -> báo giá -> đặt lịch & thu cọc tự động qua VietQR -> thực hiện ca xỏ -> Admin tick dụng cụ tiêu hao & chốt tiền thực tế -> lưu hồ sơ khách & trưng bày hình ảnh/feedback**.

Để khả thi với đội AI và hạn mức hiện có, chia hai đợt phát hành:

| | Phát hành 1 (**MVP**, Bước 0–5) | Phát hành 1.1 (Bước 6) |
| :--- | :--- | :--- |
| Tài khoản | Đăng ký thường, Google OAuth, xác minh email, quên mật khẩu, RBAC | — |
| Dịch vụ & sản phẩm | Danh mục dịch vụ; sản phẩm **chỉ gắn kèm lịch xỏ** | Mua lẻ sản phẩm (cần `orders`, thanh toán toàn phần, giao nhận) |
| Đặt lịch | Form đặt, phụ phí theo khu vực, % cọc, giữ slot, khai báo an toàn | Tính phụ phí bằng bản đồ (nếu cần) |
| Thanh toán | VietQR + webhook SePay/payOS, xử lý ngoại lệ, thông báo Admin | Hoàn cọc tự động (MVP hoàn thủ công) |
| Admin | Lịch, chốt ca, kho vật tư, cấu hình, gallery, feedback, hộp thư | — |
| Giao tiếp | Hộp thư khách ↔ Admin (người thật) | **Trợ lý AI** (tư vấn, báo giá, nháp đặt lịch) |

Lý do: tiền cọc và webhook là rủi ro lớn nhất, nên đưa lên trước; trợ lý AI cần máy/ngân sách riêng nên làm sau khi MVP chạy ổn.

## 2. Chức năng & nội dung bắt buộc trên từng màn hình

### 2.1. Khu vực Khách hàng

| Màn hình / Chức năng | Nội dung & thành phần bắt buộc | Ghi chú nghiệp vụ |
| :--- | :--- | :--- |
| **Trang chủ** | Giới thiệu dịch vụ xỏ khuyên tại nhà; lối tắt **Đặt commission**, **Dịch vụ**, **Sản phẩm**, **Hình ảnh khách**, **Feedback**, **Nhắn tin**; (1.1) nút **Chat tư vấn AI** | Mobile-first |
| **Đăng ký / Đăng nhập** | Tài khoản thường (email + mật khẩu; SĐT là thông tin liên hệ) và **Google OAuth**; xác minh email; quên mật khẩu | Bắt buộc đăng nhập để đặt lịch, gửi feedback, nhắn tin |
| **Dịch vụ** | Vị trí xỏ, mô tả, thời lượng, **giá niêm yết**, lưu ý chăm sóc, nút đặt lịch | Lấy động từ DB |
| **Sản phẩm** | Khuyên/dung dịch chăm sóc: ảnh, mô tả, giá niêm yết, tồn kho; nút **thêm vào lịch xỏ** | MVP không có mua lẻ; giỏ hàng chỉ là danh sách sản phẩm gắn kèm đơn |
| **Đặt Commission tại nhà** | Họ tên, SĐT, địa chỉ + **khu vực (quận/phường)**, ngày giờ mong muốn (chọn từ slot trống), dịch vụ + sản phẩm đính kèm; **khai báo an toàn** (mục 5.8); hiển thị **tạm tính**, **phụ phí di chuyển**, **tổng dự kiến**, **tiền cọc**, **chính sách hủy/hoàn cọc** | Gửi đơn xong sinh mã duy nhất, giữ slot, chuyển sang màn VietQR |
| **Thanh toán cọc VietQR** | Ảnh QR đúng STK + số tiền cọc + **nội dung chuyển khoản là mã ngắn của đơn**; nút sao chép STK/số tiền/nội dung; nút deeplink mở app ngân hàng (phụ); đếm ngược; 4 trạng thái (`CHỜ QUÉT MÃ`, `ĐANG KIỂM TRA BIẾN ĐỘNG SỐ DƯ`, `ĐẶT THÀNH CÔNG`, `HẾT HẠN / CẦN HỖ TRỢ`) | Khớp đủ điều kiện → tự hiện **Đặt thành công** và thông báo xác nhận. Hết hạn mà tiền về trễ → xem mục 5.4 |
| **Lịch của tôi** | Danh sách đơn của khách, trạng thái, nút hủy theo chính sách | Hiển thị `NEEDS_ADMIN_REVIEW` dưới dạng "Đang chờ chủ tiệm kiểm tra" |
| **Hình ảnh khách hàng** | Bài đăng ảnh thực tế, lọc theo dịch vụ, nút đặt ngay | Do Admin đăng; chỉ đăng khi có đồng ý của khách (mục 5.11) |
| **Feedback** | Danh sách đánh giá + form (sao, nội dung, ảnh tùy chọn) | Chỉ tài khoản đã đăng nhập; có rate limit |
| **Nhắn tin** | Hộp thư khách ↔ Admin | (1.1) khung chat hợp nhất AI + Admin, có nút chuyển cho Admin |

### 2.2. Khu vực Quản trị (bắt buộc role `ADMIN`)

| Màn hình / Chức năng | Nội dung & thành phần bắt buộc | Ghi chú nghiệp vụ |
| :--- | :--- | :--- |
| **Lịch đặt Commission** | Danh sách đơn theo trạng thái (mục 3), lọc theo ngày; làm nổi bật `NEEDS_ADMIN_REVIEW`; xử lý: duyệt cọc, đổi giờ, hủy kèm lý do | Mọi quyết định ghi `audit_logs` |
| **Hồ sơ khách & Ca xỏ thực tế** | **Họ tên**, **SĐT**, **Ngày đặt commission**, **Thời gian thực tế đã thực hiện**, **Dụng cụ sử dụng** (chỉ Admin đã đăng nhập mới tick được), **Phụ phí di chuyển**, **Số tiền thực tế**, ghi chú; xem khai báo an toàn | Lưu hoàn tất → trừ kho `consumables` và ghi log |
| **Quản lý Dịch vụ** | Thêm/sửa/ẩn dịch vụ, vị trí, giá niêm yết, thời lượng | (1.1) tự đồng bộ sang RAG của AI |
| **Sản phẩm & Vật tư** | `products` (hàng bán: giá, ảnh, tồn kho) tách khỏi `consumables` (kim, găng, cồn, bông gạc, thuốc tê…; ngưỡng cảnh báo sắp hết) | Theo dõi nhập/xuất minh bạch |
| **Bài đăng ảnh & Feedback** | Đăng/sửa/xóa bài, gắn tag dịch vụ; duyệt/ẩn feedback | Nén ảnh, xóa EXIF trước khi lưu |
| **Hộp thư Admin** | Nhận tin khách, trả lời; (1.1) tiếp quản hội thoại từ AI | Real-time hoặc tự cập nhật nhanh |
| **Cấu hình Hệ thống** | `%` cọc mặc định, **bảng phụ phí theo khu vực**, phút chờ QR, tiền tố nội dung chuyển khoản, **giờ làm việc**, **thời gian đệm di chuyển**, **chính sách hủy/hoàn cọc**, `auto_confirm_after_deposit`, kênh thông báo | Không hard-code trong code |

## 3. Vòng đời đơn (state machine)

### 3.1. Trạng thái `bookings.status`

`DRAFT`, `AWAITING_DEPOSIT`, `DEPOSIT_PAID`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `EXPIRED`, `NEEDS_ADMIN_REVIEW`.

| Từ | Sang | Điều kiện / Ai kích hoạt |
| :--- | :--- | :--- |
| `DRAFT` | `AWAITING_DEPOSIT` | Khách gửi đơn hợp lệ; server tạo `payment_memo`, giữ slot đến `hold_until` |
| `AWAITING_DEPOSIT` | `DEPOSIT_PAID` | Webhook khớp đủ 5 điều kiện (mục 5.4) |
| `AWAITING_DEPOSIT` | `EXPIRED` | Quá `hold_until` mà chưa có tiền; nhả slot, nhả giữ tồn kho |
| `AWAITING_DEPOSIT` / `EXPIRED` | `NEEDS_ADMIN_REVIEW` | Tiền về nhưng lệch số tiền, sai nội dung, hoặc **về sau hạn** |
| `NEEDS_ADMIN_REVIEW` | `DEPOSIT_PAID` hoặc `CANCELLED` | Admin quyết định, bắt buộc ghi lý do (`audit_logs`) |
| `DEPOSIT_PAID` | `CONFIRMED` | Tự động nếu `auto_confirm_after_deposit = true` và slot còn giữ hợp lệ; ngược lại Admin bấm xác nhận. Admin có thể đổi giờ (`confirmed_time`) và hệ thống báo khách |
| `CONFIRMED` | `COMPLETED` | Chỉ `ADMIN`: nhập `actual_performed_at`, tick `booking_consumables`, chốt `actual_amount` → trừ kho |
| Trước `COMPLETED` | `CANCELLED` | Khách hoặc Admin, theo chính sách hủy; cọc đã nhận → `refund_status = PENDING` để Admin hoàn thủ công |

### 3.2. Trạng thái thanh toán

`payments.status`: `PENDING`, `PAID`, `MISMATCH` (lệch số tiền/nội dung), `LATE` (về sau hạn), `EXPIRED` (hết hạn không có tiền), `DUPLICATE` (id giao dịch đã xử lý). `bookings.refund_status`: `NONE`, `PENDING`, `DONE`.

## 4. Thực thể dữ liệu cốt lõi

**Quy ước:** mọi số tiền là **số nguyên VND** (không dùng số thực); thời gian lưu UTC, hiển thị giờ Việt Nam; mọi bảng có `created_at`, bảng quản trị có `updated_at`.

- **`users`**: `id`, `email`, `email_verified_at`, `password_hash` (null nếu Google), `full_name`, `phone`, `avatar_url`, `auth_provider` (`LOCAL`/`GOOGLE`), `role` (`CUSTOMER`/`ADMIN`).
- **`services`**: `id`, `name`, `category`, `price`, `duration_minutes`, `description`, `care_notes`, `is_active`.
- **`products`**: `id`, `name`, `sku`, `price`, `stock_qty`, `stock_reserved`, `image_url`, `description`, `is_active`.
- **`consumables`**: `id`, `name`, `unit`, `stock_qty`, `low_stock_threshold`, `unit_cost`, `is_active`.
- **`carts` / `cart_items`** (MVP): `user_id`, `product_id`, `quantity`, `booking_id` (null cho đến khi tạo đơn).
- **`distance_zones`**: `id`, `name` (quận/phường hoặc nhóm), `travel_fee`, `is_active`.
- **`working_hours`**: `weekday`, `open_time`, `close_time`, `is_open`; **`time_off`**: `start_at`, `end_at`, `reason`.
- **`bookings`**: `id`, `booking_code`, `user_id`, `customer_name`, `customer_phone`, `address`, `zone_id`, `travel_fee`, `requested_time`, `confirmed_time`, `duration_minutes`, `hold_until`, `actual_performed_at`, `estimated_amount`, `deposit_percent`, `deposit_amount`, `actual_amount`, `payment_memo` (unique), `status`, `refund_status`, `refund_note`, `admin_notes`.
- **`slot_holds`**: `booking_id`, `start_at`, `end_at`, `hold_until`; ràng buộc/giao dịch để **không hai đơn giữ cùng khoảng giờ**.
- **`booking_intake`**: `booking_id`, `age_confirmed_adult` hoặc `guardian_name`/`guardian_consent`, `health_answers_json`, `consent_accepted_at`, `consent_version`.
- **`booking_services` & `booking_products`**: chụp đơn giá tại thời điểm đặt.
- **`booking_consumables`**: `booking_id`, `consumable_id`, `quantity_used`, `checked_by_admin_id`, `checked_at`.
- **`payments`**: `id`, `booking_id`, `provider` (`SEPAY`/`PAYOS`), `provider_tx_id` (unique), `expected_amount`, `received_amount`, `received_memo`, `bank_account_match`, `signature_verified`, `status`, `raw_payload`, `received_at`, `verified_at`.
- **`posts`**: `id`, `title`, `image_url`, `caption`, `service_id`, `customer_consent_note`, `created_by_admin_id`, `is_published`.
- **`feedbacks`**: `id`, `user_id`, `booking_id`, `rating`, `content`, `image_url`, `status` (`VISIBLE`/`HIDDEN`).
- **`conversations` & `messages`**: `conversation_id`, `user_id`, `sender_type` (`CUSTOMER`/`ADMIN`, (1.1) `AI`), `content`, `metadata_json`.
- **`notifications`**: `id`, `target` (`ADMIN`/`USER`), `type`, `payload`, `channel`, `status`, `sent_at`.
- **`app_settings`**: khóa–giá trị cho các cấu hình ở mục 2.2.
- **`audit_logs`**: `actor_id`, `action`, `entity`, `entity_id`, `before_json`, `after_json`, `reason`, `created_at`.

## 5. Quy tắc nghiệp vụ bắt buộc

### 5.1. Tiền
- `estimated_amount` = tổng dịch vụ + tổng sản phẩm đính kèm + `travel_fee`.
- `deposit_amount` = `estimated_amount × deposit_percent / 100`, làm tròn **lên** bội số 1.000đ *(đề xuất; Chủ dự án chốt)*.
- `travel_fee` lấy từ `distance_zones` theo khu vực khách chọn. Tách bạch `estimated_amount` và `actual_amount`; đổi giá niêm yết không làm sai đơn cũ nhờ bảng chụp giá.

### 5.2. Slot và giữ chỗ
- Slot trống = giờ làm việc − `time_off` − các `slot_holds` còn hiệu lực − thời gian đệm di chuyển giữa các ca.
- Độ dài ca = tổng `duration_minutes` của dịch vụ trong đơn.
- Tạo đơn: kiểm tra và ghi `slot_holds` **trong một giao dịch DB**. `hold_until` = thời điểm tạo + phút chờ QR + khoảng đệm nhỏ. Hết hạn thì nhả slot và nhả `stock_reserved`.
- Công cụ `check_available_slots` (1.1) dùng **cùng** hàm tính slot với form đặt lịch.

### 5.3. Nội dung chuyển khoản (`payment_memo`)
- Mã **ngắn, không dấu, không khoảng trắng, không chứa thông tin cá nhân**: `<tiền tố cấu hình><6 ký tự ngẫu nhiên>`, duy nhất toàn hệ thống.
- Tiền tố phải khớp **cấu hình nhận diện mã thanh toán** ở phía cổng (SePay cấu hình cấu trúc mã thanh toán trong tài khoản của họ). **Vân** kiểm tra bằng giao dịch thử trên sandbox trước khi chốt.
- QR + nút sao chép là đường chính. Deeplink mở app ngân hàng chỉ là đường phụ, vì không phải app nào cũng điền sẵn được nội dung.
- Khách chuyển tay có thể gõ sai; tính năng "tìm mã gần đúng" **không** tự động duyệt, chỉ gợi ý cho Admin.

### 5.4. Đối soát biến động số dư (webhook)
Chỉ chuyển `DEPOSIT_PAID` tự động khi đạt **đủ 5 điều kiện**:
1. Xác thực webhook hợp lệ (SePay hỗ trợ HMAC-SHA256, API key hoặc OAuth 2.0; payOS dùng checksum — dùng đúng cơ chế đã chốt và chống replay bằng timestamp nếu cổng cung cấp).
2. `provider_tx_id` chưa từng xử lý (ràng buộc unique ở DB; cổng có thể gọi lại nhiều lần nên bắt buộc chống trùng).
3. Đúng STK nhận.
4. `received_amount == deposit_amount`.
5. `received_memo` chứa đúng `payment_memo` và **đến trong hạn** (`hold_until`).

Các nhánh còn lại (đều lưu `raw_payload`, đều trả HTTP 200 **sau khi** đã ghi DB thành công):
- Thiếu/thừa tiền hoặc sai nội dung → `MISMATCH` + `NEEDS_ADMIN_REVIEW` + thông báo Admin.
- Tiền về **sau hạn** → `LATE` + `NEEDS_ADMIN_REVIEW` (Admin quyết: giữ chỗ nếu slot còn, hoặc hoàn cọc).
- Sai STK, chữ ký/khóa sai → từ chối, không đổi trạng thái đơn, ghi log bảo mật.
- Gửi lặp → `DUPLICATE`, bỏ qua, không cộng lại.
- Khi `payments.status` chuyển `PAID`: cập nhật UI real-time và server gọi `send_booking_confirmation(booking_id)` (thông báo cho khách và Admin).

### 5.5. Hủy và hoàn cọc
- Chính sách hủy (văn bản + mốc thời gian) nằm trong `app_settings` và hiển thị trước khi khách gửi đơn.
- MVP: **hoàn cọc thủ công**. Admin đánh dấu `refund_status` và ghi `refund_note`; mọi thao tác vào `audit_logs`.

### 5.6. Chốt ca xỏ và kho
- Chỉ `ADMIN` được cập nhật `actual_performed_at`, tick `booking_consumables` và chốt `actual_amount`.
- Trừ kho trong **một giao dịch** với lúc chốt ca; tồn kho vật tư không được âm trừ khi Admin xác nhận rõ; sắp hết thì cảnh báo theo `low_stock_threshold`; mọi thay đổi có log.
- Sản phẩm gắn kèm: tăng `stock_reserved` khi `AWAITING_DEPOSIT`, trừ `stock_qty` thật khi đơn `CONFIRMED`, nhả khi `EXPIRED`/`CANCELLED`.

### 5.7. Phân quyền và Auth
- `ADMIN` đầu tiên tạo bằng **seed từ biến môi trường**; đăng ký thường hoặc Google **không bao giờ** tạo ra `ADMIN`. Nên bật xác thực hai bước cho `ADMIN` nếu `plan.md` cho phép.
- Mật khẩu băm bằng thuật toán chuẩn; giới hạn đăng nhập sai; xác minh email; quên mật khẩu bằng liên kết có hạn.
- Mọi endpoint quản trị kiểm tra role ở server.

### 5.8. Khai báo an toàn và đồng ý (đặc thù nghề xỏ khuyên)
- Khách xác nhận **đủ 18 tuổi**, hoặc khai báo người giám hộ và sự đồng ý của họ cho khách dưới 18 *(Chủ dự án xác nhận quy định áp dụng)*.
- Bảng câu hỏi sức khỏe ngắn: dị ứng kim loại/latex/thuốc tê, bệnh nền liên quan (ví dụ rối loạn đông máu, tiểu đường), đang mang thai, đang dùng thuốc. Câu trả lời "có" được **đánh dấu cho Admin xem trước ca xỏ**; app không tự quyết định có xỏ hay không.
- Checkbox đồng ý điều khoản và chính sách riêng tư (lưu `consent_version`, thời điểm đồng ý).
- Dữ liệu SĐT, địa chỉ, sức khỏe là dữ liệu cá nhân (Việt Nam có Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân): chỉ thu mức cần thiết, chỉ Admin xem, không đưa vào log và không đưa vào prompt của AI. AI chỉ soạn bản nháp văn bản; **Chủ dự án tự xác nhận nội dung pháp lý** (không phải tư vấn pháp lý).
- Tùy chọn: ghi lô và hạn dùng của vật tư vô trùng.

### 5.9. Hạ tầng & vận hành
- Webhook cần **URL HTTPS công khai** (domain riêng); lúc phát triển dùng đường hầm (tunnel) hoặc sandbox của cổng.
- Chạy trên 1 VPS nhỏ hoặc PaaS (Chủ dự án chốt ở mốc 1). Nếu trợ lý AI chạy máy local ở nơi khác, phải có kênh kết nối an toàn tới server web.
- Sao lưu tự động DB và thư mục ảnh; thử khôi phục ít nhất một lần trước Go-Live.
- Log không chứa secret hay dữ liệu cá nhân; giám sát lỗi webhook.

### 5.10. Thông báo
- Admin phải nhận thông báo **ngoài app** cho: đơn mới, đã nhận cọc, `NEEDS_ADMIN_REVIEW`, tin nhắn mới. MVP chọn **Telegram bot hoặc email** *(đề xuất; chọn ở Bước 3)*. Zalo OA để sau MVP.
- Khách nhận email xác nhận đơn/đổi giờ/hủy. Có thể làm PWA (cài lên màn hình điện thoại) để Admin tiện theo dõi.

### 5.11. Ảnh và quyền riêng tư
- Upload ảnh: giới hạn loại/kích thước, kiểm tra nội dung thật của file, **xóa EXIF** (có thể chứa vị trí), nén trước khi lưu.
- Chỉ đăng ảnh lên gallery khi khách **đồng ý rõ ràng** (ghi `customer_consent_note`); hỗ trợ gỡ ảnh khi khách yêu cầu.

### 5.12. Trợ lý AI (Phát hành 1.1)
- LLM chỉ có **3 tool**: `get_pricing_and_fee`, `check_available_slots`, `create_booking_draft`. `send_booking_confirmation` là hàm server, **không** đưa cho LLM.
- Giá, phí, slot **do code server tính**; AI chỉ diễn đạt lại kết quả tool (nên dùng khuôn câu cố định cho báo giá). Không tự bịa giá, không giảm giá, không xác nhận thanh toán.
- `user_id` luôn lấy từ phiên đăng nhập, không nhận từ tham số do LLM sinh ra.
- Chống prompt injection: nội dung khách gõ là dữ liệu, không phải chỉ thị; câu như "tôi chuyển rồi", "giảm 50%" phải dẫn tới câu trả lời an toàn và chuyển Admin khi cần.
- Lớp AI viết sau một **interface nhà cung cấp** để đổi giữa model local (Ollama/llama.cpp) và API ngoài mà không sửa nghiệp vụ. Không chạy được model đủ tốt ở máy đã chốt → dùng API có trần chi phí.

## 6. Bộ repository & công nghệ đề xuất

| Thành phần | Giải pháp đề xuất | Phụ trách |
| :--- | :--- | :--- |
| Quy trình Spec-Driven | [github/spec-kit](https://github.com/github/spec-kit), integration `codex` | **Quang**, **Tài** |
| Tạo mã VietQR | Thư viện nhỏ đã kiểm tra bảo trì/giấy phép (ví dụ `hitechcloudvn/vietqr-core-sdk`, `openhoangnc/vietqr`, `vuongtlt13/vnqr`) hoặc tài liệu tạo QR của cổng. ****Vân** phải quét thử bằng app ngân hàng thật** | **Vân** |
| Nhận biến động số dư | [SePay](https://developer.sepay.vn) (webhook, sandbox) hoặc [payOS](https://payos.vn/docs/sdks/back-end/node) | **Vân**, **Tài** |
| Trợ lý AI (1.1) | Ollama/llama.cpp hoặc API model, qua interface nhà cung cấp | **Vân** |
| Bí mật & cấu hình | `.env` (không commit) | **Quang**, **Vân**, **Tài** |

## 7. Quyết định nền tảng và mốc vận hành

Quang đã duyệt mục 1–8 ngày 2026-12-19 theo ủy quyền của Jiro. Các mục được đánh dấu áp dụng cho thiết kế và triển khai theo Bước 0 trong file 04. Xem [quyết định dự án](docs/decisions.md) để theo dõi các mốc còn mở.

Trước khi thử với SePay, cần xác nhận quyền Test Mode, tài khoản thử và cơ chế xác thực thực tế. Domain production, liên kết ngân hàng, dữ liệu vận hành và chính sách áp dụng cho khách thật vẫn là **NEED CONFIRM** đến mốc tương ứng. Jiro tự thực hiện giao dịch nghiệm thu số tiền nhỏ trước Go-Live.

| # | Mục | Nội dung | Trạng thái |
| :--- | :--- | :--- | :--- |
| 1 | Tech stack | Next.js full-stack TypeScript, Supabase PostgreSQL/Auth/Realtime và Cloudflare R2 cho lưu trữ ảnh. | [x] Quang đã duyệt |
| 2 | Nơi chạy, domain, HTTPS | Vercel để chạy ứng dụng. Thiết kế môi trường thử dùng URL preview HTTPS do Vercel cấp. Cấu hình domain production khi Go-Live. | [x] Quang đã duyệt |
| 3 | Cổng webhook ngân hàng | VietQR và webhook giao dịch ngân hàng SePay. Dùng mock khi phát triển, dùng SePay Test Mode khi tài khoản thử đủ quyền. Chỉ liên kết tài khoản ngân hàng đúng môi trường sau này. | [x] Quang đã duyệt |
| 4 | Phụ phí di chuyển | Admin cấu hình bảng phí theo khu vực. Chỉ nhận ca trong khu vực được bật. Dữ liệu vùng và giá demo dùng giá trị giả, cấu hình bên ngoài code. | [x] Quang đã duyệt |
| 5 | Tỷ lệ cọc, thời hạn QR và xác nhận lịch | Mức cọc mặc định 30%, cửa sổ QR 10 phút, đều cấu hình được. Tính bằng số nguyên VND, làm tròn tiền cọc lên bội số 1.000 VND theo 03 §5.1. Mặc định Admin xác nhận lịch sau khi nhận cọc, có thể cấu hình tự xác nhận khi đủ điều kiện của đặc tả. | [x] Quang đã duyệt |
| 6 | Giờ làm việc, thời gian đệm di chuyển | Giờ và đệm di chuyển do Admin thiết lập. Chưa cấu hình thì đóng lịch. Demo chỉ dùng giá trị giả. | [x] Quang đã duyệt |
| 7 | Chính sách hủy/hoàn cọc | Mặc định demo MVP, khách hủy ít nhất 24 giờ trước giờ hẹn thì hoàn đủ cọc, dưới 24 giờ chuyển Admin xử lý. Admin hủy thì hoàn đủ cọc. Mọi khoản hoàn xử lý thủ công. | [x] Quang đã duyệt |
| 8 | Kênh thông báo Admin | Admin nhận thông báo trong app và qua email. Email là kênh ngoài app. | [x] Quang đã duyệt |
| 9 | Nội dung khai báo sức khỏe/độ tuổi/đồng ý/riêng tư | Soạn ở Bước liên quan. Người vận hành xác nhận trước khi công khai. | [ ] NEED CONFIRM |
| 10 | Danh mục dịch vụ, sản phẩm, vật tư ban đầu | Demo dùng dữ liệu giả đã được duyệt. Nhập và xác nhận danh mục vận hành trước khi đón khách thật. | [ ] NEED CONFIRM cho danh mục thật |
| 11 | Nơi chạy và ngân sách trợ lý AI | Phạm vi Phát hành 1.1 ở Bước 6 đã chốt. Môi trường chạy và ngân sách sẽ chốt ở Bước 6. | [ ] NEED CONFIRM cho nơi chạy/ngân sách |
