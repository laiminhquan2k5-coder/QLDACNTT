# HousingLoanChecker

HousingLoanChecker là ứng dụng web hỗ trợ tiền thẩm định hồ sơ vay mua nhà. Khách hàng khai báo và nộp hồ sơ trực tuyến, hệ thống tính các chỉ số tài chính sơ bộ, sau đó nhân viên thẩm định đánh giá và phát hành báo cáo PDF.

Đây là bài tập lớn học phần Quản lý dự án công nghệ thông tin, lớp 261IS60A02, Học viện Ngân hàng, do Nhóm 15 thực hiện với sự hướng dẫn của TS. Đinh Trọng Hiếu.

> Ứng dụng là bản mô phỏng phục vụ học tập và chỉ dùng dữ liệu mẫu. Kết quả không phải quyết định cấp tín dụng. Vui lòng không nhập CCCD, giấy tờ hoặc thông tin tài chính thật.

## Chức năng chính

| Vai trò | Việc làm được |
| --- | --- |
| Khách hàng | Tạo hồ sơ theo 6 bước, tải giấy tờ, xem kết quả sơ bộ, bổ sung hồ sơ, tải báo cáo, gửi yêu cầu hỗ trợ |
| Nhân viên thẩm định | Tiếp nhận hồ sơ từ hàng đợi, kiểm tra giấy tờ, đánh giá 5 mục chuyên môn, yêu cầu bổ sung, phát hành báo cáo, trả lời hỗ trợ |
| Quản trị viên | Quản lý tài khoản, phân quyền theo vai trò và từng tài khoản, cấu hình loại hồ sơ, checklist và bộ tiêu chí, tra cứu nhật ký |

Hệ thống tự tính khoản trả góp hằng tháng (EMI), tỷ lệ nợ trên thu nhập (DTI), tỷ lệ vay trên giá trị tài sản (LTV) và tỷ lệ trả nợ trên thu nhập sau chi phí (DSR). Kết quả được so với bộ tiêu chí do quản trị viên cấu hình, kèm gợi ý số tiền vay và lịch trả nợ dự kiến.

## Chạy ứng dụng

Máy cần có [Node.js](https://nodejs.org) 22.13 trở lên.

**Trên Windows:** mở thư mục [BTL_QLDA-main-Mở ứng dụng bằng start.bat](<APP- Mở ứng dụng/BTL_QLDA-main-Mở ứng dụng bằng start.bat>) rồi nhấp đúp vào `start.bat`. Lần đầu file sẽ tự cài thư viện, sau đó mở trình duyệt.

**Dùng dòng lệnh:**

```sh
cd "APP- Mở ứng dụng/BTL_QLDA-main-Mở ứng dụng bằng start.bat"
npm ci
npm start
```

Sau đó mở <http://127.0.0.1:3000>. Trang đăng nhập có nút điền sẵn tài khoản cho từng vai trò:

| Vai trò | Tài khoản |
| --- | --- |
| Khách hàng | `customer01` đến `customer06` |
| Nhân viên thẩm định | `appraisal01` đến `appraisal03` |
| Quản trị viên | `admin01` |

Mật khẩu chung của các tài khoản mẫu là `HousingDemo!2026`.

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
| --- | --- |
| [APP- Mở ứng dụng](<APP- Mở ứng dụng>) | Mã nguồn ứng dụng và sơ đồ kiến trúc |
| [Tài liệu nộp bài cuối kỳ](<Tài liệu nộp bài cuối kỳ>) | Báo cáo quản lý dự án, SRS, phân tích thiết kế, kiểm thử và hướng dẫn sử dụng |

Biến môi trường, cách sao lưu dữ liệu, cách chạy kiểm thử và các giới hạn được trình bày trong [README của ứng dụng](<APP- Mở ứng dụng/BTL_QLDA-main-Mở ứng dụng bằng start.bat/README.md>).

## Kiến trúc

Giao diện dùng HTML, CSS và JavaScript thuần. Máy chủ chạy Node.js và lưu dữ liệu bằng SQLite, nên không cần cài thêm cơ sở dữ liệu.

![Sơ đồ kiến trúc HousingLoanChecker](<APP- Mở ứng dụng/kien_truc_app.png>)

## Thành viên

Lại Minh Quân, Phùng Gia Bảo, Ngô Quang Mạnh, Phạm Hà Thu và Đỗ Phương Dung.
