/* =============================================================
   LOVE HATE — 화면 전환(해시 라우터), 가사 렌더링, 모바일 메뉴
   - 주소 예: index.html#/game-over , #/1111/lyrics
   - 해시(#) 방식이라 GitHub Pages 하위 경로에서도 새로고침해도 동작합니다.
   ============================================================= */
(function () {
  "use strict";

  document.documentElement.classList.add("js");
  document.body.classList.add("js");

  /* ---------- 1. 라우트 정의 ----------
     path: 주소(#/ 뒤 부분) / view: body[data-view] 값(색 테마) / title: 브라우저 탭 제목 */
  var ROUTES = {
    "/":                 { id: "view-home",            view: "home",             title: "LOVE HATE — HANRORO" },
    "/game-over":        { id: "view-gameover",        view: "game-over",        title: "GAME OVER ? — LOVE HATE" },
    "/game-over/lyrics": { id: "view-gameover-lyrics", view: "game-over-lyrics", title: "GAME OVER ? 가사 — LOVE HATE" },
    "/1111":             { id: "view-1111",            view: "1111",             title: "1111 — LOVE HATE" },
    "/1111/lyrics":      { id: "view-1111-lyrics",     view: "1111-lyrics",      title: "1111 가사 — LOVE HATE" }
  };

  var views = document.querySelectorAll(".view");
  var gnbLinks = document.querySelectorAll(".gnb__link");
  var menuBtn = document.querySelector(".menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");

  function currentPath() {
    var p = location.hash.replace(/^#/, "") || "/";
    if (p.length > 1) p = p.replace(/\/$/, "");
    return ROUTES[p] ? p : "/";
  }

  function render() {
    var path = currentPath();
    var route = ROUTES[path];

    views.forEach(function (v) {
      var on = v.id === route.id;
      v.classList.toggle("is-active", on);
      v.setAttribute("aria-hidden", on ? "false" : "true");
      if ("inert" in v) v.inert = !on;
    });

    document.body.setAttribute("data-view", route.view);
    document.title = route.title;

    // 상단 메뉴: 현재 곡 표시
    gnbLinks.forEach(function (a) {
      var group = a.getAttribute("data-route-group");
      a.setAttribute("aria-current", path.indexOf("/" + group) === 0 ? "true" : "false");
    });

    // 하단·모바일 메뉴: 현재 페이지 표시
    document.querySelectorAll(".view__nav a, .mobile-menu a").forEach(function (a) {
      var target = a.getAttribute("href").replace(/^#/, "");
      if (target === path) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    // 가사 화면에서는 LYRICS 버튼을 '선택됨'으로 표시
    if (/\/lyrics$/.test(path)) {
      var activeView = document.getElementById(route.id);
      var lyricsBtn = activeView && activeView.querySelector(".view__nav a:last-child");
      if (lyricsBtn) lyricsBtn.setAttribute("aria-current", "page");
    }

    closeMenu();
    window.scrollTo(0, 0);
  }

  /* ---------- 2. 가사 렌더링 ----------
     index.html 하단의 <script type="text/plain" id="lyrics-..."> 내용을 읽어
     빈 줄 = 연 구분, '---' = 다음 칸 으로 나눠 그립니다. */
  function renderLyrics() {
    document.querySelectorAll("[data-lyrics-target]").forEach(function (box) {
      var src = document.getElementById(box.getAttribute("data-lyrics-target"));
      if (!src) return;
      var columns = src.textContent.replace(/\r/g, "").trim().split(/\n\s*---\s*\n/);
      box.innerHTML = "";
      columns.forEach(function (colText) {
        var col = document.createElement("div");
        col.className = "lyrics__col";
        colText.trim().split(/\n\s*\n/).forEach(function (stanzaText) {
          var p = document.createElement("p");
          p.className = "lyrics__stanza";
          var span = document.createElement("span");
          stanzaText.trim().split("\n").forEach(function (line, i) {
            if (i > 0) span.appendChild(document.createElement("br"));
            span.appendChild(document.createTextNode(line.trim()));
          });
          p.appendChild(span);
          col.appendChild(p);
        });
        box.appendChild(col);
      });
    });
  }

  /* ---------- 3. 모바일 메뉴 ---------- */
  function openMenu() {
    mobileMenu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "메뉴 닫기");
    document.body.classList.add("menu-open");
    var first = mobileMenu.querySelector("a");
    if (first) first.focus();
  }
  function closeMenu() {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "메뉴 열기");
    document.body.classList.remove("menu-open");
  }
  menuBtn.addEventListener("click", function () {
    if (mobileMenu.hidden) openMenu(); else { closeMenu(); menuBtn.focus(); }
  });
  mobileMenu.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !mobileMenu.hidden) { closeMenu(); menuBtn.focus(); }
  });
  window.matchMedia("(min-width: 769px)").addEventListener("change", function (m) {
    if (m.matches) closeMenu();
  });

  /* ---------- 4. 시작 ---------- */
  renderLyrics();
  window.addEventListener("hashchange", render);
  render();
})();
