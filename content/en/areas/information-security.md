---
title: Information and cybersecurity
short: Information security
area: security
weight: 80
summary: An information security management system on the same record as everything else, with assets, threats, vulnerabilities, incidents and the controls of ISO 27001, NIS2 and similar frameworks.
audience: CISOs, security leads and information security managers, and organisations certifying to ISO 27001 or subject to NIS2.
standards:
- ISO/IEC 27001
- NIS2 and national cybersecurity laws
- SOC 2
- Cyber Resilience Act
stages:
- title: Scope and assets
  text: Services, systems and data in scope are assets, with dependencies and owners.
  nodes: [asset, supplier, role]
  links: [asset-asset, supplier-asset, role-asset]
  ai: Drafts the asset map from existing records.
  decides: Owners confirm.
  media: [asset-list, graph-global]
- title: Threats and vulnerabilities
  text: Threats and vulnerabilities make risk scenarios concrete, and scanner results and advisories land on the assets that carry them.
  nodes: [threat, vulnerability, asset, risk]
  links: [threat-vulnerability, vulnerability-asset, vulnerability-risk, threat-risk]
  ai: Matches advisories to assets and proposes rating changes.
  decides: Risk owners decide.
  media: [vuln-detail, vuln-list]
- title: Controls and evidence
  text: Security controls meet the requirements of several frameworks at once and carry evidence.
  nodes: [requirement, control, evidence]
  links: [requirement-control, control-evidence]
  ai: Maps frameworks to existing controls and flags expired evidence.
  decides: Control owners provide evidence.
  media: [ctl-detail]
- title: Incidents
  text: Security incidents carry their reporting deadlines, notices and follow-up, and update the risks they realised.
  nodes: [signal, incident, risk, document]
  links: [signal-incident, incident-risk, incident-document]
  ai: Classifies incidents and drafts the reports.
  decides: The incident manager decides what is reported.
  media: [ask-skill-incident-triage-1-steps]
registers:
- entity: asset
  title: Asset inventory
  text: Services, systems and data with owners and classification.
- entity: vulnerability
  title: Vulnerabilities
  text: From scans, tests and advisories, located on assets, with remediation tasks.
- entity: threat
  title: Threats
  text: Actors and events relevant to your sector, linked to the risks they drive.
- entity: incident
  title: Security incidents
  text: With deadlines, reports and lessons learned.
use_cases:
- uc: security-operations
  text: Day-to-day security work runs through plans and tasks.
- uc: vulnerability-impact
  text: Advisories and scan results land on the assets and risks they affect.
- uc: incident-handling
  text: From the first signal to the report and the risk review.
- uc: change-management
  text: Changes are assessed for security impact before they go live.
questions:
- q: Does this new vulnerability concern us?
  a: From the advisory to the assets that carry it and the risks it raises.
- q: Can we prove this ISO 27001 control today?
  a: From the clause to its controls and their current evidence.
regs: [iso27001-soc2, nis2, cra]
for: [ciso, start, solo]
---

Information security is one of the areas WINGMAN covers, and it runs on the same record as the rest: assets, risks, controls and evidence are shared with risk management, compliance and audit. The security-specific parts, threats and vulnerabilities, extend that record rather than sitting in a separate tool.
