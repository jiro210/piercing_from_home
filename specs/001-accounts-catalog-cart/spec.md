# Đặc tả Bước 1 — Tài khoản, danh mục và giỏ gắn lịch

**Worktree** `cindy/fierce-borg` · **Baseline** `fe55873ae6c75fdf0f1861d2be75c71f68ad4b2a`

**Ngày** 2026-12-20 · **Trạng thái** Bản nháp đã làm rõ hành vi, còn điểm chặn thiết kế Google và các mốc nghiệm thu.

**Đầu vào** Bước 1 trong 04, mục 2.1, 2.2, 4 và 5.7 trong 03, hiến pháp và các quyết định ngày 2026-12-19.

## Clarifications

### Session 2026-12-20

- Q: B1 xử lý thế nào khi Google trả email đã dùng cho tài khoản thường? → A: Quang chốt giữ đăng nhập email và hoãn chức năng liên kết tài khoản. Từ chối lần đăng nhập Google trùng email, giữ nguyên danh tính hiện có và không cấp phiên Google.
- Q: B1 kiểm chứng email và Google ở đâu? → A: Quang chốt dev local với hộp thư thử, preview HTTPS với Supabase thử và Google OAuth test users khi cấu hình được. Chỉ ghi đạt OAuth đầy đủ sau khi kiểm callback thật trên preview thử. Dữ liệu thật thuộc mốc trước khách thật.

## Kịch bản người dùng và kiểm thử

### 1. Dùng tài khoản email (P1)

Khách cần đăng nhập để chuẩn bị đặt lịch. Có thể demo độc lập bằng hộp thư thử và tài khoản giả.

1. Với email mới, khi khách đăng ký bằng email và mật khẩu rồi mở liên kết xác minh hợp lệ, khách đăng nhập được với quyền `CUSTOMER`. Số điện thoại chỉ là thông tin liên hệ.
2. Với tài khoản email đã xác minh, khi khách yêu cầu đặt lại mật khẩu và dùng liên kết hợp lệ, mật khẩu mới đăng nhập được, mật khẩu cũ bị từ chối. Liên kết hết hạn hoặc đã dùng bị từ chối.
3. Với một lượt đăng nhập vượt ngưỡng sai đã cấu hình, hệ thống hạn chế các lần thử tiếp theo theo cấu hình thử. Trước khi xác minh email, khách có thể xem danh mục công khai và bị chặn khi thao tác giỏ. Sau khi đăng xuất, phiên cũ không dùng được cho thao tác cần đăng nhập.

### 2. Đăng nhập bằng Google (P1)

Khách có thể dùng Google thay cho mật khẩu. Demo độc lập trên môi trường thử với tài khoản Google dành cho kiểm thử.

1. Với danh tính Google hợp lệ và email chưa tồn tại, khi khách hoàn tất đăng nhập, hệ thống tạo một tài khoản `CUSTOMER`. Lần đăng nhập lại bằng cùng danh tính trả về cùng tài khoản và giỏ.
2. Khi người dùng hủy, Google báo lỗi hoặc trả kết quả xác thực không hợp lệ, ứng dụng không cấp phiên hay tạo tài khoản mới và cho phép thử lại.
3. Với email đã thuộc một tài khoản thường, kể cả tài khoản chưa xác minh hoặc Admin seed, khi thử đăng nhập Google lần đầu từ trạng thái chưa đăng nhập, hệ thống từ chối và hướng về đăng nhập email. Kiểm tra trước/sau cho thấy không gộp tài khoản, không thêm danh tính Google vào tài khoản hiện có, không tạo tài khoản hoặc danh tính thứ hai, không có phiên Google và không đổi quyền hay giỏ. Luồng đăng nhập email hiện có vẫn theo quy tắc xác minh email.

### 3. Quản lý danh mục với quyền Admin (P1)

Chủ tiệm cần cập nhật danh mục hiển thị cho khách. Demo độc lập bằng Admin tạo qua seed và một tài khoản khách giả.

