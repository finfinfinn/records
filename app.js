// ============================================================
//  MY VINYL COLLECTION — APP
//  Tiny hash router. Three views: home (genres), genre (artists),
//  artist (albums). No build step, no dependencies.
// ============================================================
const app = document.getElementById("app");

// Guard: if data.js didn't load, say so instead of rendering nothing.
if (!window.COLLECTION) {
  app.innerHTML =
    `<h1 class="page-title">Couldn't load the collection</h1>` +
    `<p class="page-sub">data.js did not load. If you opened index.html directly, ` +
    `make sure data.js and app.js sit in the same folder.</p>`;
  throw new Error("window.COLLECTION missing — data.js failed to load");
}

// data.js exposes everything via window.COLLECTION (its internal consts are
// kept private inside an IIFE, so these names are free to use here).
const { GENRES, ERA_THEMES, ARTISTS, vinylColorFor } = window.COLLECTION;
const bgLayer = document.getElementById("bg-layer");
const crumbs = document.getElementById("breadcrumbs");
const statsEl = document.getElementById("stats");
const searchEl = document.getElementById("search");
const root = document.documentElement;

// ---------- helpers ----------
const byId = (id) => ARTISTS.find((a) => a.id === id);
const artistsInGenre = (g) => ARTISTS.filter((a) => a.genre === g);
const albumCount = (a) => a.albums.length;
const totalAlbums = ARTISTS.reduce((n, a) => n + a.albums.length, 0);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

// Flatten every record into one list, each tagged with its artist
const ALL_RECORDS = ARTISTS.flatMap((a) =>
  a.albums.map((al) => ({ album: al, artist: a }))
);

// Count colored vs classic-black pressings for the home stats
function pressingBreakdown() {
  let colored = 0, black = 0;
  for (const { album } of ALL_RECORDS) {
    vinylColorFor(album).label === "Classic black vinyl" ? black++ : colored++;
  }
  return { colored, black };
}

// Build the CSS gradient used to paint a vinyl disc from its colors
function vinylGradient(colors) {
  if (colors.length === 1) {
    return `radial-gradient(circle at 42% 38%, #fff5 0 2%, ${colors[0]} 10% 100%)`;
  }
  if (colors.length === 2) {
    return `linear-gradient(135deg, ${colors[0]} 0 50%, ${colors[1]} 50% 100%)`;
  }
  // 3+ -> iridescent conic (holograms)
  return `conic-gradient(from 0deg, ${colors.join(", ")}, ${colors[0]})`;
}

// Reusable album card. `opts.showArtist` adds the artist name + a link.
function albumCard(al, artist, opts = {}) {
  const g = GENRES[artist.genre] || {};
  const theme = ERA_THEMES[artist.era] || {};
  const vc = vinylColorFor(al);
  const grad = vinylGradient(vc.colors);
  const swatch = vc.colors[0];
  const coverBg = `linear-gradient(135deg, ${theme.glow || g.accent || "#555"}, #10101a 80%)`;
  const tags = (al.tags || []).map((t) => `<span class="album-tag">${esc(t)}</span>`).join("");
  // Cover priority: your own photo > a pinned (verified) cover URL >
  // live auto-fetch > styled title card.
  const pinned = al.photo || al.cover || "";
  const sleeveInner = pinned
    ? `<img src="${esc(pinned)}" alt="${esc(al.title)} cover" loading="lazy" />`
    : `<div class="sleeve-title">${esc(al.title)}</div>`;
  const artistLine = opts.showArtist
    ? `<a class="album-artist" href="#/artist/${artist.id}">${esc(artist.name)}</a>`
    : "";
  // only auto-fetch when nothing is pinned
  const fetchAttr = pinned
    ? ""
    : ` data-fetch-cover="1" data-artist="${esc(artist.name)}" data-title="${esc(al.title)}"`;
  return `
    <div class="album" tabindex="0">
      <div class="album-cover" style="--cover-bg:${coverBg}; --vinyl-grad:${grad}">
        <div class="vinyl"></div>
        <div class="sleeve" style="--cover-bg:${coverBg}"${fetchAttr}>${sleeveInner}</div>
        <div class="vinyl-tip">
          <span class="vinyl-swatch" style="background:${swatch}"></span>
          ${esc(vc.label)}
        </div>
      </div>
      <div class="album-info">
        ${artistLine}
        <p class="album-title">${esc(al.title)}</p>
        <div class="album-tags">${tags}</div>
      </div>
    </div>`;
}

function setTheme(accent, glow) {
  root.style.setProperty("--accent", accent || "#ff5db1");
  root.style.setProperty("--glow", glow || accent || "#ff5db1");
}
function setBackground(css) {
  bgLayer.style.background = css || "radial-gradient(circle at 30% 20%, #1a1033 0%, #0a0a0f 70%)";
  bgLayer.style.backgroundSize = "200% 200%";
}

