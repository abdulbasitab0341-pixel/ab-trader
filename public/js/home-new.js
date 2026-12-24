// New home page look (design/new-home).
import { $, $$, esc, num, nf, store, addStrings, t, lang, setLang, initLang, onLang, loadItems, loadShop, itemName, safeImg, waLink, DEFAULT_ITEMS, DEFAULT_SHOP } from "./common.js";

// Each string is [English, Urdu, Roman Urdu].
addStrings({
  n_home: ["Home","ہوم","Home"],
  n_prod: ["Products","مصنوعات","Maal"],
  n_bulk: ["Bulk supply","تھوک سپلائی","Thok supply"],
  n_area: ["Serving areas","سپلائی کے علاقے","Supply ilaqe"],
  n_exp: ["Export","ایکسپورٹ","Export"],
  n_abt: ["About us","ہمارے بارے میں","Hamare baare mein"],
  n_con: ["Contact","رابطہ","Rabta"],
  wa: ["WhatsApp us","واٹس ایپ کریں","WhatsApp karein"],
  br: ["Animal feed & raw materials","جانوروں کی خوراک اور خام مال","Animal feed aur kham maal"],
  eb: ["Premium animal feed raw materials","معیاری فیڈ خام مال","Meyari animal feed kham maal"],
  h1: ["Trusted supplier of","بھروسہ مند سپلائر","Bharosemand supplier"],
  h2: ["Karachi cattle and dairy farmers","کراچی کے مویشی اور ڈیری فارمرز کے لیے","Karachi ke cattle aur dairy farmers ke liye"],
  h3: ["Serving all over Pakistan","پورے پاکستان میں سپلائی","Poore Pakistan mein supply"],
  lede: ["AB Trader supplies high quality animal feed raw materials for feed mills, dairy farms and traders in Karachi, all over Pakistan and international markets.","اے بی ٹریڈر کراچی، پورے پاکستان اور بیرونِ ملک فیڈ ملز، ڈیری فارمز اور تاجروں کو معیاری فیڈ خام مال سپلائی کرتا ہے۔","AB Trader Karachi, poore Pakistan aur bairoon-e-mulk feed mills, dairy farms aur traders ko meyari feed kham maal supply karta hai."],
  q: ["Get a quotation","کوٹیشن لیں","Quotation lein"],
  q2: ["Prices and availability","قیمت اور دستیابی","Rate aur dastiyabi"],
  w2: ["Quick inquiry","فوری معلومات","Fori maloomat"],
  t1: ["Premium quality raw materials","معیاری خام مال","Meyari kham maal"],
  t2: ["Reliable bulk supply","قابلِ بھروسہ تھوک سپلائی","Qabil-e-bharosa thok supply"],
  t3: ["Serving Karachi and all over Pakistan","کراچی اور پورا پاکستان","Karachi aur poora Pakistan"],
  t4: ["Export to international markets","بیرونِ ملک ایکسپورٹ","Bairoon-e-mulk export"],
  t5: ["Trusted by farmers, feed mills and traders","فارمرز، فیڈ ملز اور تاجروں کا اعتماد","Farmers, feed mills aur traders ka aitmaad"],
  pe: ["Our products","ہماری مصنوعات","Hamara maal"],
  ph: ["Animal feed raw materials","جانوروں کی خوراک کا خام مال","Animal feed ka kham maal"],
  pp: ["Tap an item to see today's rate and add it to your quotation.","آج کا ریٹ دیکھنے اور کوٹیشن میں شامل کرنے کے لیے چیز پر ٹیپ کریں۔","Aaj ka rate dekhne aur quotation mein daalne ke liye cheez par tap karein."],
  pa: ["View all products","تمام مصنوعات دیکھیں","Sab maal dekhein"],
  pm: ["Show more items","مزید چیزیں دکھائیں","Mazeed maal dikhayein"],
  s1: ["Supplying across","سپلائی","Supply"],
  s2: ["all over Pakistan","پورے پاکستان میں","poore Pakistan mein"],
  sp: ["We supply cattle farms, dairy farmers, feed mills and traders in Karachi and all major cities across Pakistan.","ہم کراچی اور پاکستان کے تمام بڑے شہروں میں کیٹل فارمز، ڈیری فارمرز، فیڈ ملز اور تاجروں کو سپلائی کرتے ہیں۔","Hum Karachi aur Pakistan ke tamam bade shehron mein cattle farms, dairy farmers, feed mills aur traders ko supply karte hain."],
  sl1: ["Karachi, main supply base","کراچی، مرکزی سپلائی","Karachi, markazi supply"],
  sl2: ["Nationwide delivery","ملک بھر میں ڈیلیوری","Mulk bhar mein delivery"],
  sl3: ["Large stock availability","بڑا اسٹاک دستیاب","Bada stock dastiyab"],
  sb: ["Supply inquiry","سپلائی کی معلومات","Supply inquiry"],
  k1: ["Karachi cattle","کراچی کے مویشی","Karachi cattle"],
  k2: ["and dairy farmers","اور ڈیری فارمرز","aur dairy farmers"],
  kl1: ["Consistent quality","یکساں معیار","Yaksan miyaar"],
  kl2: ["Reliable supply","قابلِ بھروسہ سپلائی","Qabil-e-bharosa supply"],
  kl3: ["Competitive rates","مناسب ریٹ","Munasib rate"],
  kl4: ["Support for dairy farmers","ڈیری فارمرز کی مدد","Dairy farmers ki madad"],
  kb: ["Local supply inquiry","لوکل سپلائی کی معلومات","Local supply inquiry"],
  e1: ["Export to","ایکسپورٹ","Export"],
  e2: ["global markets","عالمی منڈیوں میں","aalmi mandiyon mein"],
  el1: ["Bulk quantities","بڑی مقدار","Badi miqdaar"],
  el2: ["Port Qasim, Karachi","پورٹ قاسم، کراچی","Port Qasim, Karachi"],
  el3: ["International buyers","بین الاقوامی خریدار","International buyers"],
  el4: ["L/C at sight accepted","ایل سی ایٹ سائٹ قبول","L/C at sight qabool"],
  el5: ["Professional documentation","مکمل دستاویزات","Mukammal documents"],
  xb: ["Export inquiry","ایکسپورٹ کی معلومات","Export inquiry"],
  b1: ["Improves milk yield","دودھ میں اضافہ","Doodh mein izafa"],
  b2: ["Supports animal health","جانوروں کی صحت میں مدد","Janwaron ki sehat mein madad"],
  b3: ["Better feed efficiency","فیڈ کا بہتر استعمال","Feed ka behtar istemal"],
  b4: ["Consistent quality control","معیار کی مسلسل جانچ","Miyaar ki musalsal jaanch"],
  b5: ["Wide range of products","مصنوعات کی وسیع رینج","Maal ki wasee range"],
  b6: ["Trusted by farmers, feed mills and traders","فارمرز، فیڈ ملز اور تاجروں کا اعتماد","Farmers, feed mills aur traders ka aitmaad"],
  ah: ["About AB Trader","اے بی ٹریڈر کے بارے میں","AB Trader ke baare mein"],
  ap: ["We are a livestock and dairy feed raw material supplier in Bhains Colony, Karachi. We focus on reliable sourcing, consistent quality, competitive prices and customized feed formulas.","ہم بھینس کالونی کراچی میں مویشی اور ڈیری فیڈ کے خام مال کے سپلائر ہیں۔ ہماری توجہ قابلِ بھروسہ خریداری، یکساں معیار، مناسب قیمت اور حسبِ ضرورت فیڈ فارمولوں پر ہے۔","Hum Bhains Colony Karachi mein mawashi aur dairy feed ke kham maal ke supplier hain. Hamari tawajjo qabil-e-bharosa kharidari, yaksan miyaar, munasib qeemat aur hasb-e-zaroorat feed formula par hai."],
  r1: ["Today's rates","آج کے ریٹ","Aaj ke rate"],
  r1p: ["Cash and credit rates of every item","ہر چیز کا نقد اور ادھار ریٹ","Har cheez ka naqad aur udhaar rate"],
  r2: ["Feed balancing","فیڈ بیلنسنگ","Feed balancing"],
  r2p: ["Check a ration and find the cheapest mix","راشن چیک کریں، سب سے سستا مکس دیکھیں","Ration check karein, sab se sasta mix dekhein"],
  r3: ["Lab reports","لیب رپورٹس","Lab reports"],
  r3p: ["Protein, fat and fibre values","پروٹین، چکنائی اور ریشہ","Protein, chikna'i aur resha"],
  r4: ["Bill Maker","بل میکر","Bill Maker"],
  r4p: ["Make a clear bill in seconds","سیکنڈوں میں صاف بل بنائیں","Seconds mein saaf bill banayein"],
  r5: ["Blog","بلاگ","Blog"],
  r5p: ["Feed guides for cows and buffaloes","گائے بھینس کی فیڈ گائیڈز","Gaaye bhains ki feed guides"],
  fq: ["Quick links","فوری لنکس","Quick links"],
  fl: ["Our location","ہمارا پتہ","Hamara pata"],
  fm: ["Open in Google Maps","گوگل میپس پر دیکھیں","Google Maps par dekhein"],
  fg: ["Get in touch","رابطہ کریں","Rabta karein"],
  n_form: ["Formulas","فارمولے","Formulas"],
  d_type: ["Inquiry type","معلومات کی قسم","Inquiry ki qisam"],
  d_items: ["Your items","آپ کی چیزیں","Aap ki cheezein"],
  d_none: ["No items yet. Add them from the product list, or send a general inquiry.","ابھی کوئی چیز نہیں۔ لسٹ سے شامل کریں یا عام معلومات بھیجیں۔","Abhi koi cheez nahi. List se daalein ya aam inquiry bhejein."],
  d_name: ["Your name","آپ کا نام","Aap ka naam"],
  d_city: ["City or country","شہر یا ملک","Shehar ya mulk"],
  d_send: ["Send on WhatsApp","واٹس ایپ پر بھیجیں","WhatsApp par bhejein"],
  d_note: ["WhatsApp opens with your message ready. You press send.","واٹس ایپ آپ کے پیغام کے ساتھ کھلے گا، پھر آپ بھیجیں۔","WhatsApp aap ke message ke sath khulega, phir aap bhejein."],
  d_add: ["Find an item to add","چیز تلاش کر کے شامل کریں","Cheez talash kar ke daalein"],
  close: ["Close","بند کریں","Band karein"],
  search: ["Search products","مصنوعات تلاش کریں","Maal talash karein"],
  s_none: ["Nothing found. Try another name, such as chokar or khal.","کچھ نہیں ملا۔ کوئی اور نام لکھیں، جیسے چوکر یا کھل۔","Kuch nahi mila. Koi aur naam likhein, jaise chokar ya khal."],
  rate: ["Cash rate","نقد ریٹ","Naqad rate"],
  ask: ["Ask","پوچھیں","Poochhein"],
  unit: ["Unit","یونٹ","Unit"],
  prot: ["Protein","پروٹین","Protein"],
  add: ["Add to quotation","کوٹیشن میں شامل کریں","Quotation mein daalein"],
  rem: ["Remove","ہٹائیں","Hatayein"],
  n_sel: ["Items chosen","منتخب چیزیں","Chuni hui cheezein"],
});