1. Khi Admin thêm, sửa hoặc ẩn dịch vụ hay sản phẩm, danh mục công khai phản ánh dữ liệu đã lưu. Mỗi thay đổi thành công có dấu vết quản trị.
2. Khi `CUSTOMER` gọi trực tiếp API đọc hoặc ghi quản trị, server trả `403`. Khi người chưa đăng nhập gọi cùng API, server từ chối vì thiếu xác thực. Ở cả hai ca, kiểm tra mọi đường truy cập DB mà thiết kế mở cho ứng dụng và xác nhận không đọc được dữ liệu quản trị, không đổi dữ liệu và không sinh dấu vết quản trị thành công.
3. Khi đăng ký email hoặc dùng Google, khách không thể chọn hay gửi quyền `ADMIN` để tự nâng quyền. Admin đầu tiên chỉ được cấp bằng seed có cấu hình môi trường.

### 4. Xem danh mục và chuẩn bị sản phẩm cho lịch xỏ (P1)

Khách duyệt dịch vụ và sản phẩm trên điện thoại. Demo độc lập với một dịch vụ đang mở, một sản phẩm còn hàng, một sản phẩm hết hàng và hai khách thử.

1. Trên Trang chủ, khách có thể vào Dịch vụ và Sản phẩm. Dịch vụ hiện vị trí xỏ, mô tả, thời lượng, giá niêm yết, lưu ý chăm sóc và lối vào luồng đặt lịch. Sản phẩm hiện ảnh, mô tả, giá niêm yết, tồn và nút thêm vào lịch xỏ.
2. Khi khách đã đăng nhập thêm sản phẩm còn hàng, đổi số lượng hoặc bỏ dòng, giỏ phản ánh thay đổi. Tải lại với cùng tài khoản vẫn thấy giỏ. Khách khác và người chưa đăng nhập không thể xem hay sửa giỏ này. Kiểm cả API và đường truy cập DB của ứng dụng theo thiết kế, kể cả khi yêu cầu tham chiếu giỏ hoặc dòng giỏ của khách khác.
3. Khi sản phẩm hết hàng, bị ẩn hoặc số lượng yêu cầu vượt số lượng đang bán, khách nhận lý do và có thể sửa giỏ. Giỏ chỉ phục vụ lịch xỏ. Thêm vào giỏ không phát sinh đơn, giữ slot, giữ tồn hay thu tiền.

### Ngoại lệ

- Báo lỗi có thể khôi phục khi danh mục hoặc giỏ tải thất bại. Phân biệt giỏ rỗng với lỗi tải và không báo lưu thành công khi thao tác đã thất bại.
- Từ chối số lượng không nguyên hoặc dưới 1. Khách dùng thao tác bỏ dòng để xóa sản phẩm. Nếu Admin đổi tồn hoặc ẩn sản phẩm đã nằm trong giỏ, báo dòng cần xử lý khi khách mở lại giỏ hoặc cập nhật giỏ.
- Yêu cầu khôi phục mật khẩu trả thông báo chung, tránh tiết lộ email có tài khoản hay không. Kịch bản Admin có email trùng với đăng nhập Google công khai phải chứng minh không cấp quyền Admin qua luồng Google.

## Yêu cầu

### Yêu cầu chức năng

