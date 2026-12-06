# 夏威夷自驾手账

## 背景照片

`photos/` 文件夹里的 4 张 Unsplash 照片（已压缩），在 `index.html` 的 `LOCAL_PHOTOS` 里增删。想加新照片：把图片放进 `photos/`，再在列表里加一行。

## 实时数据（免费，不需要 Key）
- 火山：USGS 夏威夷火山观测站最新通报，页面打开时每 15 分钟刷新。
- 喷发推送：GitHub Actions 每 12 小时在后台检查一次（`.github/workflows/volcano.yml` + `scripts/volcano-watch.mjs`），有新的喷发预测或正在喷发时推送到 ntfy 主题 `hawaii-trip-kilauea-a9a32bf4e1`。手机装 ntfy App 订阅这个主题即可。在 GitHub 仓库的 Actions 页可以手动运行一次。预测喷发日落在 12/19–12/21 时自动调整火山那天的行程；可以点「保持原计划」关掉。
- 天气：Open-Meteo 每日降雨概率，每 30 分钟刷新，最多看 16 天后。
- 预览调整效果：网址后面加 `?erupt=2026-12-19` 或 `?erupt=now`。

## 地图
- 每天的行程上方有地图：大岛按开车路线画出（OSRM 免费路线服务），欧胡岛没车，用虚线表示顺序。编号和下面的列表一一对应。
- 地图上方的搜索框可以搜地名；点地图任意位置会列出附近的地点，选一个就能加进行程（Photon）。点「Google 地图 ↗」在 Google 地图里打开全天路线。
- 地图底图来自 OpenStreetMap，地点坐标存在 `index.html` 的 `COORDS` 里。

## 部署到 Vercel

在 Vercel 导入这个 GitHub 仓库即可，不需要任何环境变量；以后每次 `git push` 都会自动重新部署。

## 文件
- `index.html`：网站本身
- `photos/`：背景照片
