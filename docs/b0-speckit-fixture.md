# Bằng chứng fixture Spec Kit · Bước 0

Kiểm tra ngày 2026-12-19. Dùng scaffold Spec Kit `v1.5.1` tại `76b80b5f439b7413978c2b28c752a09f92918b3e` từ candidate `356ec226d833b6c7c3b5e6a020f2158959a1237f`. Fixture nằm trong repo Git tạm tách biệt ở nhánh `001-synthetic-greeting`. Candidate vẫn chưa có đặc tả tính năng.

## Đầu vào tổng hợp và cách chạy lại

- Lấy `.agents/` và `.specify/` từ baseline vào repo tạm. Tạo constitution cho fixture với phạm vi Python cục bộ, dữ liệu giả và không dùng mạng hay dependency ngoài.
- Đặt `spec.md`, `plan.md`, `tasks.md` tại `specs/001-synthetic-greeting/`. Đặt `SPECIFY_FEATURE_DIRECTORY=specs/001-synthetic-greeting` hoặc khai báo `feature_directory` tương ứng trong `.specify/feature.json`. Lần chạy chỉ đặt tên nhánh trả `Feature directory not found`. Lần chạy có đường dẫn feature qua được prerequisite.
- Spec có FR-001 (stdout chính xác `OK\n`), FR-002 (stderr rỗng, exit 0) và SC-001 (test cục bộ xác minh cả ba). Plan dùng Python chuẩn, một script và một test. T001 triển khai FR-001/002, T002 kiểm SC-001. `fixture/greet.py` chỉ gọi `print("OK")`. Test chạy script bằng `subprocess.run` và so sánh stdout, stderr, exit code.

```powershell
$env:SPECIFY_FEATURE_DIRECTORY = 'specs/001-synthetic-greeting'
$bash = 'C:\Program Files\Git\bin\bash.exe'
& $bash .specify/scripts/bash/check-prerequisites.sh --json --require-spec --template checklist-template
& $bash .specify/scripts/bash/check-prerequisites.sh --json --require-spec --require-tasks --include-tasks
python fixture/test_greet.py
```

## Bằng chứng quan sát được

| Kiểm tra | Kết quả |
| --- | --- |
| Prerequisite checklist | Exit 0, trả `FEATURE_DIR`, `AVAILABLE_DOCS`, `TEMPLATE_CONTENT`. |
| Prerequisite analyze và converge | Exit 0, trả `FEATURE_DIR` và `AVAILABLE_DOCS`. |
| Test fixture | Exit 0, in `Synthetic greeting assertions passed`. |
| Codex CLI gọi trực tiếp ba skill | Phiên đọc được định nghĩa skill. Lệnh shell của phiên bị chặn với lỗi `CreateProcess: Rejected("approval request failed")`. Không sinh checklist hay chạy test từ phiên trực tiếp. |
| Đường thay thế qua shell cha | Codex `exec` ở chế độ chỉ đọc nhận nội dung ba skill chính thức, file fixture và kết quả lệnh từ shell cha. Phiên trả JSON hợp lệ, exit 0. Shell cha lưu checklist trong fixture. |
| Kết quả checklist | 8 câu kiểm chất lượng yêu cầu chưa tick, gồm CHK003 về chữ hoa và một newline, CHK004 về stderr và exit, CHK005 về tính nhất quán giữa acceptance scenario, FR và SC. |
| Kết quả analyze | Codex đối chiếu FR-001/FR-002 → T001, SC-001 → T002, không báo phát hiện cần xử lý trên fixture. |
| Kết quả converge | Dựa vào test exit 0, Codex đánh giá fixture đáp ứng hai FR và một SC, đề xuất 0 task bổ sung. `tasks.md` giữ nguyên theo Git. |

Kết quả trên xác minh đường chạy prerequisite, test và xử lý bằng chứng trên đầu vào tổng hợp. Còn thiếu lần gọi trực tiếp end-to-end trong phiên Cindy/Codex có quyền shell và lần chạy trên đặc tả/triển khai thật của dự án. Không dùng kết quả fixture làm kết luận QA hoặc cổng đóng Bước 0.

## Đối chiếu QA độc lập

Báo cáo của Tài cho `356ec22` ghi nhận checkout độc lập sạch, Codex thấy đủ 9 skill, Git Bash chạy các smoke test, kiểm `.env` và quét mẫu bí mật đạt trong phạm vi được kiểm. Tài cũng thử prerequisite trên fixture riêng, xác nhận cần thêm lần gọi workflow end-to-end và chưa đóng Bước 0. Candidate mới cần được Tài kiểm lại.
