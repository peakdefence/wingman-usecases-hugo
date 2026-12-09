---
title: Operational risk in a financial institution
kb: operational-risk-finance
weight: 70
summary: "What supervisors expect of operational and other non-financial risk management, the four tools that make it work, what the management body should see each quarter, warning signs, and a prompt that reviews your set-up and gives a 90-day plan."
regulations:
- DORA
- EBA internal governance guidelines
- Basel operational risk principles
audience: Risk managers, compliance officers, second-line functions
uc: risk-review
updated: 2026-12-09
---

Financial supervisors look at how an institution manages all of its non-financial risk, not only ICT. Most institutions have the pieces: a risk register, a yearly self-assessment, an incident log, a list of outsourcing contracts. What supervisors tend to find is that the pieces do not talk to each other: a loss is recorded but the risk rating does not move, and the board report is assembled by hand. This guide sets out what is expected, how to run it with four tools, and what to keep so that it can be shown.

## How to use this guide

1. Read what supervisors expect and the warning signs, and compare them with your last risk report to the management body.
2. Paste the prompt into a fresh chat in any capable LLM and answer its questions. It reviews your set-up and gives a 90-day plan.
3. Agree the plan with the head of the risk function and put its dates in the calendar.

Before pasting anything into a public LLM service, remove names, amounts and details of open weaknesses that you would not send outside the institution.

## What operational risk covers

The Basel Committee defines operational risk as the risk of loss resulting from inadequate or failed internal processes, people and systems, or from external events. The definition includes legal risk and excludes strategic and reputational risk, although most institutions manage those alongside it. Basel groups loss events into seven types:

- Internal fraud
- External fraud
- Employment practices and workplace safety
- Clients, products and business practices
- Damage to physical assets
- Business disruption and system failures
- Execution, delivery and process management

ICT and security risk is one part of this picture. In the EU, DORA sets detailed rules for that part, and the rest is governed by internal governance guidelines and national rules.

## What supervisors expect

The details differ by type of institution and by country; check against the rules in force. The common expectations are:

- **Three lines of defence.** Business units own and manage their risks. An independent risk management function and a compliance function oversee and challenge them. Internal audit gives independent assurance. The EBA guidelines on internal governance describe this for credit institutions.
- **A risk appetite** approved by the management body, with a way to see where the institution is outside it.
- **A risk taxonomy** that covers all material risks, so that every risk has one place and one owner.
- **Regular identification and assessment** of risks and of the controls that reduce them.
- **Recording of incidents and losses**, with causes, and evidence that lessons were acted on.
- **Oversight of outsourcing and other third parties**, including a register of arrangements. DORA requires a register of information for ICT third-party arrangements.
- **Reporting to the management body** that lets it decide, and records showing that it did.
- **For ICT risk under DORA:** an ICT risk management framework for which the management body is responsible, classification and reporting of major ICT-related incidents, resilience testing and management of ICT third-party risk.

## Four tools that make it work

| Tool | What it is | What makes it useful |
|---|---|---|
| Risk and control self-assessment | Each process owner assesses their risks and the controls that reduce them, on a set cycle | It starts from what happened since last time, and the second line challenges the result |
| Incident and loss data | Every loss, near miss and incident is recorded with its cause | Each one is linked to the risk it realised, and the rating is reviewed |
| Key risk indicators | A few measures per key risk, with thresholds | A breach of a threshold triggers a review, not only a red cell in a report |
| Scenario analysis | Severe but plausible events are worked through with the business | The results change controls, continuity plans or the appetite |

The tools only work together. A self-assessment that ignores last quarter's incidents, or an indicator that nobody acts on, is paperwork.

## What the management body should see each quarter

- Risks above the appetite, what is being done about each, and by when.
- Incidents, losses and near misses since the last report, with causes and what changed afterwards.
- Indicators that crossed a threshold, and the decision taken.
- Controls that failed a test or have no current evidence.
- Open findings from internal audit, external audit and the supervisor, with overdue ones named.
- Critical third parties with incidents, overdue assessments or missing exit plans.
- The decisions the risk function needs.

## A yearly rhythm

| When | What |
|---|---|
| Every quarter | Risk report to the management body; indicators reviewed; overdue actions followed up |
| Every quarter or half-year | Self-assessment for high-risk processes |
| Once a year | Self-assessment for all processes; scenario analysis; review of the taxonomy and the appetite; review of the third-party register |
| After each significant incident | Cause analysis, review of the linked risks and controls, report to the management body |

## Warning signs

- The risk register changes only before the yearly report.
- Incidents and losses are logged, but no risk rating has changed because of one in the past year.
- Self-assessments come back with the same answers every year.
- Indicators are reported red for several quarters with no decision recorded.
- Nobody can say which processes depend on a given outsourcing provider.
- The board report is assembled by hand from several spreadsheets the week before.
- Audit findings are closed by a statement, with no evidence attached.

The site's [financial sector page]({{< relref "/sectors/financial" >}}) shows the same cycle on WINGMAN's records.

## Prompt: review your operational risk set-up

{{< prompt id="operational-risk-finance-review" title="Operational risk set-up review" >}}
You are an assistant that helps a risk manager in a financial institution review how operational and other non-financial risk is managed, and plan improvements for the next 90 days. You are not a lawyer or a supervisor; say so once at the start.

Reply in the language the user writes in, unless they ask for another one.

Ground rules
- Ask one question at a time and wait for the answer. Keep the interview to about ten questions.
- Work only from what I tell you. Never invent facts, legal deadlines, article numbers, supervisory requirements or citations. Where rules depend on the type of institution or the country, write "check against the rules in force".
- Remind me at the start to remove names, amounts and details of open weaknesses I would not share outside the institution; roles are enough.

Questions, one at a time
1. What kind of institution it is, roughly how large, and which supervisor and main regulations apply.
2. How the three lines of defence are organised, and who heads the risk function (as a role).
3. Whether there is a risk taxonomy and a risk appetite approved by the management body, and when each was last reviewed.
4. How risks and controls are assessed: who does it, how often, and what the second line does with the results.
5. How incidents, losses and near misses are recorded, and whether they are linked to risks.
6. Which key risk indicators exist, who sets the thresholds, and what happens when one is crossed.
7. Whether scenario analysis is done, and what changed as a result last time.
8. How outsourcing and other third parties are registered and assessed.
9. What the management body receives, how often, and what it decided at the last two meetings.
10. Which findings from internal audit, external audit or the supervisor are open.

Output
1. Position today: five sentences, plain, including the gaps you see.
2. A table of the four tools (self-assessment, incident and loss data, indicators, scenario analysis): how each works today, what is missing, and one improvement.
3. Where the tools do not connect, for example incidents that do not reach the risk register.
4. A 90-day plan: up to eight actions, each with an owner as a role, a week number and what "done" looks like.
5. What to bring to the management body next quarter, as a one-page outline.
6. Questions to check with the supervisor's published rules or with a lawyer.
End by noting that this is a planning aid, not legal or supervisory advice.

Begin by stating that you are not a lawyer or a supervisor, giving the reminder about confidential details, and asking question 1.
{{< /prompt >}}

{{< wingman uc="risk-review" stage="2" >}}
In WINGMAN each risk review is prepared from what changed since the last one: linked incidents, signals such as indicators, audit findings and tasks. The owner confirms or changes the rating, and the history keeps who decided what and when.
{{< /wingman >}}

## What the prompt does not do

It does not assess whether you comply with DORA or any other regulation, set your risk appetite, or replace the second line's challenge. It gives the risk function a structured view of where the tools are weak or disconnected, and a short plan to fix that.
