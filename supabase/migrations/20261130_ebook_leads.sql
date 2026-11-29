-- E-book „Droga Karlita" / „Karlito's Way" — lista zapisów i seria maili.
-- Dostęp tylko z serwera (api/ebook.js, api/daily.js) kluczem service_role.
-- RLS włączone, brak polityk = nikt z przeglądarki nie czyta ani nie zapisuje.

create table if not exists public.ebook_leads (
  id              uuid primary key default gen_random_uuid(),
  email           text not null,
  lang            text not null default 'pl' check (lang in ('pl','en')),
  source          text,                       -- np. ig, fb, warsztat, kadra
  consent_series  boolean not null default false,  -- zgoda na serię maili
  consent_at      timestamptz,
  step            int not null default 0,     -- ile maili z serii już wysłano (1 = PDF)
  next_at         timestamptz,                -- kiedy wysłać kolejny mail serii
  unsub_token     uuid not null default gen_random_uuid(),
  unsubscribed_at timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create unique index if not exists ebook_leads_email_uq on public.ebook_leads (lower(email));
create index if not exists ebook_leads_due_idx on public.ebook_leads (next_at)
  where unsubscribed_at is null and consent_series;

alter table public.ebook_leads enable row level security;

-- Podgląd dla Karola w Supabase (SQL editor):
--   select lang, count(*), count(*) filter (where consent_series) as z_seria
--   from ebook_leads group by lang;
