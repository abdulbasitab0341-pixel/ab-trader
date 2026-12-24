// Serves /products/<id> with the saved rate already in the HTML (see _products.js for the text).
// public/js/product.js then refreshes the rate in the browser.
import { readItems, readRatesAt } from "./_lib.js";
import { esc, rs, unit, dateKhi, sendPage } from "./_html.js";
import { PRODUCTS } from "./_products.js";

const B = "https://abtrader.pk";
const V = "20261225";
const ld = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const per = (c) => (c.mode === "bag" ? `${Number(c.bagKg) || 40} kg bori` : c.mode === "pc" ? "piece" : "kg");

function render(id, p, found, at) {
  const url = `${B}/products/${id}`, day = at ? dateKhi(at) : "";
  const priced = found.filter((c) => Number(c.cash) > 0);
  const rates = priced.map((c) => `${found.length > 1 ? (c.ro || c.en) + " " : ""}${rs(c.cash)} per ${per(c)}`).join(", ");
  const q = `What is the ${p.name} price in Karachi today?`;
  const ans = rates ? `AB Trader's cash rate is ${rates}${day ? `, last updated on ${day}` : ""}. Rates can change daily, so confirm on WhatsApp at +92 314 3942492.` : "Rates change daily. Ask AB Trader for the current rate on WhatsApp at +92 314 3942492.";
  const faq = [[q, ans], ...p.faq, ["Do you deliver outside Karachi?", "AB Trader supplies all over Pakistan. Send your city and quantity on WhatsApp to confirm delivery."]];
  const img = B + p.img;
  const graph = [
    { "@type": "BreadcrumbList", itemListElement: [["Home", B + "/"], ["Products", B + "/products"], [p.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    ...(priced.length ? [{ "@type": "Product", name: p.name, description: p.desc, image: img, url, category: "Animal feed",
      offers: priced.map((c) => ({ "@type": "Offer", name: c.en || c.ro, url, price: Number(c.cash), priceCurrency: "PKR", seller: { "@type": "Organization", name: "AB Trader", url: B + "/" },
        priceSpecification: { "@type": "UnitPriceSpecification", price: Number(c.cash), priceCurrency: "PKR", ...(c.mode === "pc" ? {} : { referenceQuantity: { "@type": "QuantitativeValue", value: c.mode === "bag" ? Number(c.bagKg) || 40 : 1, unitCode: "KGM" } }) } })) }] : []),
    { "@type": "FAQPage", mainEntity: faq.map(([n, t]) => ({ "@type": "Question", name: n, acceptedAnswer: { "@type": "Answer", text: t } })) },
  ];
  const wa = `https://wa.me/923143942492?text=${encodeURIComponent(`Assalam o Alaikum, ${p.name} ka aaj ka rate bata dein.`)}`;
  const other = Object.entries(PRODUCTS).filter(([k]) => k !== id);
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#fbf9f1">
<link rel="canonical" href="${url}">
<link rel="icon" href="/img/icon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/img/icon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/img/icon-180.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AB Trader">
<meta property="og:locale" content="en_PK">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${ld({ "@context": "https://schema.org", "@graph": graph })}</script>
<script>document.documentElement.classList.add("js")</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,800;1,9..144,700&family=Hanken+Grotesk:wght@400;600;700&family=Noto+Nastaliq+Urdu:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
<link rel="stylesheet" href="/css/site.css">
<style>
.pp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:26px;align-items:start}
.pp>img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;border-radius:18px;background:#fff}
.pp .lead{font-size:1.1rem;line-height:1.6}
.pr{background:#fff;border:1px solid var(--line);border-radius:16px;margin-top:16px;overflow:hidden}
.pr div{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:2px 14px;padding:13px 16px;border-top:1px solid var(--line)}
.pr div:first-child{border-top:0}.pr b{font-size:1.5rem}.pr small{color:var(--muted);flex-basis:100%}
.pp .cta2{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.pt{max-width:820px;min-width:0;display:grid;gap:12px;margin-top:10px}
.pt h2{font-size:1.6rem;margin-top:16px}.pt h3{font-size:1.15rem;margin-top:6px}.pt p,.pt li{line-height:1.7}
.pt ul{margin:0;padding-inline-start:20px;display:grid;gap:6px}
.pt .ext{color:var(--ink2);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.pt table{width:100%;max-width:520px;border-collapse:collapse;background:#fff}.pt th,.pt td{border:1px solid var(--line);padding:9px 12px;text-align:start}
.bc{font-size:.92rem;color:var(--muted)}.bc a{color:inherit}
@media(max-width:760px){.pp{grid-template-columns:minmax(0,1fr)}}
</style>
</head>
<body class="pub">
<header class="top" id="top"></header>
<div class="pagehead"><div class="wrap" lang="en" dir="ltr"><h1>${esc(p.h1)}</h1></div></div>
<main class="wrap pg" id="main" lang="en" dir="ltr">
<nav class="bc" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/products">Products</a> / ${esc(p.name)}</nav>
<div class="pp">
<img src="${p.img}" width="640" height="400" alt="${esc(p.name)} supplied by AB Trader, Karachi" fetchpriority="high">
<div><p class="lead">${p.lead}</p>
<div class="pr">${found.map((c) => `<div><span>${esc(c.ro || c.en)} <span lang="ur">${esc(c.ur)}</span></span><b data-price="${esc(c.id)}">${Number(c.cash) > 0 ? rs(c.cash) : "Ask us"}</b><small data-unit="${esc(c.id)}">${esc(unit(c))}${c.mode === "bag" && Number(c.cash) > 0 ? `, about ${rs(c.cash / (Number(c.bagKg) || 40))} per kg` : c.mode === "kg" && c.cat !== "additives" && Number(c.cash) > 0 ? `, ${rs(c.cash * 40)} per maund (40 kg)` : ""}</small></div>`).join("")}<div><small>Cash rate. <span id="upd">${day ? `Last updated ${esc(day)}.` : ""}</span> Confirm on WhatsApp before you order.</small></div></div>
<div class="cta2"><a class="btn" href="${esc(wa)}" target="_blank" rel="noopener">Order on WhatsApp</a><a class="btn line" href="/rates">All rates today</a></div></div>
</div>
<article class="pt">
${p.facts.length ? `<h2>Nutrient values</h2><table><tbody>${p.facts.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table><p>Source: ${esc(p.source)}. Values change from lot to lot. See all ${`<a class="ext" href="/lab-reports">lab and reference values</a>`}.</p>` : ""}
${p.body}
<h2 lang="ur-Latn">Khulasa (Roman Urdu)</h2><p lang="ur-Latn">${p.ro}</p>
<h2>Common questions</h2>
${faq.map(([n, t]) => `<h3>${esc(n)}</h3><p>${esc(t)}</p>`).join("\n")}
<h2>Other products</h2>
<ul>${other.map(([k, o]) => `<li><a class="ext" href="/products/${k}">${esc(o.name)}</a></li>`).join("")}<li><a class="ext" href="/products">All products</a></li></ul>
</article>
</main>
<footer class="foot"><div class="wrap">
  <nav class="footnav" aria-label="Footer"><a href="/" data-t="home">Home</a><a href="/products" data-t="n_products">Products</a><a href="/rates" data-t="n_rates">Today's Rates</a><a href="/lab-reports" data-t="n_lab">Lab Reports</a><a href="/formulas" data-t="n_formula">Formulas</a><a href="/balancing" data-t="n_balance">Feed Balancing</a><a href="/blog" data-t="n_blog">Blog</a><a href="/3d" data-t="n_3d">3D Farm</a><a href="/bill" data-t="n_bill">Bill Maker</a><a href="/#contact" data-t="n_contact">Contact</a></nav>
  <p>© AB Trader · Livestock &amp; Dairy Feed Raw Material Supplier · Bhains Colony, Road No. 7, Karachi</p>
</div></footer>
<script type="module" src="/js/product.js?v=${V}"></script>
</body>
</html>`;
}

export default async function handler(req, res) {
  const id = String(req.query?.id || "");
  const p = Object.hasOwn(PRODUCTS, id) ? PRODUCTS[id] : null;
  if (!p) return sendPage(res, '<!DOCTYPE html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Product not found | AB Trader</title><p>This product page does not exist. <a href="/products">See all products</a></p>', false, 404);
  let found = p.items.map((k) => ({ id: k, ro: p.name, en: p.name, ur: p.ur, mode: "kg", cash: 0 })), at = 0, ok = false;
  try {
    const [r, t] = await Promise.all([readItems(), readRatesAt()]);
    const l = p.items.map((k) => r.items.find((c) => c.id === k)).filter(Boolean);
    if (l.length) found = l;
    at = t; ok = true;
  } catch (e) { console.error(e); }
  return sendPage(res, render(id, p, found, at), ok);
}
