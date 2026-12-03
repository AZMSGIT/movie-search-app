// script.js - user interface logic: events, rendering, state.
const $ = (s) => document.querySelector(s);
const state = { view: "home", query: "", genre: "", year: "", genres: new Map(), req: 0, page: 1, totalPages: 1 };
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>';
const STAR = '<svg class="star" viewBox="0 0 24 24"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/></svg>';
const SEARCH_ICON = '<svg class="big" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

// Create an element safely (textContent prevents HTML injection from API data).
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
const year = (d) => (d ? d.slice(0, 4) : "N/A");
const rate = (v) => (v ? v.toFixed(1) : "N/A");
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

function posterNode(m) {
  const src = posterUrl(m.poster_path);
  if (!src) return el("div", "noposter", m.title); // placeholder when TMDB has no poster
  const img = el("img"); img.src = src; img.alt = `${m.title} poster`; img.loading = "lazy";
  return img;
}
function heartButton(m, onChange) {
  const b = el("button", "heart"); b.innerHTML = HEART; b.setAttribute("aria-label", "Toggle favorite");
  const sync = () => { const on = favorites.has(m.id); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); };
  sync();
  b.addEventListener("click", (e) => { e.stopPropagation(); favorites.toggle(m); sync(); updateCount(); if (onChange) onChange(); });
  return b;
}
function updateCount() { $("#fav-count").textContent = favorites.all().length; }

function card(m) {
  const c = el("article", "card"); c.tabIndex = 0; c.setAttribute("role", "button");
  c.append(posterNode(m));
  const badge = el("span", "badge"); badge.innerHTML = STAR; badge.append(rate(m.vote_average));
  const info = el("div", "info"); info.append(el("b", "", m.title), el("div", "meta", year(m.release_date)));
  const tags = el("div", "tags");
  (m.genre_ids || []).slice(0, 2).forEach((id) => state.genres.has(id) && tags.append(el("span", "tag", state.genres.get(id))));
  info.append(tags);
  c.append(badge, heartButton(m, () => state.view === "favorites" && run()), info);
  c.addEventListener("click", () => openDetails(m.id));
  c.addEventListener("keydown", (e) => { if (e.key === "Enter") openDetails(m.id); });
  return c;
}

// Loading / empty / error messages.
function showState(kind, title, text, retry) {
  $("#grid").replaceChildren();
  const s = el("div", "state");
  if (kind === "loading") s.append(el("div", "spinner"));
  else { const i = el("div"); i.innerHTML = SEARCH_ICON; s.append(i); }
  if (title) s.append(el("h3", "", title));
  if (text) s.append(el("p", "", text));
  if (retry) { const b = el("button", "btn", "Try again"); b.onclick = () => run(); s.append(b); }
  $("#status").replaceChildren(s);
}

function showMovies(list, heading, append = false) {
  $("#title").textContent = heading;
  if (state.genre) list = list.filter((m) => (m.genre_ids || []).includes(+state.genre)); // genre filter for search/favorites
  if (state.year) list = list.filter((m) => (m.release_date || "").startsWith(state.year)); // year filter for favorites
  if (append) return $("#grid").append(...list.map(card)); // "Load more": add cards under the existing ones
  const fav = state.view === "favorites";
  if (!list.length) return showState("empty", fav ? "No favorites yet" : "No Movies Found", fav ? "Tap the heart on any movie to save it here." : "Try a different title, genre or year.");
  $("#status").replaceChildren();
  $("#grid").replaceChildren(...list.map(card));
}

// Main function: decides which API call to make and shows the result.
async function run(more = false) {
  const id = ++state.req; // lets us ignore answers of outdated requests
  const q = state.query.trim(), btn = $("#more");
  if (state.view === "favorites") { btn.hidden = true; return showMovies(favorites.all(), "Your favorites"); }
  if (more) { state.page++; btn.disabled = true; btn.textContent = "Loading..."; }
  else { state.page = 1; btn.hidden = true; showState("loading"); }
  try {
    let data, heading;
    if (q) { data = await api.search(q, state.page, state.year); heading = `Found ${data.total_results} movies`; }
    else if (state.genre || state.year) { data = await api.discover(state.genre, state.year, state.page); heading = (state.genre ? `${state.genres.get(+state.genre)} movies` : "Popular movies") + (state.year ? ` from ${state.year}` : ""); }
    else { data = await api.popular(state.page); heading = "Popular movies"; }
    if (id !== state.req) return;
    state.totalPages = Math.min(data.total_pages, 500); // TMDB allows at most 500 pages
    showMovies(data.results, heading, more);
    btn.disabled = false; btn.textContent = "Load more"; btn.hidden = state.page >= state.totalPages;
  } catch (err) {
    if (more) { state.page--; btn.disabled = false; btn.textContent = "Could not load. Try again"; return; }
    if (id === state.req) showState("error", "Something went wrong", err.message === "Failed to fetch" ? "Check your internet connection." : err.message, true);
  }
}

