// Chức năng dùng chung cho mọi vai trò. Nội dung lấy từ public/app.js và server.mjs của app.
const F = (name, req, kind, act, def, max, desc) => ({ name, req, kind, act, def, max, desc });

module.exports = {
  key: 'common',
  title: 'Xác thực người dùng',
  overview: 'Nhóm chức năng này áp dụng cho cả ba vai trò Khách hàng, Nhân viên thẩm định và Quản trị viên. Người dùng đăng nhập bằng tài khoản được cấp và đăng xuất khi kết thúc phiên làm việc.',
  diagram: { file: 'uc_srs_dung_chung', actor: 'Người dùng', title: 'Xác thực người dùng' },
  funcs: [
    {
      key: 'login', title: 'Đăng nhập', req: 'R02, R03',
      actor: 'Khách hàng, Nhân viên thẩm định, Quản trị viên',
      desc: 'Người dùng đăng nhập vào HousingLoanChecker bằng tài khoản được cấp để sử dụng các chức năng theo vai trò.',
      trigger: 'Người dùng truy cập địa chỉ của hệ thống khi chưa đăng nhập',
      pre: 'Người dùng có tài khoản đang hoạt động',
      post: 'Phiên đăng nhập được tạo, hệ thống hiển thị trang Tổng quan đúng vai trò',
      rules: [
        'Hệ thống không có chức năng đăng ký. Khách hàng dùng tài khoản ngân hàng hiện hữu, tài khoản nhân viên do Quản trị viên cấp.',
        'Tên đăng nhập gồm 3 đến 40 ký tự chữ thường, số, dấu chấm, gạch dưới hoặc gạch nối, không phân biệt hoa thường.',
        'Mật khẩu được lưu dưới dạng băm scrypt, không lưu mật khẩu gốc.',
        'Tài khoản bị khóa không đăng nhập được và nhận cùng thông báo như khi sai mật khẩu.',
        'Mỗi địa chỉ IP được thử sai tối đa 20 lần trong một phút.',
        'Phiên đăng nhập có hiệu lực 8 giờ. Hết hạn thì người dùng phải đăng nhập lại.',
        'Mọi lần đăng nhập thành công và thất bại đều được ghi vào nhật ký hệ thống.',
      ],
      main: [
        ['Người dùng', 'Truy cập địa chỉ của hệ thống'],
        ['Hệ thống', 'Hiển thị màn hình Đăng nhập'],
        ['Người dùng', 'Nhập tên đăng nhập, mật khẩu và click button Đăng nhập'],
        ['Hệ thống', 'Kiểm tra giới hạn thử sai, xác thực tài khoản, tạo phiên làm việc và hiển thị trang Tổng quan theo vai trò'],
      ],
      alt: [['3a', 'Người dùng', 'Click button Hiện để xem mật khẩu vừa nhập, click Ẩn để che lại']],
      fail: [
        ['3b', 'Tên đăng nhập hoặc mật khẩu sai, hoặc tài khoản đã bị khóa', 'Tên đăng nhập hoặc mật khẩu không đúng.'],
        ['3c', 'Thử sai quá 20 lần trong một phút từ cùng địa chỉ', 'Thử đăng nhập quá nhiều. Hãy thử lại sau một phút.'],
        ['4a', 'Phiên đăng nhập hết hạn khi đang thao tác', 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.'],
      ],
      shots: [['login', 'Màn hình đăng nhập']],
      fields: [
        F('Tên đăng nhập', 'Có', 'Textbox', 'Typing', 'Nhập tên đăng nhập', '40', 'Tên tài khoản được cấp. Hệ thống bỏ khoảng trắng đầu cuối và chuyển về chữ thường'),
        F('Mật khẩu', 'Có', 'Password', 'Typing', 'Nhập mật khẩu', '128', 'Ký tự được che. Bỏ trống thì trình duyệt yêu cầu nhập trước khi gửi'),
        F('Hiện / Ẩn', 'Không', 'Button', 'Click', 'Hiện', 'N/A', 'Bật hoặc tắt hiển thị mật khẩu'),
        F('Đăng nhập', 'Có', 'Button', 'Click', 'Enable', 'N/A', 'Gửi thông tin đăng nhập. Thành công thì chuyển đến trang Tổng quan, thất bại thì hiện thông báo lỗi phía trên ô nhập'),
        F('Tài khoản thử nghiệm', 'Không', 'Button', 'Click', 'Khách hàng, Thẩm định, Quản trị', 'N/A', 'Chỉ hiện khi chạy trên máy cục bộ. Điền sẵn tài khoản mẫu của vai trò tương ứng'),
      ],
      guide: {
        intro: 'Mỗi người dùng đăng nhập bằng tài khoản được cấp. Hệ thống không có chức năng đăng ký tài khoản.',
        steps: [
          'Mở trình duyệt và truy cập địa chỉ http://127.0.0.1:3000.',
          'Nhập Tên đăng nhập và Mật khẩu, có thể bấm "Hiện" để kiểm tra mật khẩu vừa nhập.',
          'Bấm "Đăng nhập". Hệ thống mở trang Tổng quan theo vai trò của tài khoản.',
          'Khi chạy trên máy cục bộ, có thể bấm một trong ba nút "Khách hàng", "Thẩm định", "Quản trị" để điền sẵn tài khoản thử nghiệm.',
        ],
        shots: ['login'],
      },
      tests: [
        { ui: 'login', name: 'Giao diện màn hình', steps: 'Truy cập địa chỉ hệ thống khi chưa đăng nhập', expect: 'Hiển thị màn hình Đăng nhập gồm ô Tên đăng nhập, Mật khẩu, nút Đăng nhập và các nút tài khoản thử nghiệm' },
        { name: 'Đăng nhập thành công', steps: 'Nhập đúng tên đăng nhập và mật khẩu, bấm Đăng nhập', data: 'Tên đăng nhập = "customer01"\nMật khẩu = "HousingDemo!2026"', expect: 'Đăng nhập thành công, hiển thị trang Tổng quan của Khách hàng', api: 'loginOk' },
        { name: 'Nhập sai mật khẩu', steps: 'Nhập đúng tên đăng nhập, sai mật khẩu, bấm Đăng nhập', data: 'Tên đăng nhập = "customer01"\nMật khẩu = "SaiMatKhau123"', expect: 'Hiển thị "Tên đăng nhập hoặc mật khẩu không đúng."', api: 'loginWrongPassword' },
        { name: 'Tên đăng nhập không tồn tại', steps: 'Nhập tên đăng nhập chưa được cấp, bấm Đăng nhập', data: 'Tên đăng nhập = "khongtontai"\nMật khẩu = "HousingDemo!2026"', expect: 'Hiển thị "Tên đăng nhập hoặc mật khẩu không đúng."', api: 'loginUnknown' },
        { name: 'Tài khoản đã bị khóa', steps: 'Quản trị viên khóa tài khoản appraisal03, sau đó đăng nhập bằng tài khoản này', data: 'Tên đăng nhập = "appraisal03"\nMật khẩu = "HousingDemo!2026"', expect: 'Hiển thị "Tên đăng nhập hoặc mật khẩu không đúng.", không tạo phiên đăng nhập', api: 'loginLocked' },
        { name: 'Thử sai quá số lần cho phép', steps: 'Nhập sai mật khẩu 20 lần liên tiếp trong một phút, lần thứ 21 nhập đúng', data: 'Tên đăng nhập = "customer02"', expect: 'Hiển thị "Thử đăng nhập quá nhiều. Hãy thử lại sau một phút."', api: 'loginRateLimit' },
      ],
    },
    {
      key: 'logout', title: 'Đăng xuất', req: 'R02',
      actor: 'Khách hàng, Nhân viên thẩm định, Quản trị viên',
      desc: 'Người dùng kết thúc phiên làm việc trên hệ thống.',
      trigger: 'Click button Đăng xuất ở cuối thanh điều hướng',
      pre: 'Người dùng đã đăng nhập',
      post: 'Phiên đăng nhập bị hủy, hệ thống quay về màn hình Đăng nhập',
      rules: [
        'Phiên bị xóa ở máy chủ, cookie phiên trên trình duyệt hết hiệu lực ngay.',
        'Hệ thống ghi sự kiện Đăng xuất vào nhật ký.',
      ],
      main: [
        ['Người dùng', 'Click button Đăng xuất ở cuối thanh điều hướng bên trái'],
        ['Hệ thống', 'Hủy phiên đăng nhập, ghi nhật ký và hiển thị màn hình Đăng nhập'],
      ],
      alt: [],
      fail: [['2a', 'Mất kết nối đến máy chủ', 'Không kết nối được máy chủ. Vui lòng thử lại.']],
      shots: [['c_home', 'Thanh điều hướng có nút Đăng xuất']],
      fields: [
        F('Đăng xuất', 'Có', 'Button', 'Click', 'Enable', 'N/A', 'Hủy phiên làm việc và quay về màn hình Đăng nhập'),
        F('Thanh điều hướng', 'Có', 'Menu', 'Click', 'Theo vai trò', 'N/A', 'Chỉ hiện các mục mà tài khoản được cấp quyền'),
      ],
      guide: {
        intro: 'Khi kết thúc công việc, người dùng nên đăng xuất để bảo vệ tài khoản.',
        steps: ['Bấm "Đăng xuất" ở cuối thanh điều hướng bên trái.', 'Hệ thống quay về màn hình Đăng nhập.'],
        shots: [],
      },
      tests: [
        { name: 'Đăng xuất thành công', steps: 'Đăng nhập, bấm Đăng xuất, sau đó mở lại một trang cần đăng nhập', data: 'Tên đăng nhập = "customer01"', expect: 'Quay về màn hình Đăng nhập, phiên cũ không còn truy cập được dữ liệu', api: 'logout' },
      ],
    },
  ],
};
