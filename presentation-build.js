const pptxgen = require("pptxgenjs");
const p = new pptxgen(); p.layout = "LAYOUT_16x9"; p.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };
p.title = "Movie Search App with API Integration"; p.author = "Malikov Azimek";
const BG = "00091E", RED = "C00000", MUT = "9AA3B2", W = "FFFFFF", CODE = "020A18";
const SITE = "https://azmsgit.github.io/movie-search-app/", REPO = "https://github.com/AZMSGIT/movie-search-app", FIG = "https://www.figma.com/community/file/1582357392964488907/search-movies-page-design";
const S = "../screenshots/", Q = "";
function slide(title) {
  const s = p.addSlide(); s.background = { color: BG };
  if (title) { s.addText(title, { x: 0.5, y: 0.3, w: 9, h: 0.6, fontSize: 28, bold: false, color: W, isTextBox: true, margin: 0 });
    s.addShape(p.ShapeType.rect, { x: 0.5, y: 0.95, w: 0.6, h: 0.05, fill: { color: RED }, line: { color: RED, width: 0 } }); }
  return s;
}
const t = (s, text, o) => s.addText(text, Object.assign({ fontSize: 12, color: W, isTextBox: true, margin: 0, valign: "top" }, o));
const bl = (arr, size = 12) => arr.map((x, i) => ({ text: x, options: { bullet: true, breakLine: i < arr.length - 1, paraSpaceAfter: 6, fontSize: size } }));

// 1 Title
let s = p.addSlide(); s.background = { color: BG };
t(s, "Movie Search App\nwith API Integration", { x: 0.7, y: 1.2, w: 5.8, h: 1.5, fontSize: 36 });
s.addShape(p.ShapeType.rect, { x: 0.7, y: 2.85, w: 0.8, h: 0.05, fill: { color: RED }, line: { color: RED, width: 0 } });
t(s, [{ text: "Student: Malikov Azimek", options: { breakLine: true } }, { text: "Group: CSC25", options: { breakLine: true } }, { text: "Ala-Too International University" }], { x: 0.7, y: 3.15, w: 5.8, h: 1.1, fontSize: 16, color: MUT, paraSpaceAfter: 6 });
s.addImage({ path: "../assets/ala-too-seal.png", x: 6.9, y: 1.5, w: 2.4, h: 2.4 });

// 2 Overview
s = slide("Overview");
["Project Description", "Design", "Development", "Server & Deployment", "Live Website"].forEach((x, i) => {
  s.addText(String(i + 1), { x: 0.9, y: 1.5 + i * 0.7, w: 0.5, h: 0.5, fontSize: 18, color: RED, isTextBox: true, margin: 0, valign: "middle" });
  t(s, x, { x: 1.5, y: 1.5 + i * 0.7, w: 6, h: 0.5, fontSize: 20, valign: "middle" });
});

// 3 Description
s = slide("Project Description");
const blocks = [["What is Movie Search App?", "A website where users search movies by title, see posters and ratings, open details, filter by genre and save favorites."],
  ["Keywords", "TMDB API · fetch · JSON · localStorage · debounce · responsive design"],
  ["Problem Analysis", "Movie information is spread across many sites. Users want one fast search with the key facts in one place."],
  ["Project Goals", "Load real data from an external API, keep the code simple, match the Figma design, work on desktop and mobile."],
  ["Project Relevance", "Practice with the skills of modern web development: API requests, asynchronous JavaScript and browser storage."]];
blocks.forEach((b, i) => { const x = i % 2 ? 5.2 : 0.5, y = 1.3 + Math.floor(i / 2) * 1.35;
  t(s, b[0], { x, y, w: 4.3, h: 0.3, fontSize: 14, bold: true, color: RED }); t(s, b[1], { x, y: y + 0.35, w: 4.3, h: 0.85, fontSize: 12, color: W }); });

// 4 Design
s = slide("Design");
s.addImage({ path: S + "figma.png", x: 0.5, y: 1.2, w: 2.5, h: 1.97 }); t(s, "Figma reference", { x: 0.5, y: 3.2, w: 2.5, h: 0.25, fontSize: 9, color: MUT });
s.addImage({ path: S + "desktop.png", x: 3.2, y: 1.2, w: 4.0, h: 1.96 }); t(s, "Finished website", { x: 3.2, y: 3.2, w: 4, h: 0.25, fontSize: 9, color: MUT });
t(s, "Color palette", { x: 0.5, y: 3.65, w: 3, h: 0.3, fontSize: 13, bold: true, color: RED });
[["00091E", "Top"], ["000000", "Black"], ["00030A", "Page"], ["C00000", "Accent"], ["FACC15", "Star"], ["9AA3B2", "Muted"]].forEach(([c, n], i) => {
  s.addShape(p.ShapeType.rect, { x: 0.5 + i * 1.1, y: 4.05, w: 0.9, h: 0.5, fill: { color: c }, line: { color: "3A4150", width: 1 } });
  t(s, "#" + c, { x: 0.5 + i * 1.1, y: 4.6, w: 0.95, h: 0.2, fontSize: 9, color: MUT }); });