// Details modal: loads the full movie record from /movie/{id}.
async function openDetails(id) {
  const body = $("#m-body"), wait = el("div", "state");
  wait.append(el("div", "spinner")); body.replaceChildren(wait);
  $("#modal").hidden = false; $("#m-close").focus();
  try {
    const m = await api.details(id);
    const d = el("div", "detail"), right = el("div");
    const h = el("h3", "", m.title); h.id = "m-title";
    const lang = new Intl.DisplayNames(["en"], { type: "language" }).of(m.original_language) || m.original_language;
    const facts = el("dl", "facts");
    [["Release date", m.release_date || "N/A"], ["Rating", `${rate(m.vote_average)} / 10`], ["Genre", m.genres.map((g) => g.name).join(", ") || "N/A"],
     ["Runtime", m.runtime ? `${Math.floor(m.runtime / 60)}h ${m.runtime % 60}m` : "N/A"], ["Original language", lang]]
      .forEach(([k, v]) => facts.append(el("dt", "", k), el("dd", "", v)));
    const fav = el("button", "fav-btn");
    const sync = () => { fav.innerHTML = HEART; fav.append(favorites.has(m.id) ? "Remove from favorites" : "Add to favorites"); fav.classList.toggle("on", favorites.has(m.id)); };
    sync(); fav.onclick = () => { favorites.toggle(m); sync(); updateCount(); run(); };
    right.append(h, facts, el("p", "", m.overview || "No description available."), fav);
    d.append(posterNode(m), right); body.replaceChildren(d);
  } catch (err) {
    const e = el("div", "state"); e.append(el("h3", "", "Could not load details"), el("p", "", err.message)); body.replaceChildren(e);
  }
}
const closeModal = () => { $("#modal").hidden = true; };

function setView(v) {
  state.view = v;
  $("#tab-home").classList.toggle("active", v === "home"); $("#tab-fav").classList.toggle("active", v === "favorites");
  run();
}

// ---- Events ----
const input = $("#q");
const search = debounce(() => setView("home"), 450); // wait 450 ms after the last keystroke
input.addEventListener("input", () => { state.query = input.value; $("#clear").hidden = !input.value; $("#hint").textContent = ""; search(); });
input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !input.value.trim()) $("#hint").textContent = "Please type a movie title to search."; });
$("#clear").onclick = () => { input.value = ""; state.query = ""; $("#clear").hidden = true; input.focus(); setView("home"); };
$("#filter-btn").onclick = () => { const g = $("#filters"); g.hidden = !g.hidden; $("#filter-btn").setAttribute("aria-expanded", !g.hidden); };
$("#tab-home").onclick = () => setView("home");
$("#tab-fav").onclick = () => setView("favorites");
$("#more").onclick = () => run(true);
$("#year").onchange = (e) => { state.year = e.target.value; run(); };
$("#m-close").onclick = closeModal;
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

function renderGenres() {
  const box = $("#genres");
  [["", "All"], ...state.genres].forEach(([id, name]) => {
    const b = el("button", "chip" + (id === "" ? " on" : ""), name);
    b.onclick = () => { state.genre = id; box.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === b)); run(); };
    box.append(b);
  });
}

(async function init() {
  updateCount();
  for (let y = new Date().getFullYear() + 1; y >= 1950; y--) $("#year").append(new Option(y, y)); // year list: next year down to 1950
  if (typeof CONFIG === "undefined" || !CONFIG.TMDB_API_KEY || CONFIG.TMDB_API_KEY.startsWith("PASTE")) return showState("error", "API key missing", "Copy config.example.js to config.js and add your TMDB key.");
  try { (await api.genres()).genres.forEach((g) => state.genres.set(g.id, g.name)); renderGenres(); } catch (e) { /* run() below reports network problems with a retry button */ }
  run();
})();
