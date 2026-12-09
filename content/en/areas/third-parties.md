---
title: Third parties and outsourcing
short: Third parties
area: thirdparty
weight: 60
summary: Suppliers and outsourcing arrangements with the services they support, assessments before onboarding, contracts and exit plans, and monitoring afterwards.
audience: Procurement, vendor management, outsourcing and compliance functions, in regulated sectors and the public sector.
standards:
- EBA guidelines on outsourcing
- DORA register of information
- NIS2 supply-chain security
- Public procurement rules
stages:
- title: Register
  text: Each supplier is recorded with the services, processes and data that depend on it.
  nodes: [supplier, asset]
  links: [supplier-asset, asset-asset]
  ai: Fills the supplier record from the request, the contract and public sources.
  decides: The requester confirms.
  media: [asset-list]
- title: Criticality and assessment
  text: Criticality follows from what the supplier supports. Critical suppliers are assessed before onboarding against your requirements.
  nodes: [supplier, risk, audit, document]
  links: [risk-supplier, audit-supplier, supplier-document]
  ai: Proposes criticality and reviews the answers against the evidence received.
  decides: The business owner and the second line decide.
- title: Contract and exit
  text: Contracts, data processing terms and exit plans sit with the supplier and are checked against the required terms.
  nodes: [supplier, document, requirement]
  links: [supplier-document, requirement-document]
  ai: Your assistant can read a contract against the required terms and list what seems to be missing, for a person to check.
  decides: Legal and procurement approve.
- title: Monitoring
  text: Supplier notices, incidents and scheduled re-assessments keep the record current.
  nodes: [signal, supplier, plan, incident, asset]
  links: [signal-supplier, incident-supplier, plan-asset]
  ai: Watches for supplier news and re-assessment dates.
  decides: The supplier owner acts.
  media: [sig-inbox]
registers:
- entity: supplier
  title: Supplier and outsourcing register
  text: Each third party with the services it provides, criticality, contract, assessment date and exit plan.
- entity: asset
  title: Services and processes supported
  text: What depends on each supplier, so a supplier failure shows its impact at once.
- entity: document
  title: Contracts and assessments
  text: Contracts, data processing agreements, questionnaires and exit plans.
- entity: risk
  title: Third-party risks
  text: Risks that name the supplier, on the same scale as all other risks.
use_cases:
- uc: supplier-evaluation
  text: From the request to the decision and ongoing monitoring.
- uc: business-impact-analysis
  text: Which processes stop if a supplier fails, and for how long that is tolerable.
- uc: incident-handling
  text: Supplier incidents are traced to the services and risks they affect.
questions:
- q: Which critical processes depend on a single supplier?
  a: From the process to the assets it runs on and the suppliers that provide them.
- q: Which critical suppliers have not been re-assessed?
  a: Suppliers past their assessment date are listed with their owners.
regs: [financial, nis2, gdpr]
for: [compliance, risk]
---

Third-party risk is the same in every sector: you depend on organisations you do not control. WINGMAN records each supplier as part of the same model as your processes, risks and controls, so its criticality follows from what depends on it and a supplier problem shows its impact straight away.
