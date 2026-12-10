---
title: Regulatory change
uc: regulatory-change
group: compliance
weight: 95
summary: When a law, a guideline or a regulator's instruction changes, see what it affects, plan the work and show that it was done.
standards:
- Laws and regulations of any country
- Supervisory guidelines
- ISO 37301
stages:
- title: Notice
  text: A new law, an amended guideline or a regulator's letter is recorded as a signal, linked to the compliance risk it concerns.
  nodes:
  - signal
  - risk
  - requirement
  links:
  - signal-risk
  media:
  - fin-signal-guideline
  ai: Summarises the change and proposes which existing obligations it may touch.
  decides: The compliance owner triages.
- title: Compare
  text: The new text is broken into obligations and mapped to the ones already on record, so only what is really new or changed stands out.
  nodes:
  - requirement
  - document
  links:
  - requirement-requirement
  - requirement-document
  media:
  - fin-req-list
  - fin-req-outsourcing
  ai: Proposes the obligations and their mappings, with references to the text.
  decides: The compliance owner confirms the interpretation.
- title: Impact
  text: Each changed obligation shows the controls, processes, internal rules and owners that depend on it.
  nodes:
  - requirement
  - control
  - asset
  - document
  - role
  links:
  - requirement-control
  - control-asset
  - control-document
  - role-control
  media:
  - fin-ask-regulatory-change
  - fin-ctl-outsourcing-register
  ai: Lists what is affected and where nothing meets the new obligation yet.
  decides: Control and process owners confirm.
- title: Plan
  text: Gaps become tasks in a plan with an accountable role, dated against the day the change takes effect.
  nodes:
  - control
  - task
  - plan
  - role
  links:
  - control-task
  - task-plan
  - role-plan
  media:
  - plan-detail
  ai: Drafts the plan and reminds owners as the date approaches.
  decides: The accountable role approves the plan.
- title: Confirm
  text: When the work is done, evidence is attached and the status of each changed obligation is confirmed and kept.
  nodes:
  - control
  - evidence
  - conclusion
  - requirement
  links:
  - control-evidence
  - conclusion-requirement
  ai: Assembles the status per obligation for management or the regulator.
  decides: A named person confirms each status.
---
