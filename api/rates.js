// Serves /rates with the saved rates already in the HTML, so search engines and
// AI bots can read them without JavaScript. public/js/rates.js then takes over.
import { readItems, readRatesAt } from "./_lib.js";
import { CATEGORIES, DEFAULT_ITEMS } from "../public/js/defaults.js";
import page from "./_rates-page.js";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const price = (v) => (Number(v) > 0 ? "Rs " + Number(v).toLocaleString("en-US") : "—");
const unit = (c) => (c.mode === "bag" ? `Per bori (${Number(c.bagKg) || 40} kg)` : c.mode === "pc" ? "Per piece" : "Per kg");
const label = (c) => [c.en !== c.ro ? c.en : "", unit(c)].filter(Boolean).join(" · ");

function ratesHTML(items) {
  return CATEGORIES.map((g) => {
    const rows = items.filter((c) => c.cat === g.id);
    return rows.length ? `<section class="rategrp"><h2>${esc(g.en)}</h2><div class="rtbl"><div class="rr hd"><span>Item</span> <span>Cash</span> <span>Credit</span></div>${rows
      .map((c) => `<div class="rr"><span><b>${esc(c.ro || c.en)}</b> <small>${esc(label(c))}</small></span> <span class="n">${price(c.cash)}</span> <span class="n">${price(c.udhaar)}</span></div>`).join("")}</div></section>` : "";
  }).join("");
}

export default async function handler(req, res) {
  let items = DEFAULT_ITEMS.map((c) => ({ ...c, cash: 0, udhaar: 0 })), at = 0, ok = false;
  try {
    const [r, t] = await Promise.all([readItems(), readRatesAt()]);
    items = r.items; at = t; ok = true;
  } catch (e) { console.error(e); }
  const stamp = at ? "Updated: " + new Date(at).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).replace(",", " ·") : "";
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  // Kept for 5 minutes, then refreshed in the background. Never keep a failed read.
  res.setHeader("Cache-Control", ok ? "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" : "no-store");
  res.statusCode = 200;
  res.end(page.replace("<!--STAMP-->", () => esc(stamp)).replace("<!--RATES-->", () => ratesHTML(items)));
}
