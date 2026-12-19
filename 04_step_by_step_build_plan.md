# 04. KẾ HOẠCH TỪNG BƯỚC, PROMPT GIAO VIỆC CHO LEADER (**Quang**) & CHECKLIST HOÀN THIỆN — v2

**Quy ước biệt hiệu:**
- **Quang** — Leader (vai *Lead* trong Cindy): đầu mối **duy nhất** nhận prompt từ Chủ dự án, điều phối **Linh**, **Vân**, **Tài**, duyệt checklist, báo cáo thành tựu
- **Linh** — Frontend & Mobile-First UI/UX (*Worker*)
- **Vân** — Payment & AI Integration (*Worker*)
- **Tài** — QA, Security & Convergence (*Reviewer* độc lập)

**Cách dùng:** Mở Cindy, chọn phiên **Lead (**Quang**)**, dán đúng khối "Prompt gửi cho **Quang**" của Bước đang làm. **Quang** tự nạp tài liệu, giao việc cho **Linh**/**Vân** (mỗi người một nhánh + worktree, tối đa 2 Worker song song), nhờ **Tài** review ở phiên mới, duyệt checklist rồi trả **Kết quả & Thành tựu đạt được** để bạn xác nhận chuyển bước.

**Thay đổi so với v1:**
- **Thứ tự mới:** Bước 5 là **Go-Live MVP** (chưa có AI); Bước 6 là **Trợ lý AI (Phát hành 1.1)**. Tiền cọc/webhook là rủi ro lớn nhất nên phải chạy thật trước.
- Lệnh spec-kit dùng dạng `$speckit-<lệnh>` (Codex). Vòng `$speckit-implement` → `$speckit-converge` **tối đa 3 vòng** mỗi Bước.
- Bàn giao bằng file trong `docs/handoffs/`; mọi tên file tài liệu dùng chữ thường.
- Bạn phải trả lời một số câu hỏi ở mục 7 file 03 trước/trong Bước 0.

## Bước 0 — Khởi tạo công cụ, `spec-kit` & Hiến pháp dự án (Foundation)

**Việc bạn tự làm trước khi dán prompt (không giao cho AI):**
1. Cài Cindy, đăng nhập/ủy quyền gói **ChatGPT Pro (Codex)** trong Cindy; kiểm tra Codex chạy được trên một repo thử.
2. Cài `uv` và `specify-cli` theo hướng dẫn của spec-kit; kiểm tra bằng `specify integration list` để thấy `codex`.
3. Tạo repo Git rỗng (private) và thư mục dự án; copy 4 file tài liệu này vào repo (giữ đúng tên chữ thường).
4. Trả lời nhanh các mục 1–8 ở mục 7 file 03 (hoặc để **Quang** hỏi bạn đúng 1 lượt).
5. Gemini Plus: không cần cấu hình gì trong Cindy (xem mục 7 file 02).

**Prompt gửi cho **Quang** (Leader):**

```text
[PLAN] Bước 0 — Foundation
Hãy đọc 01_pre_execution_protocol.md, 02_ai_team_roles_and_tools.md, 03_app_requirements_and_content.md, 04_step_by_step_build_plan.md.
Việc cần làm:
1. Chạy specify init (--integration codex) vào repo hiện tại, không ghi đè file tôi đã có. Xác nhận skill spec-kit nằm ở .agents/skills và gọi được dạng $speckit-<lệnh>.
2. Chốt các quyết định nền tảng ở mục 7 file 03: mục nào tôi chưa tick thì hỏi tôi gọn trong 1 lượt, kèm đề xuất mặc định; ghi kết quả thành [DECISION] trong docs/decisions.md.
3. Chạy $speckit-constitution với các nguyên tắc cốt lõi: (a) Google OAuth + RBAC Admin ở server; (b) VietQR + webhook xác thực, chống trùng, đối soát đủ 5 điều kiện; (c) secret chỉ ở .env, không vào repo/prompt/log; (d) tách tiền dự kiến/thực tế, tiền là số nguyên VND; (e) AI không bịa giá, không xác nhận thanh toán, send_booking_confirmation do server gọi; (f) mọi Bước phải qua $speckit-analyze và $speckit-converge; (g) dữ liệu khách là dữ liệu cá nhân, tối thiểu hóa và không đưa vào prompt/log.
4. Dựng cấu trúc thư mục đúng vùng sở hữu Quang/Linh/Vân/Tài (mục 3 file 01), tạo .env.example, .gitignore (chặn .env*, giữ .env.example), docs/handoffs/, docs/contracts/, docs/decisions.md.
5. Viết AGENTS.md (≤ 80 dòng) tóm tắt: vùng sở hữu, quy ước nhánh/worktree/PR, tag giao tiếp, quy tắc secret, quy tắc hạn mức, thứ tự nạp tài liệu.
6. Tạo các vai Linh (Worker), Vân (Worker), Tài (Reviewer) trong Cindy theo mục 1 file 02 nếu chưa có. Giao @Tài kiểm tra nền tảng (secret scan, cấu trúc, gitignore), tự duyệt checklist Bước 0 và trả bảng Kết quả & Thành tựu đạt được.
```

**Checklist hoàn thành Bước 0:**
- [ ] Cindy chạy Codex bằng gói ChatGPT Pro; `specify init ... --integration codex` thành công; gọi được `$speckit-<lệnh>`.
- [x] Quang đã chốt mục 1–8 ở mục 7 file 03 theo ủy quyền của Jiro. Các mốc vận hành thực tế còn mở trong `docs/decisions.md`.
- [x] `constitution.md` đủ nguyên tắc (a)–(g), Quang đã duyệt theo ủy quyền của Jiro.
- [x] Cấu trúc theo vùng sở hữu có `.env.example`, `.gitignore`, `AGENTS.md`, `docs/handoffs/` và `docs/contracts/`.
- [ ] **Tài** xác nhận nền tảng đạt chuẩn → `[CONVERGED] Bước 0`.

**Thành tựu đạt được (do **Quang** điền khi xong):**
- *Trạng thái:* Có ứng viên nền tảng chờ Tài kiểm lại. Chưa đóng Bước 0.
- *Đầu ra chính:* Hiến pháp bảy nguyên tắc, AGENTS 14 dòng, scaffold Spec Kit v1.5.1 với 9 skill Codex được nhận diện, quyết định và handoff. Bằng chứng tooling ở `docs/b0-speckit-fixture.md`.
- *Quyết định đã chốt:* Next.js/TypeScript, Vercel, Supabase, Cloudflare R2 và VietQR/SePay. Cấu hình demo và các mốc vận hành ghi trong `docs/decisions.md`. Chưa xác minh gói Codex của bốn vai.

## Bước 1 — Tài khoản, Google OAuth, Phân quyền Admin, Dịch vụ, Sản phẩm & Giỏ hàng gắn kèm lịch

**Prompt gửi cho **Quang** (Leader):**

```text
[PLAN] Bước 1 — Auth, RBAC, Services, Products & Cart (MVP Core)
Đọc AGENTS.md, constitution.md, 01 và đối chiếu Bước 1 trong file 04 và mục 2.1/2.2/5.7 file 03.
Chạy $speckit-specify -> $speckit-clarify -> $speckit-plan -> $speckit-tasks -> $speckit-analyze, rồi phát [CONTRACT] vào docs/contracts/ cho: Auth (tài khoản thường + Google OAuth, xác minh email, quên mật khẩu, giới hạn đăng nhập sai), RBAC Admin (seed Admin từ biến môi trường), Services, Products, Cart (chỉ sản phẩm gắn kèm lịch; mua lẻ để Phát hành 1.1).
Tự dựng DB schema + migration + API lõi trên nhánh feat/b1-core. Giao @Linh (nhánh feat/b1-web, worktree riêng) dựng UI khách mobile-first + Admin CRUD dịch vụ/sản phẩm. Giao @Tài review PR ở phiên mới: test OAuth, giỏ hàng, chặn customer gọi API admin (403), rate limit đăng nhập, rồi $speckit-implement/$speckit-converge (tối đa 3 vòng).
Duyệt checklist Bước 1 rồi báo cáo Kết quả & Thành tựu đạt được.
```

**Checklist hoàn thành Bước 1:**
- [ ] `spec.md`, `plan.md`, `tasks.md` qua `$speckit-clarify` và `$speckit-analyze` (**Quang**, **Tài**).
- [ ] DB & API hoạt động cho `users`, `services`, `products`, `carts`, `cart_items`, `app_settings`, `audit_logs` (**Quang**).
- [ ] Đăng ký/đăng nhập thường + **Google OAuth**, xác minh email, quên mật khẩu; chặn `ADMIN` ở server; Admin đầu tiên tạo bằng seed (**Quang**).
- [ ] UI khách (Trang chủ, Auth, Dịch vụ, Sản phẩm, giỏ gắn kèm lịch) và Admin CRUD Dịch vụ/Sản phẩm (**Linh**).
- [ ] **Tài** xác nhận `[QA-PASS]` (khách gọi API Admin bị `403`, đăng ký không thể tạo `ADMIN`) + `[CONVERGED] Bước 1`.

**Thành tựu đạt được (do **Quang** điền khi xong):**
- *Trạng thái:* Chưa bắt đầu
- *Đầu ra chính:* `[Quang ghi route, API, schema đã hoàn thiện]`
- *Bằng chứng QA:* `[Tóm tắt kết quả test từ Tài]`

## Bước 2 — Đặt Commission Tại Nhà, Phụ Phí, Giữ Slot, Khai Báo An Toàn, Kho Dụng Cụ & Chốt Tiền Thực Tế

**Prompt gửi cho **Quang** (Leader):**

```text
[PLAN] Bước 2 — Booking, Travel Fee, Slot Hold, Intake, Consumables
Đọc AGENTS.md, constitution.md, 01 và đối chiếu Bước 2 trong file 04 và mục 3, 4, 5.1, 5.2, 5.5, 5.6, 5.8 file 03.
Chạy vòng spec-kit ($speckit-specify -> $speckit-clarify -> $speckit-plan -> $speckit-tasks -> $speckit-analyze) cho: đặt commission tại nhà (họ tên, SĐT, địa chỉ + khu vực, slot trống, dịch vụ + sản phẩm đính kèm), phụ phí theo distance_zones, % cọc cấu hình, giữ slot trong giao dịch DB (slot_holds), chụp đơn giá, sinh booking_code + payment_memo (mã ngắn không dấu, duy nhất), khai báo an toàn (booking_intake), state machine đơn (mục 3 file 03), chính sách hủy + hoàn cọc thủ công, kho dụng cụ tiêu hao (chỉ Admin tick để tự trừ kho và chốt tiền thực tế).
Tự dựng schema/migration/API trên feat/b2-core. Giao @Linh (feat/b2-web) dựng form đặt commission, "Lịch của tôi", màn Admin quản lý đơn/ca xỏ/tick dụng cụ/kho/cấu hình (giờ làm việc, phụ phí, % cọc, chính sách hủy). Giao @Tài test: công thức tiền, làm tròn, hai khách đặt cùng giờ cùng lúc, hết hạn nhả slot, trừ kho, lịch sử giá, quyền Admin; rồi vòng $speckit-implement/$speckit-converge (tối đa 3).
Duyệt checklist Bước 2 rồi báo cáo Kết quả & Thành tựu đạt được.
```

**Checklist hoàn thành Bước 2:**
- [ ] `spec.md`, `plan.md`, `tasks.md` qua `$speckit-clarify` & `$speckit-analyze` (**Quang**, **Tài**).
- [ ] API `bookings`, `slot_holds`, `booking_intake`, `consumables`, `booking_consumables`, `distance_zones`, `working_hours`, cấu hình `%` cọc (**Quang**).
- [ ] Server tự tính đúng `estimated_amount`, `travel_fee`, `deposit_amount`, sinh `payment_memo` duy nhất, chụp đơn giá cũ (**Quang**).
- [ ] **Hai đơn không thể giữ cùng một khoảng giờ** (test đồng thời); hết hạn thì nhả slot và tồn kho giữ chỗ (**Quang**, **Tài**).
- [ ] Chỉ `ADMIN` tick dụng cụ, trừ kho có log, chốt `actual_performed_at` + `actual_amount` (**Quang**, **Linh**).
- [ ] Form đặt commission (kèm khai báo an toàn + chính sách hủy) và Admin dashboard khách/kho/cấu hình (**Linh**).
- [ ] **Tài** xác nhận `[QA-PASS]` + `[CONVERGED] Bước 2`.

**Thành tựu đạt được (do **Quang** điền khi xong):**
- *Trạng thái:* Chưa bắt đầu
- *Đầu ra chính:* `[Quang ghi module booking, slot, kho và dashboard đã hoàn thiện]`
- *Bằng chứng QA:* `[Tóm tắt test tính tiền, đặt trùng giờ, trừ kho từ Tài]`

## Bước 3 — Thanh Toán VietQR, Webhook Biến Động Số Dư & Thông Báo Admin

**Việc bạn tự làm trước:** tạo tài khoản cổng đã chọn (SePay/payOS), liên kết tài khoản ngân hàng nhận cọc, dùng **môi trường sandbox/thử** của cổng. **Không dán khóa hay STK thật vào chat**; điền thẳng vào `.env` trên máy bạn.

**Prompt gửi cho **Quang** (Leader):**

```text
[PLAN] Bước 3 — VietQR, Webhook Auto-Confirm & Admin Notifications
Đọc AGENTS.md, constitution.md, 01 và đối chiếu Bước 3 trong file 04 và mục 5.3, 5.4, 5.10 file 03.
Chốt spec/contract rồi giao @Vân (feat/b3-pay-ai, worktree riêng) tích hợp VietQR (nội dung chuyển khoản là mã ngắn, QR + nút sao chép là đường chính, deeplink là phụ) và webhook của cổng đã chọn: xác thực đúng cơ chế của cổng + chống replay nếu có, chống trùng bằng id giao dịch, đối soát đủ 5 điều kiện, lưu raw_payload, trả 200 sau khi ghi DB thành công, các nhánh MISMATCH / LATE / DUPLICATE / sai STK / sai chữ ký, phát sự kiện real-time khi thanh toán thành công, và thông báo cho Admin (Telegram bot hoặc email) khi có đơn mới, đã nhận cọc, NEEDS_ADMIN_REVIEW. Vân cần bảng/cột mới thì gửi [CONTRACT] cho Quang.
Giao @Linh (feat/b3-web) dựng màn hình VietQR mobile có đếm ngược và 4 trạng thái, trạng thái "đang chờ chủ tiệm kiểm tra", màn Admin xử lý NEEDS_ADMIN_REVIEW. Giao @Tài chạy đủ kịch bản webhook (đúng tiền, thiếu tiền, thừa tiền, sai nội dung, sai STK, gửi lặp, về trễ sau hạn, chữ ký/khóa sai) bằng sandbox hoặc script mock, rồi $speckit-implement/$speckit-converge (tối đa 3 vòng).
Duyệt checklist Bước 3 rồi báo cáo Kết quả & Thành tựu đạt được.
```

**Checklist hoàn thành Bước 3:**
- [ ] `spec.md`, `plan.md`, `tasks.md` qua `$speckit-analyze` (**Quang**, **Tài**).
- [ ] Mã VietQR + nội dung chuyển khoản đúng quy tắc 5.3; quét thử bằng app ngân hàng thật cho ra đúng STK/số tiền/nội dung (**Vân**).
- [ ] Webhook: xác thực, chống trùng (`provider_tx_id` unique), đủ 5 điều kiện → `DEPOSIT_PAID` + bắn real-time (**Vân**).
- [ ] Nhánh ngoại lệ `MISMATCH`, `LATE`, `DUPLICATE`, `EXPIRED`, `NEEDS_ADMIN_REVIEW`, sai STK, sai chữ ký (**Vân**).
- [ ] Thông báo Admin ngoài app hoạt động (**Vân**, **Quang**).
- [ ] UI VietQR mobile với 4 trạng thái + sao chép nhanh + đếm ngược; màn Admin xử lý đơn cần duyệt (**Linh**).
- [ ] **Tài** pass đủ các kịch bản webhook + `[CONVERGED] Bước 3`.

**Thành tựu đạt được (do **Quang** điền khi xong):**
- *Trạng thái:* Chưa bắt đầu
- *Đầu ra chính:* `[Quang ghi endpoint VietQR/webhook, kênh thông báo, UI thanh toán]`
- *Bằng chứng QA:* `[Kết quả các kịch bản webhook từ Tài]`

## Bước 4 — Gallery Hình Ảnh Khách Hàng, Feedback & Nhắn Tin Khách ↔ Admin

**Prompt gửi cho **Quang** (Leader):**

```text
[PLAN] Bước 4 — Customer Photo Gallery, Feedback & Messaging
Đọc AGENTS.md, constitution.md, 01 và đối chiếu Bước 4 trong file 04 và mục 5.11 file 03.
Chạy vòng spec-kit cho bài đăng hình ảnh khách hàng (posts, có ghi nhận đồng ý đăng ảnh), feedback (yêu cầu đăng nhập, Admin duyệt/ẩn) và hộp thư nhắn tin Customer ↔ Admin (chưa có AI), kèm thông báo tin nhắn mới cho Admin.
Tự dựng API/storage ảnh: kiểm tra loại và kích thước, xác minh nội dung file thật, xóa EXIF, nén ảnh. Giao @Linh (feat/b4-web) dựng Gallery, Feedback, hộp thư chat cho khách và Admin. Giao @Tài test upload ảnh độc hại/quá cỡ, EXIF, rate limit chống spam, phân quyền duyệt/xóa; rồi $speckit-implement/$speckit-converge (tối đa 3 vòng).
Duyệt checklist Bước 4 rồi báo cáo Kết quả & Thành tựu đạt được.
```

**Checklist hoàn thành Bước 4:**
- [ ] `spec.md`, `plan.md`, `tasks.md` qua `$speckit-analyze` (**Quang**, **Tài**).
- [ ] API và storage ảnh: kiểm tra định dạng/kích thước/nội dung thật, xóa EXIF, nén; có trường ghi nhận đồng ý đăng ảnh (**Quang**).
- [ ] API Feedback (bắt buộc đăng nhập, Admin duyệt/ẩn) và Messaging Customer ↔ Admin, có rate limit (**Quang**).
- [ ] UI Gallery (lọc dịch vụ, nút đặt ngay), Feedback, hộp thư Admin (**Linh**).
- [ ] **Tài** xác nhận `[QA-PASS]` (chống spam/upload độc hại) + `[CONVERGED] Bước 4`.

**Thành tựu đạt được (do **Quang** điền khi xong):**
- *Trạng thái:* Chưa bắt đầu
- *Đầu ra chính:* `[Quang ghi module gallery, feedback và chat]`
- *Bằng chứng QA:* `[Tóm tắt kết quả test từ Tài]`

## Bước 5 — Go-Live MVP & Nghiệm Thu (Cùng Chủ Dự Án)

**Việc bạn tự làm (agent chỉ hướng dẫn, không nhận secret):**
- Nhập `.env` production **trực tiếp trên server**, không qua chat/prompt.
- Thực hiện giao dịch chuyển khoản thật bằng điện thoại.

**Prompt gửi cho **Quang** (Leader):**

```text
[PLAN] Bước 5 — Go-Live MVP Verification
Đọc AGENTS.md, constitution.md, 01 và dẫn dắt tôi hoàn tất checklist Go-Live Bước 5 trong file 04. Chạy $speckit-converge toàn repo trước.
Hướng dẫn từng bước: dựng server, domain + HTTPS, biến môi trường production (tôi tự nhập trên server, bạn không nhận secret), trỏ webhook của cổng tới URL công khai.
Cùng @Vân và @Tài kiểm chứng 1 giao dịch chuyển khoản thật số tiền nhỏ: deeplink/QR -> webhook -> UI "ĐẶT THÀNH CÔNG" -> thông báo Admin. @Tài chạy audit bảo mật toàn app (secret scan trên lịch sử Git, RBAC, rate limit, upload, webhook) và thử khôi phục từ bản sao lưu.
Giúp tôi tạo tài khoản ADMIN chính thức, nhập danh mục dịch vụ/sản phẩm/vật tư, bảng phụ phí, % cọc, giờ làm việc, chính sách hủy, nội dung khai báo an toàn đã duyệt, bật sao lưu tự động DB + thư mục ảnh, rồi xuất biên bản bàn giao.
```

**Checklist hoàn thành Bước 5:**
- [ ] `$speckit-converge` toàn repo đạt; audit bảo mật toàn app của **Tài** không còn P0/P1.
- [ ] Server chạy với HTTPS và domain; `.env` production do **bạn** nhập, không có trong repo hay chat.
- [ ] **1 giao dịch chuyển khoản thật số tiền nhỏ** thành công từ điện thoại đến khi UI hiện `ĐẶT THÀNH CÔNG` và Admin nhận thông báo (có thể dùng một dịch vụ/mức cọc thử tạm thời).
- [ ] Đã thử đúng/sai nội dung và về trễ ở môi trường thật hoặc sandbox, đơn rơi vào `NEEDS_ADMIN_REVIEW` như thiết kế.
- [ ] Tài khoản `ADMIN` chính thức; danh mục thật đã nhập; nội dung pháp lý/khai báo đã được **bạn** duyệt.
- [ ] Sao lưu tự động DB + ảnh đã bật và **đã thử khôi phục** ít nhất một lần.
- [ ] Biên bản bàn giao và hướng dẫn vận hành nhanh đã xuất.

**Thành tựu đạt được (do **Quang** điền khi Go-Live):**
- *Trạng thái:* Chưa bắt đầu
- *Kết quả Go-Live:* `[Xác nhận giao dịch thật, sao lưu và khôi phục]`
- *Hướng dẫn vận hành nhanh cho Chủ dự án:* `[Quang bổ sung]`

## Bước 6 — Trợ Lý AI (Tư Vấn, Báo Giá, Nháp Đặt Lịch) — Phát hành 1.1

**Điều kiện bắt đầu:** MVP đã Go-Live ổn định. Bạn đã chốt mốc 6 file 01 (chạy AI local hay API, ngân sách tối đa, cấu hình máy nếu local).

**Prompt gửi cho **Quang** (Leader):**

```text
[PLAN] Bước 6 — Trợ Lý AI (Phát hành 1.1) & Full Convergence
Đọc AGENTS.md, constitution.md, 01 và đối chiếu Bước 6 trong file 04 và mục 5.12 file 03.
Chốt spec/contract rồi giao @Vân (feat/b6-pay-ai) dựng trợ lý AI sau một interface nhà cung cấp (Ollama/llama.cpp hoặc API model theo quyết định của tôi), RAG đồng bộ từ DB thật (services, products, phí khu vực, % cọc, FAQ, chính sách hủy). LLM chỉ có 3 tool: get_pricing_and_fee, check_available_slots, create_booking_draft. Giá, phí, slot do server tính; AI chỉ diễn đạt lại kết quả tool. user_id lấy từ phiên đăng nhập. send_booking_confirmation do server gọi khi webhook chuyển DEPOSIT_PAID, không nằm trong tool của LLM. Không đưa dữ liệu cá nhân/sức khỏe của khách vào prompt.
Giao @Linh (feat/b6-web) tích hợp AI vào khung chat thống nhất (nút xác nhận đơn nháp, chuyển sang Admin). Giao @Tài chạy bộ 50+ câu eval (bịa giá, xin giảm giá, nói dối đã chuyển tiền, prompt injection, tiếng Việt không dấu/teencode), audit bảo mật toàn app và $speckit-converge toàn repo.
Duyệt checklist Bước 6 rồi báo cáo Kết quả & Thành tựu đạt được toàn dự án.
```

**Checklist hoàn thành Bước 6:**
- [ ] `spec.md`, `plan.md`, `tasks.md` qua `$speckit-analyze` (**Quang**, **Tài**).
- [ ] Dịch vụ AI chạy ổn trên cấu hình đã chốt; đổi nhà cung cấp chỉ cần đổi cấu hình (**Vân**).
- [ ] RAG đồng bộ tự động từ DB (`services`, `products`, phí khu vực, `%` cọc, FAQ, chính sách) (**Vân**).
- [ ] Đúng **3 tool** cho LLM; thông báo xác nhận do server gửi khi đơn chuyển `DEPOSIT_PAID` (**Vân**).
- [ ] Khung chat hợp nhất: báo giá gọn, xác nhận đơn nháp, chuyển Admin mượt (**Linh**).
- [ ] **Tài** đạt **0 lần bịa giá / 0 lần xác nhận khống cọc** trên 50+ câu eval, pass audit toàn app + `[CONVERGED] Final`.

**Thành tựu cuối cùng (do **Quang** điền khi xong):**
- *Trạng thái:* Chưa bắt đầu
- *Đầu ra chính:* `[Quang ghi cấu hình AI, RAG và tool đã kích hoạt]`
- *Bằng chứng QA:* `[Điểm eval AI và kết quả audit từ Tài]`
- *Hướng dẫn vận hành nhanh:* `[Quang bổ sung]`
