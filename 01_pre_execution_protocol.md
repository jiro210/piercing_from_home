# 01. QUY TRÌNH & CHECKLIST BẮT BUỘC TRƯỚC KHI THỰC HIỆN (PRE-EXECUTION PROTOCOL) — v2

**Bối cảnh vận hành:** Đội 4 AI (**Quang**, **Linh**, **Vân**, **Tài**) chạy trong **Cindy** (ứng dụng điều phối agent mã nguồn mở) bằng harness **Codex**, đăng nhập bằng gói **ChatGPT Pro**. Cindy có sẵn mô hình *Lead → các Worker song song → Reviewer độc lập*; bộ tài liệu này ánh xạ **Quang**/**Linh**/**Vân**/**Tài** lên mô hình đó (chi tiết ở file 02). Gói **Gemini Plus không được nối vào Cindy** (lý do ở mục 0 file 02).

**Quy ước biệt hiệu (dùng thống nhất trong cả 4 tài liệu):**
- **Quang** — Leader / Principal Architect & SDD Orchestrator (vai *Lead* trong Cindy)
- **Linh** — Senior Frontend & Mobile-First UI/UX Engineer (vai *Worker*)
- **Vân** — Senior Payment & AI Integration Engineer (vai *Worker*)
- **Tài** — Senior QA, Security & Convergence Engineer (vai *Reviewer* độc lập)

**Tên file (giữ đúng chữ thường, mọi tham chiếu trong 4 tài liệu đều dùng đúng tên này):**
`01_pre_execution_protocol.md`, `02_ai_team_roles_and_tools.md`, `03_app_requirements_and_content.md`, `04_step_by_step_build_plan.md`

**Tham chiếu phương pháp:** Spec-Driven Development (`github/spec-kit`). Vì dùng Codex, lệnh spec-kit được gọi dạng `$speckit-<lệnh>` (ví dụ `$speckit-specify`). Nếu sau này đổi agent, chỉ cần đổi cách gọi, quy trình giữ nguyên.

## 1. Nạp tài liệu theo 3 mức (tiết kiệm context và hạn mức)

Không bắt mọi AI đọc cả 4 file ở mọi task, vì tốn context và hạn mức Codex. Dùng 3 mức:

| Mức | Khi nào | Phải đọc |
| :--- | :--- | :--- |
| **1 — Mọi phiên** | Bắt đầu bất kỳ phiên hoặc task nào | `AGENTS.md` ở gốc repo (≤ 80 dòng, do **Quang** viết ở Bước 0, tóm tắt mục 3–8 file này) + `constitution.md` (spec-kit đặt ở `.specify/memory/constitution.md`) |
| **2 — Mở phase / nhận vai** | Đầu mỗi Bước của file 04, hoặc phiên Worker/Reviewer mới | File này + phần vai của mình trong file 02 + mục liên quan trong file 03 + Bước đang mở trong file 04 |
| **3 — Nhận task** | Giữa phase đang chạy | File `[TASK]`/`[HANDOFF]` được giao + `spec.md`, `plan.md`, `docs/contracts/` liên quan |

## 2. Checklist quét nhanh trước khi viết code (Pre-Flight Checklist)

AI **không được viết code** nếu chưa đạt các mục liên quan:

### A. Spec & Phạm vi
- [ ] Task có mã rõ ràng trong `tasks.md` (do `$speckit-tasks` sinh) hoặc file 04?
- [ ] `spec.md` của phase đã qua `$speckit-clarify` và **không còn `NEED CONFIRM`**?
- [ ] Yêu cầu khớp phạm vi file 03 (MVP hay Phát hành 1.1)? Nếu phát sinh thay đổi, **Quang** đã chốt `[DECISION]` chưa?
- [ ] File sắp sửa nằm đúng **vùng sở hữu** của mình (mục 3)?

### B. Phụ thuộc & Hợp đồng
- [ ] `[CONTRACT]` liên quan đã được **Quang** phát (lưu ở `docs/contracts/`)?
- [ ] Thiếu field hoặc cần đổi định dạng của AI khác → gửi `[BLOCKED]`/`[CONTRACT]`, **không tự sửa chéo**.
- [ ] Đã `git pull`/rebase nhánh tích hợp trước khi bắt đầu để tránh ghi đè?

### C. Bảo mật & Dữ liệu nhạy cảm
- [ ] Không hard-code `clientId`, API key, secret webhook, Google OAuth secret, số tài khoản ngân hàng thật hoặc mật khẩu Admin vào code, prompt, file handoff hay chat.
- [ ] Biến nhạy cảm đọc từ `.env`; có placeholder trong `.env.example`; `.gitignore` đã chặn `.env*` (trừ `.env.example`).
- [ ] Dữ liệu test là **dữ liệu giả**; không dùng SĐT/địa chỉ/ảnh khách thật.
- [ ] Mọi endpoint ghi/xóa/xem dữ liệu quản trị kiểm tra role `ADMIN` ở **server**.

### D. Nghiệp vụ đặc thù
- [ ] **Thanh toán:** webhook đã xác thực (HMAC/API key/checksum tùy cổng), chống cộng trùng, và chỉ chuyển `DEPOSIT_PAID` khi đủ **5 điều kiện** ở mục 5.4 file 03?
- [ ] **Tiền & kho:** `estimated_amount` tách khỏi `actual_amount`; mọi số tiền là **số nguyên VND**; trừ kho `consumables` chỉ chạy khi Admin xác nhận ca xỏ?
- [ ] **AI (Phát hành 1.1):** giá/lịch trống lấy từ **server qua tool**, không từ prompt tĩnh; `send_booking_confirmation` do server gọi, **không** nằm trong tool của LLM?

## 3. Phân quyền vùng code (chống sửa chéo)

| Vùng thư mục / tài nguyên | Chủ sở hữu duy nhất | Quy tắc cho AI khác |
| :--- | :--- | :--- |
| `AGENTS.md`, `constitution.md`, `specs/`, `.specify/` (trừ `checklists/`), `docs/contracts/` | **Quang** | Gửi `[CONTRACT]`/`[BLOCKED]` |
| `db/` (schema, **migrations**, seed), `api/core/`, `auth/`, máy chủ real-time (SSE/WebSocket) | **Quang** | **Vân** cần bảng/cột mới → gửi `[CONTRACT]`, **Quang** viết migration. **Vân** chỉ *phát* sự kiện qua interface **Quang** cung cấp |
| `web/` (UI, responsive, trạng thái QR, khung chat phía client) | **Linh** | Không tự chỉnh layout/CSS khi chưa được tag |
| `integrations/payment/`, `services/ai/` (webhook handler, VietQR, trợ lý AI, RAG) | **Vân** | Không tự sửa logic webhook hoặc tool AI |
| `tests/`, `security/`, `.specify/checklists/`, `docs/qa/` | **Tài** | **Tài** không sửa code tính năng, chỉ viết test và mở `[QA-FAIL]` |
| `docs/handoffs/` | Người gửi tạo file | Người nhận chỉ thêm mục "Phản hồi" cuối file |

## 4. Thứ tự ưu tiên khi có mâu thuẫn

1. **Yêu cầu trực tiếp mới nhất của Chủ dự án**
2. `constitution.md`
3. `spec.md` đã qua `$speckit-clarify` và được duyệt
4. `plan.md` & `docs/contracts/` đã chốt
5. `tasks.md` & file 04
6. Code thực tế đang chạy

## 5. Giao tiếp bằng **file**, không dựa vào group chat

Phiên agent có thể bị ngắt hoặc mất context, nên mọi bàn giao quan trọng phải nằm trong repo. Tag chuẩn là **tiêu đề** của file handoff, mô tả PR, hoặc dòng đầu tin nhắn trong Cindy:

| Tag | Người dùng | Nội dung bắt buộc |
| :--- | :--- | :--- |
| `[PLAN]` | **Quang** | Mở phase: mục tiêu, file spec, phân công `@Linh`, `@Vân`, `@Tài` |
| `[CONTRACT]` | **Quang**, **Vân** | Endpoint, method, JSON vào/ra, mã lỗi, trạng thái tác động. Lưu ở `docs/contracts/<tên>.md` |
| `[TASK]` | **Quang** | Mã task, `@QuangI nhận việc`, file liên quan, Acceptance Criteria, nhánh/worktree |
| `[HANDOFF]` | Tất cả | File đã tạo/sửa, lệnh chạy test, lưu ý tích hợp, người tiếp nhận |
| `[BLOCKED]` | Tất cả | Lý do kẹt, cần ai quyết (`@Quang` hoặc Chủ dự án) |
| `[DECISION]` | **Quang** | Phương án chốt, lý do ngắn, file spec cần cập nhật |
| `[QA-PASS]` / `[QA-FAIL]` | **Tài** | Kết quả test, mức P0/P1/P2, bước tái hiện, người sửa |
| `[CONVERGED]` | **Quang**, **Tài** | `$speckit-converge` đạt + tóm tắt thành tựu |

**Mẫu file handoff** — lưu `docs/handoffs/<NNN>-<từ>-to-<đến>.md`:

```text
[HANDOFF] <mã task> | từ @<Quang|Linh|Vân|Tài> → @<Quang|Linh|Vân|Tài> | nhánh: <tên nhánh>
Pre-flight: [x] Spec rõ  [x] Đúng vùng code  [x] Contract đã chốt  [x] An toàn .env/RBAC
Đã làm: <file/API/UI/test cụ thể>
Cách kiểm tra: <lệnh chạy test / route / kịch bản Given-When-Then>
Phụ thuộc còn thiếu: Không / @<AI>
Lưu ý tích hợp: <…>
--- Phản hồi (người nhận điền) ---
```

## 6. Nhánh, worktree và PR

- Nhánh tích hợp: `main` (chỉ **Quang** merge). Mỗi Worker làm trên **nhánh riêng, trong Git worktree riêng** (Cindy cho phép gán worktree cho từng Worker local): `feat/<bước>-web` (**Linh**), `feat/<bước>-pay-ai` (**Vân**), `feat/<bước>-core` (**Quang**).
- Worker xong → mở PR, kèm file handoff. **Tài** review/kiểm thử PR trên phiên **mới** (không dùng lại context của người viết code). **Quang** chỉ merge sau `[QA-PASS]`.
- Commit nhỏ, thông điệp rõ. Không có secret trong `git diff`.

## 7. Kỷ luật hạn mức và phiên làm việc

Cả 4 vai dùng chung **một** hạn mức Codex của gói ChatGPT Pro, nên:

- Chạy **tối đa 2 Worker song song** (**Linh** và **Vân**). **Quang** và **Tài** chạy tuần tự, không chạy cùng lúc với nhau.
- Mỗi task nên đủ nhỏ để làm trong một phiên. Task lớn → **Quang** tách nhỏ ở `$speckit-tasks`.
- Vòng `$speckit-implement` → `$speckit-converge` **tối đa 3 vòng** mỗi Bước. Quá 3 vòng mà chưa đạt → dừng, gửi `[BLOCKED]` cho Chủ dự án.
- Sắp chạm hạn mức hoặc phiên bị ngắt: dừng ở ranh giới task, ghi trạng thái vào file handoff (đã làm gì, còn gì, lệnh tiếp tục), rồi mới dừng.
- Theo dõi mức dùng sau mỗi Bước; nếu hao quá nhanh, giảm mức suy luận cho **Linh**/**Vân**, giữ mức cao cho **Quang** và **Tài**.

