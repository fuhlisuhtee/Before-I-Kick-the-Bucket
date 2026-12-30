const STORAGE_KEY = "before-i-kick-the-bucket-prototype-v1";
const categories = ["Nature & Gardens", "Experiences", "Learning", "Adventures", "Personal Goals", "Culture & Heritage", "Miscellaneous"];
const destinationCategories = ["Nature & Gardens", "Adventure & Outdoors", "Culture & Heritage", "Natural Wonders"];
const statusNames = ["Interested", "Planning", "Planned", "Visited"];

const initialDestinations = [
  {
    id: "perlas-silang", name: "Perlas ng Silang", country: "Philippines", city: "Silang, Cavite",
    category: "Nature & Gardens", status: "Interested", lat: 14.23, lng: 120.97,
    description: "A landscaped flower park filled with blooms, gardens, and quiet corners for a leisurely day out.",
    notes: "Take my time walking through the flower gardens and bring my camera.",
    points: ["Flower gardens", "Scenic photo spots"], activities: ["Leisurely walk", "Photography"],
    images: ["Images/Perlas ng Silang.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "euphoria-flower-farm", name: "Euphoria Flower Farm", country: "Philippines", city: "Tupi, South Cotabato",
    category: "Nature & Gardens", status: "Planning", lat: 6.33, lng: 124.95,
    description: "A hilltop flower farm and recreation spot with mountain views, garden paths, and open-air attractions.",
    notes: "A long-distance trip worth pairing with other South Cotabato sights.",
    points: ["Flower fields", "Mountain viewpoints"], activities: ["Explore the gardens", "Take in the views"],
    images: ["Images/Euphoria Flower Farm.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "baguio-botanical-garden", name: "Baguio Botanical Garden", country: "Philippines", city: "Baguio City, Benguet",
    category: "Nature & Gardens", status: "Interested", lat: 16.42, lng: 120.60,
    description: "A green city garden with pine trees, themed landscapes, and cultural displays.",
    notes: "Leave time for a slow walk and a few photos among the pines.",
    points: ["Themed gardens", "Cultural displays"], activities: ["Walking", "Photography"],
    images: ["Images/Baguio-Botanical-Garden.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "masungi-georeserve", name: "Masungi Georeserve", country: "Philippines", city: "Baras, Rizal",
    category: "Adventure & Outdoors", status: "Planning", lat: 14.73, lng: 121.40,
    description: "A conservation area of limestone formations, forest landscapes, and guided nature trails.",
    notes: "Check current visitor guidance and plan for a guided visit.",
    points: ["Limestone formations", "Forest trails"], activities: ["Guided nature exploration", "Hiking"],
    images: ["Images/Masungi Geo Reserve.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "puerto-princesa-river", name: "Puerto Princesa Subterranean River", country: "Philippines", city: "Puerto Princesa, Palawan",
    category: "Natural Wonders", status: "Interested", lat: 10.19, lng: 118.93,
    description: "A remarkable underground river winding through a limestone cave in a forested national park.",
    notes: "A dedicated Palawan trip; remember to plan ahead for the guided park visit.",
    points: ["Underground river", "Limestone cave"], activities: ["River exploration", "Nature appreciation"],
    images: ["Images/Puerto-Princesa_Subterranean_River_National_Park.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "roty-peaks", name: "RotyPeaks Ridge Camp", country: "Philippines", city: "Impasug-ong, Bukidnon",
    category: "Adventure & Outdoors", status: "Interested", lat: 8.31, lng: 124.99,
    description: "A mountain ridge camp known for wide views, sunrise and sunset scenery, and overnight stays.",
    notes: "Look into a trip with Dahilayan for a Bukidnon mountain getaway.",
    points: ["Ridge viewpoints", "Camping grounds"], activities: ["Watch the sunrise", "Stargazing"],
    images: ["Images/Roty Peaks.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "sumaguing-cave", name: "Sumaguing Cave", country: "Philippines", city: "Sagada, Mountain Province",
    category: "Adventure & Outdoors", status: "Interested", lat: 17.08, lng: 120.90,
    description: "A celebrated limestone cave with large chambers and fascinating rock formations.",
    notes: "Consider this a guided, physically demanding cave experience.",
    points: ["Limestone formations", "Cave chambers"], activities: ["Guided spelunking"],
    images: ["Images/lumiang cave.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "pansighan-village", name: "Pansigshan Artisans Village", country: "Philippines", city: "Baguio City, Benguet",
    category: "Culture & Heritage", status: "Interested", lat: 16.41, lng: 120.59,
    description: "A creative marketplace celebrating local crafts, accessories, food, and traditional clothing.",
    notes: "Pair this with the Baguio Botanical Garden on the same trip.",
    points: ["Local craft stalls", "Artisan displays"], activities: ["Browse local crafts", "Support local makers"],
    images: ["Images/Pansighan Artisan Village.jpg"], layout: "square", fit: "cover"
  },
  {
    id: "laresio-lakeside", name: "Laresio Lakeside Resort & Spa", country: "Philippines", city: "Los Baños, Laguna",
    category: "Adventure & Outdoors", status: "Interested", lat: 14.17, lng: 121.22,
    description: "A lakeside resort combining water recreation, swimming, kayaking, and opportunities to unwind.",
    notes: "A nearby day out for a mix of activity and relaxation.",
    points: ["Lakeside views", "Swimming pools"], activities: ["Kayaking", "Water recreation"],
    images: [], layout: "square", fit: "cover"
  },
  {
    id: "ucm-adventure-park", name: "UCM Adventure Park", country: "Philippines", city: "San Mateo, Rizal",
    category: "Adventure & Outdoors", status: "Interested", lat: 14.68, lng: 121.18,
    description: "An outdoor recreation destination with highland scenery and adventure-themed attractions.",
    notes: "Explore the activities and panoramic views.",
    points: ["Highland viewpoints"], activities: ["Outdoor recreation"],
    images: [], layout: "square", fit: "cover"
  },
  {
    id: "dahilayan-adventure-park", name: "Dahilayan Adventure Park", country: "Philippines", city: "Manolo Fortich, Bukidnon",
    category: "Adventure & Outdoors", status: "Interested", lat: 8.37, lng: 124.87,
    description: "A highland adventure destination known for outdoor attractions and mountain scenery.",
    notes: "Build this into a dedicated Bukidnon trip.",
    points: ["Highland scenery"], activities: ["Adventure rides", "Outdoor experiences"],
    images: [], layout: "square", fit: "cover"
  },
  {
    id: "torres-farm", name: "Torres Farm Hotel and Resort", country: "Philippines", city: "Naic, Cavite",
    category: "Nature & Gardens", status: "Interested", lat: 14.32, lng: 120.77,
    description: "A themed farm resort with international-inspired landmarks, resort amenities, and places to relax.",
    notes: "A relaxed outing for sightseeing and photography.",
    points: ["Themed landmarks"], activities: ["Sightseeing", "Resort relaxation"],
    images: [], layout: "square", fit: "cover"
  },
  {
    id: "angono-petroglyphs", name: "Angono-Binangonan Petroglyphs", country: "Philippines", city: "Angono–Binangonan, Rizal",
    category: "Culture & Heritage", status: "Interested", lat: 14.52, lng: 121.17,
    description: "An archaeological site of ancient rock engravings and an important part of Philippine prehistory.",
    notes: "Make time to appreciate the history and cultural heritage.",
    points: ["Ancient rock engravings"], activities: ["Archaeological and cultural sightseeing"],
    images: [], layout: "square", fit: "cover"
  },
  {
    id: "chocolate-hills", name: "Chocolate Hills", country: "Philippines", city: "Carmen, Bohol",
    category: "Natural Wonders", status: "Interested", lat: 9.83, lng: 124.14,
    description: "A remarkable geological landscape of more than a thousand grass-covered limestone hills.",
    notes: "A dedicated Bohol trip for the panoramic views.",
    points: ["Chocolate Hills Complex"], activities: ["Scenic sightseeing", "Photography"],
    images: [], layout: "square", fit: "cover"
  },
  {
    id: "mount-makiling", name: "Mount Makiling Forest Reserve", country: "Philippines", city: "Laguna and Batangas",
    category: "Adventure & Outdoors", status: "Interested", lat: 14.13, lng: 121.20,
    description: "A protected forest reserve with biodiversity, forest trails, streams, and volcanic features.",
    notes: "Traditional forest trekking; check current trail guidance and conditions.",
    points: ["Mariang Makiling Trail", "Forest reserve"], activities: ["Hiking", "Nature exploration"],
    images: [], layout: "square", fit: "cover"
  }
];

const initialEntries = [
  { id: "goal-gardens", title: "Spend a slow afternoon in a flower garden", description: "Take photos and enjoy the scenery without rushing.", category: "Nature & Gardens", priority: "Medium", targetDate: "", completed: false, destinationId: "perlas-silang" },
  { id: "goal-masungi", title: "Explore a guided nature trail", description: "Experience the limestone landscape and forest.", category: "Adventures", priority: "High", targetDate: "", completed: false, destinationId: "masungi-georeserve" },
  { id: "goal-baguio", title: "Wander among Baguio's pine trees", description: "Make time for the botanical garden and local culture.", category: "Nature & Gardens", priority: "Low", targetDate: "", completed: false, destinationId: "baguio-botanical-garden" },
  { id: "goal-cave", title: "See the rock formations of a cave", description: "Plan carefully and go with a professional guide.", category: "Adventures", priority: "High", targetDate: "", completed: false, destinationId: "sumaguing-cave" },
  { id: "goal-river", title: "Visit an underground river", description: "Save this for a dedicated Palawan trip.", category: "Experiences", priority: "Medium", targetDate: "", completed: false, destinationId: "puerto-princesa-river" },
  { id: "goal-crafts", title: "Discover local crafts in Baguio", description: "", category: "Learning", priority: "Low", targetDate: "", completed: false, destinationId: "pansighan-village" },
  { id: "goal-roty", title: "Watch sunrise from a mountain ridge", description: "Look into an overnight stay in Bukidnon.", category: "Adventures", priority: "High", targetDate: "", completed: false, destinationId: "roty-peaks" },
  { id: "goal-euphoria", title: "Visit a hilltop flower farm", description: "", category: "Nature & Gardens", priority: "Medium", targetDate: "", completed: false, destinationId: "euphoria-flower-farm" },
  { id: "goal-laresio", title: "Spend a day by the lake", description: "Mix water activities with time to relax.", category: "Experiences", priority: "Medium", targetDate: "", completed: false, destinationId: "laresio-lakeside" },
  { id: "goal-ucm", title: "Try an outdoor adventure near Rizal", description: "", category: "Adventures", priority: "Medium", targetDate: "", completed: false, destinationId: "ucm-adventure-park" },
  { id: "goal-dahilayan", title: "Experience a highland adventure", description: "Plan a dedicated Bukidnon trip.", category: "Adventures", priority: "High", targetDate: "", completed: false, destinationId: "dahilayan-adventure-park" },
  { id: "goal-torres-farm", title: "Explore a themed farm resort", description: "", category: "Experiences", priority: "Low", targetDate: "", completed: false, destinationId: "torres-farm" },
  { id: "goal-petroglyphs", title: "Learn about ancient rock engravings", description: "", category: "Learning", priority: "Medium", targetDate: "", completed: false, destinationId: "angono-petroglyphs" },
  { id: "goal-chocolate-hills", title: "See the Chocolate Hills", description: "Take in the geological landscape and views.", category: "Nature & Gardens", priority: "Medium", targetDate: "", completed: false, destinationId: "chocolate-hills" },
  { id: "goal-makiling", title: "Hike a forest trail on Mount Makiling", description: "Check current trail conditions and guidance.", category: "Adventures", priority: "High", targetDate: "", completed: false, destinationId: "mount-makiling" }
];

function freshState() {
  return { destinations: structuredClone(initialDestinations), entries: structuredClone(initialEntries) };
}
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return freshState();
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.destinations) || !Array.isArray(parsed.entries)) throw new Error("Saved data is incomplete.");
    return parsed;
  } catch (error) {
    console.error("Could not load saved prototype data:", error);
    return freshState();
  }
}

const data = loadData();
const state = {
  view: "home",
  entryFilter: "All Entries",
  destinationFilter: "All Destinations",
  search: "",
  selectedDestinationId: null,
  mapSelectionId: data.destinations[0] ? data.destinations[0].id : null,
  mapFilter: "All Destinations",
  mapSearch: "",
  routeVisible: false,
  mapZoom: 1,
  mapX: 0,
  mapY: 0
};
const root = document.getElementById("view-root");
const modalRoot = document.getElementById("modal-root");
const toast = document.getElementById("toast");
let toastTimer;

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function imageUrl(path) {
  return path || "";
}
function formatStatus(status) {
  return (status || "Interested").toLowerCase().replace(/\s+/g, "-");
}
function persist(message) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    if (message) showToast(message);
    return true;
  } catch (error) {
    console.error("Could not save prototype data:", error);
    showToast("Couldn't save this change. Try using a smaller image or freeing browser storage.", true);
    return false;
  }
}
function showToast(message, isError) {
  toast.textContent = message;
  toast.classList.toggle("error", Boolean(isError));
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
function countCompleted() { return data.entries.filter(entry => entry.completed).length; }
function getDestination(id) { return data.destinations.find(destination => destination.id === id); }
function getEntry(id) { return data.entries.find(entry => entry.id === id); }
function makeId(prefix) { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`; }
function saveAndRender(message) {
  if (!persist(message)) return;
  render();
}
function setView(view) {
  state.view = view;
  if (view !== "journal") state.selectedDestinationId = null;
  render();
}
function header(eyebrow, title, subtitle, action) {
  return `<div class="page-heading"><div><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p class="page-subtitle">${esc(subtitle)}</p></div>${action || ""}</div>`;
}
function updateNavigation() {
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === state.view));
  document.getElementById("nav-entry-count").textContent = data.entries.length;
  document.getElementById("nav-destination-count").textContent = data.destinations.length;
}
function render() {
  updateNavigation();
  if (state.view === "home") root.innerHTML = renderHome();
  if (state.view === "notebook") root.innerHTML = renderNotebook();
  if (state.view === "journal") root.innerHTML = state.selectedDestinationId ? renderDestinationDetail() : renderJournal();
  if (state.view === "map") root.innerHTML = renderMap();
}
function renderHome() {
  const completed = countCompleted();
  const rate = data.entries.length ? Math.round(completed / data.entries.length * 100) : 0;
  return `
    <div class="welcome-strip">
      <div><p class="eyebrow">YOUR STORY IS STILL UNFOLDING</p><h1>The Explorer's Desk</h1><p class="welcome-copy">A little space for the places you dream of seeing and the things you hope to do along the way.</p></div>
      <div class="date-stamp">FIELD NOTES<strong>VOL. 01</strong>PHILIPPINES & BEYOND</div>
    </div>
    <div class="desk-grid">
      <button class="desk-object object-notebook" data-view="notebook">
        <span class="object-number">01 / NOTES</span><span class="object-label">The notebook</span><span class="object-icon">✎</span>
        <span class="paper-content"><h2>Things<br>to do</h2><p>Your personal list of experiences, adventures, and small dreams.</p></span><span class="object-link">Open the bucket list →</span>
      </button>
      <button class="desk-object object-map" data-view="map">
        <span class="map-art"></span><span class="map-compass">✥</span><span class="object-number">02 / PLACES</span>
        <span class="paper-content"><span class="object-label">Where the journey leads</span><h2>The Map</h2><p>Every saved destination has a place on the map. Find your next pin.</p></span>
        <span class="object-link">Explore ${data.destinations.length} marked destinations →</span>
      </button>
      <button class="desk-object object-journal" data-view="journal">
        <span class="object-number">03 / STORIES</span><span class="object-label">The journal</span><span class="object-icon">▧</span>
        <span class="paper-content"><h2>Places<br>to go</h2><p>Keep the details, notes, and little reasons you want to visit.</p></span><span class="object-link">Browse the journal →</span>
      </button>
      <button class="desk-object object-camera" data-action="camera">
        <span class="object-number">04 / MEMORIES</span><span class="object-label">The camera · future module</span><span class="object-icon">▣</span>
        <span class="paper-content"><h2>Some stories<br>haven't been written yet.</h2><p>Your memory gallery is still developing.</p></span><span class="object-link">COMING SOON</span>
      </button>
      <div class="desk-note">“Not all those who wander are lost.”<span>— J.R.R. TOLKIEN</span></div>
    </div>
    <div class="overview-row">
      <div class="overview-stat"><strong>${data.destinations.length}</strong><span>PLACES IN YOUR JOURNAL</span></div>
      <div class="overview-stat"><strong>${completed}<small> / ${data.entries.length}</small></strong><span>BUCKET LIST COMPLETED</span></div>
      <div class="overview-stat"><strong>${rate}%</strong><span>YOUR JOURNEY SO FAR</span></div>
    </div>`;
}
function renderNotebook() {
  const total = data.entries.length;
  const completed = countCompleted();
  const unfinished = total - completed;
  const rate = total ? Math.round(completed / total * 100) : 0;
  const counts = categories.map(category => {
    const entries = data.entries.filter(entry => entry.category === category);
    const done = entries.filter(entry => entry.completed).length;
    return { category, total: entries.length, done, percent: entries.length ? Math.round(done / entries.length * 100) : 0 };
  }).filter(item => item.total);
  const filtered = data.entries.filter(entry => state.entryFilter === "All Entries" || entry.category === state.entryFilter);
  const filterTabs = ["All Entries", ...categories].map(category => `<button class="filter-tab ${state.entryFilter === category ? "active" : ""}" data-action="entry-filter" data-value="${esc(category)}">${esc(category === "All Entries" ? category : category.replace("Nature & Gardens", "Nature"))}</button>`).join("");
  const rows = filtered.length ? filtered.map(entry => {
    const destination = getDestination(entry.destinationId);
    return `<article class="entry-row">
      <button class="checkmark ${entry.completed ? "checked" : ""}" data-action="toggle-entry" data-id="${esc(entry.id)}" aria-label="${entry.completed ? "Mark unfinished" : "Mark completed"}">${entry.completed ? "✓" : ""}</button>
      <div><h3 class="entry-title ${entry.completed ? "completed" : ""}">${esc(entry.title)}</h3>${entry.description ? `<p class="entry-description">${esc(entry.description)}</p>` : ""}
        <div class="entry-meta"><span class="tag">${esc(entry.category)}</span><span class="tag">${esc(entry.priority || "Medium")} priority</span>${destination ? `<span class="tag">↗ ${esc(destination.name)}</span>` : ""}${entry.targetDate ? `<span class="tag">${esc(entry.targetDate)}</span>` : ""}</div>
      </div>
      <div class="entry-actions"><button class="mini-action" data-action="edit-entry" data-id="${esc(entry.id)}" aria-label="Edit ${esc(entry.title)}">Edit</button><button class="mini-action" data-action="delete-entry" data-id="${esc(entry.id)}" aria-label="Delete ${esc(entry.title)}">Delete</button></div>
    </article>`;
  }).join("") : `<div class="empty-state">No entries here yet. Add a little dream to your list.</div>`;
  return `${header("A LIST FOR THE LIFE YOU WANT TO LIVE", "The Notebook", "Small dreams, bold plans, and everything in between.", `<button class="button" data-action="new-entry">＋ Add an entry</button>`)}
    <div class="notebook-layout paper-panel">
      <section class="notebook-stats paper-content">
        <h2 class="section-title">Your journey, so far</h2><p class="section-kicker">A little progress is still progress.</p>
        <div class="big-progress"><div class="progress-ring" style="--progress:${rate}%"><span>${rate}%</span></div><div class="progress-caption"><strong>${completed} of ${total}</strong><span>dreams checked off</span></div></div>
        <div class="stat-grid"><div class="stat-box"><strong>${total}</strong><span>Total entries</span></div><div class="stat-box"><strong>${completed}</strong><span>Completed</span></div><div class="stat-box"><strong>${unfinished}</strong><span>Still dreaming</span></div><div class="stat-box"><strong>${rate}%</strong><span>Completion rate</span></div></div>
        <div class="category-progress"><h3>By bookmark</h3>${counts.length ? counts.map(item => `<div class="category-row"><div class="category-row-head"><span>${esc(item.category)}</span><span>${item.done} / ${item.total}</span></div><div class="meter"><span style="width:${item.percent}%"></span></div></div>`).join("") : `<p class="section-kicker">Add an entry to start tracking category progress.</p>`}</div>
      </section>
      <section class="notebook-list paper-content">
        <div class="list-toolbar"><div><h2 class="section-title">Your bucket list</h2><p class="section-kicker">Choose a bookmark to browse.</p></div><button class="button secondary small" data-action="new-entry">＋ New</button></div>
        <div class="filter-tabs">${filterTabs}</div><div class="entry-list">${rows}</div>
      </section>
    </div>`;
}
function renderJournal() {
  const q = state.search.trim().toLowerCase();
  const matches = data.destinations.filter(destination => {
    const matchesText = !q || `${destination.name} ${destination.country} ${destination.city}`.toLowerCase().includes(q);
    const matchesCategory = state.destinationFilter === "All Destinations" || destination.category === state.destinationFilter;
    return matchesText && matchesCategory;
  });
  const index = ["All Destinations", ...destinationCategories].map(category => {
    const count = category === "All Destinations" ? data.destinations.length : data.destinations.filter(item => item.category === category).length;
    return `<button class="index-link ${state.destinationFilter === category ? "active" : ""}" data-action="destination-filter" data-value="${esc(category)}"><span>${esc(category)}</span><span class="index-count">${count}</span></button>`;
  }).join("");
  const cards = matches.length ? matches.map(destination => `<article class="destination-card">
    <button class="destination-cover" data-action="open-destination" data-id="${esc(destination.id)}" aria-label="Open ${esc(destination.name)}">${destination.images && destination.images.length ? `<img src="${esc(imageUrl(destination.images[0]))}" alt="${esc(destination.name)}">` : `<span class="no-image">✧</span>`}</button>
    <div class="destination-card-body"><h3>${esc(destination.name)}</h3><p class="destination-location">${esc(destination.city)}, ${esc(destination.country)}</p><p>${esc(destination.description || "A place for the next chapter of your journey.")}</p>
      <div class="card-bottom"><span class="tag status-${formatStatus(destination.status)}">${esc(destination.status)}</span><button class="text-button" data-action="open-destination" data-id="${esc(destination.id)}">Read entry →</button></div>
    </div></article>`).join("") : `<div class="empty-state paper-panel" style="grid-column:1/-1">No places found. Try another bookmark or search.</div>`;
  return `${header("YOUR PERSONAL ATLAS OF ELSEWHERE", "The Journal", "A catalogue of places worth finding your way to.", `<button class="button" data-action="new-destination">＋ Add a place</button>`)}
    <div class="journal-toolbar"><label class="search-wrap"><span class="search-icon">⌕</span><input class="input" type="search" id="journal-search" placeholder="Search name, country, or city…" value="${esc(state.search)}" aria-label="Search destinations"></label><span class="map-count">${matches.length} ${matches.length === 1 ? "PLACE" : "PLACES"}</span></div>
    <div class="journal-layout"><aside class="journal-index paper-panel paper-content"><h2>Bookmarks</h2><div class="journal-index-list">${index}</div></aside><div class="destination-grid">${cards}</div></div>`;
}
function renderDestinationDetail() {
  const destination = getDestination(state.selectedDestinationId);
  if (!destination) { state.selectedDestinationId = null; return renderJournal(); }
  const points = destination.points || [];
  const activities = destination.activities || [];
  const images = destination.images || [];
  const associatedEntries = data.entries.filter(entry => entry.destinationId === destination.id);
  const gallery = images.length ? images.map((src, index) => `<div class="photo-thumb"><img src="${esc(src)}" alt="${esc(destination.name)} reference ${index + 1}"><div class="photo-control-buttons"><button data-action="move-image" data-id="${esc(destination.id)}" data-index="${index}" data-dir="-1" aria-label="Move image left">←</button><button data-action="move-image" data-id="${esc(destination.id)}" data-index="${index}" data-dir="1" aria-label="Move image right">→</button><button data-action="remove-image" data-id="${esc(destination.id)}" data-index="${index}" aria-label="Remove image">×</button></div></div>`).join("") : `<div class="empty-state" style="grid-column:1/-1;padding:20px">No photographs added yet.</div>`;
  return `${header("JOURNAL ENTRY", "The Journal", "Every place begins with a note.")}<article class="destination-detail paper-panel paper-content">
      <button class="text-button detail-back" data-action="back-journal">← Back to the index</button>
      <div class="detail-heading"><div><h2>${esc(destination.name)}</h2><p class="detail-location">${esc(destination.city)} · ${esc(destination.country)} &nbsp; / &nbsp; ${Number(destination.lat).toFixed(3)}, ${Number(destination.lng).toFixed(3)}</p></div>
        <div class="detail-actions"><button class="button secondary small" data-action="show-on-map" data-id="${esc(destination.id)}">◎ Find on map</button><button class="button secondary small" data-action="edit-destination" data-id="${esc(destination.id)}">Edit</button><button class="button danger small" data-action="delete-destination" data-id="${esc(destination.id)}">Delete</button></div>
      </div>
      <div class="detail-body"><div>
        <div class="detail-label">A little about this place</div><div class="detail-description">${esc(destination.description || "Add a few notes about what makes this destination special.")}</div>
        <div class="detail-label">Why I want to go</div><div class="notes-box">${esc(destination.notes || "Write down what draws you to this place.")}</div>
        ${renderManagedList("Points of interest", "point", points, destination.id)}
        ${renderManagedList("Things to do", "activity", activities, destination.id)}
        <div class="detail-label">Notebook connections · ${associatedEntries.length}</div>${associatedEntries.length ? `<ul class="simple-list">${associatedEntries.map(entry => `<li>${esc(entry.title)}</li>`).join("")}</ul>` : `<p class="section-kicker">Link a bucket-list entry to this place from The Notebook.</p>`}
      </div>
      <aside><div class="detail-label">Planning status</div><select class="select" aria-label="Planning status" data-action="change-status" data-id="${esc(destination.id)}">${statusNames.map(status => `<option ${status === destination.status ? "selected" : ""}>${status}</option>`).join("")}</select>
        <div class="detail-label">Reference photographs · ${images.length} / 4</div><div class="photo-grid layout-${esc(destination.layout || "square")}" style="--photo-fit:${esc(destination.fit || "cover")}">${gallery}</div>
        <div class="photo-controls"><label class="button secondary small" for="photo-upload">＋ Add photos<input id="photo-upload" class="hidden" type="file" accept="image/*" multiple ${images.length >= 4 ? "disabled" : ""}></label>
          <select class="select" data-action="gallery-layout" data-id="${esc(destination.id)}" aria-label="Gallery layout"><option value="square" ${destination.layout === "square" ? "selected" : ""}>2 × 2 square</option><option value="portrait" ${destination.layout === "portrait" ? "selected" : ""}>Four portraits</option><option value="landscape" ${destination.layout === "landscape" ? "selected" : ""}>Four landscape</option></select>
          <select class="select" data-action="gallery-fit" data-id="${esc(destination.id)}" aria-label="Image fit"><option value="cover" ${destination.fit !== "contain" ? "selected" : ""}>Cover</option><option value="contain" ${destination.fit === "contain" ? "selected" : ""}>Contain</option></select></div>
        <p class="section-kicker" style="margin-top:7px">Your original photos stay saved; layout only changes how they appear.</p>
      </aside></div>
    </article>`;
}
function renderManagedList(title, kind, items, destinationId) {
  return `<div class="detail-label">${esc(title)}</div>${items.length ? `<ul class="simple-list">${items.map((item, index) => `<li>${esc(item)} <button class="mini-action" data-action="edit-list-item" data-id="${esc(destinationId)}" data-kind="${kind}" data-index="${index}">Edit</button> <button class="mini-action" data-action="remove-list-item" data-id="${esc(destinationId)}" data-kind="${kind}" data-index="${index}">×</button></li>`).join("")}</ul>` : `<p class="section-kicker">Nothing added here yet.</p>`}<div class="list-manage"><button class="button secondary small" data-action="add-list-item" data-id="${esc(destinationId)}" data-kind="${kind}">＋ Add ${kind === "point" ? "a point of interest" : "an activity"}</button></div>`;
}

const continentShapes = `
  <path class="continent" d="M75 92 L108 69 151 73 174 60 214 66 242 86 264 96 272 117 253 129 245 149 221 160 209 181 187 190 172 217 155 223 145 206 130 198 127 181 112 173 110 154 94 143 84 124 69 112 Z"/>
  <path class="continent" d="M221 205 L241 214 252 239 248 262 260 283 253 312 242 332 237 357 224 383 213 402 205 385 206 364 194 346 194 325 183 305 184 280 194 260 197 238 208 225 Z"/>
  <path class="continent" d="M394 94 L417 82 443 84 455 97 448 110 429 111 415 121 401 113 Z"/>
  <path class="continent" d="M414 130 L448 118 482 125 509 119 537 127 563 120 585 130 611 125 637 136 660 127 687 133 709 125 741 137 775 136 799 149 832 150 863 167 883 185 870 198 842 197 829 208 804 208 789 223 765 227 748 244 731 249 716 270 704 288 690 294 675 281 672 260 661 246 649 229 636 216 626 199 605 188 591 176 568 171 551 161 530 166 512 158 493 167 477 160 462 174 445 167 432 154 417 150 Z"/>
  <path class="continent" d="M503 195 L529 187 554 193 576 208 590 225 604 247 599 268 590 283 585 306 572 330 563 354 548 375 532 367 522 348 513 329 503 310 496 291 488 268 486 245 493 221 Z"/>
  <path class="continent" d="M660 253 L681 250 699 260 710 278 704 298 692 306 681 290 667 279 Z"/>
  <path class="continent" d="M718 179 L740 170 759 177 768 190 760 203 746 204 734 194 Z"/>
  <path class="continent" d="M772 214 L789 205 808 210 817 224 810 237 797 240 786 232 Z"/>
  <path class="continent" d="M806 245 L825 240 843 249 855 265 849 281 833 280 824 267 810 265 Z"/>
  <path class="continent" d="M855 317 L876 310 893 318 905 337 900 354 883 355 869 344 Z"/>
  <path class="continent" d="M752 263 L766 256 779 263 786 276 777 286 765 282 Z"/>
  <path class="continent" d="M454 79 L463 74 468 80 464 88 Z M482 91 L488 87 492 93 487 98 Z M536 95 L545 91 550 96 545 101 Z M615 101 L624 98 629 105 622 110 Z M746 143 L753 139 758 144 752 149 Z"/>
  <path class="continent" d="M80 425 Q245 411 413 423 T745 418 Q846 425 926 416 L926 458 Q747 448 569 457 T226 449 Q143 456 80 449 Z"/>`;

function project(lng, lat) {
  return { x: (Number(lng) + 180) / 360 * 1000, y: (90 - Number(lat)) / 180 * 500 };
}
function renderMap() {
  const q = state.mapSearch.trim().toLowerCase();
  const shown = data.destinations.filter(destination => {
    const matchesText = !q || `${destination.name} ${destination.country} ${destination.city}`.toLowerCase().includes(q);
    const matchesFilter = state.mapFilter === "All Destinations" || destination.category === state.mapFilter;
    return matchesText && matchesFilter;
  });
  const selected = shown.find(destination => destination.id === state.mapSelectionId) || shown[0] || null;
  if (selected && state.mapSelectionId !== selected.id) state.mapSelectionId = selected.id;
  const route = state.routeVisible && shown.length > 1 ? `<polyline class="map-route" points="${shown.map(item => { const p = project(item.lng, item.lat); return `${p.x},${p.y}`; }).join(" ")}"/>` : "";
  const mapPoints = shown.map(destination => ({ destination, point: project(destination.lng, destination.lat) }));
  const center = mapPoints.length ? {
    x: mapPoints.reduce((sum, item) => sum + item.point.x, 0) / mapPoints.length,
    y: mapPoints.reduce((sum, item) => sum + item.point.y, 0) / mapPoints.length
  } : null;
  const cluster = center ? mapPoints.filter(item => Math.abs(item.point.x - center.x) < 65 && Math.abs(item.point.y - center.y) < 55) : [];
  const columns = Math.ceil(Math.sqrt(cluster.length));
  const visualPositions = new Map(mapPoints.map(item => [item.destination.id, item.point]));
  cluster.forEach((item, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    const rows = Math.ceil(cluster.length / columns);
    visualPositions.set(item.destination.id, {
      x: center.x + (column - (Math.min(columns, cluster.length) - 1) / 2) * 28,
      y: center.y + (row - (rows - 1) / 2) * 28
    });
  });
  const guides = cluster.filter(item => {
    const visual = visualPositions.get(item.destination.id);
    return Math.hypot(visual.x - item.point.x, visual.y - item.point.y) > 4;
  }).map(item => {
    const visual = visualPositions.get(item.destination.id);
    return `<line class="marker-guide" x1="${item.point.x}" y1="${item.point.y}" x2="${visual.x}" y2="${visual.y}"/>`;
  }).join("");
  const markers = mapPoints.slice().sort((a, b) => Number(a.destination.id === (selected && selected.id)) - Number(b.destination.id === (selected && selected.id))).map(({ destination, point }) => {
    const p = visualPositions.get(destination.id) || point;
    const color = destination.status === "Visited" ? "#758061" : destination.status === "Planning" || destination.status === "Planned" ? "#b17742" : "#722f37";
    return `<g class="map-marker ${selected && selected.id === destination.id ? "selected" : ""}" data-action="select-map-marker" data-id="${esc(destination.id)}" transform="translate(${p.x} ${p.y})" role="button" tabindex="0" aria-label="${esc(destination.name)}">
      <path class="pin" d="M0 0 C-5 -8 -12 -15 -12 -23 A12 12 0 1 1 12 -23 C12 -15 5 -8 0 0Z" fill="${color}"/><circle cx="0" cy="-23" r="4" fill="#ead9b6"/>
      <text class="pin-label" x="15" y="-19">${esc(destination.name.length > 23 ? destination.name.slice(0, 21) + "…" : destination.name)}</text></g>`;
  }).join("");
  const mapImage = selected && selected.images && selected.images[0] ? `<img src="${esc(selected.images[0])}" alt="${esc(selected.name)}">` : "";
  return `${header("A PIN FOR EVERY PLACE YOU DREAM OF", "The Map", "An atlas of the destinations waiting in your journal.", "")}
    <div class="map-layout"><div class="map-panel"><svg class="map-svg" id="map-svg" viewBox="0 0 1000 500" role="img" aria-label="Map of saved destinations in the Philippines">
      <rect class="map-ocean" width="1000" height="500"/>${[0,1,2,3,4,5,6,7,8,9,10].map(i => `<line class="map-gridline" x1="${i * 100}" y1="0" x2="${i * 100}" y2="500"/>`).join("")}${[0,1,2,3,4,5].map(i => `<line class="map-gridline" x1="0" y1="${i * 100}" x2="1000" y2="${i * 100}"/>`).join("")}
      <g id="map-world" transform="translate(${state.mapX} ${state.mapY}) scale(${state.mapZoom})">${continentShapes}${route}<g class="marker-guides">${guides}</g>${markers}<text x="83" y="67" class="map-compass-svg">N</text><text x="83" y="112" class="map-compass-svg">✥</text><text x="83" y="132" class="map-compass-svg">S</text></g>
      </svg><div class="map-tools"><button class="map-tool" data-action="map-zoom" data-delta="0.2" aria-label="Zoom in">＋</button><button class="map-tool" data-action="map-zoom" data-delta="-0.2" aria-label="Zoom out">−</button><button class="map-tool" data-action="map-reset" aria-label="Reset map view">⌂</button></div></div>
      <aside class="map-side"><section class="paper-panel"><h2>Field notes</h2><p>Choose a pin to preview its journal entry. Drag to wander around the map.</p>
        <label class="search-wrap map-search"><span class="search-icon">⌕</span><input class="input" id="map-search" type="search" placeholder="Find a destination…" value="${esc(state.mapSearch)}" aria-label="Search map destinations"></label>
        <label class="field-label" for="map-category">Show by bookmark</label><select class="select" id="map-category">${["All Destinations", ...destinationCategories].map(item => `<option ${state.mapFilter === item ? "selected" : ""}>${esc(item)}</option>`).join("")}</select>
        <div class="map-key"><span>Interested</span><span>Planning</span><span>Visited</span></div><p class="map-count" style="margin-top:12px">${shown.length} OF ${data.destinations.length} DESTINATIONS ON THE MAP</p>
        <button class="button secondary small" data-action="toggle-route">${state.routeVisible ? "Hide route" : "Show a route"} · ${shown.length} pins</button></section>
        ${selected ? `<section class="paper-panel map-result-card">${mapImage}<h3>${esc(selected.name)}</h3><p class="location">${esc(selected.city)} · ${esc(selected.country)}</p><p>${esc(selected.description || "")}</p><div class="card-bottom"><span class="tag status-${formatStatus(selected.status)}">${esc(selected.status)}</span><button class="text-button" data-action="map-open-journal" data-id="${esc(selected.id)}">Open journal entry →</button></div></section>` : `<section class="paper-panel map-result-card empty-state">No destinations match this search.</section>`}
      </aside></div>`;
}

function options(values, selected) {
  return values.map(value => `<option value="${esc(value)}" ${selected === value ? "selected" : ""}>${esc(value)}</option>`).join("");
}
function openEntryForm(entry) {
  const current = entry || {};
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <button class="modal-close" data-action="close-modal" aria-label="Close">×</button><p class="eyebrow">THE NOTEBOOK</p><h2 id="modal-title">${entry ? "Edit this entry" : "Add a new dream"}</h2><p class="modal-intro">No dream is too small to write down.</p>
    <form id="entry-form"><input type="hidden" name="id" value="${esc(current.id || "")}"><div class="form-grid">
      <label class="form-field full"><span class="field-label">What would you like to do? *</span><input class="input" name="title" required maxlength="120" value="${esc(current.title || "")}" placeholder="A little dream, an adventure, a goal…"></label>
      <label class="form-field full"><span class="field-label">A few more details</span><textarea class="textarea" name="description" maxlength="700" placeholder="Add a note to remember why this matters.">${esc(current.description || "")}</textarea></label>
      <label class="form-field"><span class="field-label">Category *</span><select class="select" name="category" required>${options(categories, current.category || categories[0])}</select></label>
      <label class="form-field"><span class="field-label">Priority</span><select class="select" name="priority">${options(["Low", "Medium", "High"], current.priority || "Medium")}</select></label>
      <label class="form-field"><span class="field-label">Target date</span><input class="input" name="targetDate" type="date" value="${esc(current.targetDate || "")}"></label>
      <label class="form-field"><span class="field-label">Related destination</span><select class="select" name="destinationId"><option value="">No destination linked</option>${data.destinations.map(destination => `<option value="${esc(destination.id)}" ${current.destinationId === destination.id ? "selected" : ""}>${esc(destination.name)}</option>`).join("")}</select></label>
      <label class="form-field"><span class="field-label">Progress</span><select class="select" name="completed">${options(["false", "true"], String(Boolean(current.completed))).replace(">false<", ">Unfinished<").replace(">true<", ">Completed<")}</select></label>
    </div><div class="modal-actions"><button type="button" class="button secondary" data-action="close-modal">Cancel</button><button class="button" type="submit">Save entry</button></div></form></section></div>`;
  modalRoot.querySelector("#entry-form").addEventListener("submit", handleEntryFormSubmit);
  modalRoot.querySelector("[name=title]").focus();
}
function openDestinationForm(destination) {
  const current = destination || {};
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <button class="modal-close" data-action="close-modal" aria-label="Close">×</button><p class="eyebrow">THE JOURNAL</p><h2 id="modal-title">${destination ? "Edit destination" : "Add a destination"}</h2><p class="modal-intro">Give this place a page in your personal atlas.</p>
    <form id="destination-form"><input type="hidden" name="id" value="${esc(current.id || "")}"><div class="form-grid">
      <label class="form-field full"><span class="field-label">Destination name *</span><input class="input" name="name" required maxlength="120" value="${esc(current.name || "")}"></label>
      <label class="form-field"><span class="field-label">Country *</span><input class="input" name="country" required value="${esc(current.country || "Philippines")}"></label>
      <label class="form-field"><span class="field-label">City / region</span><input class="input" name="city" value="${esc(current.city || "")}"></label>
      <label class="form-field"><span class="field-label">Category *</span><select class="select" name="category" required>${options(destinationCategories, current.category || destinationCategories[0])}</select></label>
      <label class="form-field"><span class="field-label">Planning status</span><select class="select" name="status">${options(statusNames, current.status || statusNames[0])}</select></label>
      <label class="form-field"><span class="field-label">Latitude *</span><input class="input" name="lat" type="number" step="any" min="-90" max="90" required value="${esc(current.lat == null ? "" : current.lat)}"></label>
      <label class="form-field"><span class="field-label">Longitude *</span><input class="input" name="lng" type="number" step="any" min="-180" max="180" required value="${esc(current.lng == null ? "" : current.lng)}"></label>
      <label class="form-field full"><span class="field-label">Description</span><textarea class="textarea" name="description">${esc(current.description || "")}</textarea></label>
      <label class="form-field full"><span class="field-label">Personal notes — why I want to go</span><textarea class="textarea" name="notes">${esc(current.notes || "")}</textarea></label>
    </div><div class="modal-actions"><button type="button" class="button secondary" data-action="close-modal">Cancel</button><button class="button" type="submit">Save place</button></div></form></section></div>`;
  modalRoot.querySelector("#destination-form").addEventListener("submit", handleDestinationFormSubmit);
  modalRoot.querySelector("[name=name]").focus();
}
function openAbout() {
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" data-action="close-modal" aria-label="Close">×</button><p class="eyebrow">A PROTOTYPE FROM YOUR SRS</p><h2 id="modal-title">Welcome to the desk</h2><p class="modal-intro">This local prototype brings the Notebook, Journal, and Map together around the Philippine destinations in your materials. Changes are saved in this browser on this device.</p><p class="detail-description">Use the desk or left navigation to explore. Add, edit, search, filter, and connect your own entries. The Camera is intentionally marked as coming soon. This is a front-end prototype; it does not upload data to a server.</p><div class="modal-actions"><button class="button" data-action="close-modal">Back to the desk</button></div></section></div>`;
}
function closeModal() { modalRoot.innerHTML = ""; }

document.addEventListener("click", event => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) { setView(viewButton.dataset.view); return; }
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;
  const { action, id, value } = actionElement.dataset;
  if (action === "close-modal") {
    if (event.target === actionElement || actionElement.classList.contains("modal-close") || actionElement.tagName === "BUTTON") closeModal();
  } else if (action === "about") openAbout();
  else if (action === "camera") showToast("The Camera is planned for a future version.");
  else if (action === "new-entry") openEntryForm();
  else if (action === "edit-entry") openEntryForm(getEntry(id));
  else if (action === "delete-entry") {
    const entry = getEntry(id);
    if (entry && confirm(`Delete “${entry.title}” from the Notebook?`)) {
      data.entries = data.entries.filter(item => item.id !== id);
      saveAndRender("Notebook entry deleted.");
    }
  } else if (action === "toggle-entry") {
    const entry = getEntry(id);
    if (entry) { entry.completed = !entry.completed; entry.updatedAt = new Date().toISOString(); saveAndRender(entry.completed ? "Marked as completed." : "Marked as unfinished."); }
  } else if (action === "entry-filter") { state.entryFilter = value; render(); }
  else if (action === "new-destination") openDestinationForm();
  else if (action === "edit-destination") openDestinationForm(getDestination(id));
  else if (action === "delete-destination") {
    const destination = getDestination(id);
    if (destination && confirm(`Delete “${destination.name}”? Linked Notebook entries will be kept without this destination.`)) {
      data.destinations = data.destinations.filter(item => item.id !== id);
      data.entries.forEach(entry => { if (entry.destinationId === id) entry.destinationId = ""; });
      if (state.mapSelectionId === id) state.mapSelectionId = data.destinations[0] ? data.destinations[0].id : null;
      state.selectedDestinationId = null;
      saveAndRender("Destination and its links removed.");
    }
  } else if (action === "destination-filter") { state.destinationFilter = value; render(); }
  else if (action === "open-destination") { state.selectedDestinationId = id; state.view = "journal"; render(); }
  else if (action === "back-journal") { state.selectedDestinationId = null; render(); }
  else if (action === "show-on-map") { state.mapSelectionId = id; state.view = "map"; render(); }
  else if (action === "add-list-item" || action === "edit-list-item") {
    const destination = getDestination(id);
    if (!destination) return;
    const key = actionElement.dataset.kind === "point" ? "points" : "activities";
    destination[key] = destination[key] || [];
    const index = Number(actionElement.dataset.index);
    const current = action === "edit-list-item" ? destination[key][index] : "";
    const next = prompt(action === "edit-list-item" ? "Edit this item:" : `Add ${key === "points" ? "a point of interest" : "an activity"}:`, current || "");
    if (next && next.trim()) {
      if (action === "edit-list-item") destination[key][index] = next.trim();
      else destination[key].push(next.trim());
      saveAndRender("Journal list updated.");
    }
  } else if (action === "remove-list-item") {
    const destination = getDestination(id);
    const key = actionElement.dataset.kind === "point" ? "points" : "activities";
    const index = Number(actionElement.dataset.index);
    if (destination && confirm("Remove this item from the destination page?")) {
      destination[key].splice(index, 1);
      saveAndRender("Journal list updated.");
    }
  } else if (action === "remove-image") {
    const destination = getDestination(id);
    const index = Number(actionElement.dataset.index);
    if (destination && confirm("Remove this reference image?")) {
      destination.images.splice(index, 1);
      saveAndRender("Image removed.");
    }
  } else if (action === "move-image") {
    const destination = getDestination(id);
    const index = Number(actionElement.dataset.index);
    const nextIndex = index + Number(actionElement.dataset.dir);
    if (destination && nextIndex >= 0 && nextIndex < destination.images.length) {
      [destination.images[index], destination.images[nextIndex]] = [destination.images[nextIndex], destination.images[index]];
      saveAndRender("Image order updated.");
    }
  } else if (action === "map-open-journal") { state.selectedDestinationId = id; state.view = "journal"; render(); }
  else if (action === "select-map-marker") { state.mapSelectionId = id; render(); }
  else if (action === "toggle-route") { state.routeVisible = !state.routeVisible; render(); }
  else if (action === "map-zoom") {
    state.mapZoom = Math.min(2.4, Math.max(.7, state.mapZoom + Number(actionElement.dataset.delta)));
    render();
  } else if (action === "map-reset") { state.mapZoom = 1; state.mapX = 0; state.mapY = 0; render(); }
});

