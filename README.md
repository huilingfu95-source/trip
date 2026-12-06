# 夏威夷自驾手账

## 背景照片

默认使用 Wikimedia Commons 的免费夏威夷照片（不需要 API Key），照片列表在 `index.html` 的 `COMMONS_FILES` 里，可以自己增删文件名。
如果在 Vercel 设置了 `UNSPLASH_ACCESS_KEY`，会优先使用 Unsplash 的随机照片。

## 部署到 Vercel

1. 去 https://unsplash.com/developers 注册，点 New Application，复制 Access Key。
2. 把这个文件夹上传到 GitHub（或者用 `npx vercel` 直接部署）。
3. 在 Vercel 导入项目，打开 Settings → Environment Variables，新增：
   - Name: `UNSPLASH_ACCESS_KEY`
   - Value: 你的 Access Key
4. （可选，用于 Unsplash 照片）点 Redeploy。打开网站，背景就会每 3 秒换一张夏威夷照片。

## 文件
- `index.html`：网站本身
- `api/photos.js`：从 Unsplash 取照片的后端函数（Key 只保存在 Vercel，不会出现在网页里）
