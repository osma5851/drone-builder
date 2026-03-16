-- Drone builds
create table if not exists drone_builds (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null default 'My Drone',
  parts jsonb default '[]',
  total_weight_g real default 0,
  max_thrust_g real default 0,
  thrust_ratio real default 0,
  is_valid boolean default false,
  simulation_config jsonb default '{}',
  is_public boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table drone_builds enable row level security;
create policy "Users can manage own builds" on drone_builds for all using (auth.uid() = user_id);
create policy "Public builds are visible" on drone_builds for select using (is_public = true);
