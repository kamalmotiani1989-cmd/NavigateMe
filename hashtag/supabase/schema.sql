-- Hashtag · Phase 1 database (draft, not yet applied anywhere)
-- Accounts, profiles, follows, photo posts, likes, comments, saves, hashtags,
-- notifications, blocks and reports. Run on a fresh Supabase project; safe to re-run.
-- Sign-in uses Supabase Auth; a profile row is keyed by auth.users.id.

create extension if not exists citext;

create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    citext unique not null check (username ~ '^[a-z0-9._]{3,24}$'),
  name        text not null default '' check (char_length(name) <= 40),
  bio         text not null default '' check (char_length(bio) <= 150),
  avatar_path text,
  is_private  boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists follows (
  follower_id uuid references profiles(id) on delete cascade,
  followee_id uuid references profiles(id) on delete cascade,
  status      text not null default 'accepted' check (status in ('accepted','requested')),
  created_at  timestamptz not null default now(),
  primary key (follower_id, followee_id),
  check (follower_id <> followee_id)
);

create table if not exists posts (
  id         uuid primary key default gen_random_uuid(),
  author_id  uuid not null references profiles(id) on delete cascade,
  caption    text not null default '' check (char_length(caption) <= 2200),
  aspect     real not null default 1 check (aspect between 0.8 and 1.91),
  images     text[] not null check (array_length(images,1) between 1 and 10),  -- storage paths
  created_at timestamptz not null default now()
);
create index if not exists posts_author_time on posts(author_id, created_at desc);

create table if not exists post_tags (
  post_id uuid references posts(id) on delete cascade,
  tag     citext not null,
  primary key (post_id, tag)
);
create index if not exists post_tags_tag on post_tags(tag);

create table if not exists tag_members (       -- "Join community" on a hashtag
  user_id uuid references profiles(id) on delete cascade,
  tag     citext not null,
  primary key (user_id, tag)
);

