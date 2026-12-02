-- Opcjonalny Instagram przy zapisie na e-booka
alter table public.ebook_leads add column if not exists instagram text;
