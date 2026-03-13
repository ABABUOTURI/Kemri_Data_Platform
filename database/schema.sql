-- schema.sql
-- KEMRI Field Research Data Collection Platform
-- Supabase/PostgreSQL schema

-- Enable required extensions
create extension if not exists pgcrypto;
create extension if not exists postgis;

-- =====================================================================
-- Table: departments
-- Represents KEMRI research departments (e.g. Malaria, HIV, TB)
-- =====================================================================
create table if not exists departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  code text not null unique, -- short code, e.g. MAL, HIV, TB, FLU
  description text,
  created_at timestamptz not null default now()
);


-- =====================================================================
-- Table: roles
-- System roles mapped to users (admin, supervisor, field_staff, analyst)
-- =====================================================================
create table if not exists roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);


-- =====================================================================
-- Table: permissions
-- Granular permissions that roles can be granted
-- =====================================================================
create table if not exists permissions (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);


-- =====================================================================
-- Table: role_permissions
-- Many-to-many join between roles and permissions
-- =====================================================================
create table if not exists role_permissions (
  role_id uuid not null references roles(id) on delete cascade,
  permission_id uuid not null references permissions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (role_id, permission_id)
);


-- =====================================================================
-- Table: users
-- Application user profiles mapped to Supabase auth.users
-- NOTE: work_id is unique and can encode department (e.g. MAL-001, HIV-002)
-- =====================================================================
create table if not exists users (
  id uuid primary key references auth.users(id) on delete cascade,
  department_id uuid references departments(id),
  role_id uuid references roles(id),

  email text not null unique,
  full_name text,

  work_id text unique, -- staff work ID, department-specific convention

  is_active boolean not null default true,

  created_at timestamptz not null default now()
);

create index if not exists idx_users_department_id on users(department_id);
create index if not exists idx_users_role_id on users(role_id);
create index if not exists idx_users_work_id on users(work_id);


-- =====================================================================
-- Table: devices
-- Registered devices for offline-first sync
-- NOTE: Defined early because other tables reference devices(id)
-- =====================================================================
create table if not exists devices (
  id uuid primary key default gen_random_uuid(),

  user_id uuid references users(id) on delete set null,

  device_identifier text not null unique, -- e.g. platform-specific ID
  platform text,                          -- android, ios, web
  app_version text,

  last_seen_at timestamptz,

  created_at timestamptz not null default now()
);

create index if not exists idx_devices_user_id on devices(user_id);


