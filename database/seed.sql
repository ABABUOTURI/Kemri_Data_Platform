-- seed.sql
-- Initial seed data for KEMRI Field Research Data Collection Platform

-- Seed departments
insert into departments (name, code, description)
values
  ('Malaria',   'MAL', 'Malaria research department'),
  ('HIV',       'HIV', 'HIV research department'),
  ('Tuberculosis', 'TB',  'Tuberculosis research department'),
  ('Influenza', 'FLU', 'Influenza research department')
on conflict (code) do nothing;


-- Seed roles
insert into roles (name, description)
values
  ('admin',        'System administrator with full access'),
  ('supervisor',   'Department supervisor managing field staff and surveys'),
  ('field_staff',  'Field data collectors using the mobile app'),
  ('data_analyst', 'Data analyst working on analysis projects')
on conflict (name) do nothing;


-- Seed permissions
insert into permissions (name, description)
values
  ('full_access',        'Full administrative access'),
  ('manage_surveys',     'Create and manage survey templates and assignments'),
  ('submit_surveys',     'Submit survey responses from the field'),
  ('analyze_data',       'Access survey data for analysis and create analysis projects')
on conflict (name) do nothing;


-- Map roles to permissions
insert into role_permissions (role_id, permission_id)
select r.id, p.id
from roles r
join permissions p on
  (r.name = 'admin'       and p.name in ('full_access', 'manage_surveys', 'submit_surveys', 'analyze_data')) or
  (r.name = 'supervisor'  and p.name in ('manage_surveys', 'submit_surveys')) or
  (r.name = 'field_staff' and p.name in ('submit_surveys')) or
  (r.name = 'data_analyst' and p.name in ('analyze_data'))
on conflict (role_id, permission_id) do nothing;


-- Create an example admin user
-- This creates a user in auth.users and a matching profile in public.users
do $$
declare
  v_admin_auth_id uuid;
  v_admin_role_id uuid;
  v_department_id uuid;
begin
  -- Pick a default department for the admin (e.g. Malaria)
  select id into v_department_id from departments where code = 'MAL';

  -- Find admin role id
  select id into v_admin_role_id from roles where name = 'admin';

  -- Create auth user if not existing (Supabase auth.users does not guarantee email is a simple unique key)
  select id into v_admin_auth_id
  from auth.users
  where email = 'admin@kemri.go.ke'
  limit 1;

  if v_admin_auth_id is null then
    insert into auth.users (id, email, raw_user_meta_data)
    values (
      gen_random_uuid(),
      'admin@kemri.go.ke',
      jsonb_build_object('full_name', 'KEMRI Admin', 'role', 'admin')
    )
    returning id into v_admin_auth_id;
  end if;

  -- Create or update matching public.users profile
  insert into users (id, department_id, role_id, email, full_name, work_id, is_active)
  values (
    v_admin_auth_id,
    v_department_id,
    v_admin_role_id,
    'admin@kemri.go.ke',
    'KEMRI Admin',
    'KEMRI-ADMIN-001',
    true
  )
  on conflict (id) do update
    set
      department_id = excluded.department_id,
      role_id       = excluded.role_id,
      full_name     = excluded.full_name,
      work_id       = excluded.work_id,
      is_active     = excluded.is_active;
end
$$;

