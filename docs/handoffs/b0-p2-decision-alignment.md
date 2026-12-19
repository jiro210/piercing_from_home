# [HANDOFF] B0 P2 | Quang → Tài | nhánh chore/b0-foundation

Baseline `479e10ee6558c94ec903a103cc1f2ba6bc4d2f66`. Review SHA mới Quang cung cấp trong checkout tách biệt theo [handoff nền tảng](b0-foundation-review.md).

## Sửa P2 và cách đối chiếu

- Chỉ sửa mục 7 trong `03_app_requirements_and_content.md`. Tám dòng 7.1–7.8 khớp nguyên văn phần quyết định trong `docs/decisions.md`, theo việc Quang duyệt được ghi ở checklist Bước 0 của file 04.
- Đã kiểm mục 1–6 của file 03 giữ nguyên từng byte. Git giữ bản kickoff gốc. Các dòng 7.9–7.11 giữ `NEED CONFIRM` cho nội dung công khai, danh mục thật và nơi chạy/ngân sách AI. Danh mục demo giả và phạm vi AI ở Bước 6 đã được duyệt. Cấu hình vận hành thật, ngân hàng và giao dịch nghiệm thu theo mốc tương ứng.
- Đối chiếu `git diff 479e10e HEAD -- 03_app_requirements_and_content.md` và `git diff --check 479e10e HEAD`. Phạm vi diff dự kiến chỉ gồm mục 7 và handoff này.

## Kiểm lại Spec Kit

Lặp lại phép thử trên clone tách biệt của fixture Python đã mô tả trong [bằng chứng fixture](../b0-speckit-fixture.md), dùng scaffold Spec Kit 1.5.1. Phiên Codex CLI mới chạy `-a never exec --ephemeral --sandbox workspace-write --json`. Lần đọc `SKILL.md` đầu tiên cho `$speckit-checklist` báo `CreateProcess: Rejected("approval request failed")` từ exec_command. Không chạy tới checklist, analyze hay converge trong phiên trực tiếp. Exit 0 là phiên Codex trả báo cáo, không phải exit của lệnh workflow. Git fixture sạch sau lần thử.

Chạy riêng từ shell cha trong đúng clone fixture, cả lệnh prerequisite cho checklist và lệnh dùng chung cho analyze/converge đều exit 0. `python fixture/test_greet.py` exit 0 và in `Synthetic greeting assertions passed`. Kết quả shell cha bổ sung bằng chứng cục bộ cho fixture. Cổng chạy trực tiếp trên phiên dự án vẫn mở.

## Route và worktree kiểm tra chỉ đọc

| Vai | Profile và phiên Cindy quan sát được | Bằng chứng checkout dự án |
| --- | --- | --- |
| Quang | Profile mặc định Codex OpenAI, phiên nhóm và phiên riêng báo Codex. | Git có candidate `chore/b0-foundation`. Bản ghi phiên nhóm/riêng trả thư mục Cindy, chưa xác nhận phiên Quang được gắn candidate này. |
| Linh | Profile override ACP Antigravity/Gemini, phiên nhóm và phiên riêng báo ACP. | Các bản ghi quan sát trả thư mục Cindy. Chưa xác nhận worktree dự án cho Linh. |
| Vân | Profile override Codex OpenAI, phiên nhóm và phiên riêng báo Codex. | Các bản ghi quan sát trả thư mục Cindy. Chưa xác nhận worktree dự án cho Vân. |
| Tài | Profile mặc định Codex OpenAI, phiên nhóm và phiên riêng báo Codex. | Git liệt kê worktree `.cindy-worktrees/warm-noether` ở `356ec22`, nơi có báo cáo review cũ. Chưa xác nhận binding hoặc checkout mới cho lần review P2. |

Profile, model và route được quan sát từ metadata Cindy. Gói thuê bao và quyền thực thi trong từng phiên chưa được xác minh. Cần đối chiếu route Codex của Linh và kiểm tra worktree thực khi mở phiên cho từng vai. Kết luận review độc lập thuộc Tài.
