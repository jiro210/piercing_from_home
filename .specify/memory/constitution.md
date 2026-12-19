<!--
Sync Impact Report
Version: initial -> 1.0.0
New principles: server authorization; verified deposits; secret handling; integer
VND and separate totals; AI authority; Spec Kit and QA gates; customer privacy.
The upstream plan, spec and tasks templates are retained. Project-specific
checks belong in the Constitution Check and the phase's review evidence.
-->
# Piercing From Home Constitution

## Core Principles

### I. Xác thực và phân quyền tại server

Ứng dụng hỗ trợ Google OAuth và luồng tài khoản thường theo phạm vi MVP. Mọi thao tác quản trị phải kiểm tra quyền `ADMIN` tại server. Đăng ký và OAuth không được cấp quyền quản trị. Việc tạo Admin ban đầu phải đi qua cơ chế seed do Quang sở hữu và cấu hình bằng biến môi trường.

### II. Chỉ tự ghi nhận cọc khi đối soát đầy đủ

MVP sử dụng VietQR và webhook của cổng do Jiro chốt. Server chỉ tự chuyển `DEPOSIT_PAID` khi đồng thời xác thực webhook, xác định giao dịch chưa xử lý, khớp tài khoản nhận, khớp số tiền và khớp nội dung chuyển khoản trong hạn. Phải dùng ràng buộc duy nhất cho mã giao dịch của cổng và bảo đảm ghi nhận chống trùng khi xử lý đồng thời. Trường hợp ngoại lệ xử lý theo đặc tả và chính sách đã duyệt.

### III. Bí mật chỉ đi qua cấu hình môi trường

Đọc bí mật từ biến môi trường và dùng `.env` cục bộ được Git bỏ qua. `.env.example` chỉ chứa placeholder. Không ghi bí mật hoặc tài khoản ngân hàng thật vào mã, lịch sử Git, prompt, log hay handoff. Jiro nhập bí mật production trực tiếp tại server.

### IV. Giữ riêng tiền dự kiến và tiền thực tế

Mọi khoản tiền lưu và tính bằng số nguyên VND. `estimated_amount` và `actual_amount` là hai trường độc lập. Đơn giữ đơn giá tại thời điểm đặt. Chỉ Admin chốt ca và việc trừ kho vật tư thực hiện cùng giao dịch chốt ca. Cách làm tròn, phụ phí và mức cọc phải theo quyết định của Jiro.

### V. Server chịu trách nhiệm về giá, lịch và xác nhận

Trợ lý AI thuộc Phát hành 1.1. Giá, phí và slot lấy từ server. AI chỉ diễn đạt kết quả hoặc tạo nháp trong phạm vi được cấp. AI không tự đặt giá, giảm giá hoặc xác nhận thanh toán. `send_booking_confirmation` do server gọi sau sự kiện thanh toán hợp lệ và không được cấp cho LLM.

### VI. Đặc tả và kiểm chứng đi trước triển khai

Mỗi Bước dùng Spec Kit để truy vết đặc tả, kế hoạch và tác vụ, đồng thời phải qua `$speckit-analyze` và `$speckit-converge`. Quang chốt hợp đồng trước khi giao việc, giữ đúng vùng sở hữu và chuyển PR sang Tài review độc lập. Chỉ Tài phát kết quả QA và chỉ Quang merge khi có QA-PASS. Tối đa ba vòng implement/converge mỗi Bước, sau đó báo Jiro phần chưa đạt.

### VII. Tối thiểu hóa dữ liệu khách

Hạn chế thu thập dữ liệu cá nhân và sức khỏe ở mức cần cho ca xỏ. Kiểm soát quyền truy cập tại server và loại dữ liệu này khỏi log, prompt và fixture. Dùng dữ liệu giả để kiểm thử. Việc ghi nhận đồng ý, tuổi/giám hộ, chính sách riêng tư và đăng ảnh tuân theo nội dung Jiro duyệt.

## Governance

Yêu cầu trực tiếp mới nhất của Jiro có ưu tiên cao nhất. Các đặc tả, kế hoạch, hợp đồng, tác vụ và review phải tuân theo hiến pháp này. Quang ghi quyết định của Jiro trong `docs/decisions.md`, giữ `NEED CONFIRM` cho mục liên quan chưa chốt và ngừng giao triển khai phụ thuộc mục đó. Thay đổi hiến pháp cần ghi rõ lý do, tác động, phiên bản và sự duyệt của Jiro.

**Version**: 1.0.0 | **Ratified**: 2026-12-19 (Quang, theo ủy quyền của Jiro) | **Last Amended**: 2026-12-19
