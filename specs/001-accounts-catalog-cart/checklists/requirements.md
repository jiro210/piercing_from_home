# Checklist chất lượng đặc tả Bước 1

**Ngày** 2026-12-20 · [Đặc tả nháp](../spec.md)

## Chất lượng nội dung

- [x] Mô tả hành vi và ràng buộc dự án, để thiết kế triển khai cho kế hoạch.
- [x] Tập trung giá trị người dùng và nhu cầu nghiệp vụ.
- [x] Có thể đọc và rà cùng chủ dự án.
- [x] Đủ các mục bắt buộc của mẫu đặc tả.

## Độ đầy đủ yêu cầu

- [x] Mọi quyết định ảnh hưởng hành vi đã được xác nhận.
- [x] Mọi yêu cầu đã có kỳ vọng kiểm thử dứt khoát.
- [x] Tiêu chí thành công đo được.
- [x] Tiêu chí dựa trên kết quả quan sát được.
- [x] Mọi kịch bản nghiệm thu đã có kết quả cuối cùng.
- [x] Có ngoại lệ tài khoản, phân quyền, danh mục và giỏ.
- [x] Có ranh giới B2, B3 và các phát hành sau.
- [x] Có giả định và điều kiện demo/vận hành.

## Sẵn sàng

- [x] Mọi yêu cầu có tiêu chí nghiệm thu đã chốt.
- [x] Kịch bản bao phủ các luồng chính.
- [x] Các luồng chính được gắn với kết quả demo đo được.
- [x] Không chốt schema, endpoint hay thiết kế triển khai trong bản nháp.

Sau quyết định B1-Q1, bốn mục về hành vi và kỳ vọng kiểm thử đã đạt ở cấp văn bản. Hướng Google OIDC tại server đã được chọn. Khả năng khóa đường ghi trực tiếp và bảo đảm quyền sở hữu email nhất quán còn chờ kiểm chứng trên preview. B1-O1 và B1-O2 là điều kiện vận hành theo mốc. Checklist này chỉ đánh giá đặc tả. Demo chức năng, OAuth callback thật và QA còn chờ kiểm chứng.
