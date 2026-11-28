import { deals } from "./deals.js";

const CATEGORIES = [
  "Electronics",
  "Home & Kitchen",
  "Gaming",
  "Beauty",
  "Sports & Outdoors",
  "Toys"
];

const VERDICT_RANK = { "Strong deal": 1, "Routine sale": 0 };

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "best"
};

const els = {
  search: document.getElementById("search"),
  categoryChips: document.getElementById("category-chips"),
  storeFilter: document.getElementById("store-filter"),
  discountFilter: document.getElementById("discount-filter"),
  sortOrder: document.getElementById("sort-order"),
  clearFilters: document.getElementById("clear-filters"),
  resultsCount: document.getElementById("results-count"),
  grid: document.getElementById("deal-grid"),
  emptyState: document.getElementById("empty-state"),
  emptyReset: document.getElementById("empty-reset"),
  finder: document.getElementById("finder"),
  detail: document.getElementById("detail"),
  statDeals: document.getElementById("stat-deals"),
  statStores: document.getElementById("stat-stores"),
  statStrong: document.getElementById("stat-strong"),
  statBest: document.getElementById("stat-best")
};

function money(value) {
  return "$" + value.toFixed(2);
}

function categorySlug(category) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function verdictClass(verdict) {
  return verdict === "Strong deal" ? "verdict-strong" : "verdict-routine";
}

function discountLabel(discount) {
  return discount + "% off";
}

function groupFor(deal) {
  if (!deal.compareKey) return [deal];
  return deals.filter((other) => other.compareKey === deal.compareKey);
}

function bestPriceInGroup(deal) {
  return Math.min(...groupFor(deal).map((other) => other.salePrice));
}

function dealScore(deal) {
  const strongBonus = deal.verdict === "Strong deal" ? 12 : 0;
  const cheapestBonus = deal.salePrice === bestPriceInGroup(deal) ? 6 : 0;
  return deal.discount + strongBonus + cheapestBonus;
}

function matchesFilters(deal) {
  if (state.category !== "All" && deal.category !== state.category) return false;
  if (state.store !== "All" && deal.store !== state.store) return false;
  if (deal.discount < state.minDiscount) return false;
  if (state.query) {
    const haystack = (deal.product + " " + deal.store).toLowerCase();
    if (!haystack.includes(state.query.toLowerCase().trim())) return false;
  }
  return true;
}

function sortDeals(list) {
  const sorted = list.slice();
  if (state.sort === "discount") {
    sorted.sort((a, b) => b.discount - a.discount || a.salePrice - b.salePrice);
  } else if (state.sort === "price") {
    sorted.sort((a, b) => a.salePrice - b.salePrice || b.discount - a.discount);
  } else if (state.sort === "verdict") {
    sorted.sort((a, b) => VERDICT_RANK[b.verdict] - VERDICT_RANK[a.verdict] || b.discount - a.discount);
  } else {
    sorted.sort((a, b) => dealScore(b) - dealScore(a) || b.discount - a.discount || a.salePrice - b.salePrice);
  }
  return sorted;
}

function dealCard(deal) {
  const group = groupFor(deal);
  const storeNote = group.length > 1 ? "<span>· compare " + group.length + " stores</span>" : "";
  return [
    '<article class="deal-card" data-category="' + categorySlug(deal.category) + '">',
    '  <div class="card-top">',
    '    <span class="category-tag">' + deal.category + "</span>",
    '    <span class="verdict ' + verdictClass(deal.verdict) + '">' + deal.verdict + "</span>",
    "  </div>",
    '  <h3 class="card-title"><a href="#/deal/' + deal.id + '" title="' + deal.product + '">' + deal.product + "</a></h3>",
    '  <p class="card-store">' + deal.store + " " + storeNote + "</p>",
    '  <div class="price-row">',
    '    <span class="sale-price">' + money(deal.salePrice) + "</span>",
    '    <span class="usual-price">' + money(deal.usualPrice) + "</span>",
    '    <span class="discount-tag">' + discountLabel(deal.discount) + "</span>",
    "  </div>",
    '  <p class="card-save">Save ' + money(deal.usualPrice - deal.salePrice) + "</p>",
    '  <div class="card-actions">',
    '    <a class="store-link" href="' + deal.url + '" target="_blank" rel="noopener noreferrer">View at ' + deal.store + ' &nearr;</a>',
    '    <span class="checked">' + deal.checkedAt + "</span>",
    "  </div>",
    "</article>"
  ].join("\n");
}

