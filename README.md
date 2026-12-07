# 夏威夷自驾手账

## 版式

手机竖屏手账：整本最宽 430px，电脑上居中显示。照片页展开后接在行程下面，不再左右两栏。纸边是用 SVG 滤镜（`tearPaper`/`tearKraft` 撕出轮廓，`paper-fuzz` 打出棉浆纤维毛边）预先渲染成的 `photos/edges/*.webp`，再用 `border-image` 贴上去；不在页面里实时跑滤镜，因为 iPhone/Safari 跑不动整页高的滤镜层，会白屏。胶带两端仍是实时的 `tape-fuzz-x`/`tape-fuzz-y`（元素小，没问题）。电脑宽屏（≥1024px）撕开胶带后照片页在右边，成左右两页。

## 照片

照片存在 `photos/` 里（不外链），除了背景纹理都来自 Unsplash：
- 背景：黑色火山砂纹理 `black-sand-tile.jpg`（程序生成的无缝贴图，不是照片）。
- 照片页（点手帐右侧书签栏里那条棕榈印花的硫酸纸胶带「撕开胶带」展开，再点「贴回胶带」合上）：`kilauea.jpg`、`lava-tube.jpg`、`lava-coast.jpg`，在 `ALBUM` 列表里改，作者署名自动显示在相册底部。
- 蓝色木槿花、水彩海浪、熔岩石、金线麻布条、棕榈印花硫酸纸胶带、蓝色格子胶带、火漆印、贝壳/珊瑚/爱心贴纸、手撕纸边都是页面里内嵌的 SVG/CSS。
- 玫瑰、花瓣：`flatlay/rose-a.webp`（Kathie Shi）、`flatlay/rose-b.webp`（Samuel Fisher）、`flatlay/petal0-5.webp`（Alina Kerimova），摆在黑沙和手账四角。
- 没在用的旧照片：`black-sand.jpg`、`mist-coast.jpg`、`lanikai.jpg`、`sand.jpg`、`lagoon.jpg`、`palm-road.jpg`、`waves.jpg`，可以删。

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
