# hihe.made – Hướng dẫn vận hành website

## Thêm sản phẩm mới (khoảng 3 phút, không cần code)
1. Vào https://app.pagescms.org, đăng nhập bằng GitHub, chọn repo `hihe-made`.
2. Chọn **Sản phẩm**, bấm **Add an entry**.
3. Điền tên, mã (vd `HH12`, không trùng), giá, danh mục, tình trạng. Tải ảnh lên theo tỉ lệ 4:5, ảnh đầu tiên là ảnh bìa, nên dưới 500KB mỗi ảnh.
4. Tick **Hiện ở trang chủ** nếu muốn món này lên trang chủ. Bấm **Save**.
5. Khoảng 1–2 phút sau web tự cập nhật.

Món đã bán hết: đổi **Tình trạng** sang "Hết đợt này". Đừng xoá, vì trang sản phẩm vẫn mang khách tới và họ có thể đặt cho đợt sau.

## Đổi Zalo, Shopee, câu chuyện, thông tin pháp lý
Vào **Thông tin shop**.

## Đổi màu, font
Sửa trong file `src/styles/global.css`, mục `:root`.

## Bảo mật: những việc bắt buộc
- Bật 2FA cho GitHub và Cloudflare. Lưu mã khôi phục ở nơi an toàn.
- Chỉ cấp quyền sửa repo cho người thực sự cần.
- Thông tin tài khoản ngân hàng chỉ ghi ở trang chính sách. Không bao giờ để trong ảnh sản phẩm.

## Cấu trúc kỹ thuật
Astro, build ra web tĩnh, chạy trên Cloudflare Pages. Không có server, không có database, không thu tiền trên web.
Lệnh: `npm install`, `npm run dev` (chạy thử), `npm run build` (ra thư mục `dist/`).
