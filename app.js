(() => {
  const C = window.내용, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  // 영어판은 content-en.js의 말로 덮어쓴다
  const T = {
    제목: C.이름 + " 포트폴리오", 네이버메일: "네이버 메일", 구글메일: "구글 메일", 디스코드: "디스코드", 그룹: "로블록스 그룹", 공개한게임: "공개한 게임",
    바뀜: (view, first) => `${view}에 맞췄습니다. 첫 작품은 ${first}입니다.`, 없음: "없음", 복사: "이 보기 링크 복사", 복사함: "복사했습니다", 복사하세요: "이 주소를 복사하세요",
    ...C.말,
  };

  // 이름
  $("#name").textContent = C.이름;
  $("[data-name]").textContent = C.이름;
  $(".handle").textContent = C.아이디;
  document.title = T.제목;

  // 이름을 칸 너비에 꼭 맞춘다
  const fit = () => [["#name", ".hero-side"], ["[data-name]", ".foot"]].forEach(([s, b]) => {
    const el = $(s), box = $(b), hero = getComputedStyle(box).display === "contents" ? $(".hero") : box, cs = getComputedStyle(s === "#name" ? hero : el);
    const room = hero.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const range = document.createRange(); range.selectNodeContents(el);
    el.style.animation = "none"; el.style.fontSize = "100px";
    const w = range.getBoundingClientRect().width;
    el.style.fontSize = Math.min(100 * room / (w + 3), s === "#name" ? (innerWidth < 900 ? innerWidth * .42 : innerHeight * .38) : innerHeight * .62) + "px"; el.style.animation = "";
  });
  fit(); addEventListener("resize", fit); document.fonts?.ready.then(fit);

  const works = $("#works"), row = $("#viewerRow");
  $$("[data-work]").forEach((w) => { if (C.보이기[w.dataset.work] === false) w.remove(); });

  // 메뉴: 주소에 #표시를 남기지 않고 그 자리로 간다
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const to = $(a.getAttribute("href"));
    if (!to || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    to.scrollIntoView({ behavior: still ? "auto" : "smooth" });
    to.tabIndex = -1; to.focus({ preventScroll: true });
  }));

  // 용도 고르기
  for (const [key, v] of Object.entries(C.보기)) {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.view = key; b.textContent = v.버튼;
    b.onclick = () => show(key, true);
    row.append(b);
  }

  function contact(v) {
    const list = $("#contactList"), c = C.연락처, rows = [];
    for (const [name, mail] of [[T.네이버메일, c.네이버메일], [T.구글메일, c.구글메일]])
      if (mail) rows.push([name, mail, `mailto:${mail}?subject=${encodeURIComponent(v.메일제목)}`]);
    if (c.디스코드) rows.push([T.디스코드, c.디스코드]);
    if (c.깃허브) rows.push(["GitHub", c.깃허브.replace(/^https?:\/\//, ""), c.깃허브]);
    rows.push(["Harborlight Studio", T.그룹, "https://www.roblox.com/communities/513568474"]);
    rows.push(["Build a Hotel", T.공개한게임, "https://www.roblox.com/games/96193887413080"]);
    list.replaceChildren(...rows.map(([name, text, href], i) => {
      const li = document.createElement("li"), a = document.createElement(href ? "a" : "div");
      if (href) { a.href = href; if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; } }
      if (i === 0) a.className = "main";
      const b = document.createElement("b"), s = document.createElement("span");
      b.textContent = name; s.textContent = text; a.append(b, s); li.append(a);
      return li;
    }));
  }

  function show(key, byUser) {
    const v = C.보기[key];
    $$("button", row).forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === key));
    $("#intro").textContent = v.소개;
    const want = v.순서.map((id) => document.getElementById(id)).filter(Boolean);
    if (want.some((el, i) => el !== $$("[data-work]", works)[i])) works.append(...want);
    $$("[data-note]").forEach((p) => { p.textContent = C.맡은일[p.dataset.note][key]; });
    $("#h-services").textContent = v.제목;
    $("#jobs").replaceChildren(...v.일.map(([t, d]) => {
      const div = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = t; dd.textContent = d; div.append(dt, dd);
      return div;
    }));
    $("#h-contact").textContent = v.연락제목;
    $("#contactText").textContent = v.연락글;
    contact(v);
    const lang = $(".lang");
    if (lang) lang.href = lang.getAttribute("href").split("?")[0] + "?for=" + key;

    const old = $("#heroPic");
    if (old.getAttribute("src") === v.그림) old.style.objectPosition = v.그림위치 || "";
    if (old.getAttribute("src") !== v.그림) {
      const next = old.cloneNode();
      next.src = v.그림; next.alt = v.그림설명; next.style.objectPosition = v.그림위치 || "";
      old.removeAttribute("id"); old.alt = "";
      old.before(next);
      if (byUser && !still) { old.classList.add("leaving"); setTimeout(() => old.remove(), 600); } else old.remove();
    }
    if (byUser) {
      const first = $("[data-work] h2", works);
      $("#viewerNote").textContent = T.바뀜(v.버튼, first ? first.textContent : T.없음);
      try { history.replaceState(null, "", "?for=" + key); } catch { /* 파일로 열었을 때 막히는 브라우저가 있다 */ }
    }
  }

  const asked = new URLSearchParams(location.search).get("for");
  let current = C.보기[asked] ? asked : C.기본 || "roblox";
  show(current, false);
  row.addEventListener("click", (e) => { if (e.target.dataset.view) current = e.target.dataset.view; });

  $("#copyLink").onclick = async (e) => {
    const link = location.href.split(/[?#]/)[0] + "?for=" + current, btn = e.currentTarget;
    try { await navigator.clipboard.writeText(link); btn.textContent = T.복사함; }
    catch { prompt(T.복사하세요, link); }
    setTimeout(() => { btn.textContent = T.복사; }, 2000);
  };

  // 호텔: 읽는 글에 맞춰 멈춰 있는 그림을 바꾼다
  const beats = $$(".beat"), shots = $$(".stage img");
  const beatWatch = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) shots.forEach((s, i) => s.classList.toggle("on", i === beats.indexOf(e.target)));
  }), { rootMargin: "-50% 0px -50% 0px" });
  beats.forEach((b) => beatWatch.observe(b));

  // 플레이 영상: 고른 영상을 같은 자리에서 바로 재생한다
  const film = $("#filmVideo"), clips = $$(".film-row a");
  clips.forEach((a) => a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (!a.hasAttribute("aria-current")) {
      clips.forEach((b) => b.removeAttribute("aria-current"));
      a.setAttribute("aria-current", "true");
      film.poster = a.dataset.poster;
      film.src = a.getAttribute("href");
    }
    film.play().catch(() => {});
  }));

  // 모션 영상: 화면에 보일 때만 소리 없이 되풀이한다
  const loops = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: .35 });
  if (!still) $$(".loop").forEach((v) => loops.observe(v));

  // 들어오는 움직임
  const groups = [".proof", ".proof ul", ".hotel-more", ".wreck-text", ".wreck-more", ".folk", ".folk-text", ".fish", ".beat", ".aqua-head", ".dive", ".aqua .row", ".pvp-text", ".pvp-grid", ".hover-text", ".phones", ".glow-cap", ".glow-grid", ".glow-shots", ".recoil-head", ".recoil-top", ".recoil-grid", ".motion-grid", ".motion-text", ".mob-text", ".dance-grid", ".dance-text", ".dance-stage", ".models-head", ".swords", ".machines", ".services-grid", ".how-head", ".how-list", ".contact-grid"];
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); }
  }), { rootMargin: "0px 0px -6% 0px" });
  // 화면 바로 아래까지 왔을 때만 숨긴다. 그보다 먼 내용은 늘 보이는 상태라 빈 화면이 생기지 않는다.
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    if (e.boundingClientRect.top > innerHeight) { e.target.classList.add("in"); seen.observe(e.target); }
  }), { rootMargin: "0px 0px 50% 0px" });
  if (!still) groups.forEach((g) => $$(g).forEach((box) => [...box.children].forEach((el, i) => {
    el.style.setProperty("--i", Math.min(i, 5)); near.observe(el);
  })));

  // 마우스로 끌어 보기
  $$(".row").forEach((r) => {
    let x = 0, from = 0, on = false;
    r.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; on = true; x = e.clientX; from = r.scrollLeft; r.classList.add("drag"); e.preventDefault(); r.focus({ preventScroll: true }); });
    addEventListener("pointermove", (e) => { if (on) r.scrollLeft = from - (e.clientX - x); });
    addEventListener("pointerup", () => { on = false; r.classList.remove("drag"); });
  });
})();
