# Thiệp cưới Đức Tú & Thanh Hải

Next.js 16 + Vercel (Hobby) + Google Sheets. Không có DB, free 100%.

## Sửa nội dung

| File | Nội dung |
|---|---|
| `src/config/wedding.ts` | Tên, bố mẹ, ngày giờ, các lễ, địa chỉ, ảnh, nhạc, tài khoản mừng cưới. Tìm `TODO` |
| Tab `Khach` trong Google Sheet | Danh sách khách. Gõ Tên + Bên → Slug và Link tự điền. Không cần deploy lại |
| `public/images/`, `public/music/` | Ảnh (nên dùng WebP, ~200KB/ảnh) và nhạc nền |

Ảnh để `""` thì web hiện khung placeholder. Có thể điền path `/images/xxx.webp` hoặc URL ngoài (Cloudinary).

## Setup Google Sheet (RSVP + lời chúc)

1. Tạo Google Sheet mới → **Extensions → Apps Script**
2. Dán nội dung `google-apps-script/Code.gs` → Save
3. **Deploy → New deployment** → loại **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy URL `https://script.google.com/macros/s/.../exec`
5. Trong Apps Script chọn hàm **setup** → **Run** (cấp quyền) để tạo tab `Khach`. Sửa `SITE_URL` đầu file cho đúng domain.
6. Tab `RSVP` và `LoiChuc` tự tạo khi có dữ liệu đầu tiên. Muốn ẩn lời chúc nào thì đổi cột **Hiển thị** thành `FALSE`.

> Sửa `Code.gs` thì phải **Deploy → Manage deployments → Edit → New version** thì mới có hiệu lực.

## Chạy local

https://thiepcuoionlineminhanh.com/yenthanhgiangnam28112026
cp .env.example .env.local   # điền GOOGLE_SCRIPT_URL
npm install
npm run dev
```

## Deploy Vercel

1. Push repo lên GitHub
2. vercel.com → **Add New Project** → import repo
3. **Project name** = subdomain, ví dụ `ductu-thanhhai` → `ductu-thanhhai.vercel.app`
4. Environment Variables: `GOOGLE_SCRIPT_URL`, `NEXT_PUBLIC_SITE_URL`
5. Deploy. Từ đó mỗi lần push là Vercel tự deploy lại.

## Gửi thiệp

- Link chung: `https://ductu-thanhhai.vercel.app`
- Link riêng: `https://ductu-thanhhai.vercel.app/anh-nam` → bìa thiệp và ảnh preview Zalo đều hiện tên khách
- Kiểm tra preview: https://developers.facebook.com/tools/debug/
- Zalo cache preview khá lâu, nên chốt ảnh và nội dung trước khi gửi hàng loạt.
