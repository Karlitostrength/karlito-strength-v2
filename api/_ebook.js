// E-book „Droga Karlita" / „Karlito's Way" — wspólna logika: zapis, maile serii, wypis.
// Plik z podkreślnikiem = Vercel nie robi z niego osobnego endpointu.

const SB_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const RESEND_KEY = process.env.RESEND_API_KEY || "";
export const APP_URL = (process.env.APP_URL || "https://www.karlitostrength.com").replace(/\/$/, "");
const FROM = process.env.EMAIL_FROM || "Karol | Karlito Strength <hello@karlitostrength.com>";
const REPLY_TO = process.env.EMAIL_REPLY_TO || undefined;

export const PDF = {
  pl: `${APP_URL}/ebook/files/Droga_Karlita_PL-k7.pdf`,
  en: `${APP_URL}/ebook/files/Karlitos_Way_EN-k7.pdf`,
};

// odstępy kolejnych maili serii (dni od poprzedniego); mail 1 = PDF od razu
const GAPS = { 1: 2, 2: 3, 3: 3, 4: 4 }; // po mailu 1 → +2 dni → mail 2 → +3 → mail 3 → +3 → mail 4 → +4 → mail 5
const LAST = 5;

function headers(extra = {}) {
  const h = { apikey: SB_KEY, "Content-Type": "application/json", ...extra };
  if (SB_KEY.startsWith("eyJ")) h.Authorization = `Bearer ${SB_KEY}`;
  return h;
}
async function rest(path, opts = {}) {
  const r = await fetch(`${SB_URL}/rest/v1/${path}`, { ...opts, headers: headers(opts.headers) });
  const t = await r.text();
  if (!r.ok) throw new Error(`supabase ${r.status}: ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- treść maili ----------
// {pdf} i przycisk wstawiane automatycznie. Treść: głos Karola, do akceptacji przed startem.
const MAILS = {
  pl: {
    1: {
      subject: "Droga Karlita: Twój PDF",
      body: `<p>Cześć,</p>
<p>dzięki, że pobrałeś „Drogę Karlita”. PDF czeka pod przyciskiem niżej.</p>
<p>Na start: weź jeden trening z poziomu „Początkujący”, zrób rozgrzewkę i daj znać, jak poszło. Po prostu odpisz na tego maila. Czytam każdą odpowiedź.</p>`,
      cta: "Pobierz PDF",
    },
    2: {
      subject: "Jak zacząłem z kettlami",
      body: `<p>Cześć,</p>
<p>z kettlami zaczynałem od hardstyle’u. Później ukończyłem wyzwanie Top Team Polska i wciągnął mnie pięciobój.</p>
<p>Mój pierwszy pełny pięciobój to było około 1200–1300 punktów i myślałem, że umrę. W 2026 roku na Mistrzostwach Świata w Edynburgu zrobiłem ponad 2000, czyli normę mistrza sportu.</p>
<p>Nie było w tym żadnej tajemnicy. Powtórzenia, czas i cierpliwość. Ten sam proces zaczynasz teraz z tym PDF-em.</p>`,
      cta: "Otwórz PDF",
    },
    3: {
      subject: "Dwa błędy, które widzę najczęściej",
      body: `<p>Cześć,</p>
<p>u ludzi, którzy zaczynają z odważnikiem, najczęściej widzę dwie rzeczy: za ciężki kettlebell i pośpiech.</p>
<p>Technika przed ciężarem i czasem. Jak forma się sypie, kończysz serię. A przy rwaniu: lepiej skończyć 1–2 powtórzenia wcześniej, niż zerwać odciski i być tydzień bez treningu.</p>
<p>Chcesz, żebym zerknął na twoją technikę? Nagraj 20 sekund swingu telefonem i odeślij na tego maila. Odpiszę, co poprawić.</p>`,
      cta: null,
    },
    4: {
      subject: "Chcesz iść dalej?",
      body: `<p>Cześć,</p>
<p>PDF to zbiór treningów. Wystarczy, żeby zacząć. Jeśli chcesz, żeby ktoś dobrał trening pod ciebie, mogę cię poprowadzić.</p>
<p><b>START</b>: chcesz zacząć albo wrócić do formy. Trening na żywo w Strength Society w South Wimbledonie albo online, z każdego miejsca.</p>
<p><b>ZAWODY</b>: chcesz wystartować. Przygotowanie do pierwszego pięcioboju.</p>
<p>Odpisz na tego maila jednym słowem: START albo ZAWODY. Odpiszę osobiście. Z nowymi osobami startuję w styczniu.</p>`,
      cta: null,
    },
    5: {
      subject: "Ostatni mail z tej serii",
      body: `<p>Cześć,</p>
<p>to ostatni mail z tej serii. PDF zostaje z tobą. Wracaj do niego, kiedy chcesz.</p>
<p>Jeśli chcesz ruszyć dalej, odpisz START albo ZAWODY. Jeśli nie teraz, też jest ok.</p>
<p>Powodzenia z odważnikiem.</p>`,
      cta: "Twój PDF",
    },
  },
  en: {
    1: {
      subject: "Karlito's Way: your PDF",
      body: `<p>Hi,</p>
<p>thanks for downloading “Karlito's Way”. Your PDF is behind the button below.</p>
<p>To start: pick one workout from the “Beginner” level, warm up and let me know how it went. Just reply to this email. I read every reply.</p>`,
      cta: "Download the PDF",
    },
    2: {
      subject: "How I started with kettlebells",
      body: `<p>Hi,</p>
<p>I started with hardstyle. Later I completed the Top Team Polska challenge and got hooked on the pentathlon.</p>
<p>My first full pentathlon was around 1200–1300 points and I thought I was going to die. In 2026, at the World Championships in Edinburgh, I scored over 2000, the Master of Sport standard.</p>
<p>There was no secret to it. Reps, time and patience. You're starting the same process now with this PDF.</p>`,
      cta: "Open the PDF",
    },
    3: {
      subject: "Two mistakes I see most often",
      body: `<p>Hi,</p>
<p>with people starting out with a kettlebell, I most often see two things: a kettlebell that's too heavy, and rushing.</p>
<p>Technique before load and time. When your form breaks down, the set is over. And with snatches: better to stop 1–2 reps early than tear your calluses and be out for a week.</p>
<p>Want me to look at your technique? Film 20 seconds of swings on your phone and reply to this email with it. I'll tell you what to fix.</p>`,
      cta: null,
    },
    4: {
      subject: "Want to go further?",
      body: `<p>Hi,</p>
<p>The PDF is a collection of workouts. Enough to get started. If you want training tailored to you, I can coach you.</p>
<p><b>START</b>: you want to start or get back in shape. In person at Strength Society in South Wimbledon, London, or online from anywhere.</p>
<p><b>COMPETE</b>: you want to compete. Preparation for your first pentathlon.</p>
<p>Reply to this email with one word: START or COMPETE. I'll reply personally. I'm taking on new people from January.</p>`,
      cta: null,
    },
    5: {
      subject: "Last email in this series",
      body: `<p>Hi,</p>
<p>this is the last email in this series. The PDF stays with you. Come back to it whenever you like.</p>
<p>If you want to take the next step, reply START or COMPETE. If not now, that's fine too.</p>
<p>Good luck with the kettlebell.</p>`,
      cta: "Your PDF",
    },
  },
};

