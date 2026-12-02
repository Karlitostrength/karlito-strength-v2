-- Imię i nazwisko oraz opcjonalny Instagram przy zapisie na e-booka
alter table public.ebook_leads add column if not exists instagram text;
alter table public.ebook_leads add column if not exists name text;
