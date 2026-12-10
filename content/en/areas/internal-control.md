---
title: Internal control
short: Internal control
area: control
weight: 30
summary: Controls with owners, frequency and evidence, self-assessments on a calendar, segregation of duties and deficiencies followed until they are closed.
audience: Internal control functions, finance and operations managers, and public bodies that must run an internal control system.
standards:
- COSO Internal Control framework
- National internal control rules for public bodies
- Internal governance guidelines (financial sector)
stages:
- title: Processes and risks
  text: The processes in scope are recorded with their owners, and the risks in each process are linked to them.
  nodes: [asset, risk, role]
  links: [risk-asset, role-asset, role-risk]
  ai: Drafts the process list and typical risks from existing documents.
  decides: Process owners confirm.
  media: [asset-list]
- title: Controls and owners
  text: Each control is a record with what it does, who owns it, how often it runs and which risks and requirements it serves.
  nodes: [control, role, risk, requirement]
  links: [role-control, control-risk, requirement-control]
  ai: Proposes controls for risks that have none and flags controls with no owner.
  decides: Management assigns owners.
  media: [ctl-detail]
- title: Self-assessment and testing
  text: Self-assessments and control tests come round on a calendar. Each produces evidence with the period it covers.
  nodes: [plan, control, evidence, task]
  links: [control-evidence, control-task, task-plan]
  ai: Prepares each assessment with what changed and chases the overdue ones.
  decides: Control owners assess; the second line challenges.
  media: [plan-activities, task-review-card]
- title: Deficiencies and actions
  text: A failed test or a weak control becomes a deficiency with an action, an owner and a date, linked to the risk it leaves open.
  nodes: [finding, task, control, risk]
  links: [finding-task, control-task, control-risk]
  ai: Drafts the action and follows it until it is closed.
  decides: The control owner commits to the fix.
  media: [task-overdue]
- title: Segregation of duties
  text: Duties belong to roles and people hold roles, so you can check whether one person holds two roles that should be separated.
  nodes: [person, role, control]
  links: [person-role, role-control]
  ai: Your assistant can list the people who hold roles you have named as incompatible.
  decides: Management reassigns or accepts the conflict with a reason.
  conflict: true
registers:
- entity: control
  title: Control register
  text: Every control with its description, owner, frequency, the risks it reduces and the requirements it meets.
- entity: evidence
  title: Evidence
  text: Proof that each control ran, with the period it covers and when it expires.
- entity: role
  title: Roles and owners
  text: Control owners, process owners and approvers, independent of who holds the role today.
- entity: finding
  title: Deficiencies
  text: Controls that are missing, badly designed or not performed, each with an action.
- entity: plan
  title: Assessment calendar
  text: Self-assessments, tests and reviews planned for the year.
use_cases:
- uc: control-self-assessment
  text: Owners assess their controls on a cycle, starting from what happened since last time.
- uc: roles-raci
  text: Control ownership is explicit, and segregation of duties can be checked from who holds which role.
- uc: regular-reviews
  text: Self-assessments and reviews come round on a calendar, not from memory.
- uc: auditing
  text: Internal audit tests the same controls and evidence the first and second line keep.
- uc: management-review
  text: Management sees which controls fail, which actions are late and what needs a decision.
questions:
- q: Which controls have no current evidence?
  a: Controls whose evidence has expired or was never attached are listed with their owners.
- q: Who performs and approves the same thing?
  a: People and the roles they hold are records, so overlaps between roles you name as incompatible can be listed and reviewed.
- q: Which deficiencies are still open?
  a: From each deficiency to its action, its owner, its due date and the risk it leaves open.
regs: [public-sector, financial, iso27001-soc2]
for: [internal-control, auditor]
---

Internal control rules and good practice ask the same things everywhere: defined controls, named owners, regular assessment, evidence that controls operate, separated duties and deficiencies that get fixed. WINGMAN keeps each of these as linked records, so the control system can be shown at any time rather than reconstructed before an audit.
