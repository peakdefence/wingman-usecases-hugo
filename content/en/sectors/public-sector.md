---
title: Public sector – internal control, audit recommendations and accountability
short: Public sector
sector: public-sector
weight: 15
summary: Run a public institution's risk management, internal control system and follow-up of audit recommendations on one record, and show the supervising body and the state auditor what was decided and done.
audience: Ministries, agencies, municipalities and other public bodies, and state-owned companies that follow public-sector governance rules.
standards:
- National internal control rules for public institutions
- Rules on corruption and conflict-of-interest risks
- Recommendations of the national audit institution
- COSO and INTOSAI guidance
- IIA Global Internal Audit Standards
stages:
- title: Mandate and obligations
  text: What the institution must do comes from its founding law, sector laws, government regulations and instructions from the supervising body. Each obligation is a record, mapped to the internal rules that interpret it.
  nodes: [requirement, document, role]
  links: [requirement-requirement, requirement-document, role-document]
  ai: Breaks a law or regulation into obligations and proposes mappings to existing internal rules.
  decides: The legal or compliance lead confirms the interpretation.
  media: [req-detail]
- title: Functions, services and risks
  text: The institution's functions and public services are recorded with their owners. Risks to delivering them, from strategic to operational, are assessed per function and roll up to the institution's level.
  nodes: [asset, risk, role]
  links: [risk-asset, role-asset, role-risk, risk-risk]
  ai: Guides the risk interviews with function owners and drafts the risks.
  decides: Function owners confirm; the head of the institution approves the register.
  media: [risk-matrix, risk-detail]
- title: Internal control system
  text: Each control has an owner, a frequency and the risks and obligations it serves, so the internal control system can be shown as it is today.
  nodes: [control, risk, requirement, role]
  links: [control-risk, requirement-control, role-control]
  ai: Maps obligations and risks to existing controls and lists those with none.
  decides: Management assigns owners.
  media: [ctl-detail, brief-gaps]
- title: Corruption and conflict-of-interest risks
  text: Functions exposed to corruption or conflicts of interest are assessed like any other risk, and the measures against them are controls with owners, written procedures and evidence.
  nodes: [risk, asset, control, document]
  links: [risk-asset, control-risk, control-document]
  ai: Proposes typical risks for exposed functions, such as procurement, permits and payments, for the owners to assess.
  decides: Function owners rate the risks; the head of the institution approves the measures.
- title: Audit recommendations
  text: Recommendations from internal audit and from the national audit institution become actions with owners and dates, followed until they are closed with evidence.
  nodes: [audit, finding, task, evidence, plan]
  links: [audit-finding, finding-task, evidence-finding, task-plan]
  ai: Reminds owners and lists overdue recommendations.
  decides: The auditor confirms closure.
  media: [task-overdue]
- title: Reporting and oversight
  text: The head of the institution reviews risks, controls, open recommendations and overdue actions on a calendar, and reports to the supervising body are prepared from the same records.
  nodes: [plan, document, role, risk]
  links: [role-plan, plan-document, plan-risk]
  ai: Prepares the review pack and drafts the report from current records.
  decides: The head of the institution decides and signs.
  media: [brief-top, task-calendar]
registers:
- entity: requirement
  title: Mandate and obligations
  text: Obligations from the founding law, sector laws, government regulations and instructions, mapped to internal rules and controls.
- entity: asset
  title: Functions and public services
  text: What the institution delivers, with owners and what each function depends on.
- entity: risk
  title: Risk register
  text: Strategic, operational, financial, compliance, corruption and security risks on one scale.
- entity: control
  title: Internal control system
  text: Controls with owners, frequency, the risks they reduce and the obligations they meet.
- entity: finding
  title: Audit recommendations
  text: Recommendations from internal audit and the national audit institution, each with its action and status.
- entity: document
  title: Internal rules and decisions
  text: Regulations, orders, procedures and minutes, with owners, approval and review dates.
- entity: role
  title: Responsibilities
  text: Who answers for each function, risk and control, independent of who holds the post.
use_cases:
- uc: regulatory-change
  text: A new or amended law or government regulation shows which internal rules and controls it affects.
- uc: audit-recommendations
  text: Recommendations from internal audit and the national audit institution are followed until they are closed with evidence.
- uc: risk-identification
  text: Risk interviews with the owners of each function, covering more than IT.
- uc: roles-raci
  text: Responsibilities sit on posts and roles, so they survive a change of staff or a reorganisation.
- uc: regular-reviews
  text: Risks, internal rules and controls are reviewed on a calendar the head of the institution approves.
- uc: auditing
  text: Internal audit works on the same records, and its recommendations become tracked actions.
- uc: new-requirements
  text: A new law or government regulation is mapped to what the institution already does.
- uc: management-review
  text: The head of the institution sees risks, open recommendations and overdue actions in one review.
- uc: supplier-evaluation
  text: Outsourced services and suppliers are assessed and monitored like any other dependency.
questions:
- q: Which audit recommendations are still open, and who owns them?
  a: From each recommendation to its action, its owner, its due date and the evidence that it was done.
- q: Can we show how our internal control system works today?
  a: From each function to its risks, the controls that reduce them, their owners and their evidence.
- q: Which functions are exposed to corruption risk, and what do we do about it?
  a: From the functions marked as exposed to their risks and the controls and procedures in place.
- q: What does this new regulation require of us that we do not do yet?
  a: From the new obligations to the controls that already meet them and the gaps that remain.
---

Public institutions answer to more than one overseer: the supervising ministry or council, the government's own internal control rules, internal audit, and the national audit institution (in Latvia, the State Audit Office, Valsts kontrole). Each asks for the same things in its own form: known risks, working controls, named responsible people and proof that recommendations were carried out.

The rules differ by country, but the structure is the same everywhere. WINGMAN keeps obligations, functions, risks, controls, recommendations and decisions as one linked record, with your country's rules loaded as the obligations. Public bodies that are also subject to cybersecurity law, such as NIS2, keep that on the same record as one more set of obligations.
