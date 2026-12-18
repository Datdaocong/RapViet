# Rạp Việt · Đồ án Lập trình Web

Bản triển khai TV1 là danh mục phim chạy độc lập trên React và Vite. Danh mục dùng năm phim mẫu và có thể chạy với dữ liệu cục bộ ngay sau khi cài phụ thuộc. Ảnh poster được tải từ TMDB khi có kết nối mạng.

## Tính năng

- Danh sách phim đang chiếu và sắp chiếu, với tên, thể loại, thời lượng và ngày chiếu dự kiến.
- Tìm theo nhiều từ, hỗ trợ tên phim tiếng Việt có hoặc không dấu. Có thể lọc theo trạng thái và thể loại, chia sẻ bộ lọc qua URL và xóa bộ lọc khi danh sách trống.
- Menu thu gọn trên màn hình nhỏ và tùy chọn sáng/tối lưu theo trình duyệt.
- Trang 404 có liên kết về trang chủ.

## Cài đặt và chạy

Yêu cầu Node.js từ 22.12 và npm. Mở terminal tại thư mục gốc của repo.

```powershell
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị. Để cài đúng phiên bản trong lockfile, dùng `npm ci`.

```powershell
npm run build
npm run preview
```

Thư mục `dist/` chứa bản build sản xuất.

## Phân công dự án Rạp Việt

| Thành viên | Phạm vi triển khai |
| --- | --- |
| TV1 · Team Lead | Khung giao diện, danh mục, tìm kiếm, bộ lọc và tiện ích chung |
| TV2 | Chi tiết phim, chọn suất chiếu và trailer |
| TV3 | Chọn ghế, đặt vé và thanh toán |
| TV4 | Xác thực, đăng nhập, đăng ký và hồ sơ |

Repo này đang ở đợt triển khai danh mục và giao diện công khai của TV1.
