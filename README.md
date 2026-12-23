# Digital DreamWeavers LLC

Website tĩnh gồm bảy trang. Mã nguồn dùng Node.js và không cần thư viện npm bên ngoài hay biến môi trường.

## Đưa lên Vercel

1. Nếu dùng bản ZIP, giải nén vào một thư mục riêng. Đưa các tệp nguồn và thư mục `assets/` lên GitHub. Giữ `vercel.json` và `package.json` ở thư mục gốc của dự án.
2. Vào [Vercel New Project](https://vercel.com/new), chọn **Import** cho kho GitHub vừa tạo.
3. Dùng tên dự án `digital-dreamweavers` và chọn **Framework Preset** là **Other**. Nếu dự án nằm trong thư mục con, chọn thư mục chứa `vercel.json` làm **Root Directory**.
4. Giữ cấu hình build trong [vercel.json](./vercel.json) và chọn **Deploy**. Vercel chạy `npm run build` và phục vụ nội dung trong `dist/`.
5. Trên URL được cấp, mở `/about`, sau đó thử đi từ `/ai-automation` đến **Discuss Your Project**. Trang liên hệ sẽ chọn sẵn **AI Automation**.

Nếu dùng [Vercel CLI](https://vercel.com/docs/cli/deploy), mở terminal tại thư mục chứa `vercel.json`. Chạy `npx vercel` để tạo bản xem trước. Sau khi kiểm tra, chạy `npx vercel --prod` khi muốn xuất bản chính thức.

## Chỉnh sửa và xem thử

- Sửa nội dung và thông tin công ty trong `build.mjs`. Ba dịch vụ được định nghĩa trong `services.mjs`.
- Chỉnh danh mục tại `products.mjs`. Bốn sản phẩm đầu tiên cũng xuất hiện trên trang chủ. Mỗi sản phẩm có bốn ảnh trong `assets/products/`, từ `<id>-1.webp` (ảnh chính) đến `<id>-4.webp`. Bộ lọc dùng trường `category`.
- Trên trang Products, chọn một sản phẩm rồi bấm **Request a quote** để mở biểu mẫu liên hệ đã chọn sẵn mẫu đó.
- Giao diện dùng `style.css`, tương tác dùng `site.js`. Ảnh và phông chữ nằm trong `assets/`.
- Chạy `npm run build:offline` rồi mở `index.html` tại thư mục gốc để xem trên máy.
- Chạy `npm run build` để tạo bản Vercel trong `dist/`. Bản này dùng URL không có đuôi `.html`. Không cần đưa `dist/` lên GitHub.
- Biểu mẫu liên hệ dùng `mailto:`. Người dùng gửi thư từ ứng dụng email của họ.
