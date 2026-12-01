-- L'Académie QGI : schéma Supabase (Postgres)
-- NON TESTÉ. À exécuter dans l'éditeur SQL d'un projet Supabase vide.
-- Règles clés : un agent ne voit que ses données, ne lit jamais les bonnes réponses,
-- et ne peut pas écrire ses tentatives ni ses validations (tout passe par des fonctions serveur).

create extension if not exists pgcrypto;

-- ───────── Comptes ─────────
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'agent' check (role in ('agent','admin')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin' and active)
$$;

create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email) values (new.id, new.email);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- ───────── Contenu ─────────
create table steps (
  id int primary key,
  title text not null,
  description text,
  unlocks text,
  position int not null,
  version int not null default 1,
  pass_threshold int not null default 80 check (pass_threshold between 0 and 100),
  attempts_per_day int not null default 3,
  draw_count int not null default 5
);

create table step_requires (
  step_id int not null references steps(id) on delete cascade,
  requires_step_id int not null references steps(id) on delete cascade,
  primary key (step_id, requires_step_id)
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  step_id int not null references steps(id) on delete cascade,
  title text not null,
  kind text not null check (kind in ('video','document','lien','replay')),
  url text,
  position int not null default 0,
  version int not null default 1
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  step_id int not null references steps(id) on delete cascade,
  body text not null,
  active boolean not null default true,
  version int not null default 1
);

create table question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references questions(id) on delete cascade,
  label text not null,
  position int not null default 0
);

-- Bonnes réponses : jamais lisibles par un agent
create table answer_keys (
  question_id uuid not null references questions(id) on delete cascade,
  option_id uuid not null references question_options(id) on delete cascade,
  primary key (question_id, option_id)
);

-- ───────── Outils et autorisations ─────────
create table tools (
  id text primary key,
  name text not null,
  url text,
  required_step int references steps(id),
  needs_manual_approval boolean not null default false,
  optional boolean not null default false
);

create table capabilities (
  id text primary key,
  label text not null,
  required_step int not null references steps(id)
);

-- ───────── Données des agents (écrites par les fonctions serveur) ─────────
create table lesson_progress (
  user_id uuid not null references profiles(id) on delete cascade,
  lesson_id uuid not null references lessons(id) on delete cascade,
  lesson_version int not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  step_id int not null references steps(id),
  step_version int not null,
  question_ids uuid[] not null,
  score int,
  passed boolean,
  started_at timestamptz not null default now(),
  submitted_at timestamptz
);

create table attempt_answers (
  attempt_id uuid not null references quiz_attempts(id) on delete cascade,
  question_id uuid not null references questions(id),
  option_id uuid not null references question_options(id),
  primary key (attempt_id, question_id, option_id)
);

-- Une ligne = étape validée (absence de ligne = pas validée)
create table step_progress (
  user_id uuid not null references profiles(id) on delete cascade,
  step_id int not null references steps(id),
  step_version int not null,
  attempt_id uuid references quiz_attempts(id),
  validated_at timestamptz not null default now(),
  primary key (user_id, step_id)
);

-- Déblocages manuels par Quentin ou Lydie (ex. Modelo contrats)
create table approval_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  tool_id text not null references tools(id),
  status text not null default 'pending' check (status in ('pending','approved','refused')),
  created_at timestamptz not null default now(),
  decided_by uuid references profiles(id),
  decided_at timestamptz,
  unique (user_id, tool_id)
);

