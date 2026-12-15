// Daily keep-alive, run by the Vercel cron in vercel.json.
// Free Supabase projects pause after about a week with no activity;
// one small read a day counts as activity and keeps the project awake.
// It also touches the Upstash Redis store so that stays active too.
//
// Vercel environment variables:
//   SUPABASE_URL       https://xxxx.supabase.co
//   SUPABASE_ANON_KEY  the project's anon (public) key
//   SUPABASE_TABLE     optional: any table name; a 1-row read from it is a
//                      real database query (best). Without it the REST root is called.
//   CRON_SECRET        optional: when set, only Vercel's cron can call this.
import { readRatesAt } from "./_lib.js";

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) return res.status(401).json({ ok: false });

  const out = { at: new Date().toISOString() };

  const url = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || "";
  if (url && key) {
    const table = (process.env.SUPABASE_TABLE || "").replace(/[^\w.]/g, "");
    const target = table ? `${url}/rest/v1/${table}?select=*&limit=1` : `${url}/rest/v1/`;
    try {
      const r = await fetch(target, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
      out.supabase = r.status;
    } catch (e) {
      out.supabase = "error: " + e.message;
    }
  } else out.supabase = "not set";

  try { await readRatesAt(); out.redis = "ok"; } catch { out.redis = "error"; }

  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json(out);
}