-- =====================================================================
-- Table: survey_templates
-- Stores dynamic survey definitions
-- =====================================================================
create table if not exists survey_templates (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references departments(id),

  name text not null,
  description text,

  version integer not null default 1,
  is_published boolean not null default false,

  template_config jsonb not null default '{}'::jsonb, -- arbitrary template-level config

  created_by uuid references users(id),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_survey_templates_department_id on survey_templates(department_id);
create index if not exists idx_survey_templates_is_published on survey_templates(is_published);


-- =====================================================================
-- Table: survey_questions
-- Dynamic questions for each survey template
-- =====================================================================
create table if not exists survey_questions (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references survey_templates(id) on delete cascade,

  question_order integer not null default 0,
  question_text text not null,
  question_type text not null, -- e.g. text, number, select, gps, photo, matrix, etc.
  is_required boolean not null default false,

  -- Flexible configuration for closed/open questions, GPS, media, matrix, conditional logic, etc.
  question_config jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now()
);

create index if not exists idx_survey_questions_template_id on survey_questions(template_id);
create index if not exists idx_survey_questions_order on survey_questions(template_id, question_order);


-- =====================================================================
-- Table: survey_assignments
-- Assigns survey templates to specific field staff (users)
-- =====================================================================
create table if not exists survey_assignments (
  id uuid primary key default gen_random_uuid(),

  template_id uuid not null references survey_templates(id) on delete cascade,
  assigned_to uuid not null references users(id) on delete cascade,
  assigned_by uuid references users(id),

  department_id uuid not null references departments(id),

  due_date timestamptz,
  status text not null default 'assigned', -- assigned, in_progress, completed, cancelled

  assignment_metadata jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now()
);

create index if not exists idx_survey_assignments_assigned_to on survey_assignments(assigned_to);
create index if not exists idx_survey_assignments_template_id on survey_assignments(template_id);
create index if not exists idx_survey_assignments_department_id on survey_assignments(department_id);


-- =====================================================================
-- Table: survey_responses
-- Captures completed or in-progress survey responses
-- =====================================================================
create table if not exists survey_responses (
  id uuid primary key default gen_random_uuid(),

  assignment_id uuid references survey_assignments(id) on delete set null,
  template_id uuid not null references survey_templates(id),
  department_id uuid not null references departments(id),

  submitted_by uuid not null references users(id),
  device_id uuid references devices(id),

  status text not null default 'submitted', -- draft, submitted, synced, archived

  started_at timestamptz,
  submitted_at timestamptz,

  -- GPS location for the overall response
  gps_location geography(point),

  -- Additional metadata, e.g. app version, sync status
  metadata jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now()
);

create index if not exists idx_survey_responses_submitted_by on survey_responses(submitted_by);
create index if not exists idx_survey_responses_template_id on survey_responses(template_id);
create index if not exists idx_survey_responses_department_id on survey_responses(department_id);
create index if not exists idx_survey_responses_submitted_at on survey_responses(submitted_at);
create index if not exists idx_survey_responses_status on survey_responses(status);


-- =====================================================================
-- Table: response_answers
-- Stores per-question answers for a survey response
-- =====================================================================
create table if not exists response_answers (
  id uuid primary key default gen_random_uuid(),

  response_id uuid not null references survey_responses(id) on delete cascade,
  question_id uuid not null references survey_questions(id),

  -- Flexible answer storage
  answer_text text,
  answer_number numeric,
  answer_json jsonb,

  created_at timestamptz not null default now()
);

create index if not exists idx_response_answers_response_id on response_answers(response_id);
create index if not exists idx_response_answers_question_id on response_answers(question_id);


-- =====================================================================
-- Table: media_files
-- Metadata for media stored in Supabase Storage
-- =====================================================================
create table if not exists media_files (
  id uuid primary key default gen_random_uuid(),

  response_id uuid references survey_responses(id) on delete cascade,
  question_id uuid references survey_questions(id),

  bucket text not null,      -- Supabase Storage bucket name
  path text not null,        -- object path/key in the bucket
  content_type text,
  size_bytes bigint,

  uploaded_by uuid references users(id),

  created_at timestamptz not null default now()
);

create index if not exists idx_media_files_response_id on media_files(response_id);
create index if not exists idx_media_files_question_id on media_files(question_id);


-- =====================================================================
-- Table: sync_logs
-- Logs each sync attempt from mobile devices
-- =====================================================================
create table if not exists sync_logs (
  id uuid primary key default gen_random_uuid(),

  device_id uuid references devices(id) on delete set null,
  user_id uuid references users(id) on delete set null,

  sync_started_at timestamptz not null default now(),
  sync_completed_at timestamptz,

  success boolean not null default false,
  error_message text,

  payload_summary jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now()
);

create index if not exists idx_sync_logs_device_id on sync_logs(device_id);
create index if not exists idx_sync_logs_user_id on sync_logs(user_id);
create index if not exists idx_sync_logs_started_at on sync_logs(sync_started_at);


-- =====================================================================
-- Table: user_activities
-- High-level activity trail (user actions in the system)
-- =====================================================================
create table if not exists user_activities (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null references users(id) on delete cascade,
  department_id uuid references departments(id),

  action text not null,        -- e.g. "submit_survey", "login", "export_data"
  entity_type text,            -- e.g. "survey_responses", "survey_templates"
  entity_id uuid,

  metadata jsonb not null default '{}'::jsonb,

  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_user_activities_user_id on user_activities(user_id);
create index if not exists idx_user_activities_department_id on user_activities(department_id);
create index if not exists idx_user_activities_occurred_at on user_activities(occurred_at);


-- =====================================================================
-- Table: audit_logs
-- Fine-grained auditing of data changes
-- =====================================================================
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),

  actor_id uuid references users(id),   -- who performed the action
  department_id uuid references departments(id),

  action text not null,                 -- e.g. "INSERT", "UPDATE", "DELETE"
  table_name text not null,
  record_id uuid,

  changes jsonb not null,               -- old/new values, diff, etc.

  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_actor_id on audit_logs(actor_id);
create index if not exists idx_audit_logs_table_name on audit_logs(table_name);
create index if not exists idx_audit_logs_created_at on audit_logs(created_at);


-- =====================================================================
-- Table: analysis_projects
-- Top-level analysis projects for data analysts
-- =====================================================================
create table if not exists analysis_projects (
  id uuid primary key default gen_random_uuid(),

  department_id uuid not null references departments(id),
  owner_id uuid references users(id),

  name text not null,
  description text,

  created_at timestamptz not null default now()
);

create index if not exists idx_analysis_projects_department_id on analysis_projects(department_id);
create index if not exists idx_analysis_projects_owner_id on analysis_projects(owner_id);


-- =====================================================================
-- Table: analysis_steps
-- Pipeline steps within an analysis project
-- =====================================================================
create table if not exists analysis_steps (
  id uuid primary key default gen_random_uuid(),

  project_id uuid not null references analysis_projects(id) on delete cascade,

  step_order integer not null default 0,
  name text not null,
  step_type text,

  config jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now()
);

create index if not exists idx_analysis_steps_project_id on analysis_steps(project_id);
create index if not exists idx_analysis_steps_order on analysis_steps(project_id, step_order);


-- =====================================================================
-- Table: visualizations
-- Visualization definitions attached to analysis projects
-- =====================================================================
create table if not exists visualizations (
  id uuid primary key default gen_random_uuid(),

  project_id uuid not null references analysis_projects(id) on delete cascade,

  name text not null,
  viz_type text not null, -- e.g. bar_chart, line_chart, map, table, etc.

  config jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now()
);

create index if not exists idx_visualizations_project_id on visualizations(project_id);


-- =====================================================================
-- Table: analysis_insights
-- Narrative or structured insights derived from analyses
-- =====================================================================
create table if not exists analysis_insights (
  id uuid primary key default gen_random_uuid(),

  project_id uuid not null references analysis_projects(id) on delete cascade,
  author_id uuid references users(id),

  title text not null,
  content text not null,

  created_at timestamptz not null default now()
);

create index if not exists idx_analysis_insights_project_id on analysis_insights(project_id);
create index if not exists idx_analysis_insights_author_id on analysis_insights(author_id);


-- =====================================================================
-- Optional helper: function to generate department-based work IDs
-- Pattern: <DEPT_CODE>-<6-digit sequence>, e.g. MAL-000001
-- NOTE: You can call this from Edge Functions / API routes when creating staff
-- =====================================================================
create or replace function generate_work_id(p_department_id uuid)
returns text
language plpgsql
as $$
declare
  v_code text;
  v_seq bigint;
begin
  select code into v_code from departments where id = p_department_id;
  if v_code is null then
    raise exception 'Department not found for id %', p_department_id;
  end if;

  -- per-department sequence via dedicated sequence table
  perform 1 from pg_class where relname = format('work_id_seq_%s', lower(v_code));
  if not found then
    execute format('create sequence if not exists %I', format('work_id_seq_%s', lower(v_code)));
  end if;

  execute format('select nextval(%L)', format('work_id_seq_%s', lower(v_code))) into v_seq;

  return format('%s-%06s', upper(v_code), v_seq);
end;
$$;

