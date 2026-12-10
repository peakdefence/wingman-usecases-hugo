---
title: Governance, policies and decisions
short: Governance and decisions
area: governance
weight: 50
summary: Roles and decision rights, policies with owners and review dates, and management and board decisions that become tasks someone finishes.
audience: Boards, management bodies, heads of public institutions, company secretaries and anyone who has to show how decisions were made and carried out.
standards:
- Corporate governance codes
- Internal governance rules and supervisory guidelines
- ISO 37000
stages:
- title: Roles and decision rights
  text: Responsibilities are roles, independent of who holds them. Each record is owned by a role, so ownership survives a change of staff.
  nodes: [role, person, document]
  links: [person-role, role-document]
  ai: Lists records with no owner and roles with no holder.
  decides: Management assigns.
  media: [set-access]
- title: Policies and procedures
  text: Policies have owners, versions, approval dates and review cycles, and are linked to the obligations they interpret.
  nodes: [document, requirement, role, plan]
  links: [requirement-document, role-document, plan-document]
  ai: Reminds owners before reviews and flags unapproved documents.
  decides: The owner updates; the management body approves.
  media: [doc-list]
- title: Management review
  text: The management review is assembled from the records, with risks, compliance status, audit results and open actions.
  nodes: [plan, document, risk, conclusion]
  links: [plan-document, plan-risk]
  ai: Prepares the pack and drafts the minutes.
  decides: The management body decides.
  media: [task-calendar, brief-top]
- title: Decisions to tasks
  text: Every decision in the minutes becomes a task with an owner and a date, and unfinished ones return at the next meeting.
  nodes: [document, task, person, plan]
  links: [document-task, person-task, task-plan]
  ai: Creates the tasks from the minutes and follows them.
  decides: Owners deliver; the management body checks.
  media: [task-overdue]
registers:
- entity: role
  title: Roles and decision rights
  text: Who is responsible, accountable, consulted and informed, independent of who holds the role.
- entity: document
  title: Policies, procedures and minutes
  text: Versioned, owned and approved, with review dates.
- entity: task
  title: Decisions and actions
  text: What was decided, by whom, when, and whether it was done.
- entity: plan
  title: Governance calendar
  text: Management reviews, policy reviews and board reporting in one yearly plan.
use_cases:
- uc: policy-lifecycle
  text: Policies are owned, reviewed on time, approved and made known to the people who follow them.
- uc: management-review
  text: The pack is assembled from the records, and each decision becomes a tracked task.
- uc: roles-raci
  text: Decision rights and ownership are written down and survive staff changes.
- uc: regular-reviews
  text: Policies are reviewed on their cycle, not when someone remembers.
- uc: change-management
  text: Significant changes are assessed and approved before they happen.
questions:
- q: What did the board decide, and was it done?
  a: From the minutes to each decision, its task, its owner and its status.
- q: Which policies are overdue for review or unapproved?
  a: Documents past their review date or without approval are listed with their owners.
- q: Who owns this now that the person left?
  a: Ownership sits on the role. Assign the role to a successor and every record follows.
regs: [public-sector, nis2, financial]
for: [board, compliance]
---

Good governance is shown by the trail it leaves: who was responsible, what was decided, on what information, and whether it was carried out. WINGMAN keeps roles, policies, management reviews and decisions as linked records, so that trail exists without anyone assembling it before an inspection.