function layout(lang, body, ctaLabel, unsubUrl) {
  const btn = ctaLabel
    ? `<p style="margin:26px 0"><a href="${esc(PDF[lang])}" style="background:#C8102E;color:#fff;text-decoration:none;font-weight:700;padding:14px 22px;border-radius:6px;display:inline-block">${esc(ctaLabel)}</a></p>`
    : "";
  const sign = lang === "pl" ? "Karol<br>Karlito Strength" : "Karol<br>Karlito Strength";
  const foot = lang === "pl"
    ? `Dostajesz tego maila, bo pobrałeś e-book „Droga Karlita”. <a href="${esc(unsubUrl)}" style="color:#888">Wypisz się</a>.<br>Karlito Strength · Londyn`
    : `You're getting this email because you downloaded “Karlito's Way”. <a href="${esc(unsubUrl)}" style="color:#888">Unsubscribe</a>.<br>Karlito Strength · London`;
  return `<!doctype html><html><body style="margin:0;background:#F5F2EC;font-family:Arial,Helvetica,sans-serif;color:#141414">
<div style="max-width:560px;margin:0 auto;padding:24px">
<div style="background:#141414;color:#fff;padding:16px 22px;border-radius:8px 8px 0 0;font-weight:900;letter-spacing:.08em">KARLITO <span style="color:#C8102E">STRENGTH</span></div>
<div style="background:#fff;padding:24px 22px;border-radius:0 0 8px 8px;line-height:1.6;font-size:15px">
${body}${btn}<p>${sign}</p></div>
<p style="color:#888;font-size:12px;line-height:1.5;margin:16px 4px">${foot}</p>
</div></body></html>`;
}

export function buildMail(lead, n) {
  const lang = lead.lang === "en" ? "en" : "pl";
  const m = MAILS[lang][n];
  const unsub = `${APP_URL}/api/ebook?unsub=${lead.unsub_token}`;
  const first = String(lead.name || "").trim().split(/\s+/)[0];
  let body = m.body;
  if (first) body = body.replace(/^<p>(Cześć|Hi),<\/p>/, (_, w) => `<p>${w} ${esc(first.charAt(0).toUpperCase() + first.slice(1))},</p>`);
  return { subject: m.subject, html: layout(lang, body, m.cta, unsub), unsub };
}

