-- Run once as the database owner. Replace the password, then use this role in DATABASE_URL.
create role sochix_web login password 'CHOOSE-A-LONG-RANDOM-PASSWORD';
grant usage on schema public to sochix_web;
grant execute on function submit_contact(text, text, text, text, text, text) to sochix_web;
