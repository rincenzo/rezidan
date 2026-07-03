-- Jalankan script ini di Supabase Dashboard > SQL Editor

create extension if not exists "uuid-ossp";

create table if not exists facilities (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  location text not null,
  capacity int not null,
  description text,
  image_url text,
  created_at timestamptz default now()
);

create table if not exists reservations (
  id uuid primary key default uuid_generate_v4(),
  facility_id uuid references facilities(id) on delete cascade,
  user_name text not null,
  purpose text not null,
  reservation_date date not null,
  start_time time not null,
  end_time time not null,
  status text not null default 'pending', -- pending | approved | rejected
  created_at timestamptz default now()
);

-- Untuk keperluan tugas kuliah, RLS dimatikan supaya anon key bisa CRUD langsung.
-- Untuk production sungguhan, RLS harus diaktifkan dengan policy yang lebih ketat.
alter table facilities enable row level security;
alter table reservations enable row level security;

create policy "Allow all - facilities" on facilities
  for all using (true) with check (true);

create policy "Allow all - reservations" on reservations
  for all using (true) with check (true);

-- Data contoh (opsional)
insert into facilities (name, location, capacity, description) values
  ('Ruang Rapat A', 'Gedung Utama Lt. 2', 20, 'Ruang rapat dengan proyektor dan AC'),
  ('Lapangan Futsal', 'Area Olahraga Kampus', 14, 'Lapangan futsal outdoor'),
  ('Aula Serbaguna', 'Gedung Utama Lt. 1', 100, 'Aula untuk acara besar / seminar');