const SHOW = ["gandum", "makai", "chokar", "maize-gluten-30", "mongi", "masoor", "kala-chora", "rang-last-chora", "bahir-ghutli-chora", "ndf-pala", "hdf-pala", "fazlani-atti", "sa-feed", "dcp", "soybean-meal", "canola-meal", "sarso-meal", "soybean-chilka", "mattar-chilka", "mattar-atti", "yeast", "toxin-binder"];
// Same basket as the Products page, so items carry over.
const CART = "abt-cart";
let items = DEFAULT_ITEMS, shop = { ...DEFAULT_SHOP }, cart = store.get(CART) || {};
const find = (id) => items.find((c) => c.id === id);
const name = (c) => (lang === "en" ? c.en || c.ro : itemName(c));
const sub = (c) => (lang === "en" ? (c.ro !== c.en ? c.ro : "") : c.en !== itemName(c) ? c.en : "");
const uw = (c) => t(c.mode === "bag" ? "c_bori" : c.mode === "pc" ? "c_pc" : "c_kg");
const unit = (c) => (c.mode === "bag" ? `${nf(num(c.bagKg) || 40)} ${t("c_kg")} ${t("c_bori")}` : c.mode === "pc" ? t("c_perpc") : t("c_perkg"));
const rate = (c) => (num(c.cash) > 0 ? "Rs " + nf(num(c.cash)) : t("ask"));
const pic = (c, cls = "") => (safeImg(c.img) ? `<img${cls ? ` class="${cls}"` : ""} src="${esc(c.img)}" alt="" loading="lazy" decoding="async">` : cls ? "" : '<span class="no"></span>');
const chosen = () => items.filter((c) => num(cart[c.id]) > 0);

