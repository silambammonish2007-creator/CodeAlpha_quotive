/**
 * QUOTIVE® — "Words That Stay."
 * Main Vanilla JavaScript Application
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    FAVOURITES: "quotive_favourites_v1",
    PROFILE: "quotive_profile_v1"
  };

  // Distinct geometric SVG icons per category
  const CATEGORY_ICONS = {
    Motivation:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    Life:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg>',
    Success:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    Wisdom:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1l2.1-2.1M17 7l2.1-2.1"/></svg>',
    Happiness:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5 4-2.5 4-2.5"/><line x1="9" y1="9.5" x2="9.01" y2="9.5"/><line x1="15" y1="9.5" x2="15.01" y2="9.5"/></svg>',
    Education:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    Creativity:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 9 22 9.5 16.5 14 18.2 21 12 17.3 5.8 21 7.5 14 2 9.5 9 9 12 2"/></svg>',
    Leadership:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 19 21 12 17 5 21 12 2"/></svg>'
  };

  // Tone rhythm for the asymmetrical editorial gallery
  const GALLERY_TONES = [
    "tone-paper",
    "tone-yellow",
    "tone-sage",
    "tone-dark",
    "tone-paper",
    "tone-violet",
    "tone-orange",
    "tone-paper",
    "tone-sage"
  ];

  // Application state
  const state = {
    currentQuote: null,
    activeCategory: "All",
    searchQuery: "",
    favourites: new Set(),
    readIds: new Set(),
    readerName: "QUOTIVE Reader",
    toastTimer: null,
    transitionTimer: null,
    clearFavTimer: null,
    lastFocused: null
  };

  const validIds = new Set(QUOTES.map((q) => q.id));

  // DOM References
  const dom = {
    // Nav
    navLinks: document.querySelectorAll(".nav-link[data-section]"),
    navFavCount: document.getElementById("nav-fav-count"),
    mobileFavCount: document.getElementById("mobile-fav-count"),
    btnMenuToggle: document.getElementById("btn-menu-toggle"),
    mobileMenu: document.getElementById("mobile-menu"),

    // Random quote spotlight
    randomCounter: document.getElementById("random-counter"),
    spotlightBody: document.getElementById("spotlight-body"),
    spotlightCategory: document.getElementById("spotlight-category"),
    spotlightId: document.getElementById("spotlight-id"),
    spotlightText: document.getElementById("spotlight-text"),
    spotlightAuthor: document.getElementById("spotlight-author"),
    btnNewQuote: document.getElementById("btn-new-quote"),
    btnSpotlightFav: document.getElementById("btn-spotlight-fav"),
    btnSpotlightFavLabel: document.getElementById("btn-spotlight-fav-label"),
    btnSpotlightCopy: document.getElementById("btn-spotlight-copy"),
    btnSpotlightShare: document.getElementById("btn-spotlight-share"),

    // Categories
    categoriesGrid: document.getElementById("categories-grid"),
    btnShowAllFromCats: document.getElementById("btn-show-all-from-cats"),

    // Explore
    exploreCount: document.getElementById("explore-count"),
    exploreSearch: document.getElementById("explore-search"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    exploreFilterChips: document.getElementById("explore-filter-chips"),
    activeFilterBar: document.getElementById("active-filter-bar"),
    activeFilterLabel: document.getElementById("active-filter-label"),
    btnResetExplore: document.getElementById("btn-reset-explore"),
    editorialGallery: document.getElementById("editorial-gallery"),
    exploreEmpty: document.getElementById("explore-empty"),
    exploreEmptyHeading: document.getElementById("explore-empty-heading"),
    exploreEmptyCopy: document.getElementById("explore-empty-copy"),
    btnExploreEmptyReset: document.getElementById("btn-explore-empty-reset"),

    // Favourites
    favouritesGrid: document.getElementById("favourites-grid"),
    favouritesEmpty: document.getElementById("favourites-empty"),
    btnClearFavs: document.getElementById("btn-clear-favs"),

    // Profile drawer
    btnOpenProfile: document.getElementById("btn-open-profile"),
    btnCloseProfile: document.getElementById("btn-close-profile"),
    drawerBackdrop: document.getElementById("profile-drawer-backdrop"),
    drawerAvatar: document.getElementById("drawer-avatar"),
    drawerTitle: document.getElementById("drawer-title"),
    profileForm: document.getElementById("profile-form"),
    profileNameInput: document.getElementById("profile-name-input"),
    drawerStatRead: document.getElementById("drawer-stat-read"),
    drawerStatFav: document.getElementById("drawer-stat-fav"),
    drawerStatTotal: document.getElementById("drawer-stat-total"),
    btnExportFavs: document.getElementById("btn-export-favs"),

    // Footer & Toast
    copyrightYear: document.getElementById("copyright-year"),
    btnBackToTop: document.getElementById("btn-back-to-top"),
    toast: document.getElementById("toast")
  };

  /* ---------------------------------------------------------
     Storage Helpers
     --------------------------------------------------------- */

  function loadFavourites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.FAVOURITES);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.filter((id) => validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function saveFavourites() {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVOURITES, JSON.stringify(Array.from(state.favourites)));
    } catch {
      showToast("Storage unavailable.");
    }
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.name === "string" && parsed.name.trim()) {
        state.readerName = parsed.name.trim().slice(0, 36);
      }
      if (Array.isArray(parsed.readIds)) {
        state.readIds = new Set(parsed.readIds.filter((id) => validIds.has(id)));
      }
    } catch {
      // Ignore malformed storage safely
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(
        STORAGE_KEYS.PROFILE,
        JSON.stringify({
          name: state.readerName,
          readIds: Array.from(state.readIds)
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  /* ---------------------------------------------------------
     Utilities
     --------------------------------------------------------- */

  function pad(num, length = 3) {
    return String(num).padStart(length, "0");
  }

  function getQuoteById(id) {
    return QUOTES.find((q) => q.id === id) || null;
  }

  function getCategoryMeta(name) {
    return QUOTIVE_CATEGORIES.find((c) => c.id === name) || QUOTIVE_CATEGORIES[0];
  }

  function formatQuote(quote) {
    return `"${quote.text}" — ${quote.author}`;
  }

  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "QR";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function pickRandomQuote(pool, excludeId) {
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    const candidates = excludeId ? pool.filter((q) => q.id !== excludeId) : pool;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function createSvgIcon(type) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "13");
    svg.setAttribute("height", "13");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.1");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    if (type === "heart") {
      svg.innerHTML =
        '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>';
    } else if (type === "copy") {
      svg.innerHTML =
        '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>';
    } else if (type === "share") {
      svg.innerHTML =
        '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>';
    } else if (type === "trash") {
      svg.innerHTML =
        '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>';
    }
    return svg;
  }

  /* ---------------------------------------------------------
     Toast Feedback
     --------------------------------------------------------- */

  function showToast(message) {
    clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    state.toastTimer = setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ---------------------------------------------------------
     Copy & Share
     --------------------------------------------------------- */

  async function copyQuote(quote) {
    const formatted = formatQuote(quote);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(formatted);
      } else {
        const ta = document.createElement("textarea");
        ta.value = formatted;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (!ok) throw new Error("Copy failed");
      }
      showToast("Quote copied to clipboard.");
    } catch {
      showToast("Unable to copy quote.");
    }
  }

  async function shareQuote(quote) {
    const formatted = formatQuote(quote);
    if (navigator.share) {
      try {
        await navigator.share({
          title: "QUOTIVE — Words That Stay.",
          text: formatted
        });
        showToast("Quote shared.");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    await copyQuote(quote);
    showToast("Quote copied — ready to share.");
  }

  /* ---------------------------------------------------------
     Counts & Profile Sync
     --------------------------------------------------------- */

  function syncCounts() {
    const favCount = state.favourites.size;
    dom.navFavCount.textContent = String(favCount);
    dom.navFavCount.setAttribute(
      "aria-label",
      `${favCount} saved ${favCount === 1 ? "favourite" : "favourites"}`
    );
    dom.mobileFavCount.textContent = String(favCount);

    dom.drawerAvatar.textContent = getInitials(state.readerName);
    dom.drawerTitle.textContent = state.readerName;
    dom.drawerStatRead.textContent = pad(state.readIds.size, 2);
    dom.drawerStatFav.textContent = pad(favCount, 2);
    dom.drawerStatTotal.textContent = pad(QUOTES.length, 2);
  }

  /* ---------------------------------------------------------
     Random Quote Spotlight
     --------------------------------------------------------- */

  function updateSpotlightFavState() {
    if (!state.currentQuote) return;
    const isFav = state.favourites.has(state.currentQuote.id);
    dom.btnSpotlightFav.classList.toggle("is-fav", isFav);
    dom.btnSpotlightFav.setAttribute("aria-pressed", String(isFav));
    dom.btnSpotlightFav.setAttribute(
      "aria-label",
      isFav ? "Remove from favourites" : "Save to favourites"
    );
    dom.btnSpotlightFavLabel.textContent = isFav ? "Saved" : "Favourite";
  }

  function displaySpotlightQuote(quote, animate = true) {
    if (!quote) return;
    state.currentQuote = quote;

    if (!state.readIds.has(quote.id)) {
      state.readIds.add(quote.id);
      saveProfile();
    }

    const catMeta = getCategoryMeta(quote.category);

    const apply = () => {
      dom.spotlightCategory.textContent = quote.category;
      dom.spotlightCategory.style.backgroundColor = catMeta.bg;
      dom.spotlightCategory.style.color = catMeta.ink;
      dom.spotlightId.textContent = `#${pad(quote.id)}`;
      dom.randomCounter.textContent = `${pad(quote.id)} / ${pad(QUOTES.length)} CURATED`;
      dom.spotlightText.textContent = quote.text;
      dom.spotlightAuthor.textContent = quote.author;
      updateSpotlightFavState();
      syncCounts();
    };

    if (!animate) {
      apply();
      return;
    }

    clearTimeout(state.transitionTimer);
    dom.spotlightBody.classList.add("is-changing");
    state.transitionTimer = setTimeout(() => {
      apply();
      void dom.spotlightBody.offsetWidth;
      dom.spotlightBody.classList.remove("is-changing");
    }, 180);
  }

  function generateNewQuote() {
    const excludeId = state.currentQuote ? state.currentQuote.id : null;
    const next = pickRandomQuote(QUOTES, excludeId);
    if (!next) return;

    dom.btnNewQuote.classList.remove("is-spinning");
    void dom.btnNewQuote.offsetWidth;
    dom.btnNewQuote.classList.add("is-spinning");
    setTimeout(() => dom.btnNewQuote.classList.remove("is-spinning"), 430);

    displaySpotlightQuote(next, true);
  }

  /* ---------------------------------------------------------
     Categories Grid
     --------------------------------------------------------- */

  function renderCategories() {
    const fragment = document.createDocumentFragment();

    QUOTIVE_CATEGORIES.forEach((cat) => {
      const count = QUOTES.filter((q) => q.category === cat.id).length;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `cat-card${state.activeCategory === cat.id ? " is-active" : ""}`;
      card.dataset.category = cat.id;
      card.style.setProperty("--cat-bg", cat.bg);
      card.style.setProperty("--cat-ink", cat.ink);
      card.setAttribute("aria-pressed", String(state.activeCategory === cat.id));

      const top = document.createElement("div");
      top.className = "cat-card-top";
      top.innerHTML = `<span class="cat-index">${cat.tag}</span><span class="cat-icon" aria-hidden="true">${CATEGORY_ICONS[cat.id] || ""}</span>`;

      const middle = document.createElement("div");
      middle.innerHTML = `<h3 class="cat-name">${cat.name}</h3><p class="cat-desc">${cat.desc}</p>`;

      const meta = document.createElement("div");
      meta.className = "cat-meta";
      meta.innerHTML = `<span>${pad(count, 2)} QUOTES</span><span aria-hidden="true">&rarr;</span>`;

      card.append(top, middle, meta);
      fragment.appendChild(card);
    });

    dom.categoriesGrid.innerHTML = "";
    dom.categoriesGrid.appendChild(fragment);
  }

  function renderFilterChips() {
    const names = ["All", ...QUOTIVE_CATEGORIES.map((c) => c.id)];
    const fragment = document.createDocumentFragment();

    names.forEach((name) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `filter-chip${state.activeCategory === name ? " is-active" : ""}`;
      chip.dataset.category = name;
      chip.setAttribute("aria-pressed", String(state.activeCategory === name));
      chip.textContent = name;
      fragment.appendChild(chip);
    });

    dom.exploreFilterChips.innerHTML = "";
    dom.exploreFilterChips.appendChild(fragment);
  }

  function setCategoryFilter(category, scrollToExplore = false) {
    state.activeCategory = category;
    renderCategories();
    renderFilterChips();
    renderExploreGallery();

    if (scrollToExplore) {
      const el = document.getElementById("explore");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  /* ---------------------------------------------------------
     Explore Quotes Gallery
     --------------------------------------------------------- */

  function buildQuoteTile(quote, index, options = {}) {
    const tile = document.createElement("article");
    const tone = options.tone || GALLERY_TONES[index % GALLERY_TONES.length];
    const isWide = options.allowWide && (index === 0 || index % 5 === 0);

    tile.className = `quote-tile ${tone}${isWide ? " span-wide" : ""}`;
    tile.dataset.id = String(quote.id);

    const content = document.createElement("div");

    const top = document.createElement("div");
    top.className = "tile-top";
    const cat = document.createElement("span");
    cat.className = "tile-cat";
    cat.textContent = quote.category;
    const idLabel = document.createElement("span");
    idLabel.className = "tile-id";
    idLabel.textContent = `#${pad(quote.id)}`;
    top.append(cat, idLabel);

    const text = document.createElement("blockquote");
    text.className = "tile-text";
    text.textContent = `"${quote.text}"`;

    const author = document.createElement("p");
    author.className = "tile-author";
    author.textContent = `— ${quote.author}`;

    content.append(top, text, author);

    const footer = document.createElement("div");
    footer.className = "tile-footer";

    const isFav = state.favourites.has(quote.id);

    if (options.isFavouritesView) {
      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "tile-btn";
      copyBtn.dataset.action = "copy";
      copyBtn.dataset.id = String(quote.id);
      copyBtn.append(createSvgIcon("copy"), document.createTextNode("Copy"));

      const shareBtn = document.createElement("button");
      shareBtn.type = "button";
      shareBtn.className = "tile-btn";
      shareBtn.dataset.action = "share";
      shareBtn.dataset.id = String(quote.id);
      shareBtn.append(createSvgIcon("share"), document.createTextNode("Share"));

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "tile-btn";
      removeBtn.dataset.action = "fav";
      removeBtn.dataset.id = String(quote.id);
      removeBtn.append(createSvgIcon("trash"), document.createTextNode("Remove"));

      footer.append(copyBtn, shareBtn, removeBtn);
    } else {
      const favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = `tile-btn${isFav ? " is-fav" : ""}`;
      favBtn.dataset.action = "fav";
      favBtn.dataset.id = String(quote.id);
      favBtn.setAttribute("aria-pressed", String(isFav));
      favBtn.append(createSvgIcon("heart"), document.createTextNode(isFav ? "Saved" : "Save"));

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "tile-btn";
      copyBtn.dataset.action = "copy";
      copyBtn.dataset.id = String(quote.id);
      copyBtn.append(createSvgIcon("copy"), document.createTextNode("Copy"));

      footer.append(favBtn, copyBtn);
    }

    tile.append(content, footer);
    return tile;
  }

  function normalizeSearchText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[“”"]/g, "")
      .replace(/[‘’]/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function quoteMatchesQuery(quote, normalizedQuery) {
    if (!normalizedQuery) return true;
    return (
      normalizeSearchText(quote.text).includes(normalizedQuery) ||
      normalizeSearchText(quote.author).includes(normalizedQuery)
    );
  }

  function renderExploreGallery() {
    const rawQuery = state.searchQuery.trim();
    const query = normalizeSearchText(rawQuery);
    dom.btnClearSearch.hidden = state.searchQuery.length === 0;

    // Show only quotes matching the search text (quote text or author)
    // and active category; if none match, hide the gallery completely.
    const filtered = QUOTES.filter((q) => {
      const matchesCat =
        state.activeCategory === "All" || q.category === state.activeCategory;
      return matchesCat && quoteMatchesQuery(q, query);
    });

    dom.exploreCount.textContent = `SHOWING ${pad(filtered.length, 2)} / ${pad(QUOTES.length, 2)}`;

    const hasFilter = state.activeCategory !== "All" || query.length > 0;
    dom.activeFilterBar.hidden = !hasFilter;
    if (hasFilter) {
      const parts = [];
      if (state.activeCategory !== "All") parts.push(state.activeCategory.toUpperCase());
      if (rawQuery) parts.push(`"${rawQuery}"`);
      dom.activeFilterLabel.textContent = `ACTIVE FILTER: ${parts.join(" + ")}`;
    }

    dom.editorialGallery.innerHTML = "";

    if (!filtered.length) {
      dom.editorialGallery.hidden = true;
      dom.exploreEmpty.hidden = false;

      if (query) {
        // Check if the quote exists in another category when a filter is active
        const anyCategoryMatches = state.activeCategory !== "All"
          ? QUOTES.filter((q) => quoteMatchesQuery(q, query)).length
          : 0;

        dom.exploreEmptyHeading.textContent = "Quote not found.";
        dom.exploreEmptyCopy.textContent = anyCategoryMatches > 0
          ? `No quote matches "${rawQuery}" in ${state.activeCategory}, but ${anyCategoryMatches} matching ${anyCategoryMatches === 1 ? "quote exists" : "quotes exist"} in all categories.`
          : `No quote matching "${rawQuery}" is in the collection.`;
        dom.btnExploreEmptyReset.textContent = anyCategoryMatches > 0
          ? "Search All Categories"
          : "Clear Search";
      } else {
        dom.exploreEmptyHeading.textContent = "No quotes available.";
        dom.exploreEmptyCopy.textContent = "Try selecting another category or view all quotes.";
        dom.btnExploreEmptyReset.textContent = "Show All Quotes";
      }
      return;
    }

    dom.editorialGallery.hidden = false;
    dom.exploreEmpty.hidden = true;
    const fragment = document.createDocumentFragment();
    filtered.forEach((quote, idx) => {
      fragment.appendChild(buildQuoteTile(quote, idx, { allowWide: filtered.length >= 4 }));
    });
    dom.editorialGallery.appendChild(fragment);
  }

  function resetExploreFilters() {
    state.activeCategory = "All";
    state.searchQuery = "";
    dom.exploreSearch.value = "";
    renderCategories();
    renderFilterChips();
    renderExploreGallery();
  }

  /* ---------------------------------------------------------
     Favourites Section
     --------------------------------------------------------- */

  function renderFavourites() {
    const items = Array.from(state.favourites)
      .reverse()
      .map(getQuoteById)
      .filter(Boolean);

    dom.btnClearFavs.hidden = items.length === 0;
    dom.favouritesGrid.innerHTML = "";

    if (!items.length) {
      dom.favouritesEmpty.hidden = false;
      return;
    }

    dom.favouritesEmpty.hidden = true;
    const tones = ["tone-paper", "tone-sage", "tone-yellow", "tone-paper"];
    const fragment = document.createDocumentFragment();
    items.forEach((quote, idx) => {
      fragment.appendChild(
        buildQuoteTile(quote, idx, {
          isFavouritesView: true,
          tone: tones[idx % tones.length]
        })
      );
    });
    dom.favouritesGrid.appendChild(fragment);
  }

  function toggleFavourite(quoteId) {
    const isAdding = !state.favourites.has(quoteId);
    if (isAdding) {
      state.favourites.add(quoteId);
      showToast("Added to favourites.");
    } else {
      state.favourites.delete(quoteId);
      showToast("Removed from favourites.");
    }
    saveFavourites();
    syncCounts();
    updateSpotlightFavState();
    renderExploreGallery();
    renderFavourites();
  }

  function resetClearFavBtn() {
    clearTimeout(state.clearFavTimer);
    dom.btnClearFavs.classList.remove("is-confirming");
    dom.btnClearFavs.textContent = "Clear All";
  }

  function handleClearAllFavs() {
    if (!dom.btnClearFavs.classList.contains("is-confirming")) {
      dom.btnClearFavs.classList.add("is-confirming");
      dom.btnClearFavs.textContent = "Confirm Clear?";
      state.clearFavTimer = setTimeout(resetClearFavBtn, 3500);
      return;
    }
    resetClearFavBtn();
    state.favourites.clear();
    saveFavourites();
    syncCounts();
    updateSpotlightFavState();
    renderExploreGallery();
    renderFavourites();
    showToast("All favourites cleared.");
  }

  /* ---------------------------------------------------------
     Profile Drawer
     --------------------------------------------------------- */

  function openProfileDrawer() {
    state.lastFocused = document.activeElement;
    dom.profileNameInput.value = state.readerName;
    syncCounts();
    dom.drawerBackdrop.hidden = false;
    dom.profileNameInput.focus();
  }

  function closeProfileDrawer() {
    dom.drawerBackdrop.hidden = true;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
      state.lastFocused = null;
    }
  }

  function exportFavourites() {
    const items = Array.from(state.favourites).map(getQuoteById).filter(Boolean);
    if (!items.length) {
      showToast("No favourites to export yet.");
      return;
    }
    const content = [
      `QUOTIVE® — Words That Stay. (${state.readerName})`,
      `Exported: ${new Date().toLocaleDateString()}`,
      "",
      ...items.map((q, i) => `${pad(i + 1, 2)}. "${q.text}"\n    — ${q.author} [${q.category}]`)
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quotive-favourites.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Favourites exported.");
  }

  /* ---------------------------------------------------------
     Scroll Spy & Mobile Menu
     --------------------------------------------------------- */

  function setupScrollSpy() {
    const trackedIds = ["home", "explore", "categories", "favourites", "about"];
    const sections = trackedIds.map((id) => document.getElementById(id)).filter(Boolean);

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            dom.navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function toggleMobileMenu(forceState) {
    const willOpen =
      typeof forceState === "boolean" ? forceState : dom.mobileMenu.hidden;
    dom.mobileMenu.hidden = !willOpen;
    dom.btnMenuToggle.classList.toggle("is-open", willOpen);
    dom.btnMenuToggle.setAttribute("aria-expanded", String(willOpen));
  }

  /* ---------------------------------------------------------
     Event Bindings
     --------------------------------------------------------- */

  function handleCardAction(event) {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const quote = getQuoteById(id);
    if (!quote) return;

    const action = btn.dataset.action;
    if (action === "fav") toggleFavourite(id);
    else if (action === "copy") copyQuote(quote);
    else if (action === "share") shareQuote(quote);
  }

  function bindEvents() {
    // Spotlight actions
    dom.btnNewQuote.addEventListener("click", generateNewQuote);
    dom.btnSpotlightFav.addEventListener("click", () => {
      if (state.currentQuote) toggleFavourite(state.currentQuote.id);
    });
    dom.btnSpotlightCopy.addEventListener("click", () => {
      if (state.currentQuote) copyQuote(state.currentQuote);
    });
    dom.btnSpotlightShare.addEventListener("click", () => {
      if (state.currentQuote) shareQuote(state.currentQuote);
    });

    // Category cards
    dom.categoriesGrid.addEventListener("click", (event) => {
      const card = event.target.closest(".cat-card");
      if (!card) return;
      setCategoryFilter(card.dataset.category, true);
    });
    dom.btnShowAllFromCats.addEventListener("click", () => setCategoryFilter("All", true));

    // Explore controls
    dom.exploreSearch.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      renderExploreGallery();
    });
    dom.exploreSearch.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        state.searchQuery = event.target.value;
        renderExploreGallery();
      }
    });
    dom.btnClearSearch.addEventListener("click", () => {
      state.searchQuery = "";
      dom.exploreSearch.value = "";
      renderExploreGallery();
      dom.exploreSearch.focus();
    });
    dom.exploreFilterChips.addEventListener("click", (event) => {
      const chip = event.target.closest(".filter-chip");
      if (!chip) return;
      setCategoryFilter(chip.dataset.category, false);
    });
    dom.btnResetExplore.addEventListener("click", resetExploreFilters);
    dom.btnExploreEmptyReset.addEventListener("click", () => {
      const query = normalizeSearchText(state.searchQuery);
      const existsInAll = query && state.activeCategory !== "All"
        ? QUOTES.some((q) => quoteMatchesQuery(q, query))
        : false;
      if (existsInAll) {
        setCategoryFilter("All", false);
      } else {
        resetExploreFilters();
      }
    });
    dom.editorialGallery.addEventListener("click", handleCardAction);

    // Favourites actions
    dom.favouritesGrid.addEventListener("click", handleCardAction);
    dom.btnClearFavs.addEventListener("click", handleClearAllFavs);

    // Mobile menu
    dom.btnMenuToggle.addEventListener("click", () => toggleMobileMenu());
    dom.mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleMobileMenu(false));
    });

    // Profile drawer
    dom.btnOpenProfile.addEventListener("click", openProfileDrawer);
    dom.btnCloseProfile.addEventListener("click", closeProfileDrawer);
    dom.drawerBackdrop.addEventListener("click", (event) => {
      if (event.target === dom.drawerBackdrop) closeProfileDrawer();
    });
    dom.profileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.readerName = dom.profileNameInput.value.trim().slice(0, 36) || "QUOTIVE Reader";
      saveProfile();
      syncCounts();
      showToast("Reader name saved.");
    });
    dom.btnExportFavs.addEventListener("click", exportFavourites);

    // Footer social placeholder feedback & back-to-top
    document.querySelectorAll(".social-link").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(`${link.dataset.social} link placeholder.`);
      });
    });
    dom.btnBackToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!dom.drawerBackdrop.hidden) closeProfileDrawer();
        if (!dom.mobileMenu.hidden) toggleMobileMenu(false);
        return;
      }

      if (event.code === "Space" && dom.drawerBackdrop.hidden) {
        const tag = event.target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON" || tag === "A") {
          return;
        }
        event.preventDefault();
        generateNewQuote();
      }
    });
  }

  /* ---------------------------------------------------------
     Initialization
     --------------------------------------------------------- */

  function init() {
    state.favourites = loadFavourites();
    loadProfile();

    dom.copyrightYear.textContent = String(new Date().getFullYear());

    renderCategories();
    renderFilterChips();
    renderExploreGallery();
    renderFavourites();

    // Display a random quote immediately on load
    displaySpotlightQuote(pickRandomQuote(QUOTES, null), false);

    syncCounts();
    setupScrollSpy();
    bindEvents();
  }

  init();
})();
