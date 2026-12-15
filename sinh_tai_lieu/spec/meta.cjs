// Phần mở đầu và yêu cầu phi chức năng. Yêu cầu phi chức năng giữ các ngưỡng của QLDA Bảng 7.
module.exports = {
  system: 'HousingLoanChecker',
  date: 'Hà Nội, Tháng 12 Năm 2026',
  members: [
    { id: '26A4042135', name: 'Lại Minh Quân' },
    { id: '26A4041215', name: 'Phùng Gia Bảo' },
    { id: '26A4041645', name: 'Ngô Quang Mạnh' },
    { id: '26A4042144', name: 'Phạm Hà Thu' },
    { id: '26A4010625', name: 'Đỗ Phương Dung' },
  ],
  srs: {
    coverTitle: 'TÀI LIỆU: ĐẶC TẢ NGHIỆP VỤ PHẦN MỀM (SRS)',
    memberWork: [
      'Làm nội dung mục 2.1.1, 2.1.2, 2.3.1, 2.3.2',
      'Làm nội dung mục 2.2.6, 2.3.5, 2.4.4 về hỗ trợ khách hàng, mục 2.5',
      'Làm nội dung mục 2.4.1 đến 2.4.3, mục 2.4.5',
      'Làm nội dung mục 2.2.1 đến 2.2.5, làm word',
      'Làm nội dung Chương 1, mục 2.1.3, 2.3.3, 2.3.4, chương 3',
    ],
    intro: [
      {
        title: 'Mục đích tài liệu',
        paras: [
          'Tài liệu đặc tả yêu cầu phần mềm (Software Requirements Specification, SRS) mô tả các yêu cầu chức năng và phi chức năng của hệ thống HousingLoanChecker, cổng tiền thẩm định hồ sơ vay mua nhà trực tuyến. Tài liệu được xây dựng nhằm thống nhất cách hiểu về hệ thống giữa các bên liên quan, gồm nhóm phân tích nghiệp vụ, nhóm thiết kế và nhóm phát triển phần mềm.',
          'Về yêu cầu chức năng, tài liệu đặc tả bốn nhóm là xác thực người dùng, chức năng khách hàng, chức năng nhân viên thẩm định và chức năng quản trị, trong đó mỗi chức năng gồm quy tắc nghiệp vụ, đặc tả ca sử dụng, màn hình minh họa và mô tả màn hình. Về yêu cầu phi chức năng, tài liệu nêu các yêu cầu về hiệu năng, bảo mật, tính sẵn sàng, sao lưu dữ liệu, khả năng tương thích, khả năng sử dụng và khả năng bảo trì.',
          'Thông qua tài liệu này, đội ngũ phát triển hiểu rõ phạm vi và hành vi mong muốn của hệ thống, nhờ đó quá trình thiết kế và xây dựng diễn ra chính xác và đồng bộ, còn nhóm kiểm thử có căn cứ để thiết kế kịch bản kiểm thử và nghiệm thu.',
        ],
      },
    ],
    messagesTitle: 'Thông báo hệ thống',
    nfrTitle: 'Yêu cầu phi chức năng',
    nfr: [
      ['Yêu cầu hiệu năng', [
        'Thời gian tải trang chính không vượt quá 3 giây trong điều kiện tải bình thường.',
        'Thời gian tính các chỉ số LTV, DTI, DSR và EMI từ dữ liệu khách hàng đã nhập không vượt quá 2 giây.',
        'Hệ thống phục vụ ít nhất 200 người dùng truy cập và nộp hồ sơ đồng thời mà không phát sinh lỗi.',
      ]],
      ['Yêu cầu bảo mật', [
        'Dữ liệu cá nhân, tài chính và giấy tờ tùy thân của khách hàng được mã hóa bằng giao thức HTTPS khi truyền tải.',
        'Hệ thống phân quyền truy cập theo vai trò và theo từng tài khoản. Máy chủ kiểm tra quyền ở mọi yêu cầu, không chỉ ẩn nút trên giao diện.',
        'Mật khẩu được băm bằng thuật toán scrypt có muối, không lưu ở dạng đọc được. Mật khẩu dài từ 12 đến 128 ký tự.',
        'Phiên đăng nhập hết hạn sau 8 giờ. Một địa chỉ đăng nhập sai quá 20 lần trong một phút bị tạm chặn.',
        'Hệ thống chặn yêu cầu ghi đến từ nguồn khác, dùng truy vấn tham số hóa và mã hóa dữ liệu khi hiển thị để ngăn CSRF, SQL Injection và XSS.',
        'Tệp tải lên được kiểm tra cả định dạng thực của nội dung, chỉ nhận PDF, PNG và JPEG tối đa 10 MB.',
        'Các thao tác quan trọng như đăng nhập, đổi trạng thái hồ sơ, lưu đánh giá, phát hành báo cáo, đổi tài khoản, phân quyền và cấu hình được ghi vào nhật ký hệ thống không sửa được.',
      ]],
      ['Yêu cầu tính sẵn sàng và ổn định', [
        'Hệ thống hoạt động 24/7 với độ tin cậy tối thiểu 99,9%, để khách hàng nộp hồ sơ và tra cứu kết quả bất cứ lúc nào.',
        'Mỗi thao tác ghi dữ liệu chạy trong một giao dịch, lỗi giữa chừng không để lại dữ liệu dở dang. Hai người cùng sửa một hồ sơ thì lần lưu sau bị từ chối thay vì ghi đè.',
        'Khi có lỗi, hệ thống hiển thị thông báo dễ hiểu và không làm mất dữ liệu người dùng đã lưu.',
      ]],
      ['Yêu cầu sao lưu và khôi phục dữ liệu', [
        'Dữ liệu hệ thống được sao lưu định kỳ và khôi phục được từ bản sao lưu gần nhất.',
        'Hồ sơ, giấy tờ, bản chụp hồ sơ lúc nộp, kết quả đánh giá và báo cáo được ghi ngay vào cơ sở dữ liệu. Báo cáo đã phát hành lưu kèm mã băm SHA-256 để kiểm tra tính toàn vẹn.',
      ]],
      ['Yêu cầu tương thích và khả năng đáp ứng', [
        'Website tương thích với các trình duyệt phổ biến Chrome, Firefox, Edge và Safari.',
        'Giao diện tự điều chỉnh kích thước và bố cục theo thiết bị, hoạt động tốt trên máy tính, máy tính bảng và điện thoại.',
      ]],
      ['Yêu cầu khả năng sử dụng', [
        'Giao diện thân thiện, dễ hiểu với mọi nhóm khách hàng, kể cả người chưa quen thao tác trực tuyến.',
        'Hồ sơ chia thành 6 bước có đánh số, mỗi trạng thái hồ sơ kèm gợi ý việc cần làm tiếp theo, mọi thao tác quan trọng đều hỏi xác nhận trước khi thực hiện.',
        'Giao diện dùng tiếng Việt, số tiền định dạng theo kiểu Việt Nam và có đơn vị ₫.',
      ]],
      ['Yêu cầu khả năng mở rộng và bảo trì', [
        'Hệ thống dễ tích hợp và mở rộng chức năng trong tương lai như kết nối API với CIC hoặc Core Banking, tích hợp OCR và thanh toán phí thẩm định điện tử.',
        'Loại hồ sơ, checklist giấy tờ, bộ tiêu chí và phân quyền được cấu hình trên giao diện quản trị, không cần sửa mã nguồn.',
        'Mã nguồn chia theo mô đun nghiệp vụ gồm hồ sơ, tính toán tài chính, hỗ trợ và phân quyền, kèm bộ kiểm thử tự động.',
      ]],
    ],
  },
  guide: {
    coverTitle: 'TÀI LIỆU: HƯỚNG DẪN SỬ DỤNG HỆ THỐNG',
    memberWork: [
      'Làm nội dung mục 4.3 đến 4.5',
      'Làm nội dung mục 3.12, 4.8, 4.9, 5.10 về hỗ trợ khách hàng',
      'Làm nội dung mục 5.1 đến 5.9',
      'Làm nội dung mục 3.1 đến 3.11, làm word',
      'Làm nội dung Chương 1, chương 2, mục 4.1, 4.2, 4.6, 4.7',
    ],
    intro: [
      'HousingLoanChecker là cổng tiền thẩm định hồ sơ vay mua nhà trực tuyến. Khách hàng lập hồ sơ, tải giấy tờ và biết ngay hồ sơ có đạt các tiêu chí tài chính sơ bộ hay không. Nhân viên thẩm định tiếp nhận hồ sơ đạt sơ bộ, đối chiếu giấy tờ và phát hành báo cáo tiền thẩm định. Quản trị viên quản lý tài khoản, phân quyền và các tham số nghiệp vụ.',
      'Tài liệu hướng dẫn từng thao tác theo vai trò người dùng. Mỗi mục gồm phần giới thiệu ngắn, các bước thao tác và hình minh họa. Chữ trong dấu ngoặc kép là tên nút hoặc tên mục hiển thị trên màn hình. Kết quả tiền thẩm định là kết quả mô phỏng, không phải quyết định cấp tín dụng hay cam kết giải ngân.',
    ],
    access: [
      'Trên máy Windows đã cài Node.js 22.13 trở lên, nhấp đúp tệp start.bat trong thư mục ứng dụng. Lần chạy đầu, tệp tự cài thư viện, sau đó bật máy chủ và mở trình duyệt.',
      'Nếu trình duyệt chưa tự mở, truy cập địa chỉ http://127.0.0.1:3000 bằng Chrome, Edge, Firefox hoặc Safari.',
      'Đăng nhập bằng tên đăng nhập và mật khẩu được cấp. Hệ thống tự mở không gian làm việc theo vai trò của tài khoản.',
      'Khi dùng xong, đóng cửa sổ dòng lệnh của start.bat để tắt ứng dụng.',
    ],
  },
  test: {
    coverTitle: 'TÀI LIỆU: KỊCH BẢN KIỂM THỬ CHỨC NĂNG',
    version: 'PHIÊN BẢN TÀI LIỆU: 1.0',
    testers: { common: 'Lại Minh Quân', customer: 'Lại Minh Quân', appraiser: 'Lại Minh Quân', admin: 'Phùng Gia Bảo', support: 'Phùng Gia Bảo' },
    // Đỗ Phương Dung kiểm thử các chức năng đơn giản, chủ yếu là xem và tra cứu.
    testerByFunction: Object.fromEntries([
      'Đăng xuất', 'Theo dõi trạng thái hồ sơ', 'Xem kết quả tiền thẩm định và tải báo cáo',
      'Tra cứu nhật ký hệ thống', 'Quản lý loại hồ sơ', 'Xem tổng quan và thống kê',
    ].map(title => [title, 'Đỗ Phương Dung'])),
  },
};