## 8. Bảo mật khi làm việc với agent

- Agent chạy trên máy của bạn và gửi nội dung tới nhà cung cấp model. **Không đặt secret production trên máy chạy Cindy.** Ở Bước 5 (Go-Live), **bạn tự nhập** `.env` production trực tiếp trên server; agent chỉ đưa checklist, không nhận secret.
- Không dán khóa API, STK thật, mật khẩu, dữ liệu khách thật vào prompt, handoff hay chat.
- Không đăng nhập tài khoản Google/Gemini cá nhân vào Cindy hay bất kỳ công cụ bên thứ ba nào (xem mục 7 file 02).
- Cài thêm skill/plugin/MCP chỉ khi **Quang** đã xem nguồn và Chủ dự án đồng ý.

## 9. Các điểm bắt buộc dừng chờ Chủ dự án (Human-in-the-loop)

Đội ****Quang**–**Tài**** không tự đoán mà gửi `[BLOCKED]` tại 6 mốc:

1. Chốt **tech stack**, **nơi chạy** (VPS/PaaS), **domain + HTTPS công khai** (webhook cần URL công khai).
2. Chốt **cổng webhook ngân hàng** (SePay hay payOS) và việc liên kết tài khoản ngân hàng nhận cọc.
3. Chốt **bảng phụ phí km** (theo quận/phường hoặc theo km), **% cọc**, **phút chờ quét QR**, **chính sách hủy/hoàn cọc**, **khung giờ làm việc** + thời gian di chuyển đệm.
4. Duyệt nội dung **khai báo sức khỏe, độ tuổi, đồng ý, chính sách riêng tư** (nội dung pháp lý do Chủ dự án tự xác nhận, AI chỉ soạn bản nháp).
5. Thực hiện **1 giao dịch chuyển khoản thật số tiền nhỏ** trước khi mở cho khách thật.
6. (Phát hành 1.1) Chốt **cách chạy trợ lý AI**: máy/VPS local hay dịch vụ API, kèm ngân sách tối đa.

## 10. Checklist đóng mỗi Bước

- [ ] Build/typecheck/lint sạch trên nhánh tích hợp.
- [ ] Không có key/secret nào trong `git diff` và lịch sử commit của Bước.
- [ ] `[QA-PASS]` từ **Tài** và `[CONVERGED]` từ `$speckit-converge`.
- [ ] **Quang** đã tick `[x]` và ghi **Thành tựu đạt được** vào file 04 trước khi báo Chủ dự án.
- [ ] File handoff của Bước đã được lưu trong `docs/handoffs/`.
