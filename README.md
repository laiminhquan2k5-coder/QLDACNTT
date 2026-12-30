# HousingLoanChecker

Ứng dụng web hỗ trợ tiền thẩm định hồ sơ vay mua nhà.

Bài tập lớn học phần Quản lý dự án công nghệ thông tin, lớp 261IS60A02, Học viện Ngân hàng. Nhóm 15, giảng viên hướng dẫn TS. Đinh Trọng Hiếu.

> Bản mô phỏng phục vụ học tập, kết quả không phải quyết định cấp tín dụng. Không nhập CCCD, giấy tờ hoặc thông tin tài chính thật.

## Chức năng chính

| Vai trò | Việc làm được |
| --- | --- |
| Khách hàng | Tạo hồ sơ theo 6 bước, tải giấy tờ, xem kết quả sơ bộ, bổ sung hồ sơ, tải báo cáo, gửi yêu cầu hỗ trợ |
| Nhân viên thẩm định | Tiếp nhận hồ sơ từ hàng đợi, kiểm tra giấy tờ, đánh giá 5 mục chuyên môn, yêu cầu bổ sung, phát hành báo cáo, trả lời hỗ trợ |
| Quản trị viên | Quản lý tài khoản, phân quyền theo vai trò và từng tài khoản, cấu hình loại hồ sơ, checklist và bộ tiêu chí, tra cứu nhật ký |

Chỉ số tự tính: khoản trả góp hằng tháng (EMI), tỷ lệ nợ trên thu nhập (DTI), tỷ lệ vay trên giá trị tài sản (LTV) và tỷ lệ trả nợ trên thu nhập sau chi phí (DSR).

## Chạy ứng dụng

Yêu cầu [Node.js](https://nodejs.org) 22.13 trở lên.

**Trên Windows:** mở thư mục [BTL_QLDA-main-Mở ứng dụng bằng start.bat](<APP- Mở ứng dụng/BTL_QLDA-main-Mở ứng dụng bằng start.bat>) rồi nhấp đúp vào `start.bat`.

**Dùng dòng lệnh:**

```sh
cd "APP- Mở ứng dụng/BTL_QLDA-main-Mở ứng dụng bằng start.bat"
npm ci
npm start
```

Địa chỉ: <http://127.0.0.1:3000>

| Vai trò | Tài khoản |
| --- | --- |
| Khách hàng | `customer01` đến `customer06` |
| Nhân viên thẩm định | `appraisal01` đến `appraisal03` |
| Quản trị viên | `admin01` |

Mật khẩu: `HousingDemo!2026`

Biến môi trường, sao lưu, kiểm thử và giới hạn: [README của ứng dụng](<APP- Mở ứng dụng/BTL_QLDA-main-Mở ứng dụng bằng start.bat/README.md>).

## Kiến trúc

![Sơ đồ kiến trúc HousingLoanChecker](<APP- Mở ứng dụng/kien_truc_app.png>)

## Thành viên

Lại Minh Quân, Phùng Gia Bảo, Ngô Quang Mạnh, Phạm Hà Thu và Đỗ Phương Dung.