- **FR-001** — Đăng ký và đăng nhập bằng email/mật khẩu, xác minh email trước thao tác cần quyền khách, đặt lại mật khẩu bằng liên kết có hạn và dùng một lần, đăng xuất và giới hạn đăng nhập sai. Mật khẩu được băm bằng thuật toán chuẩn. Ngưỡng và thời gian giới hạn kiểm bằng cấu hình thử, giá trị cụ thể để kế hoạch đề xuất.
- **FR-002** — Google OAuth tạo hoặc nhận diện khách theo danh tính Google hợp lệ. Lỗi hoặc hủy không sinh phiên. Khi Google trùng email tài khoản thường, từ chối và hướng về đăng nhập email. Giữ nguyên tài khoản, danh tính và quyền, không tạo danh tính thứ hai hay cấp phiên dựa trên địa chỉ trùng. Liên kết tài khoản để sau B1.
- **FR-003** — Quyền mặc định mọi tài khoản tự đăng ký là `CUSTOMER`. Seed từ cấu hình môi trường là đường tạo Admin đầu tiên. API quản trị phải xác thực phiên và kiểm quyền `ADMIN` phía server trước khi đọc hoặc ghi. Theo thiết kế được duyệt, quyền truy cập DB phải duy trì cùng ràng buộc trên các đường ứng dụng có thể gọi. Với thao tác DB chạy qua luồng đặc quyền của server, chỉ thực hiện sau khi đã xác thực và kiểm quyền Admin. Bí mật chỉ đi qua môi trường. Không đưa mật khẩu, liên kết xác minh/khôi phục, token hoặc dữ liệu khách thật vào log, fixture hay tài liệu.
- **FR-004** — Trang chủ và danh mục ưu tiên màn hình điện thoại. Trang chủ giới thiệu dịch vụ tại nhà và có lối vào các chức năng B1. Lối đặt commission dẫn vào chuẩn bị lịch trong B1. Lối Hình ảnh khách, Feedback và Nhắn tin thuộc phạm vi Trang chủ MVP khi B4 cung cấp các màn tương ứng.
- **FR-005** — Danh mục công khai lấy dữ liệu hiện hành đã lưu. Admin có thể xem, thêm, sửa và ẩn dịch vụ/sản phẩm. Dịch vụ có tên, vị trí/nhóm, mô tả, thời lượng, giá và lưu ý chăm sóc. Sản phẩm có tên, mã hàng, ảnh, mô tả, giá và tồn. Giá là số nguyên VND. Hàng bán kèm độc lập với vật tư tiêu hao. Ẩn mục giữ tham chiếu đã có và loại mục khỏi danh mục công khai.
- **FR-006** — Khách đăng nhập được xem, thêm, sửa số lượng và bỏ sản phẩm trong giỏ của mình. Server lấy chủ thể từ phiên đã xác thực và kiểm chủ giỏ ở mọi thao tác đọc/ghi, kể cả thao tác trên từng dòng. Quyền DB theo thiết kế phải duy trì cùng ràng buộc. Server kiểm sản phẩm đang bán và số lượng có thể thêm. Giỏ chứa các mục bán kèm, chưa gắn mã đơn. Giá niêm yết do server cung cấp. B2 kiểm lại dịch vụ, tồn và giá khi tạo đơn.
- **FR-007** — B1 có nền tảng lưu cấu hình ứng dụng và nhật ký quản trị. Ghi nhận thao tác thay đổi danh mục thành công, với người thực hiện, đối tượng, hành động, thời điểm và thay đổi phù hợp. Màn cấu hình lịch, phí và cọc theo B2/B3.

### Thực thể chính

- **Tài khoản** (`users`) — Email, trạng thái xác minh, phương thức đăng nhập, quyền và thông tin liên hệ cần thiết.
- **Dịch vụ và sản phẩm** (`services`, `products`) — Hai nhóm danh mục có trạng thái hiển thị. Chỉ sản phẩm có tồn hàng và nằm trong giỏ.
- **Giỏ và dòng giỏ** (`carts`, `cart_items`) — Giỏ thuộc tài khoản. Dòng giỏ tham chiếu sản phẩm và số lượng. Liên kết đơn để trống đến khi B2 tạo đơn.
- **Cấu hình và nhật ký** (`app_settings`, `audit_logs`) — Cấu hình ứng dụng và dấu vết thao tác quản trị.

## Tiêu chí thành công

### Kết quả có thể demo

- **SC-001** — Demo đạt cả ba luồng tài khoản email gồm đăng ký/xác minh, đăng nhập/đăng xuất và đặt lại mật khẩu. Ca liên kết hết hạn và ca vượt ngưỡng đăng nhập sai đều bị từ chối.
- **SC-002** — Google demo được lần đầu, lần lại cùng tài khoản, ca hủy và ca thất bại. Ca Google trùng email được từ chối, với 0 tài khoản hoặc danh tính mới, 0 phiên Google và quyền/giỏ giữ nguyên. Kiểm ca này với tài khoản thường đã xác minh, chưa xác minh và Admin seed. Nghiệm thu OAuth đầy đủ yêu cầu callback thật trên môi trường thử.
- **SC-003** — Tất cả thao tác đọc/ghi API quản trị thuộc B1 trả `403` cho khách đã đăng nhập và từ chối người chưa đăng nhập. Các ca từ chối qua API và đường DB theo thiết kế cho kết quả 0 dữ liệu quản trị bị lộ, 0 thay đổi quản trị. Cả hai lối đăng ký công khai tạo 0 Admin. Admin do seed có thể tạo, sửa và ẩn 1 dịch vụ và 1 sản phẩm, có đủ dấu vết thay đổi.
- **SC-004** — Ở độ rộng 360 px, khách hoàn thành luồng xem danh mục, thêm, sửa và bỏ mục giỏ mà không cuộn ngang. Hai khách thử có giỏ độc lập. Khách thử thứ hai và người chưa đăng nhập đọc/ghi được 0 dòng của giỏ khách thứ nhất. Một sản phẩm vượt tồn và một mục bị ẩn đều nhận phản hồi phù hợp. Các thao tác giỏ phát sinh 0 đơn, lượt giữ slot, lượt giữ tồn và giao dịch thanh toán.

