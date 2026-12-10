---
title: Enterprise and operational risk management
short: Risk management
area: risk
weight: 10
summary: One risk hierarchy for strategic, operational, financial, compliance, reputational and security risk, with owners, appetite, controls and the events that move it.
audience: Risk managers, chief risk officers and the second line in any organisation, from public bodies to banks.
standards:
- ISO 31000
- COSO ERM
- DORA and EBA internal governance (financial sector)
stages:
- title: Taxonomy and appetite
  text: Enterprise risks sit at the top of one hierarchy. Process and department risks roll up into them, each with an owner and a place against the risk appetite.
  nodes: [risk, role, document]
  links: [risk-risk, role-risk, role-document]
  ai: Proposes the hierarchy from the existing registers and the risk appetite statement.
  decides: The risk function proposes; the management body approves.
  media: [risk-matrix, risk-list]
- title: Risk identification
  text: Owners identify the risks to their objectives in a structured interview. Each risk is linked to the processes, assets and suppliers it concerns.
  nodes: [risk, asset, supplier, role]
  links: [risk-asset, risk-supplier, role-risk]
  ai: Asks the questions, matches answers against existing risks and drafts new ones.
  decides: The risk owner confirms each risk.
  media: [risk-detail]
- title: Assessment and treatment
  text: Each risk gets likelihood, impact and a treatment. Controls that reduce it are linked, and planned controls carry tasks with owners and dates.
  nodes: [risk, control, task, plan]
  links: [control-risk, control-task, task-plan]
  ai: Proposes ratings with reasons and reuses controls that already exist.
  decides: The risk owner rates; the management body accepts residual risk.
  media: [risk-accept-1-suggestion, risk-accept-2-accepted, risk-confirm-3-completed]
- title: Events and indicators
  text: Losses and near misses are recorded as incidents, and key risk indicators and audit results arrive as signals. Both move ratings between reviews.
  nodes: [signal, incident, risk, finding]
  links: [signal-risk, signal-incident, incident-risk]
  ai: Links each event to the risks it touches and proposes a rating change.
  decides: The risk owner accepts or rejects the change.
  media: [sig-inbox, risk-review-card]
- title: Review and reporting
  text: Reviews come round per risk on a calendar, and the board sees the register against appetite with what changed since last time.
  nodes: [plan, risk, role, document]
  links: [plan-risk, role-plan, role-document]
  ai: Prepares each review from what changed and drafts the risk report.
  decides: The management body decides on actions.
  media: [task-review-card, brief-top]
registers:
- entity: risk
  title: Risk register and hierarchy
  text: Strategic, operational, financial, compliance, reputational, data protection and security risks on one scale, rolled up to enterprise level.
- entity: control
  title: Controls
  text: What the organisation does to reduce each risk, with owners, frequency and evidence.
- entity: incident
  title: Incidents, including losses
  text: What actually happened, recorded as an incident with its cause and the risks it realised. A loss amount can be kept in a custom field.
- entity: signal
  title: Indicators and events
  text: Signals such as key risk indicators, complaints, news, supplier notices and audit results, each triaged and linked to risks.
- entity: asset
  title: Processes and assets
  text: The processes, services and assets that risks are assessed against.
use_cases:
- uc: control-self-assessment
  text: Process owners assess their risks and controls on a set cycle, and the second line challenges the result.
- uc: risk-identification
  text: Interview each owner about the risks to their objectives, not only to IT.
- uc: risk-review
  text: Scheduled reviews per risk, prepared from what changed since the last one.
- uc: business-impact-analysis
  text: The impact of losing a process over time, which feeds the ratings of operational risks.
- uc: incident-handling
  text: Incidents, including losses, realise risks and update their ratings.
questions:
- q: Where are we above our risk appetite?
  a: From the risk matrix to the risks above appetite, with their owners, controls and treatment decisions.
- q: Which events this quarter should have changed a rating?
  a: From the signals and incidents to the risks they touch, showing which reviews took them into account.
- q: Which risks have no working control?
  a: Risks with no control, or with controls whose evidence has expired, are listed as gaps.
regs: [public-sector, financial, nis2]
for: [risk, board]
---

Most organisations already manage risk, just not in one place. Operational risks sit with process owners, financial risks with finance, compliance risks with the compliance function and security risks with IT. WINGMAN keeps them as one hierarchy of linked records on one scale, so the board's view adds up from the risks the owners actually manage.
