{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const src = n => `assets/${n}.webp`;
const framed = window.self !== window.top;            // true inside Google Sites
const here = document.body.dataset.page;
document.documentElement.classList.toggle("framed", framed);

/* Section links: page files on their own, real site addresses (new tab) inside Google Sites */
const link = k => { const [, file, path] = YW.pages[k]; return framed || !file ? `href="${YW.site + path}" target="${framed ? "_blank" : "_self"}"` : `href="${file}"`; };
const social = Object.entries(YW.social).map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join("");

document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">Skip to content</a>
<header class="bar"><div class="in"><a class="mark" href="${YW.site}/home"><img src="assets/logo.png" alt=""><span>YEADWORKS<small>@architect.nirzhar</small></span></a>
<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main"><ul>${Object.entries(YW.pages).map(([k, p]) => `<li><a ${link(k)}${k === here ? ' aria-current="page"' : ""}>${esc(p[0])}</a></li>`).join("")}</ul></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><div class="wrap"><strong>Yead Rahman Nirzhar</strong><ul>${social}</ul>
<small>Unauthorized use or duplication of this material without permission from this site's owner is strictly prohibited. © ${new Date().getFullYear()} Yead Rahman Nirzhar. All rights reserved.</small></div></footer>
<dialog class="light" aria-label="Viewer"><div class="top"><span class="count" aria-live="polite"></span><button class="x">Close</button></div><div class="stage"></div>
<div class="cap"><button class="x prev">Previous</button><p></p><button class="x next">Next</button></div></dialog>`);

const menu = $(".menu"), nav = $("#nav");
const setMenu = o => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });

/* Lightbox: Escape closes, arrow keys move, focus returns to the opener (native dialog) */
const light = $(".light"); let set = [], at = 0;
const show = i => {
  at = (i + set.length) % set.length; const [n, cap, sub] = set[at];
  $(".stage", light).innerHTML = `<img src="${src(n)}" alt="${esc(cap)}">`;
  $(".cap p", light).innerHTML = esc(cap) + (sub ? `<span>${esc(sub)}</span>` : "");
  $(".count", light).textContent = `${at + 1} of ${set.length}`;
};
const openLight = (list, i) => { set = list; $$(".prev,.next", light).forEach(b => b.hidden = list.length < 2); show(i); light.showModal(); };
const playVideo = (id, title) => {
  set = []; $$(".prev,.next", light).forEach(b => b.hidden = true); $(".count", light).textContent = "";
  $(".stage", light).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1" title="${esc(title)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  $(".cap p", light).innerHTML = `${esc(title)}<span><a style="color:inherit" href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}" target="_blank" rel="noopener">Watch on YouTube</a></span>`;
  light.showModal();
};
$(".top .x", light).onclick = () => light.close();
$(".prev", light).onclick = () => show(at - 1);
$(".next", light).onclick = () => show(at + 1);
light.addEventListener("close", () => $(".stage", light).innerHTML = "");
light.addEventListener("keydown", e => { if (set.length > 1) { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); } });
light.addEventListener("click", e => { if (e.target.classList.contains("stage")) light.close(); });

/* Respect reduced motion in the hero loops */
if (matchMedia("(prefers-reduced-motion:reduce)").matches) $$("video").forEach(v => { v.autoplay = false; v.pause(); });

/* Tabs with arrow keys */
$$("[role=tablist]").forEach(tl => {
  const t = $$("[role=tab]", tl);
  const pick = b => t.forEach(x => { const on = x === b; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
  t.forEach((b, i) => { b.onclick = () => pick(b); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = t[(i + d + t.length) % t.length]; pick(n); n.focus(); e.preventDefault(); } }; });
  pick(t.find(b => "#" + b.getAttribute("aria-controls") === location.hash) || t[0]);
});

/* About */
const people = $(".people");
if (people) people.innerHTML = YW.personas.map(([f, n, d, k]) => `<li><img src="${src("persona-" + f)}" width="430" height="633" loading="lazy" alt="Cartoon of Yead as ${/^a/i.test(n) ? "an" : "a"} ${n.toLowerCase()}"><a class="btn full" ${link(k)}>${n}</a><p>${esc(d)}</p></li>`).join("");

