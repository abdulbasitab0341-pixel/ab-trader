// Small helpers shared by the pages that are filled in on the server.
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const rs = (v) => "Rs " + (Math.round(Number(v) * 100) / 100).toLocaleString("en-US");
export const unit = (c) => (c.mode === "bag" ? `Per bori (${Number(c.bagKg) || 40} kg)` : c.mode === "pc" ? "Per piece" : "Per kg");
export const dateKhi = (at, time) => new Date(at).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric", ...(time ? { hour: "2-digit", minute: "2-digit", hour12: false } : {}) }).replace(",", " ·");
// Kept for 5 minutes, then refreshed in the background. Never keep a failed read.
export function sendPage(res, html, ok, status = 200) {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", ok ? "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" : "no-store");
  res.statusCode = status;
  res.end(html);
}
