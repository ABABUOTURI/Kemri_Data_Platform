-- rls.sql
-- Row Level Security policies for KEMRI Field Research Data Collection Platform
-- Applies department-based access control and role-based permissions

-- Helper: get current user with role and department
create or replace view current_user_with_role as
select
  u.id as user_id,
  u.department_id,
  r.name as role_name
from users u
left join roles r on r.id = u.role_id
where u.id = auth.uid();


-- =====================================================================
-- Enable Row Level Security on key tables
-- =====================================================================
alter table users              enable row level security;
alter table departments        enable row level security;
alter table roles              enable row level security;
alter table permissions        enable row level security;
alter table role_permissions   enable row level security;
alter table survey_templates   enable row level security;
alter table survey_questions   enable row level security;
alter table survey_assignments enable row level security;
alter table survey_responses   enable row level security;
alter table response_answers   enable row level security;
alter table media_files        enable row level security;
alter table devices            enable row level security;
alter table sync_logs          enable row level security;
alter table user_activities    enable row level security;
alter table audit_logs         enable row level security;
alter table analysis_projects  enable row level security;
alter table analysis_steps     enable row level security;
alter table visualizations     enable row level security;
alter table analysis_insights  enable row level security;


-- =====================================================================
-- USERS
-- =====================================================================

-- Admins can manage all users
drop policy if exists users_admin_full on users;
create policy users_admin_full
  on users
  for all
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

-- Non-admins can see only users in their own department
drop policy if exists users_same_department_select on users;
create policy users_same_department_select
  on users
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = users.department_id
    )
  );


-- =====================================================================
-- DEPARTMENTS, ROLES, PERMISSIONS (reference data)
-- Locked down from anonymous access; readable by any authenticated user;
-- only admins can modify.
-- =====================================================================

-- Departments
drop policy if exists departments_admin_manage on departments;
create policy departments_admin_manage
  on departments
  for all
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

drop policy if exists departments_authenticated_read on departments;
create policy departments_authenticated_read
  on departments
  for select
  using (auth.role() = 'authenticated');

-- Roles
drop policy if exists roles_admin_manage on roles;
create policy roles_admin_manage
  on roles
  for all
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

drop policy if exists roles_authenticated_read on roles;
create policy roles_authenticated_read
  on roles
  for select
  using (auth.role() = 'authenticated');

-- Permissions and role_permissions
drop policy if exists permissions_admin_manage on permissions;
create policy permissions_admin_manage
  on permissions
  for all
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

drop policy if exists permissions_authenticated_read on permissions;
create policy permissions_authenticated_read
  on permissions
  for select
  using (auth.role() = 'authenticated');

drop policy if exists role_permissions_admin_manage on role_permissions;
create policy role_permissions_admin_manage
  on role_permissions
  for all
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

drop policy if exists role_permissions_authenticated_read on role_permissions;
create policy role_permissions_authenticated_read
  on role_permissions
  for select
  using (auth.role() = 'authenticated');


-- =====================================================================
-- SURVEY TEMPLATES
-- =====================================================================

-- Admins and supervisors can manage templates within their department
drop policy if exists survey_templates_admin_supervisor_manage on survey_templates;
create policy survey_templates_admin_supervisor_manage
  on survey_templates
  for all
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = survey_templates.department_id
        and cur.role_name in ('admin', 'supervisor')
    )
  )
  with check (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = survey_templates.department_id
        and cur.role_name in ('admin', 'supervisor')
    )
  );

-- Field staff can read templates in their department
drop policy if exists survey_templates_field_staff_read on survey_templates;
create policy survey_templates_field_staff_read
  on survey_templates
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = survey_templates.department_id
        and cur.role_name = 'field_staff'
    )
  );


-- =====================================================================
-- SURVEY QUESTIONS & ASSIGNMENTS
-- =====================================================================

