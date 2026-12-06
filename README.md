# 夏威夷自驾手账

## 背景照片

默认使用 Wikimedia Commons 的免费夏威夷海滩照片（不需要 API Key），照片列表在 `index.html` 的 `COMMONS_FILES` 里，可以自己增删文件名。
如果在 Vercel 设置了 `UNSPLASH_ACCESS_KEY`，会优先使用 Unsplash 的随机照片。

## 实时数据（免费，不需要 Key）
- 火山：USGS 夏威夷火山观测站最新通报，页面打开时每 15 分钟刷新。预测喷发日落在 12/19–12/21 时自动调整火山那天的行程；可以点「保持原计划」关掉。
- 天气：Open-Meteo 每日降雨概率，每 30 分钟刷新，最多看 16 天后。
- 预览调整效果：网址后面加 `?erupt=2026-12-19` 或 `?erupt=now`。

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
