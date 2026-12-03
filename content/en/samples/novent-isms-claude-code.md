---
title: An ISO 27001 implementation run from Claude Code, stage by stage
weight: 6
summary: Novent, an invented maker of AI-driven ventilation controllers, runs the implementation skill in Claude Code against WINGMAN. The commands, the questions, the answers and the records each of the eight stages left behind. The same run works for any framework loaded as requirements.
for: [start, consultant]
use_cases: [new-requirements, risk-identification]
---

**Novent** is an invented company: 38 people who build ventilation and air quality controllers that an AI model steers from occupancy predictions. Controllers in customers' buildings talk to Novent Cloud; firmware updates go out over the air. A property group wants ISO 27001 certification in its next contract.

This page follows one real run of the implementation skill for Novent in a WINGMAN project, from an empty project with ISO/IEC 27001:2022 imported to a roadmap with owners and dates. The answers were given in Novent's name; the records, counts and identifiers are the ones the run produced.

## The eight stages at a glance

{{< stages label="The eight stages of the skill" >}}
0 | Connect | Plan and one task per stage | stage-0-connect
1 | Context | 12-section context, 12 assets with owners | stage-1-organisational-context
2 | Requirements | 138 requirements confirmed in scope | stage-2-requirements
3 | Existing documents | 3 informal documents decided, 24 placeholders sorted | stage-3-existing-documents
4 | Documents | 9 documents agreed, 6 written as drafts | stage-4-documents
5 | Risk workshop | 10 risks, 6 above appetite, each with a decision | stage-5-risk-workshop
6 | Controls | 29 controls, coverage report, Statement of Applicability | stage-6-controls
7 | Roadmap | 15 dated tasks, 8 recurring plans | stage-7-roadmap-and-operations
{{< /stages >}}

Each stage builds on the records of the one before it, and each ends with a check before it is closed.

## What you need

- A WINGMAN project with the framework imported as requirements. Here: ISO/IEC 27001:2022, 138 requirement records (clauses 4 to 10 and the 93 Annex A controls, with their headings).
- Claude Code, with the `wingman-isms-implementation` skill and the WINGMAN connector.

Download the skill from [Useful free resources]({{< relref "/free-resources" >}}), unzip it into your skills folder, add the connector and sign in:

```bash
unzip wingman-isms-implementation.zip -d ~/.claude/skills/
```

```bash
claude mcp add --transport http wingman https://app.wingman.peakdefence.com/mcp
```

Then start `claude`, type `/mcp`, choose `wingman` and sign in with **Read & write** access to the project. The sign-in is the same as in [Connect Claude to WINGMAN]({{< relref "/trust/connect-claude" >}}).

## How the skill works

You drive it with one command:

| Command | What it does |
|---|---|
| `/wingman-isms-implementation` | Starts, or continues where the last session stopped |
| `/wingman-isms-implementation status` | Shows the eight stages and what is open in each |
| `/wingman-isms-implementation next` | Moves to the next open stage |
| `/wingman-isms-implementation stage 5` | Opens one stage, here the risk workshop |
| `/wingman-isms-implementation close 5` | Checks the stage's exit conditions and closes it |

Four rules hold in every stage:

1. **It interviews.** One question at a time, in plain language, and it proposes an answer when you have none.
2. **Nothing is written without a yes.** It shows what it will create, you confirm, then it writes.
3. **It writes records directly**, with their links, and shows each one by title and identifier. It does not leave suggestions waiting somewhere you will not look.
4. **A reasonable minimum.** The smallest set of documents, risks and controls that covers the requirements and that the company will keep up to date.

The stages are tasks in WINGMAN, under one plan. A session can stop anywhere; the next one reads the tasks and carries on.

## Stage 0: connect

The skill checks the connector, finds the project, reads the risk scale and creates the plan with one task per stage.

```
/wingman-isms-implementation
```

> **Skill:** I can see the project Novent OU with ISO/IEC 27001:2022 loaded, 138 requirements. Risk scale is 5 by 5, appetite Medium. Shall I create the implementation plan with seven stage tasks, assigned to you?
>
> **Novent:** Yes.

Result: plan PLN-37501 "Security framework implementation - Novent" and tasks TSK-37505 to TSK-37527, one per stage.

## Stage 1: organisational context

About twenty questions. A few of them:

