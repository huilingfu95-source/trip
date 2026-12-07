# 夏威夷自驾手账

## 版式

清冷海洋蓝 + 黑沙滩的多层手撕手账。手机竖屏为主：整本最宽 430px，居中，两边留黑沙。电脑宽屏（≥1024px）稍大一点；撕开胶带后照片页在右边，成左右两页。

- 米色亚麻精装封面（带书脊压痕）；右侧露出 4 层错开、微微歪斜的纸（米白毛边纸、奶油纸、两层牛皮纸），倾斜角度按页面高度自动收小，长页面底部不会甩出去。
- 封面左边缘探出一条手撕牛皮纸胶带和一条网格硫酸纸胶带。
- 内页只有顶部、底部两条蓝色水彩波浪胶带，右上角和左下角各一簇蓝色压花。
- 中文/EN、地图搜索、「Google 地图」、撕开胶带看照片、贴纸/文本/地图三个书签都还在，只是换成了手账样式。

手机流畅的关键：页面里不实时跑重的 SVG 滤镜。
- 纸边：用 SVG 滤镜（`tearPaper`/`tearKraft` 撕出轮廓，`paper-fuzz` 打出棉浆纤维毛边）预先渲染成 `photos/edges/*.webp`，再用 `border-image` 贴上去。
- 纸纹、沙粒、水彩等噪点纹理：预先渲染成 `photos/tex/*.webp`；黑沙背景合成为一张 `photos/tex/scene.jpg`，亚麻纹理为 `photos/tex/linen.webp`。
- 只有几条小胶带的撕边还用实时滤镜（`tape-fuzz-x`），元素很小，不影响速度。

## 照片

照片存在 `photos/` 里（不外链），除了背景纹理都来自 Unsplash：
- 照片页（点手账右侧那条棕榈印花的硫酸纸胶带「撕开胶带」展开，再点「贴回胶带」合上）：`kilauea.jpg`、`lava-tube.jpg`、`lava-coast.jpg`，在 `ALBUM` 列表里改，作者署名自动显示在相册底部。
- 蓝色木槿花、水彩海浪、熔岩石、棕榈印花硫酸纸胶带、火漆印都是页面里内嵌的 SVG/CSS。
- 没在用的旧图：`flatlay/`（之前的玫瑰、花瓣）、`black-sand-tile.jpg`、`lanikai.jpg`、`lagoon.jpg`、`palm-road.jpg`、`waves.jpg`，可以删。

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
