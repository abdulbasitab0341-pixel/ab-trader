import { $, esc, nf, addStrings, t, initLang, onLang, loadItems, loadList, itemName, lang } from "./common.js";
import { FORAGES, requirement, analyze } from "./nutrition.js";

addStrings({
  fm_h: ["Nutrition Formulas", "نیوٹریشن فارمولے", "Nutrition Formulas"],
  fm_p: ["Ready ration plans. Open one in Feed Balancing to adjust it.", "تیار راشن پلان۔ فیڈ بیلنسنگ میں کھول کر تبدیل کریں۔", "Tayyar ration plan. Feed Balancing mein khol kar tabdeel karein."],
  f_for: ["For", "کے لیے", "Ke liye"],
  f_milk: ["L milk/day", "لیٹر دودھ روزانہ", "L doodh rozana"],
  f_kg: ["kg per day", "کلو روزانہ", "kg rozana"],
  f_open: ["Open in Feed Balancing", "فیڈ بیلنسنگ میں کھولیں", "Feed Balancing mein kholein"],
  f_prot: ["Protein", "پروٹین", "Protein"],
  f_goal: ["Daily ration targets for cows and buffaloes, on a dry matter (DM) basis:", "گائے اور بھینس کے روزانہ راشن کے ہدف، خشک مادے (DM) کے حساب سے:", "Gaaye aur bhains ke rozana ration ke target, dry matter (DM) ke hisaab se:"],
  f_animal: ["Animal", "جانور", "Janwar"],
  f_target: ["Milk", "دودھ", "Doodh"],
  f_energy: ["Energy (TDN)", "توانائی (TDN)", "Taaqat (TDN)"],
  f_a1: ["High-yield milking buffalo", "زیادہ دودھ والی بھینس", "Zyada doodh wali bhains"],
  f_a2: ["Milking crossbred cow", "دودھ والی کراس بریڈ گائے", "Doodh wali crossbred gaaye"],
  f_a3: ["Dry animal / heifer", "خشک جانور / بچھڑی", "Khushk janwar / bachhri"],
  f_dry: ["No milk", "دودھ نہیں", "Doodh nahi"],
  f_make: ["Make your own ration", "اپنا راشن خود بنائیں", "Apna ration khud banayein"],
  tagline: ["Livestock & Dairy Feed Raw Material Supplier", "مویشی اور ڈیری فیڈ خام مال سپلائر", "Livestock & Dairy Feed Raw Material Supplier"],
  h_admin: ["Admin", "ایڈمن", "Admin"],
});

let list = [], items = [];
const pool = () => [...FORAGES, ...items];
const nm = (f) => (lang === "ur" ? f.ur || f.ro || f.en : f.ro || f.en || f.ur);

// Shown until formulas are published from the Feed Balancing page.
const TARGETS = [["f_a1", "12–18 L", "15–16%", "70–74%"], ["f_a2", "18–25 L", "16–17%", "72–76%"], ["f_a3", "", "12–13%", "62–65%"]];
const targets = () => `<p class="sub">${esc(t("f_goal"))}</p><div class="tgt"><table><thead><tr>${["f_animal", "f_target", "f_prot", "f_energy"].map((k) => `<th>${esc(t(k))}</th>`).join("")}</tr></thead><tbody>${TARGETS.map(([k, m, cp, tdn]) => `<tr><td>${esc(t(k))}</td><td>${m ? `<span dir="ltr">${m}</span>` : esc(t("f_dry"))}</td><td>${cp}</td><td>${tdn}</td></tr>`).join("")}</tbody></table></div><p><a class="btn sm" href="/balancing">${esc(t("f_make"))}</a></p>`;

function render() {
  $("#list").innerHTML = list.length ? `<div class="grid reports">${list.map((f) => {
    const rows = f.rows.map((r) => { const it = pool().find((x) => x.id === r.id); return { ...(it || {}), kg: r.kg, label: it ? itemName(it) : r.id }; });
    const a = analyze(rows, requirement(f));
    return `<article class="prod"><h2 class="t">${esc(nm(f))}</h2>
      <div class="names"><span>${esc(t("f_for"))} ${nf(f.milk)} ${esc(t("f_milk"))}</span></div>
      <ul class="fl">${rows.map((r) => `<li><span>${esc(r.label)}</span><b class="ltr">${nf(r.kg)} kg</b></li>`).join("")}</ul>
      ${a.dmKg ? `<p class="sub">${esc(t("f_prot"))} ${nf(a.cpPct)}% · NEL ${nf(a.nelS)} Mcal</p>` : ""}
      ${f.note ? `<p>${esc(f.note)}</p>` : ""}
      <a class="btn sm" href="/balancing#f=${esc(f.id)}">${esc(t("f_open"))}</a></article>`;
  }).join("")}</div>` : targets();
}
onLang(render);
initLang();
render();
loadList("formulas").then((l) => { list = l; render(); });
loadItems({ noimg: true }).then((j) => { items = j.items; render(); });