function render() {
  $("#pg").innerHTML = SHOW.map(find).filter(Boolean).map((c) => `<button type="button" class="pc${num(cart[c.id]) > 0 ? " on" : ""}" data-p="${esc(c.id)}">${pic(c)}<span class="tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b>${esc(name(c))}</b><small>${esc(sub(c))}</small></button>`).join("");
  const n = chosen().length;
  $("#bar").classList.toggle("on", n > 0); document.body.classList.toggle("sel", n > 0);
  $("#bn").textContent = `${t("n_sel")}: ${n}`;
  $$("[data-wa]").forEach((a) => (a.href = waLink(shop, "Assalam o Alaikum, aaj ka rate bata dein.")));
  $("#adr").textContent = shop.address;
}
function setQty(id, v) { v = Math.max(0, num(v)); if (v) cart[id] = v; else delete cart[id]; store.set(CART, cart); render(); }
function open(d) { $$("dialog[open]").forEach((x) => x !== d && x.close()); if (!d.open) d.showModal(); }

function rows() {
  const l = chosen();
  $("#ql").innerHTML = l.length ? l.map((c) => `<div class="qr" data-id="${esc(c.id)}">${pic(c)}<div><b>${esc(name(c))}</b><small>${esc(uw(c))}</small></div><input type="number" min="0" step="any" inputmode="decimal" value="${num(cart[c.id])}" aria-label="${esc(name(c) + " " + uw(c))}"><button type="button" class="ib" data-rm aria-label="${esc(t("rem"))}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`).join("") : `<p class="nt" style="padding:10px 0">${esc(t("d_none"))}</p>`;
}
function quote(type) { if (type) $("#ty").value = type; rows(); open($("#dq")); }

