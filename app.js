// Deal Hunter page logic + instant (no-key) deterministic chat.
// The same operations back the agent's website_* tools via site-actions.js.
import { DEALS, CATEGORIES, CATALOG_CHECKED, searchDeals, compareDeals, renewalWarnings, expiringSoon, catalogState } from "./deals-data.js";

const KEY = "deal-hunter-shortlist";
let version = 0;

function loadShortlist() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
function storeShortlist(list) { localStorage.setItem(KEY, JSON.stringify(list)); version++; }

export class App {
  static page = {
    getState() { return { ...catalogState(loadShortlist()), version }; },
    catalogIds() { return DEALS.map(d => d.id); },
    searchDeals(args = {}) { return searchDeals(args); },
    compareDeals(args = {}) { return compareDeals(args.ids || []); },
    renewalWarnings(args = {}) { return renewalWarnings(args.ids || []); },
    expiringSoon() { return expiringSoon(); },
    checkClearShortlist(args = {}) {
      const list = loadShortlist();
      if (!list.length) return { ok: false, reason: "Your shortlist is already empty." };
      if (args.expectedVersion !== undefined && args.expectedVersion !== version)
        return { ok: false, reason: "The shortlist changed since it was read. Read it again before clearing." };
      return { ok: true, items: list, count: list.length, version };
    },
    saveShortlist(args = {}) {
      const ids = (args.ids || []).filter(id => DEALS.some(d => d.id === id));
      if (!ids.length) return { ok: false, reason: "No valid deal ids to save. Search first and use ids from the results." };
      const merged = [...new Set([...loadShortlist(), ...ids])];
      storeShortlist(merged); renderShortlist();
      return { ok: true, shortlist: merged, version };
    },
    clearShortlist(args = {}) {
      const check = App.page.checkClearShortlist(args);
      if (!check.ok) return check;
      storeShortlist([]); renderShortlist();
      return { ok: true, cleared: check.items, version };
    },
  };
}

// ---------- Instant chat (works with no LLM key) ----------
const $ = s => document.querySelector(s);

function dealCard(d) {
  return `<article class="deal">
    <h4>${d.name} <span class="badge">${d.category}</span></h4>
    <p>${d.offer}</p>
    <p class="meta"><strong>After:</strong> ${d.renewal}<br>
    <strong>Who:</strong> ${d.eligibility} · <strong>${d.expiry}</strong> · checked ${d.checked}</p>
    <p class="trap">⚠️ ${d.trap}</p>
    <p><a href="${d.url}" target="_blank" rel="noopener">Vendor page ↗</a>
    <button class="save" data-save="${d.id}">☆ Shortlist</button></p>
  </article>`;
}

function answerInstant(text) {
  const t = text.toLowerCase();
  if (/expir|ending soon|hurry/.test(t)) {
    const r = expiringSoon();
    return `<p>${r.note}</p>` + r.deals.slice(0, 5).map(dealCard).join("");
  }
  if (/renew|trap|catch|gotcha|after.*free/.test(t)) {
    const r = renewalWarnings(loadShortlist());
    const rows = r.warnings.slice(0, 6).map(w =>
      `<li><strong>${w.name}</strong> — ${w.renewal}. ⚠️ ${w.trap}</li>`).join("");
    return `<p>Renewal traps to watch${loadShortlist().length ? " on your shortlist" : ""}:</p><ul>${rows}</ul>`;
  }
  if (/compare/.test(t)) {
    const ids = loadShortlist();
    if (ids.length < 2) return `<p>Shortlist at least two deals first (☆ button), then ask me to compare them.</p>`;
    const r = compareDeals(ids);
    return `<p>${r.note}</p>` + r.deals.map(dealCard).join("");
  }
  if (/shortlist|saved/.test(t)) {
    const ids = loadShortlist();
    if (!ids.length) return `<p>Your shortlist is empty. Ask for deals and tap ☆ Shortlist on the ones you like.</p>`;
    return `<p>Your shortlist (${ids.length}):</p>` + compareDeals(ids).deals.map(dealCard).join("");
  }
  const cat = CATEGORIES.find(c => t.includes(c.toLowerCase()));
  const r = searchDeals({ query: text, category: cat || "", limit: 5 });
  return `<p>From the curated catalog (${r.catalogSize} offers, checked ${r.checked}). Confirm on the vendor page before signing up — offers change.</p>`
    + r.deals.map(dealCard).join("");
}

function pushMsg(html, who) {
  const div = document.createElement("div");
  div.className = "msg " + who; div.innerHTML = html;
  $("#instant-msgs").append(div);
  div.scrollIntoView({ behavior: "smooth", block: "end" });
  return div;
}

function renderShortlist() {
  const ids = loadShortlist();
  $("#shortlist-count").textContent = String(ids.length);
  $("#shortlist-list").innerHTML = ids.length
    ? compareDeals(ids).deals.map(d => `<li>${d.name} <button data-remove="${d.id}" aria-label="Remove ${d.name}">✕</button></li>`).join("")
    : "<li>Nothing saved yet.</li>";
}

function renderCatalog(filter = "All") {
  const list = filter === "All" ? DEALS : DEALS.filter(d => d.category === filter);
  $("#catalog").innerHTML = list.map(dealCard).join("");
}

if (typeof document !== "undefined") {
  $("#catalog-checked").textContent = CATALOG_CHECKED;
  $("#catalog-size").textContent = String(DEALS.length);
  const filters = $("#filters");
  for (const c of ["All", ...CATEGORIES]) {
    const b = document.createElement("button");
    b.textContent = c; b.className = "chip" + (c === "All" ? " on" : "");
    b.onclick = () => { filters.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); b.classList.add("on"); renderCatalog(c); };
    filters.append(b);
  }
  renderCatalog(); renderShortlist();
  pushMsg(`<p>Hi! I hunt discounts and free tiers for internet services — AI tools, cloud, SaaS, dev tools — and I always show the renewal price and the catch. Try a suggestion below. I answer instantly from a curated catalog, no account or API key needed.</p>`, "bot");

  $("#instant-form").addEventListener("submit", e => {
    e.preventDefault();
    const input = $("#instant-input"); const text = input.value.trim();
    if (!text) return;
    pushMsg(`<p></p>`, "user").firstChild.textContent = text;
    input.value = "";
    pushMsg(answerInstant(text), "bot");
  });
  document.querySelectorAll("[data-prompt]").forEach(b =>
    b.addEventListener("click", () => { pushMsg(`<p>${b.dataset.prompt}</p>`, "user"); pushMsg(answerInstant(b.dataset.prompt), "bot"); }));
  document.addEventListener("click", e => {
    const save = e.target.closest("[data-save]");
    if (save) { App.page.saveShortlist({ ids: [save.dataset.save] }); save.textContent = "★ Shortlisted"; }
    const rem = e.target.closest("[data-remove]");
    if (rem) { storeShortlist(loadShortlist().filter(id => id !== rem.dataset.remove)); renderShortlist(); }
  });
  $("#clear-shortlist").addEventListener("click", () => {
    const check = App.page.checkClearShortlist({});
    if (!check.ok) { alert(check.reason); return; }
    if (confirm(`Clear your shortlist of ${check.count} deal(s)? This cannot be undone.`)) App.page.clearShortlist({});
  });
}