> **Skill:** What does Novent sell, and to whom?
>
> **Novent:** Controllers for ventilation and air quality in office and school buildings, plus the cloud service that steers them. Customers are property owners and building managers in the Baltics and Nordics.
>
> **Skill:** What would hurt most if it went wrong?
>
> **Novent:** A bad firmware update reaching thousands of controllers. Then occupancy data leaking: it shows when rooms are empty.
>
> **Skill:** Who decides on security today?
>
> **Novent:** The CTO. The platform lead and the firmware lead do the work.

The skill turned the answers into a 12-section context: what Novent does, the scope, interested parties, legal and contractual obligations, the role map, the risk appetite and how documents are managed. After approval it stored the text as the project's context, where every later stage and every other WINGMAN skill reads it.

It also recorded the 12 things the rest of the work hangs on as assets, each with a business and a technical owner: Novent Cloud, the controllers and their firmware, building telemetry and occupancy data, the firmware signing keys, the source code and occupancy model, the AI occupancy prediction, AWS, GitHub, Google Workspace, the contract manufacturer, staff laptops, and the engineering team with its key roles.

One practical point. The demo project has a single WINGMAN user, so that user stands in as owner everywhere and each record carries a line "Intended owner: CTO" (or platform lead, and so on). In your project, add the people first and the skill assigns them directly.

## Stage 2: requirements

The skill reads what is loaded and walks through it in groups, so that the team knows what it has signed up for: the management system clauses, then the organisational, people, physical and technological controls of Annex A.

> **Skill:** The Cyber Resilience Act will apply to your controllers. Do you want its requirements loaded now, next to ISO 27001?
>
> **Novent:** Not now. Put the decision date into the register of obligations.

Result: one source in scope, 138 requirements; the decision and its follow-up recorded on the stage task.

## Stage 3: existing documents

The skill asks what already exists and takes it in before writing anything new. Novent had three informal documents: a security page in the wiki, an onboarding checklist and a cloud outage runbook. Decisions, one per document: the wiki page is replaced by new rules for staff; the checklist stays where it is as the record of the joiner process; the runbook stays as an operating instruction and is referenced from the incident procedure.

The import had also created 24 placeholders for documents the framework expects. The skill listed them and marked which would be real documents, which are registers WINGMAN already holds (risks, assets, tasks), and which are sections of a larger document.

## Stage 4: documents

First the skill asks where document text should live. Novent chose the simplest way: the text sits in the document record itself, with version, status and owner next to it.

Then it agrees the set before writing. Novent's is nine documents, not twenty-four:

| Code | Document | Record |
|---|---|---|
| NOV-ISMS-01 | Information security policy, with objectives, roles and document rules | DOC-37476 |
| NOV-ISMS-02 | ISMS scope | DOC-37475 |
| NOV-ISMS-03 | Risk management procedure | DOC-37477 |
| NOV-ISMS-04 | Security rules for staff | DOC-37484 |
| NOV-ISMS-05 | IT and operations security procedure: access, backup, cryptography, development, suppliers | DOC-37483 |
| NOV-ISMS-06 | Incident and continuity procedure | DOC-37488 |
| NOV-ISMS-07 | Continuity plan (planned, written after the first restore test) | DOC-37489 |
| NOV-ISMS-08 | Statement of Applicability (stage 6) | DOC-37479 |
| NOV-ISMS-09 | Risk treatment plan (stage 6) | DOC-37480 |

Each document is drafted from the context, shown, corrected and then written into the placeholder the import had prepared, as version 0.1 with status Planned. The other placeholders now say where their content lives: "see NOV-ISMS-05, section 4" or "the asset register in WINGMAN".

The skill does not approve documents. Approval is a task for the person who signs: TSK-38021, the CEO, 15 January.

## Stage 5: risk workshop

The skill first explains the method in two minutes: a risk is an event, scored for likelihood and impact from 1 to 5; anything above Medium needs a decision. Then it asks, asset by asset, what could go wrong, and proposes a wording and scores for the team to correct.

> **Skill:** The firmware signing key sits on a build server that two people can reach. If it is copied, someone else can sign firmware your controllers will accept. Likelihood 3, impact 5?
>
> **Novent:** Agreed. That is our worst one.

Ten risks, each with an owner, linked to the assets it affects and the controls that already reduce it:

| Risk | Score | Decision |
|---|---|---|
| RSK-37965 Firmware signing key lost or misused | High, 15 | Reduce |
| RSK-37975 Vulnerability in shipped firmware not found or fixed in time | High, 12 | Reduce |
| RSK-37972 Unauthorised or faulty firmware update reaches controllers | High, 10 | Reduce |
| RSK-37985 Security depends on two key people | High, 9 | Accepted by the CEO until 30 June 2027 |
| RSK-37979 Customer occupancy data disclosed | High, 8 | Reduce |
| RSK-37982 Supplier failure or compromise | High, 8 | Reduce |
| Four more: cloud outage, late incident notification, wrong model output, missed deadline | Medium, 6 each | Monitor |

