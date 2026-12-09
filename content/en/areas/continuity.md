---
title: Business continuity and operational resilience
short: Continuity and resilience
area: continuity
weight: 70
summary: Critical processes and functions with their tolerable downtime, the dependencies behind them, recovery arrangements and the tests that show they work.
audience: Continuity managers, operations and risk functions, and organisations that must show operational resilience to a supervisor.
standards:
- ISO 22301
- DORA operational resilience
- NIS2 business continuity
stages:
- title: Critical processes
  text: Processes and functions are recorded with what they depend on, including people, systems, sites and suppliers.
  nodes: [asset, supplier, role]
  links: [asset-asset, supplier-asset, role-asset]
  ai: Drafts the dependency map from existing records.
  decides: Process owners confirm.
  media: [asset-detail]
- title: Impact over time
  text: For each process, the impact of an outage over time sets its recovery objectives.
  nodes: [asset, document, risk]
  links: [document-asset, risk-asset]
  ai: Guides the business impact analysis and proposes recovery objectives.
  decides: The process owner sets them; management approves.
- title: Recovery arrangements and tests
  text: Recovery controls and plans are linked to the processes they protect, and tests produce evidence.
  nodes: [control, asset, evidence, plan]
  links: [control-asset, control-evidence, plan-asset]
  ai: Schedules tests and flags plans that were never tested.
  decides: Owners run the tests.
- title: Disruption
  text: When a disruption happens, the incident shows which processes are hit, which deadlines apply and what follows.
  nodes: [incident, asset, risk, task]
  links: [incident-asset, incident-risk, incident-task]
  ai: Shows the affected processes and drafts follow-up tasks.
  decides: The incident lead decides.
  media: [inc-detail]
registers:
- entity: asset
  title: Critical processes and dependencies
  text: What the organisation runs on, and what each part depends on.
- entity: document
  title: Business impact analyses and plans
  text: Recovery objectives, continuity plans and test reports.
- entity: control
  title: Recovery arrangements
  text: Backups, alternate sites, manual workarounds and their owners.
- entity: evidence
  title: Test results
  text: Proof that recovery works, with dates.
use_cases:
- uc: business-impact-analysis
  text: Impact over time and recovery objectives per process.
- uc: incident-handling
  text: A disruption shows what it hits and what has to happen next.
- uc: supplier-evaluation
  text: Critical suppliers have exit plans and alternatives.
questions:
- q: What stops if this system or supplier fails?
  a: From the system or supplier to every process that depends on it, with recovery objectives.
- q: Which recovery plans were never tested?
  a: Plans and controls without test evidence are listed as gaps.
regs: [financial, nis2]
for: [risk, board]
---

Continuity is about what the organisation cannot stop doing, and what that depends on. WINGMAN keeps processes, dependencies, recovery objectives and tests as linked records, so the impact of losing a system, a site or a supplier is visible before it happens.
