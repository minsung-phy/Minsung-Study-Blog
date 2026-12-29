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
  { id: "rewriting-logic", title: "Rewriting Logic", href: "rewriting-logic/index.html", children: [
    { id: "maude", title: "Maude", href: "rewriting-logic/maude/index.html", desc: "Unification, Variant, Narrowing을 중심으로 Maude의 기호 계산을 살펴봅니다.", children: [
      { id: "maude-ch13", title: "Chapter 13 · Unification", href: "rewriting-logic/maude/ch13.html", desc: "Maude의 unification을 절별로 정리합니다.", children: [
        { id: "maude-ch13-1", title: "13.1 Introduction", href: "rewriting-logic/maude/ch13-1.html", desc: "Unification, substitution, MGU를 예제로 정리합니다." },
        { id: "maude-ch13-4-7", title: "13.4.7 Associative with identity (AU) unification examples", href: "rewriting-logic/maude/ch13-4-7.html", desc: "빈 리스트를 항등원으로 두고, 리스트를 맞추는 방법과 중복 답을 제거하는 과정을 살펴봅니다." },
      ]},
      { id: "maude-ch14", title: "Chapter 14 · Variants and Variant Unification", href: "rewriting-logic/maude/ch14.html", desc: "Maude의 variant와 variant unification을 절별로 정리합니다.", children: [
        { id: "maude-ch14-2", title: "14.2 Term variants", href: "rewriting-logic/maude/ch14-2.html", desc: "덧셈과 exclusive-or 예제로 variant가 무엇인지, 그리고 variant가 유한한 이론(FVP)과 무한한 이론이 어떻게 다른지 살펴봅니다." },
        { id: "maude-ch14-3", title: "14.3 Theories currently supported", href: "rewriting-logic/maude/ch14-3.html", desc: "어떤 equation에 [variant]를 붙일 수 있는지 정리합니다." },
        { id: "maude-ch14-4", title: "14.4 The get variants command", href: "rewriting-logic/maude/ch14-4.html", desc: "variant를 구하는 명령 두 개와 예제 세 개를 정리합니다." },
        { id: "maude-ch14-9", title: "14.9 The variant unify command", href: "rewriting-logic/maude/ch14-9.html", desc: "두 term이 같아지는 경우만 찾는 명령을 배우고, 이것으로 rule의 조건을 없애 봅니다." },
      ]},
      { id: "maude-ch15", title: "Chapter 15 · Narrowing", href: "rewriting-logic/maude/ch15.html", desc: "Maude의 narrowing을 절별로 정리합니다.", children: [
        { id: "maude-ch15-1", title: "15.1 Introduction", href: "rewriting-logic/maude/ch15-1.html", desc: "모르는 변수가 있는 term에 rule을 쓰는 narrowing을 덧셈 예제로 정리합니다." },
        { id: "maude-ch15-5", title: "15.5 Theories supported for narrowing reachability", href: "rewriting-logic/maude/ch15-5.html", desc: "어떤 rule에 [narrowing]을 붙일 수 있는지 정리합니다." },
      ]},
    ]},
    { id: "partial-evaluation", title: "Partial Evaluation", href: "rewriting-logic/partial-evaluation.html", desc: "Substitution, Matching & Unification, Rewriting & Narrowing, Variant와 FVP를 거쳐 Partial Evaluation과 Rule Unfolding까지 정리합니다." },
  ]},
  { id: "wasm", title: "Distributed Systems", href: "distributed-systems/index.html", children: [
    { id: "sharded", title: "Sharded Blockchain", href: "distributed-systems/sharded-blockchain/index.html", desc: "state를 샤드로 나눠 처리하는 블록체인입니다. asynchronous 호출 때문에 생기는 reentrancy 버그와 NEAR Intents 사고를 공부했습니다.", children: [
      { id: "sharded-basics", title: "Sharded Blockchain 기본 개념", href: "distributed-systems/sharded-blockchain/basics/index.html", desc: "블록체인과 sharding, 두 구조의 reentrancy 버그, 기존 검증과 한계를 다룹니다.", children: [
        { id: "sharded-ch1", title: "CH1 블록체인과 Sharding", href: "distributed-systems/sharded-blockchain/basics/ch1.html", desc: "블록체인과 smart contract가 무엇인지, 이더리움과 샤드 블록체인이 어떻게 다른지 정리합니다.", status: "done" },
        { id: "sharded-ch2", title: "CH2 Reentrancy 버그", href: "distributed-systems/sharded-blockchain/basics/ch2.html", desc: "이더리움의 synchronous reentrancy와 샤드 블록체인의 asynchronous reentrancy가 어떻게 다른지 살펴봅니다.", status: "done" },
        { id: "sharded-ch3", title: "CH3 기존 검증과 한계", href: "distributed-systems/sharded-blockchain/basics/ch3.html", desc: "이더리움과 샤드 블록체인의 기존 검증 도구를 비교하고 한계를 정리합니다.", status: "done" },
      ]},
      { id: "sharded-near", title: "NEAR", href: "distributed-systems/sharded-blockchain/near/index.html", desc: "NEAR Intents와 asynchronous 호출, 콜백 실패로 생긴 $3.8M 사고를 다룹니다.", children: [
        { id: "near-ch1", title: "CH1 NEAR Intents와 Asynchronous 호출", href: "distributed-systems/sharded-blockchain/near/ch1.html", desc: "NEAR Intents가 무엇인지, promise와 콜백, 토큰 전송 알림이 어떻게 동작하는지 정리합니다.", status: "done" },
        { id: "near-ch2", title: "CH2 $3.8M 사고", href: "distributed-systems/sharded-blockchain/near/ch2.html", desc: "콜백 실패로 유령 잔고가 생긴 NEAR Intents 사고의 메커니즘과 수정을 따라갑니다.", status: "done" },
      ]},
    ]},
    { id: "raft", title: "Raft", href: "distributed-systems/raft/index.html", desc: "합의 알고리즘입니다. 순서에 따라 터지는 분산 버그를 찾는 첫 번째 벤치마크입니다.", children: [
      { id: "raft-basics", title: "Raft 기본 개념", href: "distributed-systems/raft/basics/index.html", desc: "분산 시스템과 합의, 리더 선출, 로그 복제와 commit, Figure 2, safety와 liveness를 다룹니다.", children: [
        { id: "raft-ch1", title: "CH1 분산 시스템과 Consensus", href: "distributed-systems/raft/basics/ch1.html", desc: "서버를 왜 여러 대 두는지, 무엇이 어려운지, Raft가 이를 어떻게 풀고 왜 모델 체킹 대상인지 살펴봅니다.", status: "done" },
        { id: "raft-ch2", title: "CH2 Leader Election", href: "distributed-systems/raft/basics/ch2.html", desc: "세 가지 서버 상태와 heartbeat, election timeout, term을 정리하고, 표가 갈릴 때 어떻게 되는지 살펴봅니다.", status: "done" },
        { id: "raft-ch3", title: "CH3 Log Replication & Commit", href: "distributed-systems/raft/basics/ch3.html", desc: "로그와 상태 머신, 과반수 복제와 commit을 정리하고, 리더가 고장 날 때 일어나는 일을 따라갑니다.", status: "done" },
        { id: "raft-ch4", title: "CH4 Raft 상세 알고리즘", href: "distributed-systems/raft/basics/ch4.html", desc: "논문 Figure 2의 규칙을 한 줄씩 읽고, Figure 7·8로 꼬인 로그와 commit 규칙을 따라갑니다.", status: "done" },
        { id: "raft-ch5", title: "CH5 Safety, Liveness & Model Checking", href: "distributed-systems/raft/basics/ch5.html", desc: "Raft가 지켜야 하는 성질을 정리하고, 이를 LTL 모델 체킹으로 검사하는 방법을 살펴봅니다.", status: "done" },
      ]},
      { id: "willemt", title: "willemt/raft", href: "distributed-systems/raft/willemt-raft/index.html", desc: "C로 구현된 Raft 라이브러리를 하네스와 함께 Wasm으로 빌드하고, Maude 네트워크 모델과 연결합니다.", status: "wip", children: [
        { id: "net-begin-example", title: "예제 따라가기: 투표 요청 한 번 왕복", href: "distributed-systems/raft/willemt-raft/net-begin.html", desc: "서버 1의 투표 요청 하나가 willemt-log.c, host.maude, net.maude를 거쳐 서버 2에 도착하고, 서버 1이 리더가 될 때까지 실제 실행 값으로 따라갑니다.", status: "wip" },
        { id: "net-rules", title: "net.maude 대표 rule 이해하기", href: "distributed-systems/raft/willemt-raft/net-rules.html", desc: "다음에 일어날 일을 정하는 rule 7개(tick, deliver, client, drop, dup, partition, recover)를 예제 상태로 하나씩 봅니다.", status: "wip" },
        { id: "willemt-log", title: "willemt-log.c 읽기", href: "distributed-systems/raft/willemt-raft/willemt-log.html", desc: "willemt-log.c가 하는 일을 살펴보고, 받은 투표 요청이 Raft 함수에 전달되는 코드를 읽습니다.", status: "wip" },
        { id: "driver-maude", title: "driver.maude 읽기", href: "distributed-systems/raft/willemt-raft/driver.html", desc: "export 호출을 Wasm 의미론으로 실행하고, import를 만나면 host.maude에 넘겨 결과를 다시 끼워 넣는 과정을 실제 실행 값으로 읽습니다.", status: "wip" },
        { id: "host-maude", title: "host.maude 읽기", href: "distributed-systems/raft/willemt-raft/host.html", desc: "Raft가 바깥에 맡기는 일(import 10개)을 운영체제 대신 Maude가 처리하는 방법을 실제 프로그램과 비교하며 읽습니다.", status: "wip" },
        { id: "net-maude", title: "net.maude 읽기", href: "distributed-systems/raft/willemt-raft/net.html", desc: "메시지 전송, 시간, 클라이언트 요청, 네트워크 고장을 나누는 rule을 상태 변화 예시로 읽습니다.", status: "wip" },
        { id: "willemt-bugs", title: "willemt/raft 버그", href: "distributed-systems/raft/willemt-raft/bugs/index.html", desc: "willemt/raft에서 찾은 버그를 하나씩 이해하고, 모델 체킹으로 검증하는 방법을 정리합니다.", status: "wip", children: [
          { id: "willemt-bug1", title: "버그 1: Incorrectly appending log entries", href: "distributed-systems/raft/willemt-raft/bugs/bug1.html", desc: "스냅샷으로 지운 로그 엔트리를 다시 붙여 팔로워 로그가 리더보다 길어지는 버그입니다.", status: "wip" },
          { id: "willemt-bug2", title: "버그 2: Inconsistent committed log", href: "distributed-systems/raft/willemt-raft/bugs/bug2.html", desc: "스냅샷 대신 빈 AE를 보내, 같은 위치에 서버마다 다른 명령이 커밋되는 버그입니다.", status: "wip" },
          { id: "willemt-bug4", title: "버그 4: Current term not monotonic", href: "distributed-systems/raft/willemt-raft/bugs/bug4.html", desc: "스냅샷을 받은 서버가 자기 서버 term을 마지막 엔트리 term으로 덮어써서 term이 줄어드는 버그입니다.", status: "wip" },
        ]},
      ]},
    ]},
    { id: "crdt", title: "CRDT", href: "distributed-systems/crdt/index.html", desc: "여러 곳에서 각자 고쳐도 결국 같은 내용이 되는 자료구조입니다. 업데이트 도착 순서에 따라 터지는 버그를 찾는 벤치마크입니다.", children: [
      { id: "crdt-basics", title: "1. CRDT 기본 개념", href: "distributed-systems/crdt/basics.html", desc: "CRDT가 무엇인지, Raft와 무엇이 다른지, 업데이트가 순서를 건너뛰어 올 때 어떻게 되는지, 어떤 버그가 생기는지 살펴봅니다.", status: "wip" },
      { id: "crdt-libraries", title: "2. yrs, automerge, loro", href: "distributed-systems/crdt/libraries.html", desc: "CRDT 라이브러리가 하는 일, yrs·automerge·loro가 무엇인지, 앞선 업데이트가 있는지 어떻게 아는지 살펴봅니다.", status: "wip" },
      { id: "crdt-yrs", title: "3. yrs: Wasm으로 만들기부터 모델 체킹까지", href: "distributed-systems/crdt/yrs.html", desc: "yrs를 Wasm으로 빌드해 Maude로 옮기는 과정, 하네스, 손으로 모델링한 환경, 기존 버그 세 개의 search, liveness 계획을 살펴봅니다.", status: "wip" },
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
      const open = openIds.has(n.id) || depth === 0;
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
    <button class="icon-btn theme-btn" type="button" aria-label="다크 모드 전환">
      <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></button>`;
  document.body.prepend(header);

  const aside = document.createElement("aside");
  aside.id = "sidebar";
  aside.className = "sidebar";
  aside.setAttribute("aria-label", "사이트 메뉴");
  aside.innerHTML = `<a class="home-link" href="${root}index.html"${pageId === "home" ? ' aria-current="page"' : ""}>홈</a>${navList(TREE, 0)}`;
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

  /* ---------- 홈: 주제마다 제목 하나, 그 바로 아래 항목(예: Raft)마다 카드 한 장 ---------- */
  const indexSlot = document.querySelector("[data-index]");
  if (indexSlot) {
    const postCount = n => n.children ? n.children.reduce((k, c) => k + postCount(c), 0) : (n.href ? 1 : 0);
    indexSlot.innerHTML = TREE.map(top => `<section class="topic">
      <h2><a href="${url(top)}">${esc(top.title)}</a></h2>
      <div class="rows">${(top.children || []).filter(n => n.href).map(n =>
        rowCard(n, `<span class="row-count">${postCount(n)}편</span>`)).join("")}</div>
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
  /* ---------- 코드 색칠: C, Maude, 셸 ----------
     <pre><code>의 글자 노드만 바꿔서 줄 번호, 줄 앵커(id), 링크는 그대로 둡니다.
     언어는 class="language-c|maude|shell"이 있으면 그것을, 없으면 내용으로 고릅니다.
     language-text이거나 어느 쪽인지 모르면 색칠하지 않습니다. */
  const ID = "[A-Za-z_][A-Za-z0-9_]*";
  const HL_RULES = {
    c: [
      [/\/\*/y, "com", "block"],
      [/\/\/[^\n]*/y, "com"],
      [/"(?:\\.|[^"\\\n])*"/y, "str"],
      [/'(?:\\.|[^'\\\n])*'/y, "str"],
      [/#\s*[a-z]+/y, "pre"],
      [/\b(?:if|else|for|while|do|switch|case|default|break|continue|return|goto|sizeof|typedef|struct|union|enum|static|const|extern|volatile|inline|unsigned|signed|assert)\b/y, "kw"],
      [/\b(?:void|int|long|short|char|float|double|bool|[a-z_][a-z0-9_]*_t)\b/y, "type"],
      [/\b[A-Z][A-Z0-9_]{2,}\b/y, "const"],
      [/\b(?:0x[0-9a-fA-F]+|\d+)[uUlL]*\b/y, "num"],
      [new RegExp(ID + "(?=\\s*\\()", "y"), "fn"],
      [new RegExp(ID, "y"), null],
    ],
    maude: [
      [/(?:---|\*\*\*)[^\n]*/y, "com"],
      [/"(?:\\.|[^"\\\n])*"/y, "str"],
      [/\[[A-Za-z][\w-]*\](?=\s*:)/y, "label"],
      [/'[A-Za-z_][\w-]*/y, "const"],
      [/\b(?:f?mod|f?th|view|endf?m|endf?th|endv|is|protecting|including|extending|sorts?|subsorts?|ops?|vars?|c?eq|c?rl|c?mb|if|owise|load|sload|red|reduce|rew|rewrite|frew|search|such|that|in|set|show|print|quit|then|else|fi|and|or|not)\b/y, "kw"],
      [/\b(?:ctor|assoc|comm|idem|id|frozen|memo|special|strat|prec|gather|format|nonexec|iter|ditto|label|unbounded)\b/y, "attr"],
      [/=>|:=|=\/=|==|\/\\|~>|->|\|=|<>|\[\]/y, "op"],
      [/\b\d+\b/y, "num"],
      [/[a-z][A-Za-z0-9_-]*(?=\()/y, "fn"],
      [/[A-Z][A-Za-z0-9_-]*(?::[A-Z][A-Za-z0-9_\[\]-]*)?/y, "type"],
      [/[a-z][A-Za-z0-9_-]*/y, null],
    ],
    shell: [
      [/#[^\n]*/y, "com"],
      [/"(?:\\.|[^"\\\n])*"|'[^'\n]*'/y, "str"],
      [/--?[A-Za-z][\w-]*/y, "attr"],
      [/\b\d+\b/y, "num"],
      [/[A-Za-z_.\/][\w.\/-]*/y, null],
    ],
  };

  function guessLang(code) {
    const m = (code.className.match(/language-(\w+)/) || [])[1];
    if (m) return m === "sh" || m === "bash" ? "shell" : m;
    const head = code.closest(".src")?.querySelector(".src-head")?.textContent || "";
    if (/\.maude\b/.test(head)) return "maude";
    if (/\.c\b/.test(head)) return "c";
    const summary = code.closest(".full-source")?.querySelector("summary")?.textContent || "";
    if (/\.maude\b/.test(summary)) return "maude";
    if (/\.c\b/.test(summary)) return "c";
    const rows = code.querySelectorAll(".line");
    const lines = (rows.length ? [...rows].map(r => (r.querySelector(".source") || r).textContent) : code.textContent.split("\n"))
      .map(l => l.trim()).filter(Boolean);
    let maude = 0, c = 0, shell = 0;
    for (const l of lines) {
      if (/^(c?eq|c?rl|ops?|vars?|sorts?|subsorts?|f?mod|endf?m|protecting|including|s?load|red|search|---)\b/.test(l) || /\s\.$/.test(l)) maude++;
      if (/[;{}]$/.test(l) || /^(#include|#define|\/\*|\/\/|static|int|void|return|if|for|case|switch|EXPORT|IMPORT|struct)\b/.test(l)) c++;
      if (/^(python3?|maude|git|cd|ls|make|clang|\.\/)\b/.test(l)) shell++;
    }
    const best = Math.max(maude, c, shell);
    if (best === 0) return null;
    return best === maude ? "maude" : best === c ? "c" : "shell";
  }

  function paint(code, lang) {
    const rules = HL_RULES[lang];
    if (!rules) return;
    const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest(".num, .hl") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let inBlock = false;   /* inside a C block comment that started in an earlier text node */
    for (const node of nodes) {
      const s = node.data, frag = document.createDocumentFragment();
      let i = 0, plain = "";
      const flush = () => { if (plain) { frag.append(plain); plain = ""; } };
      const emit = (text, cls) => {
        if (!cls) { plain += text; return; }
        flush();
        const span = document.createElement("span");
        span.className = "hl hl-" + cls;
        span.textContent = text;
        frag.append(span);
      };
      while (i < s.length) {
        if (inBlock) {
          const end = s.indexOf("*/", i);
          const j = end < 0 ? s.length : end + 2;
          emit(s.slice(i, j), "com");
          if (end >= 0) inBlock = false;
          i = j;
          continue;
        }
        let hit = false;
        for (const [re, cls, mode] of rules) {
          re.lastIndex = i;
          const m = re.exec(s);
          if (!m || !m[0]) continue;
          if (mode === "block") { inBlock = true; break; }
          emit(m[0], cls);
          i += m[0].length;
          hit = true;
          break;
        }
        if (inBlock || hit) continue;
        emit(s[i], null);
        i++;
      }
      flush();
      if (frag.childNodes.length !== 1 || frag.firstChild.nodeType !== 3) node.replaceWith(frag);
    }
  }

  document.querySelectorAll(".prose pre > code").forEach(code => {
    const lang = guessLang(code);
    if (lang && lang !== "text") { code.dataset.lang = lang; paint(code, lang); }
  });
})();