## Giả định và ranh giới

- Giả định nháp để demo gồm danh mục công khai, giỏ sau đăng nhập, một giỏ nháp đang sửa cho mỗi khách và dùng thao tác ẩn cho vòng đời danh mục. Dữ liệu demo là dữ liệu giả theo quyết định đã duyệt. Mốc xác thực hai bước cho Admin được xem xét khi lập kế hoạch theo 03 §5.7.
- **B2** nhận lựa chọn của khách để tạo đơn có dịch vụ và sản phẩm kèm theo. B2 sở hữu xác nhận slot, giữ và nhả slot/tồn, chụp giá, phí di chuyển, tiền dự kiến và cọc, dữ liệu liên hệ/khai báo, đơn của khách, hủy/hoàn thủ công và chốt ca/kho vật tư.
- **B3** sở hữu VietQR, webhook, đối soát, trạng thái cọc, cập nhật thời gian thực và thông báo Admin. Mua lẻ, thanh toán toàn phần và giao nhận thuộc 1.1. Gallery, feedback và nhắn tin thuộc B4. AI thuộc B6.
- [Yêu cầu 03](../../03_app_requirements_and_content.md) · [Phạm vi Bước 1 trong 04](../../04_step_by_step_build_plan.md) · [Quyết định và mốc vận hành](../../docs/decisions.md) · [Hiến pháp](../../.specify/memory/constitution.md).

## Điểm chặn thiết kế cho kế hoạch

- **B1-Q1 · Google OAuth** — Tài liệu Supabase mô tả tự liên kết danh tính OAuth theo email trùng. Phần cấu hình công khai chỉ ghi tùy chọn cho liên kết thủ công. Chưa xác nhận được tùy chọn được hỗ trợ để tắt tự liên kết ở luồng Google native. [Identity Linking](https://supabase.com/docs/guides/auth/auth-identity-linking) · [Auth Identities](https://supabase.com/docs/guides/auth/identities) · [General configuration](https://supabase.com/docs/guides/auth/general-configuration).
- Kế hoạch phải xác minh có cơ chế được hỗ trợ chặn trước khi nhà cung cấp thay đổi danh tính hoặc cấp phiên. Việc từ chối ở ứng dụng sau khi tự liên kết đã xảy ra không đạt ca nghiệm thu. Nếu luồng Google native không bảo đảm ràng buộc B1-Q1, ghi điểm chặn cho Quang xử lý trước khi chốt thiết kế OAuth. Giữ nguyên các kiểm tra bảo vệ danh tính của nhà cung cấp.

## Mốc kiểm chứng và NEED CONFIRM vận hành

- **B1-O1 · Trước nghiệm thu OAuth đầy đủ** — Dev local dùng hộp thư thử cho xác minh và đặt lại mật khẩu. Preview HTTPS dùng dự án Supabase thử và Google OAuth test users khi cấu hình được. Chủ động kiểm unit/mock cho các ca thành công, lỗi, hủy, trùng email và phân quyền. Chỉ đánh dấu OAuth đầy đủ khi đã thực hiện callback Google thật trên preview thử và kiểm kết quả phiên/danh tính theo SC-002. **NEED CONFIRM** trạng thái sẵn sàng của cấu hình preview, tài khoản thử và kết quả callback. Ghi bằng chứng kiểm thử với dữ liệu giả.
- **B1-O2 · Trước khách thật** — **NEED CONFIRM** danh mục thật, nội dung riêng tư liên quan đến tài khoản và cấu hình xác thực/email production theo các mốc trong `docs/decisions.md`. Jiro nhập bí mật production trực tiếp trên server. Dữ liệu giả đủ cho demo.