-- Questions belong to templates; access mirrors template access
drop policy if exists survey_questions_template_access on survey_questions;
create policy survey_questions_template_access
  on survey_questions
  for select
  using (
    exists (
      select 1
      from survey_templates t
      join current_user_with_role cur on cur.user_id = auth.uid()
      where t.id = survey_questions.template_id
        and t.department_id = cur.department_id
        and cur.role_name in ('admin', 'supervisor', 'field_staff', 'data_analyst')
    )
  );

drop policy if exists survey_questions_admin_supervisor_manage on survey_questions;
create policy survey_questions_admin_supervisor_manage
  on survey_questions
  for all
  using (
    exists (
      select 1
      from survey_templates t
      join current_user_with_role cur on cur.user_id = auth.uid()
      where t.id = survey_questions.template_id
        and t.department_id = cur.department_id
        and cur.role_name in ('admin', 'supervisor')
    )
  )
  with check (
    exists (
      select 1
      from survey_templates t
      join current_user_with_role cur on cur.user_id = auth.uid()
      where t.id = survey_questions.template_id
        and t.department_id = cur.department_id
        and cur.role_name in ('admin', 'supervisor')
    )
  );

-- Assignments belong to a department and user; field staff see only own,
-- supervisors/admins see within department.
drop policy if exists survey_assignments_field_staff_own on survey_assignments;
create policy survey_assignments_field_staff_own
  on survey_assignments
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'field_staff'
        and survey_assignments.assigned_to = cur.user_id
    )
  );

drop policy if exists survey_assignments_supervisor_department on survey_assignments;
create policy survey_assignments_supervisor_department
  on survey_assignments
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name in ('supervisor', 'admin')
        and cur.department_id = survey_assignments.department_id
    )
  );

-- =====================================================================
-- SURVEY RESPONSES
-- =====================================================================

-- Field staff: can see only their own responses
drop policy if exists survey_responses_field_staff_own on survey_responses;
create policy survey_responses_field_staff_own
  on survey_responses
  for all
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'field_staff'
        and survey_responses.submitted_by = cur.user_id
    )
  )
  with check (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'field_staff'
        and survey_responses.submitted_by = cur.user_id
    )
  );

-- Supervisors: can see responses for their department
drop policy if exists survey_responses_supervisor_department on survey_responses;
create policy survey_responses_supervisor_department
  on survey_responses
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'supervisor'
        and cur.department_id = survey_responses.department_id
    )
  );

-- Analysts: can read responses for their department
drop policy if exists survey_responses_analyst_department on survey_responses;
create policy survey_responses_analyst_department
  on survey_responses
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'data_analyst'
        and cur.department_id = survey_responses.department_id
    )
  );

-- Admins: full access
drop policy if exists survey_responses_admin_full on survey_responses;
create policy survey_responses_admin_full
  on survey_responses
  for all
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );


-- =====================================================================
-- RESPONSE ANSWERS
-- =====================================================================

-- Inherit permissions from survey_responses via join
drop policy if exists response_answers_inherit_responses on response_answers;
create policy response_answers_inherit_responses
  on response_answers
  for select
  using (
    exists (
      select 1
      from survey_responses r
      join current_user_with_role cur on cur.user_id = auth.uid()
      where r.id = response_answers.response_id
        and (
          -- admin
          cur.role_name = 'admin'
          -- supervisor or analyst in same department
          or (cur.department_id = r.department_id and cur.role_name in ('supervisor', 'data_analyst'))
          -- field staff can only see their own responses
          or (cur.role_name = 'field_staff' and r.submitted_by = cur.user_id)
        )
    )
  );


-- =====================================================================
-- MEDIA FILES
-- =====================================================================

-- Media follows the same access rules as responses
drop policy if exists media_files_inherit_responses on media_files;
create policy media_files_inherit_responses
  on media_files
  for select
  using (
    exists (
      select 1
      from survey_responses r
      join current_user_with_role cur on cur.user_id = auth.uid()
      where r.id = media_files.response_id
        and (
          cur.role_name = 'admin'
          or (cur.department_id = r.department_id and cur.role_name in ('supervisor', 'data_analyst'))
          or (cur.role_name = 'field_staff' and r.submitted_by = cur.user_id)
        )
    )
  );


