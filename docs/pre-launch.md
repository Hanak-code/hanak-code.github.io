# 上线前检查清单

面向本次（2026-12-06）那一轮修复。分三部分：**必须由你决定或替换的**、**已经改完待复核的**、**部署与上线后验证**。

> 已上线：<https://hanak-code.github.io>（仓库 `Hanak-code/hanak-code.github.io`，推 `main` 由 GitHub Actions 自动构建部署）。下方「必须处理」里域名与字体两项已在部署时处理，其余仍待你确认。

---

## 一、上线前必须处理（阻塞）

这几项不是代码问题，是内容和授权问题，只有你能决定。

- [ ] **站点名字**：`app/site.js` 第一行现在是 `Hanak-code`，取自本机 git 配置，不一定是你想展示的名字。改这一处，浏览器标题、分享卡片、favicon 语境会一起变。
- [x] ~~真实域名~~：已设为 `https://hanak-code.github.io`。若以后绑自定义域名，改 `app/site.js` 的 `url` 并在仓库 Settings → Pages 里填 CNAME。
- [x] ~~字体授权~~：标题字体已换成 Satoshi，`ppneuemontreal-book.otf` 已从仓库删除，现在只剩 Satoshi（Fontshare）与 Geist（OFL）两种可再分发字体。
- [ ] **作品素材授权**：7 个项目的图片均由你提供，确认自己有权公开展示；CeraVe / 张凌赫那组属于品牌方素材，商用前需要确认使用范围。
- [ ] **智写 AI 长图**：源文件 `介绍页.png` 是 2395×32768，**导出工具在 32768px 处就截断了**，最后一屏是半截的。要补全需要重新导出。
- [ ] **联系方式**：`app/site.js` 里留了 `email: ""`，站点目前没有任何「关于 / 联系」入口。作品集通常需要一个。

## 二、已修复项与复核方式（本次改动）

每一项都在本地实测过，部署后按右列再看一眼即可。

| 项 | 改动 | 复核方式 |
| --- | --- | --- |
| 手机端整页空白 | 窄屏圆心由半径反推（`cx = -R`），正面卡片始终居中 | 手机或 DevTools 390×844 打开，应看到卡片而非白屏 |
| 手机无法滑动 | 触屏/窄屏拖拽改为线性位移（整屏约 2 格） | 手机上左右滑动，卡片应切换 |
| 索引列 | 按需求改为纯索引：纯文字、不可点击、不吃指针事件；键盘入口保留在圆环上（`←`/`→` 切卡、`Enter` 打开） | 点右上角任一项不应打开项目；方向键与回车仍应可用 |
| 键盘不可用 | `←`/`→` 切卡，`Enter`/空格 打开，`Esc` 关闭 | 只用键盘走一遍：方向键转、回车打开、Esc 退出 |
| 读屏无内容 | 增加 `h1`、`nav` 地标，canvas `aria-hidden`，`aria-live` 播报当前项目 | 开 VoiceOver / NVDA 听首页，应读出站点名、7 个项目、当前项目 |
| 详情页焦点丢失 | 弹层内 Tab 循环；关闭后焦点回到刚才那个项目 | 打开项目后连按 Tab，焦点不应跑到弹层外 |
| 无深链接 | `?p=<slug>` + `pushState`/`popstate` | 复制地址栏链接新开窗口，应直接打开同一项目；浏览器后退可关闭 |
| 标签页标题是模板名 | 页面渲染 `<title>`，随项目变化 | 打开项目，标签页应显示「项目名 — 站点名」 |
| 分享无缩略图 | `public/og.png`（1200×630）+ OG/Twitter 标签 | 用 [Open Graph 调试器](https://www.opengraph.xyz/) 或发到微信/X 预览 |
| 无 favicon | `app/icon.svg` | 标签页应显示黑底 H 图标 |
| WebGL 失败白屏 | 退回同款排版的作品列表，长页仍可打开 | Chrome 里关掉硬件加速再打开 |
| 入场 10.6 秒 | 压到约 6.4 秒 | 清缓存刷新，计时到可操作为止 |
| 首屏 1.2MB | 封面 1600→1024 宽（696→351KB），首屏 856KB；字体加 preload | DevTools Network 勾 Disable cache，看 transfer 总量 |

## 三、部署与上线后验证

```bash
npm run lint          # 应无输出
npm run build         # 应生成 / /_not-found / icon.svg / robots.txt / sitemap.xml
npm start             # 或部署到 Vercel / Netlify 等
```

部署后依次确认：

- [ ] `/` 返回 200，`/icon.svg`、`/og.png`、`/robots.txt`、`/sitemap.xml` 均 200
- [ ] `/?p=arosin` 直接打开对应项目，刷新仍在同一项目
- [ ] 手机（真机，不只 DevTools）上滑动、点击、打开长页都正常
- [ ] 微信 / X 里粘贴链接，标题、描述、缩略图正确
- [ ] 弱网（DevTools Slow 3G）下入场不卡死、不白屏
- [ ] Lighthouse：Accessibility 应明显高于改动前（此前首页无标题、无可聚焦元素）

## 四、可以接受的取舍

- 手机端圆环按 3:2 等比缩小，卡面细节看不清——需要细读时点开长页，这是设计取舍，不是 bug。
- 非正中卡片仍需点两次（第一次转到正面，第二次打开），这是原本的交互设计。
- 404 页面用的是 Next 默认样式，未做定制。
- 详情页之间不能直接跳转，必须先回到圆环。

---

改动文件：`app/{site,layout,page,icon.svg,robots.txt,sitemap.js,globals.css}`、`components/{Carousel,ProjectView}.jsx`、`components/ring/{params,gui}.js`、`scripts/{import-works,make-og}.mjs`、`public/og.png`、`README.md`。
