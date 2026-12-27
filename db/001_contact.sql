-- Run once as the database owner.
create table contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (length(name) between 1 and 100),
  email text not null check (length(email) between 3 and 254),
  company text check (length(company) <= 120),
  service text not null check (length(service) <= 60),
  message text not null check (length(message) between 1 and 4000),
  ip_hash text not null,
  status text not null default 'new' check (status in ('new', 'replied', 'closed', 'spam'))
);
create index contact_messages_recent on contact_messages (created_at desc);
create index contact_messages_sender on contact_messages (ip_hash, created_at desc);

-- The website may call this function and nothing else, so a leaked website password can't read anyone's messages.
-- Limits: 5 messages an hour per visitor, 200 a day overall. Returns the new id, or null when a limit is reached.
create function submit_contact(p_name text, p_email text, p_company text, p_service text, p_message text, p_ip_hash text)
returns bigint language plpgsql security definer set search_path = pg_catalog, public as $$
declare new_id bigint;
begin
  perform pg_advisory_xact_lock(7024001);
  if (select count(*) from public.contact_messages where ip_hash = p_ip_hash and created_at > now() - interval '1 hour') >= 5
     or (select count(*) from public.contact_messages where created_at > now() - interval '1 day') >= 200 then
    return null;
  end if;
  insert into public.contact_messages (name, email, company, service, message, ip_hash)
  values (p_name, p_email, nullif(p_company, ''), p_service, p_message, p_ip_hash) returning id into new_id;
  return new_id;
end $$;
revoke all on function submit_contact(text, text, text, text, text, text) from public;
