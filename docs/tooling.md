# Công cụ theo phiên

## Spec Kit và Codex

Dự án dùng GitHub Spec Kit v1.5.1 (`76b80b5f439b7413978c2b28c752a09f92918b3e`), tích hợp `codex`. Skill dự án nằm ở `.agents/skills/speckit-*/SKILL.md`. Trong phiên Codex ở worktree dự án, gọi skill bằng tên như `$speckit-specify`. Mở phiên mới để Codex phát hiện skill được thêm ở worktree.

CLI chạy qua `uvx --from git+https://github.com/github/spec-kit.git@v1.5.1 specify` với cache uv riêng cho task. Scaffold được tạo trong thư mục rỗng bằng `specify init --here --non-interactive --integration codex --integration-options=--skills --script sh`, sau đó chép vào worktree qua kiểm tra trùng đường dẫn. Trên Windows, chạy script `.specify/scripts/bash/` bằng Git Bash. Lựa chọn này không cần đổi PowerShell hệ thống. Không thêm handler sự kiện Codex hoặc extension bên ngoài.

Quang dùng Spec Kit làm nguồn cho đặc tả, kế hoạch, tác vụ và phân công. Các file trong `specs/` chỉ xuất hiện khi mở Bước có đặc tả. Cách giữ lựa chọn còn mở được ghi trong `docs/decisions.md`.

[Hướng dẫn tích hợp Codex ở v1.5.1](https://github.com/github/spec-kit/blob/v1.5.1/docs/integrations/codex.md)

## Superpowers

Bản nguồn cục bộ v7.1.0 ở `C:\Users\akats\Projects\_tools\superpowers`, revision `522986dabe61efd8bee711a6ffe30df679cf6195`. Sau khi Quang duyệt cách dùng, đưa đường dẫn tuyệt đối `<thư mục Superpowers>\skills\<tên>\SKILL.md` vào prompt của đúng phiên trên máy có bản nguồn. Đọc phần phù hợp như tài liệu tham khảo. Nếu phiên ở máy khác, Quang xác nhận bản nguồn cùng revision trên máy đó trước.

- Quang và Tài có thể tham khảo `verification-before-completion` để đối chiếu kết luận với lệnh đã chạy.
- Linh và Vân có thể tham khảo `systematic-debugging` khi cần tìm nguyên nhân lỗi trong vùng sở hữu.
- Tài review độc lập theo Spec Kit và quy trình QA. Bản Superpowers cục bộ không được mount cho buddy, và không cần chạy script của Superpowers để đọc các hướng dẫn trên.
