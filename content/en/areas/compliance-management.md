---
title: Compliance management
short: Compliance management
area: compliance
weight: 20
summary: Every obligation from laws, regulators, guidelines, standards and contracts kept as a record, mapped to what you already do, with gaps, owners and the reports regulators ask for.
audience: Compliance officers and legal teams, in any sector and any country, including organisations subject to several regulators at once.
standards:
- Laws and regulations of any country
- Supervisory guidelines and regulator requests
- ISO 37301
- Contracts and internal rules
stages:
- title: Obligations catalogue
  text: Each obligation is a record, kept clause by clause, whatever its source. Obligations that ask for the same thing are mapped to each other.
  nodes: [requirement, document]
  links: [requirement-requirement, requirement-document]
  ai: Breaks a new text into obligations and proposes mappings to existing ones.
  decides: The compliance owner confirms the interpretation.
  media: [req-detail]
- title: Mapping to what exists
  text: Each obligation links to the controls, documents and processes that meet it. What nothing meets is a gap.
  nodes: [requirement, control, document, asset]
  links: [requirement-control, control-document, control-asset]
  ai: Maps obligations to existing controls and lists the gaps.
  decides: The compliance owner agrees the gap list.
  media: [ctl-detail, brief-gaps]
- title: Closing the gaps
  text: Each gap becomes a task or a planned control with an owner and a date, rolled up into one compliance plan.
  nodes: [control, task, plan, role]
  links: [control-task, task-plan, role-plan]
  ai: Drafts the plan and reminds owners as dates approach.
  decides: Owners commit to dates; management approves the plan.
  media: [plan-detail, task-overdue]
- title: Proof and reporting
  text: Controls carry evidence with expiry dates. Self-assessments and reports for regulators are generated from the same records.
  nodes: [control, evidence, conclusion, requirement]
  links: [control-evidence, conclusion-requirement]
  ai: Assembles the report per requirement with a proposed level of fulfilment and its reasons.
  decides: A named person reviews and approves before submission.
  media: [brief-top]
- title: Regulatory change
  text: A new law, a regulator's letter or an amended guideline arrives as a signal and is traced to the obligations, controls and owners it affects.
  nodes: [signal, requirement, control, task]
  links: [requirement-control, control-task]
  ai: Compares the new text with the existing obligations and proposes changes.
  decides: The compliance owner decides what changes.
  media: [sig-inbox]
registers:
- entity: requirement
  title: Obligations catalogue
  text: Obligations from every source, clause by clause, mapped to each other across laws, standards and contracts.
- entity: control
  title: Measures and controls
  text: What the organisation does to meet each obligation, with an owner and evidence.
- entity: document
  title: Policies and interpretations
  text: How each obligation applies here, written down and approved.
- entity: conclusion
  title: Compliance status
  text: The confirmed level of fulfilment per obligation, comparable from one cycle to the next.
- entity: task
  title: Compliance plan
  text: The actions that close gaps, with owners and dates.
use_cases:
- uc: regulatory-change
  text: A change in a law or guideline is traced to the obligations, controls and owners it affects.
- uc: new-requirements
  text: A new regulation starts from what is already covered, and only the real gaps become work.
- uc: regular-reviews
  text: Policies, obligations and evidence are reviewed on their own cycle.
- uc: gdpr-dpia
  text: Data protection obligations run on the same catalogue as every other source.
- uc: management-review
  text: Management sees compliance status, overdue actions and decisions to take.
questions:
- q: Which obligations does nothing meet?
  a: Obligations with no control, or met only by controls without current evidence, are listed with their owners.
- q: What does this new law change for us?
  a: From the new obligations to the existing ones they map to, the controls that already meet them and the gaps that remain.
- q: Can we produce the regulator's report today?
  a: It is generated from the records, with a proposed status per requirement, for a named person to review and approve.
regs: [financial, gdpr, ai-governance, nis2]
for: [compliance, board]
---

Requirements reach an organisation from many directions at once: national laws, EU regulations, supervisors' guidelines, industry standards, customer contracts and its own internal rules. WINGMAN keeps each obligation once, maps overlapping ones to each other and to the controls that meet them, so a new requirement starts from what is already in place, whichever regulator or country it comes from.
