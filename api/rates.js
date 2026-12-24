// Serves /rates with the saved rates already in the HTML, so search engines and
// AI bots can read them without JavaScript. public/js/rates.js then takes over.
import { readItems, readRatesAt } from "./_lib.js";
import { CATEGORIES, DEFAULT_ITEMS } from "../public/js/defaults.js";
import { esc, rs, unit, dateKhi, sendPage } from "./_html.js";
import { PRODUCTS } from "./_products.js";
import page from "./_rates-page.js";

const price = (v) => (Number(v) > 0 ? rs(v) : "—");
const label = (c) => [c.en !== c.ro ? c.en : "", unit(c)].filter(Boolean).join(" · ");
const name = (c) => (PRODUCTS[c.id] ? `<a href="/products/${c.id}">${esc(c.ro || c.en)}</a>` : esc(c.ro || c.en));

function ratesHTML(items) {
  return CATEGORIES.map((g) => {
    const rows = items.filter((c) => c.cat === g.id);
    return rows.length ? `<section class="rategrp"><h2>${esc(g.en)}</h2><div class="rtbl"><div class="rr hd"><span>Item</span> <span>Cash</span> <span>Credit</span></div>${rows
      .map((c) => `<div class="rr"><span><b>${name(c)}</b> <small>${esc(label(c))}</small></span> <span class="n">${price(c.cash)}</span> <span class="n">${price(c.udhaar)}</span></div>`).join("")}</div></section>` : "";
  }).join("");
}

export default async function handler(req, res) {
  let items = DEFAULT_ITEMS.map((c) => ({ ...c, cash: 0, udhaar: 0 })), at = 0, ok = false;
  try {
    const [r, t] = await Promise.all([readItems(), readRatesAt()]);
    items = r.items; at = t; ok = true;
  } catch (e) { console.error(e); }
  const stamp = at ? "Updated: " + dateKhi(at, true) : "";
  sendPage(res, page.replace("<!--STAMP-->", () => esc(stamp)).replace("<!--RATES-->", () => ratesHTML(items)), ok);
}