function handleEntryFormSubmit(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const id = form.get("id");
  const existing = id ? getEntry(id) : null;
  const entry = {
    id: id || makeId("entry"),
    title: String(form.get("title")).trim(),
    description: String(form.get("description") || "").trim(),
    category: String(form.get("category")),
    priority: String(form.get("priority")),
    targetDate: String(form.get("targetDate") || ""),
    completed: form.get("completed") === "true",
    destinationId: String(form.get("destinationId") || ""),
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (!entry.title) return;
  if (existing) Object.assign(existing, entry);
  else data.entries.unshift(entry);
  closeModal();
  saveAndRender(existing ? "Notebook entry updated." : "A new dream has been added.");
}
function handleDestinationFormSubmit(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const id = form.get("id");
  const existing = id ? getDestination(id) : null;
  const destination = {
    id: id || makeId("place"),
    name: String(form.get("name")).trim(),
    country: String(form.get("country")).trim(),
    city: String(form.get("city") || "").trim(),
    category: String(form.get("category")),
    status: String(form.get("status")),
    lat: Number(form.get("lat")),
    lng: Number(form.get("lng")),
    description: String(form.get("description") || "").trim(),
    notes: String(form.get("notes") || "").trim(),
    points: existing ? existing.points || [] : [],
    activities: existing ? existing.activities || [] : [],
    images: existing ? existing.images || [] : [],
    layout: existing ? existing.layout || "square" : "square",
    fit: existing ? existing.fit || "cover" : "cover",
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (!destination.name || !destination.country || !Number.isFinite(destination.lat) || !Number.isFinite(destination.lng)) return;
  if (existing) Object.assign(existing, destination);
  else data.destinations.unshift(destination);
  state.selectedDestinationId = destination.id;
  state.mapSelectionId = destination.id;
  closeModal();
  saveAndRender(existing ? "Destination updated across your journal and map." : "Destination added to your journal and map.");
}

document.addEventListener("change", async event => {
  const element = event.target;
  if (element.id === "map-category") {
    state.mapFilter = element.value;
    render();
  } else if (element.dataset.action === "change-status") {
    const destination = getDestination(element.dataset.id);
    if (destination) { destination.status = element.value; destination.updatedAt = new Date().toISOString(); saveAndRender("Planning status updated."); }
  } else if (element.dataset.action === "gallery-layout" || element.dataset.action === "gallery-fit") {
    const destination = getDestination(element.dataset.id);
    if (destination) {
      destination[element.dataset.action === "gallery-layout" ? "layout" : "fit"] = element.value;
      saveAndRender("Gallery display updated.");
    }
  } else if (element.id === "photo-upload") {
    const destination = getDestination(state.selectedDestinationId);
    if (!destination || !element.files.length) return;
    const files = Array.from(element.files).slice(0, Math.max(0, 4 - destination.images.length));
    if (!files.length) { showToast("A destination gallery can hold up to four images.", true); return; }
    try {
      const resized = await Promise.all(files.map(resizeImage));
      destination.images.push(...resized);
      saveAndRender(`${resized.length} photo${resized.length === 1 ? "" : "s"} added to the gallery.`);
    } catch (error) {
      console.error("Could not process selected image:", error);
      showToast("That image couldn't be read. Please choose another image.", true);
    }
  }
});
document.addEventListener("input", event => {
  const element = event.target;
  if (element.id !== "journal-search" && element.id !== "map-search") return;
  const isJournalSearch = element.id === "journal-search";
  if (isJournalSearch) state.search = element.value;
  else state.mapSearch = element.value;
  const cursor = element.selectionStart;
  render();
  const replacement = document.getElementById(isJournalSearch ? "journal-search" : "map-search");
  replacement.focus();
  replacement.setSelectionRange(cursor, cursor);
});
function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error || new Error("Image read failed."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Selected file is not a readable image."));
      image.onload = () => {
        const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) { reject(new Error("Canvas is unavailable.")); return; }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", .82));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

let mapDrag = null;
document.addEventListener("pointerdown", event => {
  const svg = event.target.closest("#map-svg");
  if (!svg || event.target.closest(".map-marker")) return;
  mapDrag = { x: event.clientX, y: event.clientY, mapX: state.mapX, mapY: state.mapY, svg };
  svg.classList.add("dragging");
  svg.setPointerCapture(event.pointerId);
});
document.addEventListener("pointermove", event => {
  if (!mapDrag) return;
  const rect = mapDrag.svg.getBoundingClientRect();
  state.mapX = mapDrag.mapX + (event.clientX - mapDrag.x) * (1000 / rect.width);
  state.mapY = mapDrag.mapY + (event.clientY - mapDrag.y) * (500 / rect.height);
  const group = mapDrag.svg.querySelector("#map-world");
  group.setAttribute("transform", `translate(${state.mapX} ${state.mapY}) scale(${state.mapZoom})`);
});
document.addEventListener("pointerup", () => {
  if (mapDrag) mapDrag.svg.classList.remove("dragging");
  mapDrag = null;
});
document.addEventListener("keydown", event => {
  const marker = event.target.closest && event.target.closest(".map-marker");
  if (marker && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    state.mapSelectionId = marker.dataset.id;
    render();
  }
});
document.addEventListener("wheel", event => {
  const svg = event.target.closest("#map-svg");
  if (!svg) return;
  event.preventDefault();
  state.mapZoom = Math.min(2.4, Math.max(.7, state.mapZoom + (event.deltaY < 0 ? .1 : -.1)));
  const group = svg.querySelector("#map-world");
  group.setAttribute("transform", `translate(${state.mapX} ${state.mapY}) scale(${state.mapZoom})`);
}, { passive: false });

render();
