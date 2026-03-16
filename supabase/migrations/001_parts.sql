-- Parts catalog
create table if not exists parts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text not null,
  type text not null check (type in ('frame','motor','propeller','esc','flight_controller','battery','camera')),
  specs jsonb default '{}',
  weight_g real not null default 0,
  price_usd real not null default 0,
  model_color text default '#888888',
  image_url text default '',
  created_at timestamptz default now()
);

alter table parts enable row level security;
create policy "Anyone can view parts" on parts for select using (true);
