# Hướng dẫn Deploy lên Vercel

## Bước 1: Push code lên GitHub

```bash
git init
git add .
git commit -m "Initial commit - GameTuongTac web app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gametuongtac.git
git push -u origin main
```

## Bước 2: Deploy lên Vercel

### Cách 1: Sử dụng Vercel Dashboard (Dễ nhất)

1. Truy cập https://vercel.com
2. Đăng nhập bằng GitHub account
3. Click "New Project"
4. Chọn repository `gametuongtac`
5. Vercel sẽ tự động detect Vite project
6. Click "Deploy" 

### Cách 2: Sử dụng Vercel CLI

```bash
# 1. Cài đặt Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Trả lời các câu hỏi:
# - Link to existing project? No
# - Project name? gametuongtac
# - Which scope? Your personal account
# - Detected framework? Vite (YES)
# - Root directory? ./ (YES)
# - Override settings? No
```

## Bước 3: Cấu hình Environment Variables (nếu cần)

Trên Vercel Dashboard:
1. Vào Project Settings
2. Chọn "Environment Variables"
3. Thêm biến (nếu có):
   - `VITE_ADMIN_NAME` = Tống Phước Khải
   - `VITE_ADMIN_TITLE` = Người thiết kế
   - `VITE_ADMIN_EMAIL` = phuockhai79@gmail.com

## Bước 4: Xác nhận Deployment

Sau khi deploy, Vercel sẽ cấp cho bạn một URL:
- Production: `https://gametuongtac-<random>.vercel.app`

Mỗi push lên GitHub sẽ tự động deploy lên Vercel (Auto-deploy).

## Troubleshooting

Nếu có lỗi:
1. Kiểm tra build logs trên Vercel Dashboard
2. Đảm bảo `npm run build` chạy được locally
3. Kiểm tra tất cả dependencies trong `package.json`

## Tips

- Mỗi Pull Request sẽ tạo một Preview Deployment
- Có thể rollback bất kỳ deployment nào từ Dashboard
- Vercel tự động cấu hình HTTPS, CDN, caching

---

**Hỗ trợ**: Nếu cần giúp đỡ, liên hệ phuockhai79@gmail.com
