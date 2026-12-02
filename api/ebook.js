// POST /api/ebook   { email, lang: "pl"|"en", consent: bool, source?, website? (pułapka na boty) }
// GET  /api/ebook?unsub=<token>   wypis z serii maili
import { signup, unsubscribe } from "./_ebook.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req, res) {
  if (req.method === "GET" && req.query?.unsub) {
    const ok = await unsubscribe(String(req.query.unsub)).catch(() => false);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(200).send(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="font-family:Arial;background:#F5F2EC;color:#141414;padding:40px;text-align:center">
<h2>${ok ? "Wypisano / Unsubscribed" : "Link nieaktywny / Link not valid"}</h2>
<p>${ok ? "Nie dostaniesz już maili z tej serii. / You won't get more emails from this series." : ""}</p></body>`);
  }
  if (req.method !== "POST") return res.status(405).json({ error: "method" });

  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  if (b.website) return res.status(200).json({ ok: true }); // bot
  const email = String(b.email || "").trim().toLowerCase().slice(0, 200);
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "email" });
  const lang = b.lang === "en" ? "en" : "pl";
  const name = String(b.name || "").replace(/\s+/g, " ").trim().slice(0, 80) || null;
  const source = String(b.source || "").slice(0, 40) || null;
  const ig = String(b.ig || "").trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@/, "").replace(/[/?#].*$/, "").toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 30) || null;

  try {
    await signup({ email, lang, consent: !!b.consent, source, instagram: ig, name });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("ebook signup", e);
    return res.status(500).json({ error: "server" });
  }
}