s.addImage({ path: Q + "qr-figma.png", x: 7.6, y: 1.2, w: 1.5, h: 1.5 }); t(s, "Figma design (scan)", { x: 7.6, y: 2.75, w: 1.9, h: 0.25, fontSize: 9, color: MUT });
t(s, "UI structure", { x: 7.6, y: 3.2, w: 2, h: 0.3, fontSize: 13, bold: true, color: RED });
t(s, bl(["Header + tabs", "Search bar", "Genre filter", "Movie cards", "Details window"], 10), { x: 7.6, y: 3.55, w: 2, h: 1.5 });

// 5 Development
s = slide("Development");
t(s, bl(["HTML, CSS, vanilla JavaScript", "api.js: all TMDB requests", "favorites.js: localStorage", "script.js: UI and events", "Search: type, wait 450 ms (debounce), fetch(), show cards", "Favorites: saved as JSON in the browser, kept after reload"], 12), { x: 0.5, y: 1.25, w: 4.1, h: 3.8 });
t(s, "API request", { x: 4.9, y: 1.2, w: 4.6, h: 0.25, fontSize: 11, bold: true, color: RED });
s.addShape(p.ShapeType.rect, { x: 4.9, y: 1.5, w: 4.6, h: 0.9, fill: { color: CODE }, line: { color: "2A3140", width: 1 } });
t(s, "fetch(\"https://api.themoviedb.org/3/search/movie\n  ?query=avengers&api_key=YOUR_KEY\")\n  .then(res => res.json())", { x: 5.0, y: 1.58, w: 4.4, h: 0.75, fontSize: 9, fontFace: "Consolas", color: "CFE3FF" });
t(s, "JSON response (simplified structure)", { x: 4.9, y: 2.6, w: 4.6, h: 0.25, fontSize: 11, bold: true, color: RED });
s.addShape(p.ShapeType.rect, { x: 4.9, y: 2.9, w: 4.6, h: 2.2, fill: { color: CODE }, line: { color: "2A3140", width: 1 } });
t(s, "{\n  \"page\": 1,\n  \"results\": [{\n    \"id\": 0,\n    \"title\": \"...\",\n    \"poster_path\": \"/....jpg\",\n    \"release_date\": \"YYYY-MM-DD\",\n    \"vote_average\": 0.0,\n    \"genre_ids\": [0, 0]\n  }],\n  \"total_results\": 0\n}", { x: 5.0, y: 2.98, w: 4.4, h: 2.05, fontSize: 9, fontFace: "Consolas", color: "CFE3FF" });

// 6 Server & Deployment
s = slide("Server & Deployment");
t(s, "How deployment works", { x: 0.5, y: 1.25, w: 4.2, h: 0.3, fontSize: 14, bold: true, color: RED });
["Push the project to a GitHub repository", "GitHub Pages publishes the static files", "The site gets a public URL", "The browser calls the TMDB API directly"].forEach((x, i) => {
  s.addText(String(i + 1), { x: 0.5, y: 1.75 + i * 0.75, w: 0.4, h: 0.4, fontSize: 16, color: RED, isTextBox: true, margin: 0, valign: "middle" });
  t(s, x, { x: 1.0, y: 1.75 + i * 0.75, w: 3.7, h: 0.4, fontSize: 13, valign: "middle" }); });
const kv = [["Hosting provider", "GitHub Pages"], ["GitHub repository", REPO], ["TMDB API", "themoviedb.org / developer.themoviedb.org"], ["External sources", "TMDB (data, posters) · Google Fonts (Inter) · Figma Community (design)"]];
kv.forEach(([k, v], i) => { t(s, k, { x: 5.1, y: 1.25 + i * 0.95, w: 4.4, h: 0.25, fontSize: 11, bold: true, color: RED }); t(s, v, { x: 5.1, y: 1.55 + i * 0.95, w: 4.4, h: 0.55, fontSize: 11 }); });

// 7 Live
s = slide("Live Website");
s.addImage({ path: S + "desktop.png", x: 0.5, y: 1.2, w: 5.2, h: 2.54 });
s.addImage({ path: S + "mobile.png", x: 6.2, y: 1.15, w: 2.4, h: 3.8 });
s.addImage({ path: Q + "qr-site.png", x: 0.5, y: 3.95, w: 1.35, h: 1.35 });
t(s, "Scan to open the website", { x: 2.05, y: 4.0, w: 3.6, h: 0.25, fontSize: 10, color: MUT });
t(s, SITE, { x: 2.05, y: 4.3, w: 3.7, h: 0.4, fontSize: 10, hyperlink: { url: SITE } });
t(s, "GitHub: " + REPO, { x: 2.05, y: 4.75, w: 3.7, h: 0.5, fontSize: 10, hyperlink: { url: REPO } });
p.writeFile({ fileName: "project-presentation.pptx" }).then(() => console.log("ok"));