/* Architecture */
const cubeFaces = () => { let o = ""; const s = 30, h = s / 2, w = s * .866, P = (a, b, c) => [130 + (a - b) * w, 70 + (a + b) * h - c * s].join();
  const q = (pts, f) => o += `<path d="M${pts.map(p => P(...p)).join("L")}Z" fill="${f}"/>`;
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const k = (a * 2 + b) % 3;
    q([[a, b, 0], [a + 1, b, 0], [a + 1, b + 1, 0], [a, b + 1, 0]], ["#fff", "#c9daf8", "#fccc38"][k]);
    q([[a, 3, -b], [a + 1, 3, -b], [a + 1, 3, -b - 1], [a, 3, -b - 1]], ["#1c4587", "#1c1c1c", "#c9daf8"][k]);
    q([[3, a, -b], [3, a + 1, -b], [3, a + 1, -b - 1], [3, a, -b - 1]], ["#fccc38", "#1c4587", "#fff"][k]); }
  return o; };
const drawn = {
  cube: () => `<svg viewBox="0 0 260 270" role="img" aria-label="Illustration of a three by three modular cube beneath a flyover deck"><path d="M0 8H260V30H0Z" fill="#1c1c1c"/><path d="M14 30H34V262H14ZM226 30H246V262H226Z" fill="#1c1c1c"/><g transform="translate(0 6)" stroke="#1c1c1c" stroke-width="2.5" stroke-linejoin="round">${cubeFaces()}</g><path d="M0 262H260" stroke="#1c1c1c" stroke-width="4"/></svg>`,
  rings: () => `<svg viewBox="0 0 260 230" role="img" aria-label="Illustration of wood growth rings" fill="none" stroke="#1c1c1c">${[1, .86, .73, .61, .5, .39, .28, .17, .07].map((k, i) => `<path transform="translate(${130 - i * 2.4} ${115 + i * 1.8}) scale(${k})" stroke-width="${(i ? 2 : 6) / k}" d="M-112 6C-118-58-62-104 4-100 74-98 116-52 112 8 110 66 58 102-6 100-70 98-108 60-112 6Z"/>`).join("")}<path d="M128 126L236 78" stroke-width="3"/></svg>`
};
const cover = (p, lead) => p.cover ? `<img ${lead ? 'class="lead"' : 'loading="lazy"'} src="${src(p.cover)}" alt="${esc(p.title)}">` : `<span class="plate">${drawn[p.art]()}</span>`;
const grid = $("#projects");
if (grid) {
  const draw = c => { const L = YW.projects.filter(p => c === "all" || p.cats.includes(c));
    grid.className = "grid " + (c === "all" ? "all" : "few");
    grid.innerHTML = L.map(p => `<button class="card${p.wide ? " wide" : ""}" data-id="${p.id}" aria-haspopup="dialog"><span class="pic">${cover(p)}</span><strong>${esc(p.title)}</strong><span class="meta">${[p.year, p.place, p.type].filter(Boolean).map(esc).join(" · ")}</span></button>`).join("");
    $("#count").textContent = `${L.length} projects shown`; };
  const f = $$("[data-cat]");
  f.forEach(b => b.onclick = () => { f.forEach(x => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.cat); });
  draw("all");
  const box = $(".case");
  const open = id => { const p = YW.projects.find(x => x.id === id); if (!p) return;
    const facts = [["Year", p.year], ["Location", p.place], ["Typology", p.type], ["Role", p.role]].filter(x => x[1]);
    box.setAttribute("aria-label", p.title);
    box.innerHTML = `<div class="top"><span>Case study</span><button class="x" autofocus>Close</button></div>${cover(p, 1)}
<div class="band wrap"><h2>${esc(p.title)}</h2><p class="sub">${esc(p.sub)}</p></div>
<div class="band blue"><div class="wrap split"><div class="rec"><dl>${facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div><div class="story">${p.story.map(([a, b]) => `<h3>${esc(a)}</h3><p>${esc(b)}</p>`).join("")}</div></div></div>
<div class="band wrap">${p.figs.length ? `<div class="figs">${p.figs.map(([n, c], i) => `<figure><button data-i="${i}" aria-label="Enlarge: ${esc(c)}"><img loading="lazy" src="${src(n)}" alt="${esc(c)}"></button><figcaption>${esc(c)}</figcaption></figure>`).join("")}</div>` : `<p>The cover is an illustration. Project drawings and photographs will be added here.</p>`}</div>`;
    $(".x", box).onclick = () => box.close();
    $$("[data-i]", box).forEach(b => b.onclick = () => openLight(p.figs, +b.dataset.i));
    if (!box.open) box.showModal(); box.scrollTop = 0; history.replaceState(null, "", "#" + id); };
  grid.onclick = e => { const b = e.target.closest("[data-id]"); if (b) open(b.dataset.id); };
  box.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
  const fromHash = () => { if (location.hash) { open(location.hash.slice(1)); } };
  addEventListener("hashchange", fromHash); fromHash();
}

