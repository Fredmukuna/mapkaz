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
  const index = $("#index");
  index.innerHTML = PROJECTS.map((p, i) => `
    <li data-field="${esc(p.field)}">
      <button type="button" data-i="${i}" aria-haspopup="dialog">
        <span class="yr">${esc(p.year)}</span>
        <span class="nm">${esc(p.name)}</span>
        <span class="fd">${esc(p.field)}</span>
      </button>
    </li>`).join("") + `<li class="index-empty" hidden>No projects in this field yet.</li>`;

  function showPreview(i) {
    const p = PROJECTS[i];
    $("#preview-art").innerHTML = ART[p.art];
    $("#preview-text").textContent = p.summary;
    index.querySelectorAll("button").forEach((b) => b.classList.toggle("is-active", +b.dataset.i === i));
  }
  index.addEventListener("pointerover", (e) => { const b = e.target.closest("button"); if (b) showPreview(+b.dataset.i); });
  index.addEventListener("focusin", (e) => { const b = e.target.closest("button"); if (b) showPreview(+b.dataset.i); });
  index.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openDrawer(+b.dataset.i, b); });
  showPreview(0);

  /* Filter */
  const filter = $("#filter");
  filter.innerHTML = FIELDS.map((f, i) => `<button type="button" aria-pressed="${i === 0}">${esc(f)}</button>`).join("");
  filter.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    filter.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const f = b.textContent;
    let first = -1, shown = 0;
    index.querySelectorAll("li[data-field]").forEach((li) => {
      const show = f === "All" || li.dataset.field === f;
      li.hidden = !show;
      if (show) { shown++; if (first < 0) first = +li.querySelector("button").dataset.i; }
    });
    $(".index-empty", index).hidden = shown > 0;
    if (first >= 0) showPreview(first);
  });

  /* ---------- Case study drawer ---------- */
  const drawer = $("#drawer"), scrim = $("#scrim");
  let current = 0, opener = null;

  function fillDrawer(i) {
    const p = PROJECTS[i]; current = i;
    $("#d-art").innerHTML = ART[p.art];
    $("#d-meta").textContent = `${p.field}, ${p.year}`;
    $("#d-title").textContent = p.name;
    $("#d-problem").textContent = p.problem;
    $("#d-build").textContent = p.build;
    $("#d-result").textContent = p.result;
    $("#d-tags").innerHTML = p.tags.map((t) => `<li>${esc(t)}</li>`).join("");
    drawer.scrollTop = 0;
  }
  function openDrawer(i, from) {
    opener = from || null;
    fillDrawer(i);
    drawer.hidden = false; scrim.hidden = false;
    document.body.style.overflow = "hidden";
    $("#d-close").focus();
  }
  function closeDrawer() {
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
      const f = drawer.querySelectorAll("button, a[href]");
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
