# [HANDOFF] B0 Foundation | Quang → Tài | nhánh chore/b0-foundation

**Baseline nền tảng** `c1aef6c62768e3b9acdb1d536e6ebd7ec9a1ca04`. Commit kế tiếp chỉ thêm handoff này. Worktree của tác giả ở `C:\Users\akats\Projects\piercing_from_home-b0-foundation`.

## Checkout sạch cho phiên review độc lập

Mở phiên Codex mới cho Tài. Từ PowerShell trên máy chứa candidate, dùng đường dẫn đích mới, chưa tồn tại. Lệnh chụp SHA đầu nhánh, xác nhận baseline là tổ tiên và tạo worktree detached để review đúng snapshot.

```powershell
$repo = 'C:\Users\akats\Projects\piercing_from_home'
$review = 'C:\Users\akats\Projects\piercing_from_home-b0-review'
$baseline = 'c1aef6c62768e3b9acdb1d536e6ebd7ec9a1ca04'
if (Test-Path -LiteralPath $review) { throw 'Chọn thư mục review mới.' }
$tip = git -C $repo rev-parse --verify 'chore/b0-foundation^{commit}'
if ($LASTEXITCODE -ne 0) { throw 'Thiếu nhánh candidate cục bộ.' }
git -C $repo merge-base --is-ancestor $baseline $tip
if ($LASTEXITCODE -ne 0) { throw 'SHA review không chứa baseline.' }
git -C $repo diff --name-only $baseline $tip
git -C $repo worktree add --detach $review $tip
if ($LASTEXITCODE -ne 0) { throw 'Không tạo được worktree review.' }
git -C $review rev-parse HEAD
git -C $review status --short --branch
```

Đối chiếu HEAD với SHA Quang chuyển và xác nhận diff từ baseline chỉ có handoff. Nếu Git chưa có object candidate trên máy review, phối hợp với Quang để lấy candidate cục bộ trước khi kiểm tra.

## Tooling và kiểm tra đã chạy

Spec Kit `v1.5.1`, revision `76b80b5f439b7413978c2b28c752a09f92918b3e`. Scaffold chính thức được tạo trong thư mục rỗng bằng `specify init --here --non-interactive --integration codex --integration-options=--skills --script sh`, kiểm tra trùng đường dẫn rồi chép vào worktree. Candidate đã có scaffold, nên từ worktree review thực hiện kiểm tra tại chỗ.

```powershell
Set-Location -LiteralPath $review
$env:UV_CACHE_DIR = Join-Path ([IO.Path]::GetTempPath()) 'piercing-b0-review-uv'
$source = 'git+https://github.com/github/spec-kit.git@76b80b5f439b7413978c2b28c752a09f92918b3e'
uvx --from $source specify version
uvx --from $source specify integration list
$bash = 'C:\Program Files\Git\bin\bash.exe'
& $bash .specify/scripts/bash/check-prerequisites.sh --help
& $bash .specify/scripts/bash/resolve-template.sh constitution-template --json
git check-ignore -- .env .env.local .env.production.local web/.env.local
git check-ignore -- .env.example  # Kỳ vọng không có output, exit 1
```

Ở baseline, CLI báo Codex installed/default. Codex App Server `skills/list` nhận đủ 9 skill dự án. Có thể đối chiếu bằng `/skills` trong phiên Codex mới ở worktree review. Git Bash kiểm cú pháp đủ 6 script, chạy được lệnh help và trả `TEMPLATE_CONTENT` khi resolve constitution. Cả bốn tài liệu kickoff khớp byte nguồn và `.env.example` chỉ chứa giá trị trống. Kiểm tra `git check-ignore` cho kết quả như trên. Quét mẫu khóa riêng, token và URL chứa thông tin đăng nhập cho 0 kết quả trên 55 file của baseline. Quét lại cả handoff khi review. Hai dấu xuống dòng Markdown trong file 02 là định dạng gốc được giữ lại.

## Điều kiện thử workflow

- `$speckit-checklist` cần đặc tả tính năng hợp lệ. Chạy trong phiên Codex trỏ vào nhánh và thư mục spec của tính năng để sinh checklist trong vùng fixture hoặc feature.
- `$speckit-analyze` cần `spec.md`, `plan.md` và `tasks.md`. Chạy sau khi đủ ba file để nhận báo cáo nhất quán.
- `$speckit-converge` cần các tài liệu trên và bằng chứng từ triển khai đã đối chiếu với chúng. Lệnh có thể bổ sung việc còn thiếu vào `tasks.md`. Tách phiên hoặc worktree khi cần kiểm thử hành vi ghi.
- Baseline B0 chưa có spec tính năng, plan, tasks hay triển khai. Ba workflow trên chưa được thực thi. Nếu cần smoke test sâu hơn, dùng repo Git tạm độc lập chứa scaffold cùng revision, nhánh feature phù hợp, spec/plan/tasks giả và triển khai tối thiểu tương ứng. Dùng dữ liệu giả, giữ mọi đầu ra trong fixture và báo kết quả đó như kiểm tra tooling.

## Tiêu chí review và phụ thuộc

- Xác minh đúng SHA và worktree sạch. So sánh nền tảng với `main` để kiểm tra README gốc, đủ 01–04 và phạm vi chỉ gồm foundation.
- Đối chiếu đủ bảy nguyên tắc constitution với 04, `AGENTS.md` tối đa 80 dòng, đúng vùng sở hữu cùng quy trình PR/QA. Constitution vẫn chờ Jiro duyệt.
- Xác minh tích hợp Codex và từng skill, các smoke test nêu trên, chính sách `.env` và việc giữ dữ liệu nhạy cảm ngoài candidate. Kiểm tra lại khả năng đọc skill trong phiên review.
- Kiểm đủ tám lựa chọn đầu của 03 §7 và các mốc sau vẫn là `NEED CONFIRM` trong `docs/decisions.md`. Chưa có đặc tả tính năng để áp các quyết định vào. Kiểm tra gói Codex trong Cindy và workflow end-to-end vẫn còn mở.
- Đọc `docs/tooling.md` để xác nhận Superpowers chỉ được tham chiếu theo phiên và Spec Kit là nguồn đặc tả/phân công. Gửi kết quả review và bằng chứng cho Quang. Chỉ Tài kết luận QA.

## Phản hồi của Tài
