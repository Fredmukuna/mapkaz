/* Page behaviour: renders content from data.js and wires up interactions. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Profile ---------- */
  $("#fact-location").textContent = PROFILE.location;
  $("#fact-status").innerHTML = `<span class="status-dot" aria-hidden="true"></span>${esc(PROFILE.status)}`;
  const emailLink = $("#email-link");
  emailLink.textContent = PROFILE.email;
  emailLink.href = `mailto:${PROFILE.email}`;
  $("#links").innerHTML = PROFILE.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("");
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Projects ---------- */
  const canHover = matchMedia("(hover: hover)").matches;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const meta = (p) => [p.field, p.year, p.clips.length > 1 ? `${p.clips.length} clips` : ""].filter(Boolean).join(", ");

  const grid = $("#grid");
  grid.innerHTML = PROJECTS.map((p, i) => `
    <li data-field="${esc(p.field)}">
      <button type="button" class="card" data-i="${i}" aria-haspopup="dialog">
        <span class="card-art">
          <img src="${esc(p.clips[0].poster)}" alt="" loading="lazy">
          <video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-src="${esc(p.clips[0].src)}"></video>
          <span class="play-badge" aria-hidden="true">Watch</span>
        </span>
        <span class="card-name">${esc(p.name)}</span>
        <span class="card-meta">${esc(meta(p))}</span>
      </button>
    </li>`).join("");
  grid.addEventListener("click", (e) => { const b = e.target.closest(".card"); if (b) openDrawer(+b.dataset.i, b); });

  /* On hover, the card plays its first clip silently (desktop only, not with reduced motion) */
  if (canHover && !reduceMotion) {
    grid.querySelectorAll(".card").forEach((card) => {
      const v = card.querySelector("video");
      const start = () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => card.classList.add("is-playing")).catch(() => {}); };
      const stop = () => { v.pause(); card.classList.remove("is-playing"); };
      card.addEventListener("pointerenter", start);
      card.addEventListener("pointerleave", stop);
      card.addEventListener("focus", start);
      card.addEventListener("blur", stop);
    });
  }

  /* Filter */
  const filter = $("#filter");
  filter.innerHTML = FIELDS.map((f, i) => `<button type="button" aria-pressed="${i === 0}">${esc(f)}</button>`).join("");
  filter.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    filter.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const f = b.textContent;
    let shown = 0;
    grid.querySelectorAll("li").forEach((li) => {
      const show = f === "All" || li.dataset.field === f;
      li.hidden = !show; if (show) shown++;
    });
    $("#grid-empty").hidden = shown > 0;
  });

  /* ---------- What I build ---------- */
  $("#band-line").textContent = STATEMENT;
  $("#big-list").innerHTML = SERVICES.map((sv) => {
    const n = PROJECTS.filter((p) => p.field === sv.field).length;
    return `<li><button type="button" data-field="${esc(sv.field)}">
      <span class="big-label">${esc(sv.label)}</span>
      <span class="big-count">${n} ${n === 1 ? "project" : "projects"}</span>
    </button></li>`;
  }).join("");
  $("#big-list").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const target = [...filter.querySelectorAll("button")].find((x) => x.textContent === b.dataset.field);
    if (target) target.click();
    document.getElementById("projects").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  /* ---------- Case study drawer ---------- */
  const drawer = $("#drawer"), scrim = $("#scrim");
  let current = 0, opener = null;

  const dVideo = $("#d-video");
  function showClip(p, c) {
    const clip = p.clips[c];
    dVideo.poster = clip.poster;
    dVideo.src = clip.src;
    dVideo.setAttribute("aria-label", `${p.name}, clip ${c + 1} of ${p.clips.length}`);
    $("#d-clips").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", String(k === c)));
  }
  function fillDrawer(i) {
    const p = PROJECTS[i]; current = i;
    grid.querySelectorAll("video").forEach((v) => v.pause());
    $("#d-clips").innerHTML = p.clips.length > 1
      ? p.clips.map((_, c) => `<button type="button" aria-pressed="false">Clip ${c + 1}</button>`).join("") : "";
    $("#d-clips").hidden = p.clips.length < 2;
    showClip(p, 0);
    $("#d-meta").textContent = meta(p);
    $("#d-title").textContent = p.name;
    $("#d-what").textContent = p.what;
    $("#d-build").textContent = p.build;
    $("#d-shows").textContent = p.shows;
    $("#d-tags").innerHTML = p.tags.map((t) => `<li>${esc(t)}</li>`).join("");
    drawer.scrollTop = 0;
  }
  $("#d-clips").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const c = [...$("#d-clips").children].indexOf(b);
    showClip(PROJECTS[current], c);
    dVideo.play().catch(() => {});
  });
  function openDrawer(i, from) {
    opener = from || null;
    fillDrawer(i);
    drawer.hidden = false; scrim.hidden = false;
    document.body.style.overflow = "hidden";
    $("#d-close").focus();
  }
  function closeDrawer() {
    dVideo.pause();
    drawer.hidden = true; scrim.hidden = true;
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  $("#d-close").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  $("#d-next").addEventListener("click", () => fillDrawer((current + 1) % PROJECTS.length));
  $("#d-prev").addEventListener("click", () => fillDrawer((current - 1 + PROJECTS.length) % PROJECTS.length));
  document.addEventListener("keydown", (e) => {
    if (drawer.hidden) return;
    if (e.key === "Escape") closeDrawer();
    if (e.key === "Tab") {   // keep focus inside the drawer
      const f = drawer.querySelectorAll("button:not([hidden] *), a[href], video");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Parts list ---------- */
  $("#parts-body").innerHTML = PARTS.map((p, i) => `
    <tr><td>${String(i + 1).padStart(2, "0")}</td><td>${esc(p.part)}</td><td>${esc(p.tools)}</td></tr>`).join("");

  /* ---------- Timeline ---------- */
  $("#timeline").innerHTML = TIMELINE.map((t) => `
    <li class="${t.edu ? "edu" : ""}">
      <div class="tl-year">${esc(t.years)}</div>
      <div>
        <div class="tl-role">${esc(t.role)}</div>
        <div class="tl-org">${esc(t.org)}</div>
        <p class="tl-desc">${esc(t.desc)}</p>
      </div>
    </li>`).join("");

  /* ---------- Contact ---------- */
  $("#copy-email").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); toast("Email copied"); }
    catch { toast(`Copy this address: ${PROFILE.email}`); }
  });

  const form = $("#form");
  const rules = {
    "f-name": (v) => v.trim() ? "" : "Enter your name.",
    "f-email": (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter an email address like name@example.com.",
    "f-msg": (v) => v.trim().length >= 10 ? "" : "Tell Mapalo a little about the project (at least 10 characters).",
  };
  function check(id) {
    const el = document.getElementById(id), msg = rules[id](el.value);
    document.getElementById("e-" + id.slice(2)).textContent = msg;
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }
  Object.keys(rules).forEach((id) => document.getElementById(id).addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") check(id);
  }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }
    // MVP: opens the visitor's email app with the message filled in.
    const d = new FormData(form);
    const subject = encodeURIComponent(`Project enquiry from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    $("#form-status").textContent = "Your email app should open with the message ready to send.";
  });

  /* ---------- 3D animation: plays when on screen, pausable ---------- */
  const mv = $("#motion-video"), mt = $("#motion-toggle");
  if (mv && mt) {
    let userPaused = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setLabel = () => { const paused = mv.paused; mt.textContent = paused ? "Play" : "Pause"; mt.setAttribute("aria-pressed", String(paused)); };
    mv.addEventListener("play", setLabel); mv.addEventListener("pause", setLabel);
    mt.addEventListener("click", () => {
      if (mv.paused) { userPaused = false; mv.play().catch(() => {}); } else { userPaused = true; mv.pause(); }
    });
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !userPaused) mv.play().catch(() => {}); else if (!en.isIntersecting) mv.pause();
    }, { threshold: 0.35 }).observe(mv);
    setLabel();
  }

  /* ---------- Current section in nav ---------- */
  const navLinks = [...document.querySelectorAll("#nav-list a:not(.nav-cta)")];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  function markCurrent() {
    let cur = sections[0];
    sections.forEach((sec) => { if (sec.getBoundingClientRect().top < window.innerHeight * 0.35) cur = sec; });
    navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + cur.id));
  }
  addEventListener("scroll", markCurrent, { passive: true }); markCurrent();

  /* ---------- Mobile nav ---------- */
  const toggle = $(".nav-toggle"), list = $("#nav-list");
  toggle.addEventListener("click", () => {
    const open = list.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
  list.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { list.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "Menu"; }
  });
})();