create table if not exists likes (
  post_id uuid references posts(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table if not exists comments (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references posts(id) on delete cascade,
  author_id  uuid not null references profiles(id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 2200),
  created_at timestamptz not null default now()
);

create table if not exists saves (
  user_id uuid references profiles(id) on delete cascade,
  post_id uuid references posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table if not exists blocks (
  blocker_id uuid references profiles(id) on delete cascade,
  blocked_id uuid references profiles(id) on delete cascade,
  primary key (blocker_id, blocked_id)
);

create table if not exists reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references profiles(id) on delete cascade,
  kind        text not null check (kind in ('post','comment','user')),
  target_id   uuid not null,
  reason      text not null,
  created_at  timestamptz not null default now()
);

create table if not exists notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references profiles(id) on delete cascade,  -- who sees it
  actor_id   uuid not null references profiles(id) on delete cascade,
  type       text not null check (type in ('like','comment','mention','follow','request','accepted')),
  post_id    uuid references posts(id) on delete cascade,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- visibility
-- Can `viewer` see posts by `author`? Not blocked either way, and public or followed.
create or replace function can_see(viewer uuid, author uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select viewer = author or (
    not exists (select 1 from blocks where (blocker_id = viewer and blocked_id = author) or (blocker_id = author and blocked_id = viewer))
    and (not (select is_private from profiles where id = author)
         or exists (select 1 from follows where follower_id = viewer and followee_id = author and status = 'accepted'))
  )
$$;

-- ---------------------------------------------------------------- row level security
alter table profiles enable row level security;
alter table follows enable row level security;
alter table posts enable row level security;
alter table post_tags enable row level security;
alter table tag_members enable row level security;
alter table likes enable row level security;
alter table comments enable row level security;
alter table saves enable row level security;
alter table blocks enable row level security;
alter table reports enable row level security;
alter table notifications enable row level security;

drop policy if exists p_read on profiles;      create policy p_read on profiles for select to authenticated using (true);
drop policy if exists p_write on profiles;     create policy p_write on profiles for update to authenticated using (id = auth.uid());
drop policy if exists p_insert on profiles;    create policy p_insert on profiles for insert to authenticated with check (id = auth.uid());

drop policy if exists f_read on follows;       create policy f_read on follows for select to authenticated using (true);
drop policy if exists f_mine on follows;       create policy f_mine on follows for delete to authenticated using (follower_id = auth.uid() or followee_id = auth.uid());
-- following and accepting go through functions so a private account can't be followed directly

drop policy if exists po_read on posts;        create policy po_read on posts for select to authenticated using (can_see(auth.uid(), author_id));
drop policy if exists po_ins on posts;         create policy po_ins on posts for insert to authenticated with check (author_id = auth.uid());
drop policy if exists po_del on posts;         create policy po_del on posts for delete to authenticated using (author_id = auth.uid());

drop policy if exists pt_read on post_tags;    create policy pt_read on post_tags for select to authenticated using (exists (select 1 from posts p where p.id = post_id and can_see(auth.uid(), p.author_id)));
drop policy if exists pt_ins on post_tags;     create policy pt_ins on post_tags for insert to authenticated with check (exists (select 1 from posts p where p.id = post_id and p.author_id = auth.uid()));

drop policy if exists tm_all on tag_members;   create policy tm_all on tag_members for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists l_read on likes;         create policy l_read on likes for select to authenticated using (exists (select 1 from posts p where p.id = post_id and can_see(auth.uid(), p.author_id)));
drop policy if exists l_ins on likes;          create policy l_ins on likes for insert to authenticated with check (user_id = auth.uid() and exists (select 1 from posts p where p.id = post_id and can_see(auth.uid(), p.author_id)));
drop policy if exists l_del on likes;          create policy l_del on likes for delete to authenticated using (user_id = auth.uid());

drop policy if exists c_read on comments;      create policy c_read on comments for select to authenticated using (exists (select 1 from posts p where p.id = post_id and can_see(auth.uid(), p.author_id)));
drop policy if exists c_ins on comments;       create policy c_ins on comments for insert to authenticated with check (author_id = auth.uid() and exists (select 1 from posts p where p.id = post_id and can_see(auth.uid(), p.author_id)));
drop policy if exists c_del on comments;       create policy c_del on comments for delete to authenticated using (author_id = auth.uid() or exists (select 1 from posts p where p.id = post_id and p.author_id = auth.uid()));

drop policy if exists s_all on saves;          create policy s_all on saves for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists b_all on blocks;         create policy b_all on blocks for all to authenticated using (blocker_id = auth.uid()) with check (blocker_id = auth.uid());
drop policy if exists r_ins on reports;        create policy r_ins on reports for insert to authenticated with check (reporter_id = auth.uid());
drop policy if exists n_read on notifications; create policy n_read on notifications for select to authenticated using (user_id = auth.uid());
drop policy if exists n_upd on notifications;  create policy n_upd on notifications for update to authenticated using (user_id = auth.uid());

-- ---------------------------------------------------------------- follow
create or replace function follow(target uuid) returns text
language plpgsql security definer set search_path = public as $$
declare st text;
begin
  if target = auth.uid() then raise exception 'cannot follow yourself'; end if;
  if exists (select 1 from blocks where (blocker_id = target and blocked_id = auth.uid()) or (blocker_id = auth.uid() and blocked_id = target)) then
    raise exception 'not available';
  end if;
  st := case when (select is_private from profiles where id = target) then 'requested' else 'accepted' end;
  insert into follows(follower_id, followee_id, status) values (auth.uid(), target, st) on conflict do nothing;
  insert into notifications(user_id, actor_id, type) values (target, auth.uid(), case st when 'requested' then 'request' else 'follow' end);
  return st;
end $$;

create or replace function accept_follower(who uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update follows set status = 'accepted' where follower_id = who and followee_id = auth.uid() and status = 'requested';
  if found then insert into notifications(user_id, actor_id, type) values (who, auth.uid(), 'accepted'); end if;
end $$;
