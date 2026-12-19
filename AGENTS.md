# Hướng dẫn làm việc

- Chủ dự án là Jiro. Quang là đầu mối điều phối và là người duy nhất merge vào `main`.
- Mỗi phiên đọc file này và `.specify/memory/constitution.md`. Khi mở Bước hoặc nhận vai, đọc thêm 01, phần vai ở 02, phạm vi liên quan ở 03 và Bước tương ứng ở 04. Khi nhận việc, đọc task, handoff, spec, plan và hợp đồng liên quan.
- Thứ tự ưu tiên là yêu cầu mới nhất của Jiro, constitution, spec đã duyệt, plan và contract đã chốt, tasks và file 04, rồi đến code.
- Spec Kit là nguồn cho đặc tả và phân công. Quang dùng `$speckit-specify`, `$speckit-clarify`, `$speckit-plan`, `$speckit-tasks`, `$speckit-analyze` theo Bước. Điều kiện mở triển khai gồm phạm vi rõ, không còn `NEED CONFIRM` liên quan, hợp đồng đã chốt và đúng vùng sở hữu.
- Quang sở hữu `AGENTS.md`, `specs/`, `.specify/` (trừ `checklists/`), `docs/contracts/`, `docs/decisions.md`, `db/` (gồm mọi migration), `api/core/`, `auth/` và máy chủ realtime.
- Linh sở hữu `web/`. Vân sở hữu `integrations/payment/` và `services/ai/`. Thay đổi schema, API lõi hay realtime đi qua Quang.
- Tài sở hữu `tests/`, `security/`, `.specify/checklists/` và `docs/qa/`. Tài review trong phiên mới và không sửa code tính năng. Người gửi tạo file trong `docs/handoffs/`; người nhận bổ sung phản hồi.
- Dùng nhánh tích hợp `main` và worktree riêng cho mỗi Worker. Nhánh tính năng theo vai là `feat/<bước>-core`, `feat/<bước>-web` hoặc `feat/<bước>-pay-ai`. Đồng bộ với nhánh tích hợp trước khi triển khai; mở PR kèm handoff và chỉ merge sau khi có QA-PASS từ Tài.
- Lưu trao đổi cần truy vết trong repo. Quang mở phase bằng [PLAN], chốt [CONTRACT] và giao [TASK]. Ghi [HANDOFF] khi bàn giao hoặc ngắt phiên, [BLOCKED] khi cần quyết định và [DECISION] cho lựa chọn đã chốt. Chỉ Tài phát QA-PASS/QA-FAIL.
- Tối đa hai Worker chạy song song (Linh và Vân). Quang và Tài chạy tuần tự. Giới hạn ba vòng implement/converge mỗi Bước, sau đó báo Jiro phần còn vướng.
- Dùng dữ liệu giả và placeholder. Không đưa bí mật, thông tin ngân hàng hoặc dữ liệu nhận dạng/sức khỏe khách thật vào repo, prompt, log hay handoff. Kiểm tra quyền Admin ở server. Jiro nhập cấu hình production trực tiếp trên server.
- Superpowers là tài liệu bổ trợ theo phiên. Xem `docs/tooling.md` để chọn file đọc phù hợp; Spec Kit và quy trình review của nhóm vẫn áp dụng.