function summaryText(total) {
  const parts = ["Showing " + total + " of " + deals.length + " deals"];
  if (state.category !== "All") parts.push(state.category);
  if (state.store !== "All") parts.push(state.store);
  if (state.minDiscount > 0) parts.push(state.minDiscount + "%+ off");
  const sortNames = {
    best: "best deals first",
    discount: "biggest discount",
    price: "lowest price",
    verdict: "best verdict"
  };
  parts.push("sorted by " + sortNames[state.sort]);
  return parts.join(" · ");
}

function renderDeals() {
  const filtered = deals.filter(matchesFilters);
  const sorted = sortDeals(filtered);
  els.grid.innerHTML = sorted.map(dealCard).join("\n");
  els.grid.hidden = sorted.length === 0;
  els.emptyState.hidden = sorted.length > 0;
  els.resultsCount.textContent = summaryText(sorted.length);

  const dirty = state.query || state.category !== "All" || state.store !== "All" || state.minDiscount > 0 || state.sort !== "best";
  els.clearFilters.hidden = !dirty;
}

function renderCategoryChips() {
  const options = ["All"].concat(CATEGORIES);
  els.categoryChips.innerHTML = options.map((category) => {
    const value = category === "All" ? "All" : category;
    const pressed = state.category === value ? "true" : "false";
    return '<button class="chip" type="button" data-category="' + value + '" aria-pressed="' + pressed + '">' + category + "</button>";
  }).join("");
}

function renderStoreOptions() {
  const stores = Array.from(new Set(deals.map((deal) => deal.store))).sort();
  els.storeFilter.innerHTML = '<option value="All">All stores</option>' +
    stores.map((store) => '<option value="' + store + '">' + store + "</option>").join("");
  els.storeFilter.value = state.store;
}

function renderStats() {
  const stores = new Set(deals.map((deal) => deal.store));
  const strong = deals.filter((deal) => deal.verdict === "Strong deal").length;
  const biggest = Math.max(...deals.map((deal) => deal.discount));
  els.statDeals.textContent = String(deals.length);
  els.statStores.textContent = String(stores.size);
  els.statStrong.textContent = String(strong);
  els.statBest.textContent = biggest + "%";
}

function syncFiltersToUrl() {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount > 0) params.set("min", String(state.minDiscount));
  if (state.sort !== "best") params.set("sort", state.sort);
  const query = params.toString();
  const next = window.location.pathname + (query ? "?" + query : "") + window.location.hash;
  window.history.replaceState(null, "", next);
}

function filtersFromUrl() {
  const params = new URLSearchParams(window.location.search);
  state.query = params.get("q") || "";
  const category = params.get("category");
  state.category = category && CATEGORIES.includes(category) ? category : "All";
  state.store = params.get("store") || "All";
  const min = Number(params.get("min"));
  state.minDiscount = [20, 30, 40, 50].includes(min) ? min : 0;
  const sort = params.get("sort");
  state.sort = ["best", "discount", "price", "verdict"].includes(sort) ? sort : "best";

  els.search.value = state.query;
  els.discountFilter.value = String(state.minDiscount);
  els.sortOrder.value = state.sort;
  renderCategoryChips();
  renderStoreOptions();
}

function comparisonPanel(deal) {
  const group = groupFor(deal).slice().sort((a, b) => a.salePrice - b.salePrice);
  if (group.length < 2) {
    return [
      '<aside class="detail-side">',
      '  <h3 class="side-heading">Where this price came from</h3>',
      '  <p class="side-note">Only one store was checked for this item today.</p>',
      '  <p class="side-note"><a class="compare-link" href="' + deal.sourceUrl + '" target="_blank" rel="noopener noreferrer">' + deal.source + " &nearr;</a></p>",
      '  <p class="side-note">' + deal.checkedAt + "</p>",
      "</aside>"
    ].join("\n");
  }

  const rows = group.map((other) => {
    const current = other.id === deal.id;
    return [
      '<tr class="' + (current ? "this-store" : "") + '">',
      "  <td>" + other.store + (current ? '<span class="this-label">This deal</span>' : "") + "</td>",
      '  <td class="compare-price">' + money(other.salePrice) + "</td>",
      '  <td><a class="compare-link" href="' + other.url + '" target="_blank" rel="noopener noreferrer">Open &nearr;</a></td>',
      "</tr>"
    ].join("\n");
  }).join("\n");

  return [
    '<aside class="detail-side">',
    '  <h3 class="side-heading">Same product, ' + group.length + " stores</h3>",
    '  <p class="side-note">All prices checked on 28 Nov 2026. Sorted low to high.</p>',
    '  <table class="compare-table">',
    "    <thead><tr><th>Store</th><th>Price</th><th></th></tr></thead>",
    "    <tbody>",
    rows,
    "    </tbody>",
    "  </table>",
    "</aside>"
  ].join("\n");
}

