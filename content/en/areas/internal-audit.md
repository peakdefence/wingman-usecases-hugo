---
title: Internal audit
short: Internal audit
area: audit
weight: 40
summary: A risk-based audit plan, engagements from scope to conclusions, findings tied to their evidence and recommendations followed up until they are closed, including those from external and state auditors.
audience: Internal audit functions in companies and public bodies, and the audit committees they report to.
standards:
- IIA Global Internal Audit Standards
- ISO 19011
- Recommendations of external and state auditors
stages:
- title: Risk-based audit plan
  text: The audit plan follows the risk register. High risks and areas not audited recently come first.
  nodes: [plan, audit, risk]
  links: [plan-audit, plan-risk]
  ai: Your assistant can draft the annual plan from the risks, past audits and open findings on record.
  decides: The head of internal audit proposes; the audit committee approves.
  media: [plans-list]
- title: Scope and claimed controls
  text: Each engagement is scoped to requirements, processes or units. Documents are read for the controls the organisation claims.
  nodes: [audit, requirement, document, control]
  links: [audit-requirement, audit-document, audit-control]
  ai: Maps the documents to the requirements with paragraph references.
  decides: The auditor confirms the scope.
  media: [doc-list]
- title: Evidence and findings
  text: Evidence is examined, and each finding cites the evidence it rests on.
  nodes: [audit, evidence, finding]
  links: [audit-evidence, evidence-finding, audit-finding]
  ai: Drafts findings from the evidence and proposes a severity.
  decides: The auditor confirms or changes each finding.
  media: [ctl-detail]
- title: Conclusions and recommendations
  text: Confirmed findings become conclusions per requirement, and each recommendation becomes a tracked action.
  nodes: [finding, conclusion, requirement, task]
  links: [finding-conclusion, conclusion-requirement, finding-task]
  ai: Drafts the report and the actions with proposed owners.
  decides: Management agrees the actions and dates.
- title: Follow-up
  text: Recommendations from internal, external and state auditors are followed until they are closed, with evidence that the fix was made.
  nodes: [task, plan, evidence, finding]
  links: [task-plan, evidence-finding, finding-task]
  ai: Reminds owners and reports overdue recommendations to the audit committee.
  decides: The auditor confirms closure.
  media: [task-overdue]
registers:
- entity: audit
  title: Audit universe and plan
  text: Engagements with their scope, linked to the risks and requirements they cover.
- entity: finding
  title: Findings
  text: Observations and nonconformities, each citing the evidence it rests on.
- entity: conclusion
  title: Conclusions
  text: The confirmed result per requirement and scope, comparable year on year.
- entity: task
  title: Recommendations and actions
  text: Every recommendation, from internal or external auditors, with an owner, a date and its status.
- entity: evidence
  title: Evidence
  text: What was examined, when and by whom.
use_cases:
- uc: audit-recommendations
  text: Every recommendation, from any auditor, is followed until it is closed with evidence.
- uc: auditing
  text: One engagement from scope to conclusions, with every statement traced to its evidence.
- uc: audit-scopes
  text: One engagement covering several units or products, each with its own conclusions.
- uc: regular-reviews
  text: Follow-up of recommendations runs on a calendar.
- uc: management-review
  text: The audit committee sees open recommendations and overdue actions.
questions:
- q: Is last year's recommendation closed?
  a: From the recommendation to its action, its evidence and the confirmed conclusion.
- q: What does this statement in the report rest on?
  a: From the finding to the evidence it cites and the requirement it concerns.
- q: Which areas have we not audited for a long time?
  a: From the risk register to the audits that covered each risk, and when.
regs: [public-sector, iso27001-soc2, financial]
for: [auditor, internal-control]
---

Internal audit needs to trace every statement to its evidence and every recommendation to its closure. WINGMAN keeps the audit plan, engagements, findings, conclusions and actions as linked records next to the risks and controls they concern, so audit works from the same record as the first and second line instead of a separate copy. It does not replace the auditor's judgement: the auditor confirms every finding and conclusion.
