---
title: Following up audit recommendations
uc: audit-recommendations
group: assurance
weight: 25
summary: Recommendations from internal, external and state auditors become actions with owners and dates, followed until they are closed with evidence.
standards:
- IIA Global Internal Audit Standards
- ISO 19011
- Recommendations of external and state auditors
stages:
- title: Record
  text: Each recommendation is recorded once, under the audit it came from, whoever the auditor was, with the requirement it concerns.
  nodes:
  - audit
  - finding
  - requirement
  links:
  - audit-finding
  - audit-requirement
  media:
  - en-pub-audit
  - en-pub-finding
  ai: Reads an audit report and drafts one record per recommendation.
  decides: The audit coordinator confirms.
- title: Agree the action
  text: Each recommendation gets an action, a named person and a date agreed with management.
  nodes:
  - finding
  - task
  - person
  links:
  - finding-task
  - person-task
  media:
  - en-pub-task-list
  ai: Proposes the action and an owner from who owns the area.
  decides: Management agrees the action and the date.
- title: Track
  text: The actions sit in one plan. Owners get reminders, and overdue actions are listed by name.
  nodes:
  - task
  - plan
  - role
  links:
  - task-plan
  - role-plan
  media:
  - lv-pub-ask-recommendations
  - en-pub-task-overdue
  ai: Reminds owners and lists what is late.
  decides: Owners deliver.
- title: Close with evidence
  text: An action is closed when evidence shows it was done, not when someone says so. The auditor confirms the result.
  nodes:
  - finding
  - evidence
  - conclusion
  - task
  links:
  - evidence-finding
  - finding-conclusion
  - finding-task
  ai: Checks that each closed action has evidence attached.
  decides: The auditor confirms closure.
- title: Report and learn
  text: Open and overdue recommendations are reported to the management body and the audit committee. A recommendation that keeps coming back is a reason to review the risk and the control behind it.
  nodes:
  - plan
  - audit
  - risk
  - control
  links:
  - plan-audit
  - plan-risk
  - control-risk
  media:
  - brief-gaps
  ai: Drafts the status report and points out repeated recommendations.
  decides: The management body decides.
---
