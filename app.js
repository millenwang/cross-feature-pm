const main = document.querySelector("#main");
const nav = document.querySelector("#navigation");
const search = document.querySelector("#search");
const sidebar = document.querySelector("#sidebar");
const menu = document.querySelector("#menu");
const crumb = document.querySelector("#breadcrumb");
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const number = i => String(i + 1).padStart(2, "0");
const link = (id, label, cls = "") => '<a class="' + cls + '" href="#' + id + '">' + escapeHtml(label) + '</a>';
function closeMenu() {
  sidebar.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
function renderNav(id) {
  nav.innerHTML = [{id:"home",title:"手册首页"}, ...chapters].map((c,i) =>
    '<a href="#' + c.id + '" ' + (c.id === id ? 'class="active" aria-current="page"' : '') + '><span class="num">' + (i ? number(i-1) : "⌂") + '</span>' + escapeHtml(c.title) + '</a>'
  ).join("");
}
function home() {
  return '<section class="hero"><div class="eyebrow">Game Production · Field Guide</div><h1>跨特性专项管理手册</h1><p>从目标规划、跨特性协作到体验验证与上线复盘，整理游戏研发专项的管理方法与实践模板。</p><div class="hero-actions">' + link("overview","开始阅读 →","button") + link("collaboration","查看协作机制 →","button") + '</div></section>' +
    '<section class="section"><div class="section-head"><h2>管理主线</h2><small>八个阶段</small></div><div class="steps">' +
    ["目标规划","版本拆解","资源评估","集成研发","体验验证","迭代决策","上线验收","效果复盘"].map(s => '<span class="step">' + s + '</span>').join("") + '</div></section>' +
    '<section class="section"><div class="section-head"><h2>章节目录</h2><small>' + chapters.length + ' 个主题</small></div><div class="grid">' +
    chapters.map((c,i) => '<a class="card" href="#' + c.id + '"><span class="tag">CHAPTER ' + number(i) + '</span><h3>' + escapeHtml(c.title) + '</h3><p>' + escapeHtml(c.summary) + '</p><span class="arrow">阅读章节 →</span></a>').join("") + '</div></section>' +
    '<div class="note">文中 PVE 场景为通用示例。具体流程、指标和决策权限需结合团队实际确认。</div>';
}
function sectionHtml(s) {
  let html = '<section class="block"><h2>' + escapeHtml(s.title) + '</h2>';
  if (s.text) html += '<p>' + escapeHtml(s.text) + '</p>';
  if (s.list) html += '<ul>' + s.list.map(v => '<li>' + escapeHtml(v) + '</li>').join("") + '</ul>';
  if (s.table) {
    const [head, ...rows] = s.table;
    html += '<div class="table-wrap"><table><thead><tr>' + head.map(v => '<th scope="col">' + escapeHtml(v) + '</th>').join("") + '</tr></thead><tbody>' +
      rows.map(row => '<tr>' + row.map(v => '<td>' + escapeHtml(v) + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
  }
  if (s.note) html += '<div class="note">' + escapeHtml(s.note) + '</div>';
  if (s.sources) html += '<p class="sources">延伸阅读　' + s.sources.filter(v => v.url.startsWith("https://")).map(v =>
    '<a href="' + escapeHtml(v.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(v.title) + ' ↗</a>'
  ).join(" · ") + '</p>';
  return html + '</section>';
}
function render() {
  const id = location.hash.slice(1) || "home";
  const index = chapters.findIndex(c => c.id === id);
  const chapter = chapters[index];
  search.value = "";
  renderNav(chapter ? id : "home");
  crumb.textContent = chapter ? "手册 / " + chapter.title : "手册首页";
  document.title = chapter ? chapter.title + " · 跨特性专项管理手册" : "跨特性专项管理手册";
  if (!chapter) main.innerHTML = home();
  else {
    main.innerHTML = '<div class="chapter-head"><div class="eyebrow">Chapter ' + number(index) + '</div><h1>' + escapeHtml(chapter.title) + '</h1><p>' + escapeHtml(chapter.summary) + '</p></div>' +
      chapter.sections.map(sectionHtml).join("") + '<div class="chapter-nav">' +
      link(index ? chapters[index-1].id : "home", index ? "← " + chapters[index-1].title : "← 手册首页") +
      (index < chapters.length-1 ? link(chapters[index+1].id, chapters[index+1].title + " →") : link("home","返回首页 →")) + '</div>';
  }
  closeMenu();
  window.scrollTo(0,0);
}
search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();
  if (!q) { render(); return; }
  const results = chapters.filter(c => JSON.stringify(c).toLowerCase().includes(q));
  crumb.textContent = "搜索结果";
  main.innerHTML = '<div class="chapter-head"><div class="eyebrow">Search</div><h1>搜索结果</h1><p>找到 ' + results.length + ' 个相关章节</p></div>' +
    (results.length ? results.map(c => '<div class="result"><a class="card" href="#' + c.id + '"><h3>' + escapeHtml(c.title) + '</h3><p>' + escapeHtml(c.summary) + '</p></a></div>').join("") : '<p class="empty">没有匹配章节，请尝试其他关键词。</p>');
  window.scrollTo(0,0);
});
menu.addEventListener("click", () => {
  const open = sidebar.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", e => {
  if (e.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    e.preventDefault(); sidebar.classList.add("open"); menu.setAttribute("aria-expanded","true"); search.focus();
  }
  if (e.key === "Escape") { closeMenu(); search.blur(); }
});
document.addEventListener("click", e => {
  if (sidebar.classList.contains("open") && !sidebar.contains(e.target) && !menu.contains(e.target)) closeMenu();
});
nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
window.addEventListener("hashchange", render);
render();
