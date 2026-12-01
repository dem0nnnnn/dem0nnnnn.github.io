# 我们的小相册 · 使用说明

一个纯静态的相册回忆录网站，可直接部署到 GitHub Pages，无需任何后端。

## 目录结构

```
memory-album/
├── index.html          # 首页（章节入口 + 时间线）
├── css/style.css       # 样式（浪漫粉色可爱风）
├── js/main.js          # 照片点击放大（灯箱）
├── photos/             # 把你的照片放这里
└── pages/
    ├── first.html      # 初见
    ├── travel.html     # 旅行
    ├── daily.html      # 日常
    └── memory.html     # 心里话（一封信）
```

## 第一步：放照片

1. 把照片复制进 `photos/` 文件夹。
2. 命名建议（和页面里引用的名字对应）：
   - `first-1.jpg`、`first-2.jpg`、`first-3.jpg`
   - `travel-1.jpg` … `travel-4.jpg`
   - `daily-1.jpg` … `daily-4.jpg`
3. 格式用 jpg 即可。照片建议压缩一下（宽度 1200px 以内），否则上传 GitHub 会慢。
4. 如果你的照片是 png 或别的名字，直接改 html 里 `<img src="...">` 的路径即可。

## 第二步：改文字

每个页面里的 `caption`（照片下面的小字）、首页时间线、心里话那封信，都可以直接改成你自己的话。搜对应的中文改就行。

## 第三步：上传到 GitHub Pages

1. 在 GitHub 新建一个仓库，名字填 `你的用户名.github.io`（这样直接访问根网址）；
   如果用别的仓库名，访问会是 `用户名.github.io/仓库名/`。
2. 把 `memory-album` 里的所有文件（注意是里面的内容，不是外层文件夹）上传到仓库根目录。
3. 仓库 Settings → Pages → Source 选 `main` 分支，保存。
4. 等 1~2 分钟，打开 `https://用户名.github.io` 就能看到。

## 想加新章节/新相册页

1. 复制任意一个 `pages/xxx.html`，改名（比如 `birthday.html`）。
2. 改标题、导航里的 active、图片和文字。
3. 回到首页 `index.html` 和每个子页面的导航，加上这个新页面的链接即可。

## 小提示

- 照片是私人内容，GitHub Pages 默认公开，知道网址的人都能打开。想只给她一个人看，可以：
  - 用带密码的静态托管（如 Netlify 密码保护）；
  - 或仓库设私有后用支持私有 Pages 的方案。
- 想加背景音乐、翻页动画、日期计数器，随时告诉我，我可以继续加。
