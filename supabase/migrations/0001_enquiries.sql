-- HAREESHA public website: enquiries, private attachments and rate limiting.
-- Only the server (service role) may touch these. RLS is on with no policies,
-- so the public anon and authenticated roles have no access.

create table if not exists public.enquiries (
  id             uuid primary key default gen_random_uuid(),
  reference      text not null unique check (reference ~ '^HRS-[0-9A-Z]{4}-[0-9A-Z]{4}$'),
  kind           text not null check (kind in ('enquiry', 'brief')),
  name           text not null check (char_length(name) between 2 and 100),
  email          text not null check (char_length(email) <= 200),
  company        text check (char_length(company) <= 150),
  country        text not null check (char_length(country) <= 80),
  project_type   text not null,
  description    text not null check (char_length(description) <= 5000),
  features       text check (char_length(features) <= 2000),
  budget         text not null,
  timeline       text not null,
  reference_urls text[] not null default '{}',
  brief          jsonb,
  attachments    jsonb not null default '[]',
  created_at     timestamptz not null default now()
);
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;

create table if not exists public.enquiry_rate (
  id         bigint generated always as identity primary key,
  key        text not null,
  created_at timestamptz not null default now()
);
create index if not exists enquiry_rate_key_idx on public.enquiry_rate (key, created_at);
alter table public.enquiry_rate enable row level security;
revoke all on public.enquiry_rate from anon, authenticated;

-- Returns true and records the attempt when the caller is under the limit.
create or replace function public.check_enquiry_rate(p_key text, p_limit int, p_window_minutes int)
returns boolean language plpgsql security definer set search_path = '' as $$
declare recent int;
begin
  perform pg_advisory_xact_lock(hashtext(p_key));
  delete from public.enquiry_rate where created_at < now() - interval '1 day';
  select count(*) into recent from public.enquiry_rate
    where key = p_key and created_at > now() - make_interval(mins => p_window_minutes);
  if recent >= p_limit then return false; end if;
  insert into public.enquiry_rate (key) values (p_key);
  return true;
end $$;
revoke all on function public.check_enquiry_rate(text, int, int) from public, anon, authenticated;
grant execute on function public.check_enquiry_rate(text, int, int) to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('enquiry-files', 'enquiry-files', false, 4194304, array['application/pdf', 'image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;
