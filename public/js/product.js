// Product pages: shared header, and the newest saved rate in place of the one in the page.
import { $$, $, num, nf, initLang, loadItems } from "./common.js";

const rs = (v) => "Rs " + nf(v);
initLang();
loadItems({ noimg: true }).then(({ items, updated, source }) => {
  if (source === "offline") return;
  $$("[data-price]").forEach((el) => {
    const c = items.find((x) => x.id === el.dataset.price); if (!c) return;
    const v = num(c.cash), bag = num(c.bagKg) || 40;
    el.textContent = v > 0 ? rs(v) : "Ask us";
    const u = c.mode === "bag" ? `Per bori (${bag} kg)` : c.mode === "pc" ? "Per piece" : "Per kg";
    $(`[data-unit="${c.id}"]`).textContent = u + (v <= 0 ? "" : c.mode === "bag" ? `, about ${rs(v / bag)} per kg` : c.mode === "kg" && c.cat !== "additives" ? `, ${rs(v * 40)} per maund (40 kg)` : "");
  });
  if (updated) $("#upd").textContent = `Last updated ${new Date(updated).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric" })}.`;
});
