// ============================================================
//  COVER ART — fetches album artwork from the iTunes Search API
//  (free, public, no key, CORS-enabled). Results are cached in
//  localStorage so each album is only looked up once.
//
//  Your own photos always win: if an album has a `photo` field,
//  that is used and no lookup happens. If a lookup fails, the
//  card keeps its styled title fallback.
// ============================================================
(function () {
  const CACHE_KEY = "vinyl-cover-cache-v1";
  const ART_SIZE = "600x600bb"; // upscale from the default 100x100bb

  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (_) {}

  let saveTimer;
  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
    }, 300);
  }

  function keyFor(artist, title) {
    return (artist + " :: " + title).toLowerCase();
  }

  // Strip pressing noise from a title so the search matches the album
  // e.g. "AFTER HOURS" with tags ["Clear/Red Splatter","2LP"] -> "AFTER HOURS"
  function cleanTitle(title) {
    return title
      .replace(/\([^)]*\)/g, "")      // drop parenthetical notes
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  async function lookup(artist, title) {
    const key = keyFor(artist, title);
    if (key in cache) return cache[key]; // may be a URL or "" (known-missing)

    const term = encodeURIComponent(`${artist} ${cleanTitle(title)}`);
    const url = `https://itunes.apple.com/search?term=${term}&entity=album&limit=1`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const hit = data.results && data.results[0];
      const art = hit && hit.artworkUrl100
        ? hit.artworkUrl100.replace("100x100bb", ART_SIZE)
        : "";
      cache[key] = art;
      persist();
      return art;
    } catch (_) {
      // don't cache network errors as "missing" — allow a retry next load
      return "";
    }
  }

  // Public: fill a sleeve element with a fetched cover (if found).
  // sleeveEl is the .sleeve node; it gets an <img> prepended on success.
  async function applyCover(sleeveEl, artist, title) {
    const art = await lookup(artist, title);
    if (!art || !sleeveEl.isConnected) return;
    const img = new Image();
    img.alt = title + " cover";
    img.loading = "lazy";
    img.className = "fetched-cover";
    img.onload = () => {
      if (!sleeveEl.isConnected) return;
      sleeveEl.classList.add("has-cover");
      sleeveEl.prepend(img);
      requestAnimationFrame(() => img.classList.add("loaded"));
    };
    img.src = art;
  }

  window.COVERS = { applyCover };
})();
