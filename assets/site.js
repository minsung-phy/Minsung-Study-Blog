/* Minsung's Study Blog: 사이트 메뉴, 글 목차, 다크 모드.
 *
 * 글을 추가하려면 아래 TREE에 항목 하나를 넣고,
 * 새 HTML 파일의 <html>에 data-page="그 항목의 id"를 적으면 됩니다.
 *   id     : 페이지를 구분하는 이름 (data-page와 같아야 함)
 *   title  : 메뉴에 보이는 이름
 *   href   : 사이트 맨 위 폴더 기준 경로
 *   desc   : 목록 카드에 보이는 한 줄 설명 (합니다체)
 *   status : "done"(정리 완료) | "wip"(작성 중) | 없음
 */
const TREE = [
  { id: "wasm", title: "Wasm 모델 체킹 벤치마크", href: "wasm-model-checking/index.html", children: [
    { id: "raft", title: "Raft", href: "wasm-model-checking/raft/index.html", desc: "합의 알고리즘입니다. 순서에 따라 터지는 분산 버그를 찾는 첫 번째 벤치마크입니다.", children: [
      { id: "raft-basics", title: "Raft 기본 개념", href: "wasm-model-checking/raft/basics/index.html", desc: "분산 시스템과 합의, 리더 선출, 로그 복제와 commit, Figure 2, safety와 liveness를 다룹니다.", children: [
        { id: "raft-ch1", title: "CH1 분산 시스템과 Consensus", href: "wasm-model-checking/raft/basics/ch1.html", desc: "서버를 왜 여러 대 두는지, 무엇이 어려운지, Raft가 이를 어떻게 풀고 왜 모델 체킹 대상인지 살펴봅니다.", status: "done" },
        { id: "raft-ch2", title: "CH2 Leader Election", href: "wasm-model-checking/raft/basics/ch2.html", desc: "세 가지 서버 상태와 heartbeat, election timeout, term을 정리하고, 표가 갈릴 때 어떻게 되는지 살펴봅니다.", status: "done" },
        { id: "raft-ch3", title: "CH3 Log Replication & Commit", href: "wasm-model-checking/raft/basics/ch3.html", desc: "로그와 상태 머신, 과반수 복제와 commit을 정리하고, 리더가 고장 날 때 일어나는 일을 따라갑니다.", status: "done" },
        { id: "raft-ch4", title: "CH4 Raft 상세 알고리즘", href: "wasm-model-checking/raft/basics/ch4.html", desc: "논문 Figure 2의 규칙을 한 줄씩 읽고, Figure 7·8로 꼬인 로그와 commit 규칙을 따라갑니다.", status: "done" },
        { id: "raft-ch5", title: "CH5 Safety, Liveness & Model Checking", href: "wasm-model-checking/raft/basics/ch5.html", desc: "Raft가 지켜야 하는 성질을 정리하고, 이를 LTL 모델 체킹으로 검사하는 방법을 살펴봅니다.", status: "done" },
      ]},
      { id: "willemt", title: "willemt/raft", href: "wasm-model-checking/raft/willemt-raft/index.html", desc: "C로 구현된 Raft 라이브러리를 하네스와 함께 Wasm으로 빌드하고, Maude 네트워크 모델과 연결합니다.", status: "wip", children: [
        { id: "willemt-log", title: "willemt-log.c 읽기", href: "wasm-model-checking/raft/willemt-raft/willemt-log.html", desc: "하네스 willemt-log.c를 원본 줄 순서대로 읽습니다. 서버 준비와 메시지 보내기·받기를 다룹니다.", status: "wip" },
      ]},
    ]},
  ]},
];

const STATUS_LABEL = { done: "정리 완료", wip: "작성 중", planned: "작성 예정" };