export async function sendMail(to, { subject, html, unsub }) {
  if (!RESEND_KEY) throw new Error("brak RESEND_API_KEY");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM, to: [to], subject, html,
      ...(REPLY_TO ? { reply_to: REPLY_TO } : {}),
      headers: { "List-Unsubscribe": `<${unsub}>` },
    }),
  });
  if (!r.ok) throw new Error(`resend ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

const addDays = (d) => new Date(Date.now() + d * 86400000).toISOString();

// zapis z formularza → mail 1 od razu
export async function signup({ email, lang, consent, source, instagram, name }) {
  const found = await rest(`ebook_leads?select=*&email=eq.${encodeURIComponent(email)}&limit=1`);
  let lead = found?.[0];
  const now = new Date().toISOString();
  if (!lead) {
    const row = { email, lang, source, consent_series: !!consent, consent_at: consent ? now : null };
    let ins;
    try {
      ins = await rest("ebook_leads", { method: "POST", headers: { Prefer: "return=representation" },
        body: JSON.stringify({ ...row, ...(instagram ? { instagram } : {}), ...(name ? { name } : {}) }) });
    } catch (err) {
      if (!instagram && !name) throw err; // kolumny instagram/name mogły jeszcze nie powstać: zapisz bez nich
      ins = await rest("ebook_leads", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(row) });
    }
    lead = ins[0];
  } else {
    const upd = {};
    if (instagram && !lead.instagram) upd.instagram = instagram;
    if (name && !lead.name) upd.name = name;
    if (Object.keys(upd).length) {
      try { await rest(`ebook_leads?id=eq.${lead.id}`, { method: "PATCH", body: JSON.stringify({ ...upd, updated_at: now }) }); Object.assign(lead, upd); } catch (_) {}
    }
  }
  if (lead && !lead.name && name) lead.name = name;
  if (lead && consent && !lead.consent_series) {
    await rest(`ebook_leads?id=eq.${lead.id}`, { method: "PATCH",
      body: JSON.stringify({ consent_series: true, consent_at: now, unsubscribed_at: null, updated_at: now }) });
    lead.consent_series = true;
  }
  await sendMail(email, buildMail(lead, 1));
  if (lead.step < 1) {
    await rest(`ebook_leads?id=eq.${lead.id}`, { method: "PATCH",
      body: JSON.stringify({ step: 1, next_at: lead.consent_series ? addDays(GAPS[1]) : null, updated_at: now }) });
  }
  return { ok: true };
}

// seria — wołane z api/daily.js (rano)
export async function runSequence(limit = 80) {
  const out = { sent: 0, failed: [] };
  if (!SB_URL || !SB_KEY) return out;
  const due = await rest(`ebook_leads?select=*&consent_series=is.true&unsubscribed_at=is.null&step=gte.1&step=lt.${LAST}&next_at=lte.${encodeURIComponent(new Date().toISOString())}&order=next_at.asc&limit=${limit}`);
  for (const lead of due || []) {
    const n = lead.step + 1;
    try {
      await sendMail(lead.email, buildMail(lead, n));
      await rest(`ebook_leads?id=eq.${lead.id}`, { method: "PATCH",
        body: JSON.stringify({ step: n, next_at: n < LAST ? addDays(GAPS[n]) : null, updated_at: new Date().toISOString() }) });
      out.sent++;
    } catch (e) { out.failed.push(`${lead.email}: ${e.message}`); }
    await new Promise((r) => setTimeout(r, 600));
  }
  return out;
}


// Statystyki do porannego powiadomienia (bez testowych zapisów Karola)
export async function ebookStats() {
  if (!SB_URL || !SB_KEY) return null;
  const rows = await rest("ebook_leads?select=email,source,consent_series,unsubscribed_at,created_at&limit=10000") || [];
  const real = rows.filter((r) => !/karolprzybycien91@gmail\.com/i.test(r.email || ""));
  const since = Date.now() - 24 * 3600 * 1000;
  const last = real.filter((r) => new Date(r.created_at).getTime() >= since);
  const bySrc = {};
  for (const r of last) { const k = r.source || "inne"; bySrc[k] = (bySrc[k] || 0) + 1; }
  return {
    new24: last.length,
    bySource: Object.entries(bySrc).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", "),
    total: real.length,
    consent: real.filter((r) => r.consent_series && !r.unsubscribed_at).length,
    unsub: real.filter((r) => r.unsubscribed_at).length,
  };
}

export async function unsubscribe(token) {
  if (!/^[0-9a-f-]{36}$/i.test(token || "")) return false;
  const r = await rest(`ebook_leads?unsub_token=eq.${token}`, { method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ unsubscribed_at: new Date().toISOString(), next_at: null }) });
  return (r || []).length > 0;
}