// ---------- views ----------
function viewHome() {
  setTheme("#ff5db1");
  setBackground();
  crumbs.innerHTML = `<span class="current">Home</span>`;

  const cards = Object.entries(GENRES).map(([key, g]) => {
    const list = artistsInGenre(key);
    const albums = list.reduce((n, a) => n + a.albums.length, 0);
    return `
      <a class="genre-card" href="#/genre/${key}" style="--acc:${g.accent}">
        <span style="position:absolute;inset:0;z-index:-1;opacity:.85;
          background:linear-gradient(145deg, ${g.accent}44, #10101a 70%)"></span>
        <div class="genre-emoji">${g.emoji}</div>
        <div>
          <div class="genre-name">${esc(g.label)}</div>
          <div class="genre-count">${list.length} artists · ${albums} records</div>
        </div>
      </a>`;
  }).join("");

  const { colored, black } = pressingBreakdown();
  app.innerHTML = `
    <h1 class="page-title">The Collection</h1>
    <p class="page-sub">${ARTISTS.length} artists · ${totalAlbums} records · pick a genre, or <a href="#/all">see everything</a></p>
    <div class="home-stats">
      <div class="mini-stat"><span class="mini-num">${colored}</span> colored pressings</div>
      <div class="mini-stat"><span class="mini-num">${black}</span> classic black</div>
      <div class="mini-stat"><span class="mini-num">${Object.keys(GENRES).length}</span> genres</div>
    </div>
    <div class="genre-grid">${cards}</div>
  `;
}

// ---------- all records ----------
let allState = { genre: "all", sort: "artist" };

function viewAll() {
  setTheme("#ff5db1");
  setBackground();
  crumbs.innerHTML = `<a href="#/">Home</a><span class="sep">/</span><span class="current">All records</span>`;

  const filterBtns = [["all", "All"]]
    .concat(Object.entries(GENRES).map(([k, g]) => [k, `${g.emoji} ${g.label}`]))
    .map(([k, label]) =>
      `<button class="filter-btn${allState.genre === k ? " active" : ""}" data-genre="${k}">${esc(label)}</button>`
    ).join("");

  let records = ALL_RECORDS.slice();
  if (allState.genre !== "all") records = records.filter((r) => r.artist.genre === allState.genre);
  records.sort((a, b) => {
    if (allState.sort === "album") return a.album.title.localeCompare(b.album.title);
    if (allState.sort === "genre") {
      const gc = a.artist.genre.localeCompare(b.artist.genre);
      return gc || a.artist.name.localeCompare(b.artist.name);
    }
    return a.artist.name.localeCompare(b.artist.name) ||
           a.album.title.localeCompare(b.album.title);
  });

  const grid = records.map((r) => albumCard(r.album, r.artist, { showArtist: true })).join("");

  app.innerHTML = `
    <a class="back-link" href="#/">← Home</a>
    <h1 class="page-title">All Records</h1>
    <p class="page-sub">${records.length} record${records.length === 1 ? "" : "s"}${allState.genre !== "all" ? " in " + esc(GENRES[allState.genre].label) : ""}</p>
    <div class="controls">
      <div class="filter-row">${filterBtns}</div>
      <label class="sort-wrap">Sort
        <select id="sort-select">
          <option value="artist"${allState.sort === "artist" ? " selected" : ""}>by artist</option>
          <option value="album"${allState.sort === "album" ? " selected" : ""}>by album</option>
          <option value="genre"${allState.sort === "genre" ? " selected" : ""}>by genre</option>
        </select>
      </label>
    </div>
    <div class="album-grid">${grid || `<p class="empty">No records here.</p>`}</div>
  `;

  app.querySelectorAll(".filter-btn").forEach((b) =>
    b.addEventListener("click", () => { allState.genre = b.dataset.genre; viewAll(); })
  );
  const sel = app.querySelector("#sort-select");
  if (sel) sel.addEventListener("change", (e) => { allState.sort = e.target.value; viewAll(); });
}

function viewGenre(key) {
  const g = GENRES[key];
  if (!g) return viewHome();
  setTheme(g.accent);
  setBackground(`linear-gradient(145deg, ${g.accent}33, #0a0a0f 75%)`);
  crumbs.innerHTML = `<a href="#/">Home</a><span class="sep">/</span><span class="current">${esc(g.label)}</span>`;

  const list = artistsInGenre(key).sort((a, b) => a.name.localeCompare(b.name));
  const cards = list.map((a) => {
    const theme = ERA_THEMES[a.era] || {};
    return `
      <a class="artist-card" href="#/artist/${a.id}">
        <span class="era-fill" style="background:${theme.bg}"></span>
        <span class="chip">${albumCount(a)} record${albumCount(a) > 1 ? "s" : ""}</span>
        <div class="a-name">${esc(a.name)}</div>
        <div class="a-meta">${esc(theme.name || "")} era</div>
      </a>`;
  }).join("");

  app.innerHTML = `
    <a class="back-link" href="#/">← All genres</a>
    <h1 class="page-title">${g.emoji} ${esc(g.label)}</h1>
    <p class="page-sub">${list.length} artists in this genre</p>
    <div class="artist-grid">${cards || `<p class="empty">No artists here yet.</p>`}</div>
  `;
}