-- =====================================================================
-- DEVICES, SYNC LOGS, USER ACTIVITIES, AUDIT LOGS
-- =====================================================================

-- Devices: user can see their own devices; admin full access
drop policy if exists devices_admin_full on devices;
create policy devices_admin_full
  on devices
  for all
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

drop policy if exists devices_owner_read on devices;
create policy devices_owner_read
  on devices
  for select
  using (
    user_id = auth.uid()
  );

-- Sync logs: readable by device owner and admin
drop policy if exists sync_logs_admin_full on sync_logs;
create policy sync_logs_admin_full
  on sync_logs
  for all
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

drop policy if exists sync_logs_owner_read on sync_logs;
create policy sync_logs_owner_read
  on sync_logs
  for select
  using (
    user_id = auth.uid()
  );

-- User activities: user can see their own; supervisors/admins see department; analysts read for analytics.
drop policy if exists user_activities_admin_full on user_activities;
create policy user_activities_admin_full
  on user_activities
  for all
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  )
  with check (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name = 'admin'
    )
  );

drop policy if exists user_activities_self_read on user_activities;
create policy user_activities_self_read
  on user_activities
  for select
  using (user_id = auth.uid());

drop policy if exists user_activities_department_read on user_activities;
create policy user_activities_department_read
  on user_activities
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = user_activities.department_id
        and cur.role_name in ('supervisor', 'data_analyst')
    )
  );

-- Audit logs: only admin (and optionally data_analyst) can read
drop policy if exists audit_logs_admin_read on audit_logs;
create policy audit_logs_admin_read
  on audit_logs
  for select
  using (
    exists (
      select 1 from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.role_name in ('admin', 'data_analyst')
    )
  );

-- =====================================================================
-- ANALYSIS PROJECTS + RELATED TABLES
-- =====================================================================

-- Analysts and supervisors can read/create projects in their department
drop policy if exists analysis_projects_department_read on analysis_projects;
create policy analysis_projects_department_read
  on analysis_projects
  for select
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = analysis_projects.department_id
        and cur.role_name in ('data_analyst', 'supervisor', 'admin')
    )
);

drop policy if exists analysis_projects_department_manage on analysis_projects;
create policy analysis_projects_department_manage
  on analysis_projects
  for all
  using (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = analysis_projects.department_id
        and cur.role_name in ('data_analyst', 'admin')
    )
  )
  with check (
    exists (
      select 1
      from current_user_with_role cur
      where cur.user_id = auth.uid()
        and cur.department_id = analysis_projects.department_id
        and cur.role_name in ('data_analyst', 'admin')
    )
  );

-- Steps, visualizations, insights inherit from their project
drop policy if exists analysis_steps_inherit_project on analysis_steps;
create policy analysis_steps_inherit_project
  on analysis_steps
  for select
  using (
    exists (
      select 1
      from analysis_projects p
      join current_user_with_role cur on cur.user_id = auth.uid()
      where p.id = analysis_steps.project_id
        and cur.department_id = p.department_id
        and cur.role_name in ('data_analyst', 'supervisor', 'admin')
    )
);

drop policy if exists visualizations_inherit_project on visualizations;
create policy visualizations_inherit_project
  on visualizations
  for select
  using (
    exists (
      select 1
      from analysis_projects p
      join current_user_with_role cur on cur.user_id = auth.uid()
      where p.id = visualizations.project_id
        and cur.department_id = p.department_id
        and cur.role_name in ('data_analyst', 'supervisor', 'admin')
    )
);

drop policy if exists analysis_insights_inherit_project on analysis_insights;
create policy analysis_insights_inherit_project
  on analysis_insights
  for select
  using (
    exists (
      select 1
      from analysis_projects p
      join current_user_with_role cur on cur.user_id = auth.uid()
      where p.id = analysis_insights.project_id
        and cur.department_id = p.department_id
        and cur.role_name in ('data_analyst', 'supervisor', 'admin')
    )
  );

