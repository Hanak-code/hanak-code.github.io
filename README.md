# HANK WORK

> 一件以“冰的凝结、融化与流动”为视觉隐喻的实验性交互网页作品。

**线上：<https://hanak-code.github.io>**（GitHub Pages，推 `main` 自动部署）

[![License: MIT](https://img.shields.io/badge/代码许可-MIT-black.svg)](LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Three.js](https://img.shields.io/badge/Three.js-r185-black)
![Desktop](https://img.shields.io/badge/体验-Desktop-black)

HANK WORK 将后数字极简主义、编辑式排版和生成艺术结合在一个全屏作品轮播中。页面以近白背景、黑色无衬线字体和大面积留白建立冷静秩序，再通过 WebGL 图像、ASCII 粒子、液态连接和玻璃折射打破这份秩序。

它既是一个作品集界面，也是一项关于数字图像如何在“颗粒—凝结—成像—融化—流动”之间转换的视觉实验。

![环形作品轮播界面](docs/carousel.png)

## 风格

**后数字极简主义（Post-digital Minimalism）× 实验性编辑设计。**

- 新瑞士主义排版：无衬线字体、非对称信息布局和大量留白。
- 冰冷未来感：黑白影像、液态金属、玻璃折射和颗粒噪点。
- 生成艺术语言：ASCII 粒子聚合、消散与图像采样。
- 有机数字动效：黏性连接、惯性旋转、流体形变和弹性回正。
- 独立艺术指导气质：适合作品集、时装、字体、音乐与文化项目。

整体气质可以概括为：**克制、冰冷、先锋、实验，同时带有液态生命感。**

## 核心体验

### 粒子凝成图像

开场时，第一张图像以一片四向镜像、棱形对称的 ASCII 粒子云出现。粒子从约 3.8 倍卡片范围向中心收拢，逐渐由抽象颗粒转为图像色彩和明暗，最终凝成一张完整卡片。

卡片短暂停留时，背后仍有一层呼吸式粒子场；卡片开始运动后，粒子反向流出并消失，随后完整圆环展开。开启“减少动态效果”的系统设置时，空间聚合过程会被跳过。

### 黏性作品圆环

一组横屏作品图像沿一个大部分位于屏幕外的圆环排列。滚轮或拖拽会为圆环增加惯性，停止操作后自动吸附到最近卡位。

卡片并不是独立 DOM 元素，而是在同一张全屏片元着色器中通过有向距离场绘制。相邻卡片靠近时会黏合，分离时会拉出逐渐变细的液态桥和丝线。圆环半径与舞台偏移随作品数量等比缩放，本项目 7 件作品即可撑满画面。

### 悬停粒子阴影

鼠标悬停卡片时，只有当前卡片背后会同步生成一层松散、不规则、非棱形的 ASCII 粒子阴影。粒子跟随卡片的位置、比例和旋转进入；鼠标离开后，粒子沿相反方向退出。

大圆环和卡片之间的液态连接始终保持干净，不会被粒子覆盖。

### 编辑式信息系统

当前作品的编号与名称位于左侧，类型与年份位于右侧，完整作品索引固定在右上角。信息会随着圆环旋转同步切换，文字变化使用模糊阈值融合，而未变化的字段保持稳定。

## 交互方式

| 操作 | 结果 |
| --- | --- |
| 滚轮 | 旋转圆环并产生惯性 |
| 鼠标拖拽 / 手指滑动 | 直接控制旋转方向与速度 |
| 悬停卡片 | 卡片抬升、邻居避让并生成粒子阴影 |
| 点击非中心卡片 | 平滑旋转到正面位置 |
| 点击正中卡片 | 打开该项目长页 |
| `←` / `→` | 圆环前后移动一格 |
| `Enter` / `空格` | 打开正中项目 |
| 右上角列表 | 仅作索引：显示全部作品并标出当前项，不可点击 |
| `Esc` | 关闭项目长页，焦点回到列表 |

设计基准视口为 1512 × 870。宽度低于 1024 时圆环按比例收紧，低于 640 时圆心位置由半径反推，保证正面卡片始终居中；手机端用滑动切换，列表保留在无障碍树中。

每个项目都有独立链接：`/?p=<slug>`，可以直接分享、刷新或后退回到圆环；打开时浏览器标题同步为「项目名 — 站点名」。

## 技术实现

- **Next.js 16 / React 19**：页面结构与组件生命周期。
- **Three.js / GLSL**：全屏 WebGL 渲染、图像图集和片元着色。
- **Signed Distance Field**：卡片轮廓、圆角、黏合与液态桥。
- **GSAP**：开场时间线、圆环展开、文字揭示和交互过渡。
- **ASCII 粒子采样**：根据图像亮度、距离场和时间构建粒子形态。
- **lil-gui**：开发环境中的实时视觉参数调试面板。
- **Tailwind CSS v4**：基础页面样式。

圆环、卡片、液态连接、粒子、玻璃边缘与鼠标标签由同一个 shader pass 计算，因此不同效果能够共享同一套像素、距离与折射信息。

## 本地运行

环境要求：**Node.js 20 或更高版本**。

```bash
git clone https://github.com/MegD1/Ice-works-showcase.git
cd Ice-works-showcase
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 创建生产构建 |
| `npm start` | 运行生产构建 |
| `npm run lint` | 执行 ESLint 检查 |
| `node scripts/import-works.mjs` | 重新导入作品图片并生成 `projects.js` |
| `node scripts/make-og.mjs` | 重新生成分享卡片 `public/og.png` |

上线前请对照 [docs/pre-launch.md](docs/pre-launch.md)：里面分「必须由你决定的（名字、域名、字体授权、素材授权）」「已修复项与复核方式」「部署后验证」三段。

## 自定义内容

作品数据位于 `components/ring/projects.js`，由 `scripts/import-works.mjs` 生成。每个项目一条：

```js
{
  slug: "arosin",
  name: "Arosin",
  type: "Brand Identity",
  year: "2024",
  cover: "/projects/arosin/cover.webp",
  hero: "/projects/arosin/hero.webp",
  pages: ["/projects/arosin/01.webp", "/projects/arosin/02.webp"]
}
```

`cover` 是项目的 01 首页，裁到画面实际内容（去掉导出时留的大块空白），再按 3:2 卡片补成模糊放大的底；`hero` 是同一张图不补边的版本，供项目长页使用，这样长页里不会出现填充条——如果封面是 GIF，`hero` 保留动画（动态 WebP）；`pages` 是其余预览页。点击正中的卡片会打开完整的项目长页。

批量导入本地作品时，把每个项目放进一个文件夹（**文件夹名即项目名**），其中带 `01` 序号（或名为「封面 / 首页」）的图片作为封面，其余按自然顺序作为预览页，然后修改脚本顶部的 `CONFIG`（英文名、类型、年份）并运行：

```bash
node scripts/import-works.mjs
```

脚本会把图片压成 WebP 放到 `public/projects/<slug>/`，并重写 `projects.js`。WebP 单边上限是 16383px，而长图案例常常更高（智写 AI 的介绍页有 21891px），这类页面会被切成 9000px 一段、连续编号，长页阅读时按顺序堆叠，不会丢内容。数组顺序同时决定：

1. 图像图集的打包顺序；
2. 卡片在圆环上的排列顺序；
3. 右上角作品索引顺序；
4. 作品编号。

## 项目结构

```text
app/
  page.js                 页面入口
  layout.js               元信息、字体预加载
  site.js                 站点名字 / 简介 / 域名（改这里）
  icon.svg                favicon
  robots.txt / sitemap.js 抓取规则与站点地图
  globals.css             全局样式与字体

public/og.png             分享卡片图（scripts/make-og.mjs 生成）

components/
  Carousel.jsx            渲染器、输入、布局与开场时间线
  ProjectView.jsx         点击卡片后的项目长页
  ring/
    ascii.js              ASCII 字形纹理
    atlas.js              图像图集
    gui.js                开发调试面板
    meta.js               两侧作品信息
    params.js             全部可调参数
    projects.js           作品数据
    splitText.js          开场标题拆字
    tag.js                View 鼠标标签
  shaders/
    planeShaders.js       圆环、粒子、液态与玻璃效果
    textShaders.js        标题字形揭示
```

## 开发调试

开发模式下，页面右上角会出现 lil-gui 参数面板，可以实时调整圆环、舞台、粒子、液态连接、玻璃折射、悬停反馈和开场动效。生产构建不会加载该面板。

调整视觉参数前，建议在 `fit` 分组中确认当前缩放值为 `1.000`，或将当前窗口设为参考尺寸，避免在非基准缩放下得到偏差较大的参数。

## 衍生关系与署名

本仓库是基于 Yousuf Soomro 的 [Viscose Carousel](https://github.com/Yousuf-developer/Viscose-carousel) 制作的**衍生研究版本**。原项目采用 MIT License，原始版权声明已保留在 [LICENSE](LICENSE) 中。

圆环概念、WebGL 基础实现和主要交互方式来自原项目。本版本在其基础上完成了以下调整：

- 更换为统一横屏的黑白、金属和抽象视觉素材；
- 重写作品名称、类型与年份；
- 新增棱形对称的粒子凝图开场；
- 新增中心单卡粒子呼吸与离场效果；
- 新增悬停卡片背后的不规则 ASCII 粒子阴影；
- 扩充开发调试参数与设计说明。

请勿将本项目表述为完全独立于原项目的原创实现。

## 素材与字体说明

### 图像

`public/projects/` 中的作品图片由站点所有者提供，**不属于本项目作者，也不受本仓库 MIT License 授权**。公开或商业使用前请确认拥有相应权利。

仓库中已不再包含原始演示素材（`public/1.webp` … `public/18.webp` 与 `pinterest-sources.json`）。

### 字体

| 字体 | 用途 | 许可说明 |
| --- | --- | --- |
| Satoshi | 项目名称、类型与索引 | Fontshare 免费字体 |
| Geist | 数字、年份与加载计数 | SIL Open Font License |
| PP Neue Montreal | 开场标题与鼠标标签 | 商业字体，仅供本地评估 |

仓库中的 PP Neue Montreal 字体文件不包含在 MIT License 中。用于正式发布或商业项目时，请自行购买授权，或替换为可商用字体。

## 当前限制

- 点击非正中卡片会先转到正面，再点一次才打开完整长页。
- 项目数量较少时，圆环半径与舞台偏移会按数量等比收缩，以保留卡片之间的间距。
- 手机端可用，但圆环在窄屏上按 3:2 卡片等比缩小，细节文字看不清——需要细读时点开长页。
- 站点信息（名字、简介、域名）集中在 `app/site.js`，改一处即可同步到标题、分享卡片与图标。
- 没有 WebGL 时会退回一张同款排版的作品列表，长页仍可正常阅读。
- GLSL 在浏览器运行时编译，因此修改 shader 后除构建检查外，还需要实际打开页面验证。

## License

源代码遵循 [MIT License](LICENSE)。字体文件和 `public/projects/` 内的作品图片不包含在该许可范围内。

## 致谢

- [Yousuf Soomro](https://github.com/Yousuf-developer) — Viscose Carousel 原始概念与实现。
- [Ashima Arts](https://github.com/ashima/webgl-noise) — GLSL Simplex Noise。
- [GSAP](https://gsap.com/) 与 [Three.js](https://threejs.org/)。