function viewArtist(id) {
  const a = byId(id);
  if (!a) return viewHome();
  const g = GENRES[a.genre] || {};
  const theme = ERA_THEMES[a.era] || {};
  setTheme(g.accent, theme.glow);
  setBackground(theme.bg);
  crumbs.innerHTML =
    `<a href="#/">Home</a><span class="sep">/</span>` +
    `<a href="#/genre/${a.genre}">${esc(g.label)}</a><span class="sep">/</span>` +
    `<span class="current">${esc(a.name)}</span>`;

  const albums = a.albums.map((al) => albumCard(al, a, { showArtist: false })).join("");

  app.innerHTML = `
    <a class="back-link" href="#/genre/${a.genre}">← ${esc(g.label)}</a>
    <div class="artist-hero">
      <h1 class="page-title">${esc(a.name)}</h1>
      <span class="era-badge">${esc(theme.name || "")} era</span>
    </div>
    <p class="page-sub">${a.albums.length} record${a.albums.length > 1 ? "s" : ""} in the collection</p>
    <div class="album-grid">${albums}</div>
  `;
}

// ---------- search ----------
function viewSearch(q) {
  const term = q.trim().toLowerCase();
  setTheme("#ff5db1");
  setBackground();
  crumbs.innerHTML = `<a href="#/">Home</a><span class="sep">/</span><span class="current">Search</span>`;

  const hits = [];
  ARTISTS.forEach((a) => {
    const nameHit = a.name.toLowerCase().includes(term);
    const matchedAlbums = a.albums.filter((al) =>
      al.title.toLowerCase().includes(term) ||
      (al.tags || []).some((t) => t.toLowerCase().includes(term))
    );
    if (nameHit || matchedAlbums.length) {
      hits.push({ artist: a, albums: nameHit ? a.albums : matchedAlbums });
    }
  });

  const blocks = hits.map(({ artist, albums }) => {
    const theme = ERA_THEMES[artist.era] || {};
    const items = albums.map((al) => `<span class="album-tag">${esc(al.title)}</span>`).join(" ");
    return `
      <a class="artist-card" href="#/artist/${artist.id}" style="min-height:120px">
        <span class="era-fill" style="background:${theme.bg}"></span>
        <div class="a-name">${esc(artist.name)}</div>
        <div class="album-tags" style="margin-top:6px">${items}</div>
      </a>`;
  }).join("");

  app.innerHTML = `
    <h1 class="page-title">Search</h1>
    <p class="page-sub">${hits.length} result${hits.length === 1 ? "" : "s"} for “${esc(q)}”</p>
    <div class="artist-grid">${blocks || `<p class="empty">Nothing found. Try another word.</p>`}</div>
  `;
}

// After a view renders, fetch cover art for any sleeve that wants one.
function loadCovers() {
  if (!window.COVERS) return; // covers.js optional
  app.querySelectorAll('.sleeve[data-fetch-cover="1"]').forEach((sleeve) => {
    const artist = sleeve.getAttribute("data-artist");
    const title = sleeve.getAttribute("data-title");
    sleeve.removeAttribute("data-fetch-cover"); // don't fetch twice
    window.COVERS.applyCover(sleeve, artist, title);
  });
}

// ---------- router ----------
function render() {
  try {
    const hash = location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean); // e.g. ["genre","pop"]

    if (parts[0] === "genre") viewGenre(parts[1]);
    else if (parts[0] === "artist") viewArtist(parts[1]);
    else if (parts[0] === "all") viewAll();
    else viewHome();

    statsEl.textContent = `${ARTISTS.length} artists · ${totalAlbums} records`;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    loadCovers();
  } catch (err) {
    // never leave the user with a blank page — show the error
    app.innerHTML =
      `<h1 class="page-title">Something went wrong</h1>` +
      `<p class="page-sub">The page couldn't render. Details below:</p>` +
      `<pre style="color:#ff8a8a;white-space:pre-wrap;background:#1a1a22;padding:16px;border-radius:12px;overflow:auto">` +
      esc(err && err.stack ? err.stack : String(err)) + `</pre>`;
    console.error(err);
  }
}

window.addEventListener("hashchange", render);

// live search (independent of the hash so it overlays current view)
let searchTimer;
searchEl.addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  const q = e.target.value;
  searchTimer = setTimeout(() => {
    if (q.trim()) viewSearch(q);
    else render();
  }, 120);
});
searchEl.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { searchEl.value = ""; render(); searchEl.blur(); }
});

// Boot. These scripts sit at the end of <body>, so #app already exists.
// Render immediately; also re-render on DOMContentLoaded as a safety net
// for the rare case the parser hasn't finished when this runs.
render();
if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", render);
}