let cur = "";
function product(id) {
  const c = find(id); if (!c) return; cur = id;
  $("#dph").textContent = name(c);
  const on = num(cart[id]) > 0;
  $("#dpb").innerHTML = `${pic(c, "big")}<div class="db"><p class="nt">${esc([c.en, c.ro, c.ur].filter((v, i, a) => v && a.indexOf(v) === i).join(", "))}</p>
    <div class="spec"><div><small>${esc(t("rate"))}</small><b>${esc(rate(c))}</b></div><div><small>${esc(t("unit"))}</small><b>${esc(unit(c))}</b></div><div><small>${esc(t("prot"))}</small><b>${num(c.cp) ? nf(num(c.cp)) + "%" : "-"}</b></div></div>
    <button type="button" class="b${on ? " out" : ""}" data-tog>${esc(t(on ? "rem" : "add"))}</button></div>`;
  open($("#dp"));
}
function results() {
  const s = $("#sq").value.trim().toLowerCase();
  const l = items.filter((c) => !s || [c.en, c.ro, c.ur].some((v) => (v || "").toLowerCase().includes(s)));
  $("#sr").innerHTML = l.map((c) => `<button type="button" class="hit" data-p="${esc(c.id)}">${pic(c)}<span><b>${esc(name(c))}</b><small>${esc(sub(c))}</small></span><em>${esc(rate(c))}</em></button>`).join("") || `<p class="nt">${esc(t("s_none"))}</p>`;
}
const search = () => { $("#sq").value = ""; results(); open($("#ds")); $("#sq").focus(); };

const hd = $("#hd"), menu = (v) => { hd.classList.toggle("open", v); $("#menu").setAttribute("aria-expanded", String(v)); };
document.addEventListener("click", (e) => {
  const q = e.target.closest("[data-q]"), p = e.target.closest("[data-p]"), d = e.target.closest("dialog");
  if (e.target.closest("#menu")) return menu(!hd.classList.contains("open"));
  if (!hd.contains(e.target) || e.target.closest(".nav > *")) menu(false);
  if (q) return quote(q.dataset.q);
  if (p) return product(p.dataset.p);
  if (e.target.closest("[data-x]") || e.target === d) return d.close();
  if (e.target.closest("[data-tog]")) { const c = find(cur); setQty(cur, num(cart[cur]) > 0 ? 0 : c.mode === "kg" ? num(c.bagKg) || 40 : 1); return $("#dp").close(); }
  if (e.target.closest("[data-rm]")) { setQty(e.target.closest("[data-id]").dataset.id, 0); rows(); }
});
$("#find").addEventListener("click", search); $("#dadd").addEventListener("click", search);
$("#sq").addEventListener("input", results);
$("#more").addEventListener("click", () => $("#pg").classList.add("all"));
$("#ql").addEventListener("change", (e) => { setQty(e.target.closest("[data-id]").dataset.id, e.target.value); rows(); });
$("#fq").addEventListener("submit", (e) => {
  e.preventDefault();
  const L = ["Assalam o Alaikum, AB Trader.", $("#ty").selectedOptions[0].textContent, ""];
  chosen().forEach((c, i) => L.push(`${i + 1}. ${c.ro || c.en}: ${nf(num(cart[c.id]))} ${uw(c)}`));
  if (chosen().length) L.push("");
  if ($("#nm").value.trim()) L.push(`${t("d_name")}: ${$("#nm").value.trim()}`);
  if ($("#ci").value.trim()) L.push(`${t("d_city")}: ${$("#ci").value.trim()}`);
  window.open(waLink(shop, L.join("\n").trim()), "_blank", "noopener");
});

onLang(() => { render(); rows(); });
initLang();
if (!store.get("abt-lang")) setLang("en"); // this look opens in English for a new visitor
render();
loadShop().then((s) => { shop = s; render(); });
loadItems({ noimg: true }).then((j) => { items = j.items; render(); });
