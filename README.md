# 跨特性专项管理手册

面向游戏研发项目管理的中文静态知识站。内容覆盖专项规划、跨特性协作、资源与集成、CE、风险决策、AI 辅助及实践模板。场景均为通用示例。

## 本地访问

直接用浏览器打开 `index.html` 即可。也可以在目录中运行 `python -m http.server 8000`，然后访问 `http://localhost:8000`。

## 更新内容

- `content.js` 保存基础章节和正文。
- `extended.js` 保存扩展章节及已有章节的补充内容。
- `styles.css` 控制视觉样式。
- `app.js` 负责导航、搜索和章节展示。
- 修改后提交并推送到 `main`，GitHub Actions 会自动发布到 GitHub Pages。
- 在仓库的 Settings → Pages 中选择 GitHub Actions 作为发布来源。

## 内容原则

使用通用场景，避免提交公司内部资料、个人信息和未公开的项目细节。新增章节时同步维护章节编号由页面自动生成，无需修改目录。