(function () {
  const html = document.documentElement;
  const root = html.dataset.root || "";
  const pageId = html.dataset.page || "";

  /* ---------- 테마 ---------- */
  function storedTheme() { try { return localStorage.getItem("theme"); } catch (e) { return null; } }
  function setTheme(t) {
    html.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) { /* 저장 못 해도 화면은 바뀜 */ }
  }
  const saved = storedTheme();
  if (saved === "light" || saved === "dark") html.dataset.theme = saved;

  /* ---------- 트리 도우미 ---------- */
  const flat = [];
  const parentOf = {};
  (function walk(nodes, parent) {
    for (const n of nodes) {
      flat.push(n);
      if (parent) parentOf[n.id] = parent;
      if (n.children) walk(n.children, n);
    }
  })(TREE, null);
  const byId = Object.fromEntries(flat.map(n => [n.id, n]));
  const ancestors = id => { const out = []; let p = parentOf[id]; while (p) { out.unshift(p); p = parentOf[p.id]; } return out; };
  const url = n => root + n.href;
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const openIds = new Set(ancestors(pageId).map(n => n.id).concat(pageId));

  function badge(n) {
    const s = n.href ? n.status : "planned";
    return s ? `<span class="badge badge-${s}">${STATUS_LABEL[s]}</span>` : "";
  }

  function navList(nodes, depth) {
    return `<ul class="tree depth-${depth}">` + nodes.map(n => {
      const current = n.id === pageId;
      const label = n.href
        ? `<a href="${url(n)}"${current ? ' aria-current="page"' : ""}>${esc(n.title)}</a>`
        : `<span class="planned">${esc(n.title)}</span>`;
      if (!n.children) return `<li>${label}</li>`;
      const open = openIds.has(n.id) || depth === 0 && n.id === "wasm";
      return `<li><details${open ? " open" : ""}><summary>${label}</summary>${navList(n.children, depth + 1)}</details></li>`;
    }).join("") + "</ul>";
  }

  /* ---------- 상단 바 + 사이드바 ---------- */
  const header = document.createElement("header");
  header.className = "topbar";
  header.innerHTML = `
    <button class="icon-btn menu-btn" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="sidebar">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <a class="brand" href="${root}index.html"><span class="brand-dot" aria-hidden="true"></span>Minsung’s Study Blog</a>
    <a class="top-link" href="https://minsung-phy.github.io/">Minsung Lee <span aria-hidden="true">↗</span></a>
    <button class="icon-btn theme-btn" type="button" aria-label="다크 모드 전환">
      <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></button>`;
  document.body.prepend(header);

  const aside = document.createElement("aside");
  aside.id = "sidebar";
  aside.className = "sidebar";
  aside.setAttribute("aria-label", "사이트 메뉴");
  aside.innerHTML = `<a class="home-link" href="${root}index.html"${pageId === "home" ? ' aria-current="page"' : ""}>홈</a>${navList(TREE, 0)}<a class="side-link" href="https://minsung-phy.github.io/">Minsung Lee <span aria-hidden="true">↗</span></a>`;
  const layout = document.querySelector(".layout");
  if (layout) layout.prepend(aside);

  const menuBtn = header.querySelector(".menu-btn");
  const scrim = document.createElement("div");
  scrim.className = "scrim";
  document.body.append(scrim);
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  scrim.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  header.querySelector(".theme-btn").addEventListener("click", () => {
    const dark = html.dataset.theme
      ? html.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  });

  /* ---------- 경로 표시 (breadcrumb) ---------- */
  const crumbSlot = document.querySelector("[data-crumbs]");
  if (crumbSlot && byId[pageId]) {
    crumbSlot.innerHTML = [`<a href="${root}index.html">홈</a>`]
      .concat(ancestors(pageId).map(n => n.href ? `<a href="${url(n)}">${esc(n.title)}</a>` : esc(n.title)))
      .join('<span aria-hidden="true">›</span>');
  }

  /* ---------- 가로 카드 한 장 ---------- */
  function rowCard(n, extra) {
    const desc = n.desc ? `<span class="row-desc">${esc(n.desc)}</span>` : "";
    return `<a class="row" href="${url(n)}"><span class="row-main"><span class="row-title">${esc(n.title)}</span>${desc}</span>${badge(n)}${extra || ""}</a>`;
  }

  /* ---------- 하위 글 목록 ---------- */
  document.querySelectorAll("[data-children]").forEach(slot => {
    const node = byId[slot.dataset.children];
    if (!node || !node.children) return;
    slot.classList.add("rows");
    slot.innerHTML = node.children.filter(n => n.href).map(n => rowCard(n)).join("");
  });

  /* ---------- 홈: 주제마다 제목 하나, 그 아래 "글을 모아 둔 항목"(예: Raft 기본 개념)마다 카드 한 장 ---------- */
  const indexSlot = document.querySelector("[data-index]");
  if (indexSlot) {
    const groupsUnder = top => flat.filter(n =>
      n.href && n.children && n.children.some(c => !c.children) && ancestors(n.id).includes(top));
    indexSlot.innerHTML = TREE.map(top => `<section class="topic">
      <h2><a href="${url(top)}">${esc(top.title)}</a></h2>
      <div class="rows">${groupsUnder(top).map(g => {
        const count = g.children.filter(c => c.href && !c.children).length;
        return rowCard(g, `<span class="row-count">${count}편</span>`);
      }).join("")}</div>
    </section>`).join("");
  }

  /* ---------- 이전 / 다음 글 ---------- */
  const pager = document.querySelector("[data-pager]");
  const me = byId[pageId];
  if (pager && me && parentOf[pageId]) {
    const sibs = parentOf[pageId].children.filter(n => n.href);
    const i = sibs.indexOf(me);
    const prev = sibs[i - 1], next = sibs[i + 1];
    pager.innerHTML =
      (prev ? `<a class="pager-prev" href="${url(prev)}"><small>이전 글</small>${esc(prev.title)}</a>` : "<span></span>") +
      (next ? `<a class="pager-next" href="${url(next)}"><small>다음 글</small>${esc(next.title)}</a>` : "<span></span>");
  }

  /* ---------- 글 목차 (오른쪽) ---------- */
  const article = document.querySelector(".prose");
  const tocSlot = document.querySelector(".toc");
  if (article && tocSlot) {
    const heads = [...article.querySelectorAll("h2, h3")].filter(h => h.textContent.trim() && !h.closest("details, .no-toc, .cards, .call-diagram"));
    if (heads.length < 2) { tocSlot.remove(); document.querySelector(".layout")?.classList.add("no-toc-layout"); }
    else {
      heads.forEach((h, i) => { if (!h.id) h.id = "s-" + (i + 1); });
      tocSlot.innerHTML = `<p class="toc-title">이 글의 목차</p><ol>` + heads.map(h =>
        `<li class="toc-${h.tagName.toLowerCase()}"><a href="#${h.id}">${esc(h.dataset.toc || h.textContent.trim())}</a></li>`
      ).join("") + "</ol>";
      const links = new Map([...tocSlot.querySelectorAll("a")].map(a => [a.getAttribute("href").slice(1), a]));
      const spy = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            links.forEach(a => a.classList.remove("active"));
            links.get(e.target.id)?.classList.add("active");
          }
        }
      }, { rootMargin: "-15% 0px -75% 0px" });
      heads.forEach(h => spy.observe(h));
    }
  }

  /* 표는 가로 스크롤 상자에 넣기 */
  document.querySelectorAll(".prose table").forEach(t => {
    if (t.parentElement.classList.contains("table-wrap")) return;
    const w = document.createElement("div");
    w.className = "table-wrap";
    t.replaceWith(w);
    w.append(t);
  });
})();
