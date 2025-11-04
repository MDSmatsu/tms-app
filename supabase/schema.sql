-- Supabase schema
create extension if not exists "uuid-ossp";

create table if not exists workers (
  id uuid default uuid_generate_v4() primary key,
  worker_code text,
  name text not null,
  dept text,
  created_at timestamp with time zone default now()
);

create table if not exists skills (
  id uuid default uuid_generate_v4() primary key,
  skill_code text,
  skill_name text not null,
  category text,
  created_at timestamp with time zone default now()
);

create table if not exists skill_criteria (
  id bigserial primary key,
  skill_id uuid not null references skills(id) on delete cascade,
  required_quantity integer,
  max_defect_a integer,
  max_defect_b integer,
  max_defect_c integer,
  max_defect_other integer,
  need_w_check boolean default false,
  notes text,
  effective_from date default current_date
);

create table if not exists trainings (
  id uuid default uuid_generate_v4() primary key,
  worker_id uuid references workers(id),
  skill_id uuid references skills(id),
  issued_by text,
  issued_at timestamp with time zone default now(),
  status text default 'issued',
  criteria_required_quantity integer,
  criteria_max_defect_a integer,
  criteria_max_defect_b integer,
  criteria_max_defect_c integer,
  criteria_max_defect_other integer,
  criteria_notes text,
  qr_token text
);

create table if not exists training_details (
  id bigserial primary key,
  training_id uuid not null references trainings(id) on delete cascade,
  row_no integer not null,
  work_date date,
  lot_no text,
  required_quantity integer,
  actual_quantity integer,
  defect_a integer,
  defect_b integer,
  defect_c integer,
  defect_other integer,
  w_check_required boolean,
  w_check_result text,
  w_checked_by text,
  auto_judgement text,
  comment text,
  created_at timestamp with time zone default now()
);

create table if not exists worker_skills (
  id bigserial primary key,
  worker_id uuid not null references workers(id),
  skill_id uuid not null references skills(id),
  level text,
  approved_by text,
  approved_at timestamp with time zone default now(),
  from_training_id uuid references trainings(id),
  expire_at date
);