/* Galleries */
for (const [id, list] of [["photos", YW.photos], ["art", YW.art]]) { const g = $("#" + id); if (!g) continue;
  g.innerHTML = list.map(([n, c, l, r], i) => `<figure><button data-i="${i}" aria-label="View full screen: ${esc(c)}"><span class="pic"><img loading="lazy" src="${src(n)}"${r ? ` style="aspect-ratio:${esc(r)}"` : ""} alt="${esc(c)}, ${esc(l)}"></span></button><figcaption><strong>${esc(c)}</strong><br>${esc(l)}</figcaption></figure>`).join("");
  g.onclick = e => { const b = e.target.closest("[data-i]"); if (b) openLight(list, +b.dataset.i); }; }

/* Essays and channels */
$$("[data-shelf]").forEach(s => { const L = YW.essays.filter(x => x.shelf === s.dataset.shelf);
  if (L.length) $("div", s).innerHTML = L.map(x => `<p><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a><br>${esc(x.text)}</p>`).join(""); });
const chan = $(".chan");
if (chan) { chan.innerHTML = YW.channels.map((c, i) => `<li>${c.latest ? `<button class="thumb" data-v="${i}" aria-label="Play: ${esc(c.latest[1])}"><img loading="lazy" src="https://i.ytimg.com/vi/${c.latest[0]}/hqdefault.jpg" alt=""><span class="play">Play</span></button>` : `<div class="thumb plate"><b>${esc(c.name)}</b></div>`}
<h3>${esc(c.name)}</h3><p>${esc(c.about)}</p>${c.latest ? `<p lang="bn">${esc(c.latest[1])}</p>` : ""}${c.url ? `<a class="btn" href="${esc(c.url)}" target="_blank" rel="noopener">Visit ${esc(c.name)}</a>` : `<p>Channel link coming soon.</p>`}</li>`).join("");
  chan.onclick = e => { const b = e.target.closest("[data-v]"); if (b) playVideo(...YW.channels[b.dataset.v].latest); }; }

/* Contact form */
const form = $("#inquiry");
if (form) form.onsubmit = async e => { e.preventDefault();
  const note = $(".note", form), d = new FormData(form), btn = $("button", form);
  const say = (t, bad) => { note.textContent = t; note.classList.toggle("bad", !!bad); };
  if (d.get("website")) return;                      // hidden field only bots fill in
  d.delete("website");
  if (YW.formEndpoint) { btn.disabled = true; say("Sending…");
    try { const r = await fetch(YW.formEndpoint, { method: "POST", body: d, headers: { Accept: "application/json" } }); if (!r.ok) throw 0; form.reset(); say("Thank you. Your message has been sent."); }
    catch { say("Your message was not sent. Please try again, or write to me on LinkedIn.", true); }
    btn.disabled = false;
  } else if (YW.contactEmail) {
    location.href = `mailto:${YW.contactEmail}?subject=${encodeURIComponent(d.get("type") + ": " + d.get("name"))}&body=${encodeURIComponent(d.get("message") + "\n\n" + d.get("name") + "\n" + d.get("email"))}`;
    say("Your email app should open with the message ready to send.");
  } else say("This form isn't connected yet, so nothing was sent. Please write to me on LinkedIn.", true); };
}