-- Journal daté, preuve de formation (jamais modifié ni supprimé)
create table journal (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  event text not null,
  step_id int references steps(id),
  step_version int,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- ───────── Sécurité (RLS) ─────────
alter table profiles enable row level security;
alter table steps enable row level security;
alter table step_requires enable row level security;
alter table lessons enable row level security;
alter table questions enable row level security;
alter table question_options enable row level security;
alter table answer_keys enable row level security;
alter table tools enable row level security;
alter table capabilities enable row level security;
alter table lesson_progress enable row level security;
alter table quiz_attempts enable row level security;
alter table attempt_answers enable row level security;
alter table step_progress enable row level security;
alter table approval_requests enable row level security;
alter table journal enable row level security;

-- Contenu public pour les connectés, écriture admin
do $$ declare t text; begin
  foreach t in array array['steps','step_requires','lessons','tools','capabilities'] loop
    execute format('create policy read_all on %I for select to authenticated using (true)', t);
    execute format('create policy admin_write on %I for all to authenticated using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;

-- Questions : un agent ne lit que celles de ses propres tentatives (pas toute la banque)
create policy agent_read on questions for select to authenticated using (
  exists (select 1 from quiz_attempts a where a.user_id = auth.uid() and questions.id = any(a.question_ids)));
create policy admin_all on questions for all to authenticated using (is_admin()) with check (is_admin());

create policy agent_read on question_options for select to authenticated using (
  exists (select 1 from quiz_attempts a where a.user_id = auth.uid() and question_options.question_id = any(a.question_ids)));
create policy admin_all on question_options for all to authenticated using (is_admin()) with check (is_admin());

create policy admin_only on answer_keys for all to authenticated using (is_admin()) with check (is_admin());

-- Données personnelles : lecture par le propriétaire ou un admin, aucune écriture directe agent
create policy own_or_admin on profiles for select to authenticated using (id = auth.uid() or is_admin());
create policy admin_write on profiles for all to authenticated using (is_admin()) with check (is_admin());

create policy own_or_admin on lesson_progress for select to authenticated using (user_id = auth.uid() or is_admin());
create policy own_insert on lesson_progress for insert to authenticated with check (user_id = auth.uid());

create policy own_or_admin on quiz_attempts for select to authenticated using (user_id = auth.uid() or is_admin());
create policy own_or_admin on attempt_answers for select to authenticated using (
  exists (select 1 from quiz_attempts a where a.id = attempt_id and (a.user_id = auth.uid() or is_admin())));
create policy own_or_admin on step_progress for select to authenticated using (user_id = auth.uid() or is_admin());
create policy own_or_admin on journal for select to authenticated using (user_id = auth.uid() or is_admin());

create policy own_or_admin on approval_requests for select to authenticated using (user_id = auth.uid() or is_admin());
create policy admin_decide on approval_requests for update to authenticated using (is_admin()) with check (is_admin());

-- ───────── Données de départ ─────────
insert into steps (id, title, unlocks, position) values
 (1,'Onboarding','Tableau de bord',1),
 (2,'Juridique niveau 1','Apimo (CRM)',2),
 (3,'Deviens la REF, partie 1','La Loupe, Canva Pro',3),
 (4,'Estimation','Première estimation sur La Loupe',4),
 (5,'Juridique niveau 2 (mandat de vente)','Modelo, partie contrats',5),
 (6,'Juridique niveau 3 (compromis)','Prérédaction des compromis',6),
 (7,'Deviens la REF, partie 2','Reste de la formation',7),
 (8,'Gestion locative','Vente du produit de gestion locative',8),
 (9,'Location','Prise de biens en location',9);

-- Enchaînement : 8 et 9 s'ouvrent après la 7 (palier à confirmer)
insert into step_requires values (2,1),(3,2),(4,3),(5,4),(6,5),(7,6),(8,7),(9,7);

insert into tools (id, name, required_step, needs_manual_approval, optional) values
 ('apimo','Apimo (CRM)',2,false,false),
 ('loupe','La Loupe',3,false,false),
 ('canva','Canva Pro',3,false,false),
 ('modelo','Modelo (contrats)',5,true,false),
 ('gmail','Gmail',null,false,false),
 ('systemeio','Systeme.io',null,false,true);

insert into capabilities values
 ('estimation','Première estimation sur La Loupe',4),
 ('compromis','Prérédiger des compromis de vente',6),
 ('gestion','Vendre le produit de gestion locative',8),
 ('location','Prendre des biens en location',9);

-- Après la première connexion de Quentin et de Lydie :
-- update profiles set role = 'admin' where email in ('<email Quentin>', '<email Lydie>');