function detailView(deal) {
  const group = groupFor(deal);
  const compareLine = group.length > 1
    ? "This item is listed at " + group.length + " stores — see the comparison beside this panel."
    : "One store checked for this item.";

  return [
    '<a class="back-link" href="#/">&larr; All deals</a>',
    '<div class="detail-layout">',
    '  <article class="detail-main">',
    '    <p class="detail-kicker">' + deal.category + " · Black Friday 2026</p>",
    '    <h2 class="detail-title">' + deal.product + "</h2>",
    '    <p class="detail-store">At <strong>' + deal.store + "</strong> · " + compareLine + "</p>",
    '    <div class="detail-price-row">',
    '      <span class="detail-price">' + money(deal.salePrice) + "</span>",
    '      <span class="detail-usual">' + money(deal.usualPrice) + "</span>",
    '      <span class="detail-discount">' + discountLabel(deal.discount) + "</span>",
    "    </div>",
    '    <div class="detail-verdict">',
    '      <span class="verdict ' + verdictClass(deal.verdict) + '">' + deal.verdict + "</span>",
    "      <div>",
    "        <p>" + deal.evidence + "</p>",
    '        <small>Strong deal = clearly below the usual street price. Routine sale = a normal seasonal discount.</small>',
    "      </div>",
    "    </div>",
    '    <dl class="detail-facts">',
    "      <div><dt>Sale price</dt><dd>" + money(deal.salePrice) + "</dd></div>",
    "      <div><dt>Usual price</dt><dd>" + money(deal.usualPrice) + "</dd></div>",
    "      <div><dt>You save</dt><dd>" + money(deal.usualPrice - deal.salePrice) + " (" + deal.discount + "%)</dd></div>",
    "      <div><dt>Store</dt><dd>" + deal.store + "</dd></div>",
    "      <div><dt>Price checked</dt><dd>" + deal.checkedAt + "</dd></div>",
    '      <div><dt>Source</dt><dd><a href="' + deal.sourceUrl + '" target="_blank" rel="noopener noreferrer">' + deal.source + " &nearr;</a></dd></div>",
    "    </dl>",
    "  </article>",
    comparisonPanel(deal),
    "</div>"
  ].join("\n");
}

function showList() {
  els.finder.hidden = false;
  els.detail.hidden = true;
  els.detail.innerHTML = "";
  document.title = "Swoop — Black Friday 2026 deal finder";
}

function showDetail(id) {
  const deal = deals.find((item) => item.id === id);
  if (!deal) {
    showList();
    return;
  }
  els.finder.hidden = true;
  els.detail.hidden = false;
  els.detail.innerHTML = detailView(deal);
  document.title = deal.product + " — Swoop";
  window.scrollTo(0, 0);
}

function handleRoute() {
  const match = window.location.hash.match(/^#\/deal\/(.+)$/);
  if (match) showDetail(decodeURIComponent(match[1]));
  else showList();
}

function resetFilters() {
  state.query = "";
  state.category = "All";
  state.store = "All";
  state.minDiscount = 0;
  state.sort = "best";
  els.search.value = "";
  els.discountFilter.value = "0";
  els.sortOrder.value = "best";
  renderCategoryChips();
  renderStoreOptions();
  syncFiltersToUrl();
  renderDeals();
}

function start() {
  filtersFromUrl();
  renderStats();
  renderDeals();
  handleRoute();

  els.search.addEventListener("input", () => {
    state.query = els.search.value;
    syncFiltersToUrl();
    renderDeals();
  });

  els.categoryChips.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    renderCategoryChips();
    syncFiltersToUrl();
    renderDeals();
  });

  els.storeFilter.addEventListener("change", () => {
    state.store = els.storeFilter.value;
    syncFiltersToUrl();
    renderDeals();
  });

  els.discountFilter.addEventListener("change", () => {
    state.minDiscount = Number(els.discountFilter.value);
    syncFiltersToUrl();
    renderDeals();
  });

  els.sortOrder.addEventListener("change", () => {
    state.sort = els.sortOrder.value;
    syncFiltersToUrl();
    renderDeals();
  });

  els.clearFilters.addEventListener("click", resetFilters);
  els.emptyReset.addEventListener("click", resetFilters);
  window.addEventListener("hashchange", handleRoute);
}

start();
