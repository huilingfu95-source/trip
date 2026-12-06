# 夏威夷自驾手账

## 部署到 Vercel

1. 去 https://unsplash.com/developers 注册，点 New Application，复制 Access Key。
2. 把这个文件夹上传到 GitHub（或者用 `npx vercel` 直接部署）。
3. 在 Vercel 导入项目，打开 Settings → Environment Variables，新增：
   - Name: `UNSPLASH_ACCESS_KEY`
   - Value: 你的 Access Key
4. 点 Redeploy。打开网站，背景就会每 3 秒换一张夏威夷照片。

## 文件
- `index.html`：网站本身
- `api/photos.js`：从 Unsplash 取照片的后端函数（Key 只保存在 Vercel，不会出现在网页里）
