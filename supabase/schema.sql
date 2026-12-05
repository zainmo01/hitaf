-- جداول منصة هتاف | Hitaf
create extension if not exists "uuid-ossp";

create table if not exists public.matches (
  id text primary key,
  league text not null,
  stadium text,
  status text default 'UPCOMING',
  minute int default 0,
  kickoff text,
  home_name text not null,
  home_short text not null,
  home_score int default 0,
  home_kit jsonb not null,
  away_name text not null,
  away_short text not null,
  away_score int default 0,
  away_kit jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists public.rooms (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  title text not null,
  created_at timestamptz default now()
);

create table if not exists public.predictions (
  id uuid primary key default uuid_generate_v4(),
  room_code text references public.rooms(code) on delete cascade,
  match_id text references public.matches(id) on delete cascade,
  player_name text not null,
  home_pred int not null,
  away_pred int not null,
  points_awarded int default 0,
  created_at timestamptz default now(),
  unique(room_code, match_id, player_name)
);

-- تفعيل البث اللحظي
alter publication supabase_realtime add table public.matches;
alter publication supabase_realtime add table public.predictions;