The acceptance is a comment on the risk, with who accepted it and until when.

## Stage 6: controls

A control here is something Novent does, in Novent's words, not a copy of an Annex A line. The skill groups the requirements, asks what is done today for each group, and proposes controls with an honest status.

> **Skill:** Who checks, and how often, that people still need the access they have?
>
> **Novent:** Nobody, regularly. We remove access when someone leaves.
>
> **Skill:** Then "Joiner and leaver process" is implemented, and "Quarterly access rights review" is planned. I will create a task for the first review. Owner the platform lead, due 31 January?

Result: 29 controls. 11 are implemented, each naming the evidence that shows it (sign-in with two-step verification, encrypted laptops, infrastructure defined in code, daily backup, reviewed code changes, staged firmware rollout with rollback, and others). 18 are planned, each with a task, an owner and a date.

The coverage report over the 138 requirements:

| | Requirements |
|---|---|
| Covered by an implemented control | 55 |
| Covered by a planned control only | 82 |
| Not applicable, with the reason recorded | 1 (A.8.30 Outsourced development; Novent outsources none) |
| Open | 0 |

From these links the skill wrote the Statement of Applicability (93 rows: 92 applicable, 52 implemented, 40 planned, 1 not applicable) and the risk treatment plan, both as version 0.1 with an approval task for the CEO (TSK-38094).

## Stage 7: roadmap and operations

What is left is 15 tasks with owners and deadlines between 15 January and 30 June 2027. The skill orders them: contract and legal deadlines first, then risks above appetite, then what a certification auditor has to see.

| When | Task |
|---|---|
| 15 Jan | Approve the first document set; approve the Statement of Applicability and risk treatment plan |
| 31 Jan | Move the signing key to a key management service with two-person approval; first access rights review |
| Feb | Security contact list; vulnerability handling for shipped firmware; register of obligations; incident exercise with 72-hour notification |
| Mar | Asset inventory and classification; objectives report; first security training; supplier checks |
| 30 Apr | Continuity plan and first restore test |
| 31 May | Appoint an internal auditor; first internal audit |
| 30 Jun | First management review |

Work that repeats becomes eight recurring plans: access rights review each quarter; asset and supplier review and the backup restore test each half year; risk review, document review, security training, internal audit and management review each year. The skill creates them as drafts with the interval in the description; you set the recurrence and activate each one in the WINGMAN interface.

Last, the skill gives a one-page operations guide (what to do each week, quarter and year, and which skill helps with each), closes the stage tasks with dated notes and prints a summary.

## What the run left in WINGMAN

| Records | Count |
|---|---|
| Requirements, each linked to at least one control or marked not applicable | 138 |
| Assets with owners | 12 |
| Governing documents written (plus one planned) | 8 |
| Risks with owner, score, assets and controls | 10 |
| Controls | 29 |
| Open tasks with owner and deadline | 15 |
| Recurring plans | 8 |

The run is a few working sessions. It does not make Novent certified. The documents still need approval, 18 controls need building, and controls have to run and leave evidence before an internal audit, a management review and the certification body's audits. The run gives every one of those steps an owner, a date and a place in WINGMAN.

## The same run for another framework

Nothing above is specific to ISO 27001 except the requirements. The skill reads whatever is loaded in the project as requirements and works stage by stage against that: NIS2 or its national law, DORA, the Cyber Resilience Act, SOC 2, a customer's security annex, an internal standard.

What changes:

- **Stage 2** lists other sources. With two loaded, for example ISO 27001 and NIS2, the skill walks both.
- **Stage 4** asks for the documents that framework expects. A Statement of Applicability is an ISO 27001 document; DORA asks for a register of ICT third-party arrangements instead.
- **Stage 6** maps the same controls to more requirements. Novent's "Incident response with 72-hour notification" would cover the ISO 27001 incident controls and the NIS2 reporting duty with one control and one piece of evidence.

Context, assets, risks, tasks and recurring plans stay as they are. A second framework is mostly a second pass through stage 6.

## Related

- [Connect Claude to WINGMAN]({{< relref "/trust/connect-claude" >}})
- [Working in WINGMAN from Claude]({{< relref "/trust/work-with-claude" >}})
- [ISO 27001 from zero, the first three days]({{< relref "iso27001-first-days" >}})
