// favorites.js - saves favorite movies in the browser (localStorage).
const FAV_KEY = "movie-search-favorites";
const favorites = {
  all() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; }
  },
  has(id) { return this.all().some((m) => m.id === id); },
  // Add the movie if it is not saved yet, otherwise remove it. Returns true if now saved.
  toggle(m) {
    let list = this.all();
    const saved = list.some((x) => x.id === m.id);
    list = saved ? list.filter((x) => x.id !== m.id)
      : [...list, { id: m.id, title: m.title, poster_path: m.poster_path, release_date: m.release_date, vote_average: m.vote_average, genre_ids: m.genre_ids || (m.genres || []).map((g) => g.id) }];
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
    return !saved;
  }
};
