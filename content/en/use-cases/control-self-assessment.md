---
title: Risk and control self-assessment
uc: control-self-assessment
group: risk
weight: 75
summary: Process owners assess their risks and the controls that reduce them on a set cycle, starting from what happened since last time.
standards:
- EBA internal governance guidelines
- COSO
- ISO 31000
stages:
- title: Calendar
  text: 'The assessment is a plan: which processes and risks are assessed, how often, and who is accountable.'
  nodes:
  - plan
  - asset
  - risk
  - role
  links:
  - plan-asset
  - plan-risk
  - role-plan
  media:
  - plan-activities
  ai: Generates the assessment tasks per process or per risk on schedule.
  decides: The risk function sets the cycle.
- title: What changed
  text: 'Each assessment is prepared from what happened since the last one: incidents and losses, signals such as indicators, and changes to controls.'
  nodes:
  - risk
  - incident
  - signal
  - control
  links:
  - incident-risk
  - signal-risk
  - control-risk
  media:
  - fin-risk-loss-event
  - fin-incident-loss
  - fin-signal-kri
  ai: Prepares a brief of the changes for each risk.
  decides: The owner reads it before assessing.
- title: Assess
  text: The owner confirms or changes the rating of each risk and says whether each control still works, with the evidence for it.
  nodes:
  - role
  - risk
  - control
  - evidence
  links:
  - role-risk
  - role-control
  - control-evidence
  media:
  - fin-risk-hierarchy
  - fin-ctl-four-eyes
  - risk-accept-1-suggestion
  - risk-accept-2-accepted
  ai: Proposes rating changes with reasons; the owner accepts or skips each one.
  decides: The risk owner decides.
- title: Challenge and actions
  text: The second line challenges the result. A control that is weak or missing gets an action with an owner and a date.
  nodes:
  - control
  - task
  - risk
  - role
  links:
  - control-task
  - control-risk
  - role-control
  media:
  - task-overdue
  ai: Lists high risks with no working control and drafts the actions.
  decides: The second line challenges; control owners commit.
- title: Report
  text: The results roll up into the risk report for the management body, with what changed since the last cycle.
  nodes:
  - plan
  - risk
  - document
  - role
  links:
  - plan-risk
  - plan-document
  - role-plan
  media:
  - fin-risk-matrix
  - fin-risk-list
  ai: Drafts the report from the completed assessments.
  decides: The management body decides on actions.
---
