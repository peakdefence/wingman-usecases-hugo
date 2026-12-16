---
title: Does NIS2 apply to you?
kb: nis2-applicability
weight: 50
summary: "A decision flow that takes you step by step to a first answer on whether NIS2 applies, what the result means for you, and what the year looks like if you are in scope."
regulations:
- NIS2 Art. 2 and 3
- NIS2 Annex I and II
- Nacionālās kiberdrošības likums
audience: CEOs, CTOs, security officers
uc: new-requirements
updated: 2026-12-16
flow:
- id: activity
  q: Is at least one of your activities listed in Annex I or Annex II?
  hint: What counts is the activity, not the company's name or its main business code.
  more:
  - q: Which sectors are in Annex I (high criticality)?
    a: Energy; transport; banking; financial market infrastructures; health; drinking water; waste water; digital infrastructure; ICT service management (business to business); public administration; space.
  - q: Which sectors are in Annex II (other critical sectors)?
    a: Postal and courier services; waste management; manufacture, production and distribution of chemicals; production, processing and distribution of food; manufacturing (including medical devices, computer, electronic and optical products, electrical equipment, machinery, motor vehicles and other transport equipment); digital providers (online marketplaces, search engines, social networking platforms); research.
  - q: We do several things. Which one counts?
    a: 'Each activity is checked on its own. A manufacturer that also runs a data centre service for others may be in scope for that activity.


      In the annex itself each sector is divided into sub-sectors and types of entity. Read the line that matches your activity, not only the sector heading.'
  answers:
  - label: 'Yes'
    to: special
  - label: 'No'
    to: supplier
    kind: 'no'
- id: special
  q: Are you one of the types covered whatever their size?
  hint: A few kinds of entity are in scope even when they are small.
  more:
  - q: Which types are these?
    a: '- Providers of public electronic communications networks or of publicly available electronic communications services

      - Trust service providers

      - Top-level domain name registries and DNS service providers

      - Public administration entities of central government, as the member state defines them (member states may also cover regional and local public administration)

      - Entities identified as critical entities under the Critical Entities Resilience Directive

      - The sole provider in a member state of a service that is essential for critical societal or economic activities, or whose disruption could significantly affect public safety, security or health'
  answers:
  - label: 'Yes'
    to: exclusion
  - label: 'No'
    to: size
    kind: 'no'
- id: size
  q: Is the organisation medium-sized or larger?
  hint: As a rule, the directive covers entities that are at least medium-sized under the EU definition. Count the group, not only your own company.
  more:
  - q: What are the thresholds?
    a: 'They come from Commission Recommendation 2003/361/EC.


      - **Small:** fewer than 50 staff, and annual turnover or balance sheet total of no more than EUR 10 million.

      - **Medium-sized:** fewer than 250 staff, and annual turnover of no more than EUR 50 million or balance sheet total of no more than EUR 43 million.

      - **Large:** above the medium-sized ceilings.


      If you are not small, answer yes.'
  - q: We are a small company in a larger group. Are we small?
    a: Not necessarily. Under the Recommendation, the figures of partner and linked enterprises can have to be added to your own, so a small subsidiary of a large group may not count as small.
  answers:
  - label: 'Yes'
    to: exclusion
  - label: No, we are small
    to: supplier
    kind: 'no'
- id: exclusion
  q: Does an exclusion or a sector-specific EU law apply to you?
  hint: Two situations take an organisation out of NIS2, in whole or in part.
  more:
  - q: Who is excluded?
    a: Public administration entities that carry out activities in national security, public security, defence or law enforcement.
  - q: What is a sector-specific law?
    a: Where a sector-specific EU act sets requirements at least equivalent to NIS2, those requirements apply in place of the corresponding NIS2 provisions. The best-known case is DORA for financial entities.
  answers:
  - label: 'No'
    to: category
  - label: 'Yes'
    to: other
    kind: 'no'
- id: category
  q: Which of these describes you?
  hint: If you are in scope, you are either an essential or an important entity. The duties are the same; supervision and fines differ.
  more:
  - q: Which types are essential whatever their size?
    a: Among them qualified trust service providers, top-level domain name registries, DNS service providers and central government entities. Medium-sized providers of public electronic communications are essential too. Member states can designate further entities as essential.
  - q: What is large?
    a: 250 or more staff, or annual turnover above EUR 50 million together with a balance sheet total above EUR 43 million. Group figures can count.
  answers:
  - label: Annex I sector and large
    to: essential
  - label: A type that is essential whatever its size
    to: essential
  - label: 'Anything else in scope: Annex I and medium-sized, or Annex II'
    to: important
- id: supplier
  branch: if you are not in scope yourself
  q: Do you supply organisations that are in scope?
  hint: For example IT, software, hosting, managed services or components for essential or important entities.
  more:
  - q: Why does this matter if the law does not apply to us?
    a: Entities in scope must address supply chain security, including the security of their relationships with direct suppliers and service providers. They pass that on to you through contracts.
  answers:
  - label: 'Yes'
    to: indirect
  - label: 'No'
    to: none
    kind: 'no'
outcomes:
- id: essential
  tone: in
  wheel: true
  title: Likely an essential entity
  text: You are in scope, in the category with the closest supervision.
  means:
  - '**Duties:** cybersecurity risk-management measures (Art. 21), incident reporting (Art. 23) and management body duties (Art. 20).'
  - '**Supervision is proactive:** inspections, audits and information requests can happen at any time.'
  - '**Fines:** a maximum of at least EUR 10 million or 2 % of worldwide annual turnover, whichever is higher.'
  - '**Management:** as a last resort, a temporary ban on a person at chief executive or legal representative level from exercising managerial functions.'
  - '**Next:** confirm the category and register as your national law requires.'
  links:
  - /sectors/nis2
  - /knowledge-base/management-body-nis2
  - /knowledge-base/incident-handling
- id: important
  tone: in
  wheel: true
  title: Likely an important entity
  text: You are in scope, with the same duties as an essential entity and lighter supervision.
  means:
  - '**Duties:** the same as for essential entities: risk-management measures (Art. 21), incident reporting (Art. 23) and management body duties (Art. 20).'
  - '**Supervision is reactive:** the authority acts after evidence or indications that the entity does not comply.'
  - '**Fines:** a maximum of at least EUR 7 million or 1.4 % of worldwide annual turnover, whichever is higher.'
  - '**Next:** confirm the category and register as your national law requires.'
  links:
  - /sectors/nis2
  - /knowledge-base/management-body-nis2
  - /knowledge-base/incident-handling
- id: other
  tone: side
  title: Other rules apply in place of NIS2
  text: Either you are excluded, or a sector-specific EU act such as DORA applies in place of the corresponding NIS2 provisions.
  means:
  - Your security and reporting duties come from that act and its supervisor.
  - Ask counsel which NIS2 provisions, if any, still apply to you, and whether the national law treats your case differently.
  links:
  - /sectors/financial
- id: indirect
  tone: side
  wheel: true
  title: Not in scope yourself, but affected through your customers
  text: The law does not bind you directly. Your customers in scope will pass their supply chain duties on to you.
  means:
  - Expect security questionnaires, contract clauses on incident notice and audit rights, and requests for evidence of your controls.
  - 'Plan for them as you would for any customer requirement: one set of answers and evidence, kept current.'
  - Check the answer again when your activities, size or group change.
  links:
  - /knowledge-base/security-questionnaire
- id: none
  tone: out
  title: Probably not affected for now
  text: On these answers NIS2 does not reach you, directly or through customers.
  means:
  - Check again when your activities, size, group structure or customers change.
  - National law can add sectors or entities, so confirm against the law in force where you are established.
wheel:
  types:
  - id: essential
    label: An essential entity
    note: Supervised proactively. An audit, inspection or information request can come at any time, so the evidence has to be current all year.
  - id: important
    label: An important entity
    note: 'The same duties, supervised after the fact: the authority acts on evidence or indications of non-compliance.'
  - id: supplier
    label: A supplier to entities in scope
    note: No duties under the law itself. The rhythm comes from customer contracts and questionnaires.
  quarters:
  - label: Q1
    theme: Decide
    items:
    - text: The management body approves the risk-management measures and the plan for the year.
      for:
      - essential
      - important
    - text: Members of the management body follow their training.
      for:
      - essential
      - important
    - text: Check that scope and registration details are still correct (services, size, contacts) and report changes as national law requires.
      for:
      - essential
      - important
    - text: List the customers that are in scope and the security terms in their contracts.
      for:
      - supplier
    - text: Management agrees what you commit to towards customers this year.
      for:
      - supplier
  - label: Q2
    theme: Assess
    items:
    - text: Review the risk assessment for each service in scope.
      for:
      - essential
      - important
    - text: Review critical suppliers and the security terms in their contracts.
      for:
      - essential
      - important
    - text: Review your own risks and the controls customers rely on.
      for:
      - supplier
    - text: 'Renew the evidence customers ask for: policies, certificates, test reports.'
      for:
      - supplier
  - label: Q3
    theme: Test
    items:
    - text: Incident response exercise, including who reports to the authority and by when.
      for:
      - essential
      - important
    - text: Test that you can notify customers within the period their contracts set.
      for:
      - supplier
    - text: Backup restore and continuity tests.
      for:
      - essential
      - important
      - supplier
    - text: Security awareness training for staff.
      for:
      - essential
      - important
      - supplier
  - label: Q4
    theme: Check
    items:
    - text: 'Assess how effective the measures are: internal audit or self-assessment against the requirements.'
      for:
      - essential
      - important
    - text: The management body reviews the results and approves priorities and budget for next year.
      for:
      - essential
      - important
    - text: 'Keep the audit pack ready: the authority can audit or inspect without a prior incident.'
      for:
      - essential
    - text: Update your standard questionnaire answers and review what customers asked for during the year.
      for:
      - supplier
  always:
  - text: 'Significant incident: early warning within 24 hours, notification within 72 hours, final report within one month.'
    for:
    - essential
    - important
  - text: Each quarter the management body sees exposure, incidents and overdue work.
    for:
    - essential
    - important
  - text: 'Incident that affects a customer: notify within the period the contract sets.'
    for:
    - supplier
  - text: 'Major change (new system, supplier or service): update the risk assessment.'
    for:
    - essential
    - important
    - supplier
  note: The directive sets the duties, not the months, so this is an example rhythm. National law fixes some of the dates. In Latvia, the cybersecurity self-assessment report and the duties of the cybersecurity manager come from the Nacionālās kiberdrošības likums and Cabinet Regulation No. 397; check their frequency and deadlines in the act in force.
---

Whether NIS2 applies comes down to a short chain of decisions: what you do, how big you are, and whether a special rule moves you in or out. Follow the steps below from the top. Each one has clarifications you can open, and each answer points to the next step or to a result. The result is a first answer; the national law and, in some countries, the competent authority decide.

## Follow the decisions

{{< flow >}}

## Then check the national law

NIS2 is a directive, so the duties that bind you are those of the national law in each member state where you are established or, for some digital services, where you have your main establishment. National laws can add sectors or entities, define public administration, and set how registration works.

In Latvia, the directive is transposed by the Nacionālās kiberdrošības likums and its implementing Cabinet regulations. The competent authority decides on registration of essential and important entities, and the law sets national duties of its own, such as a designated cybersecurity manager (kiberdrošības pārvaldnieks). Check the thresholds, registration steps and deadlines against the law in force, not against this page.

## What the year looks like

Being in scope is not a one-off project. The same things come round every year, and what they are depends on which result you reached. Choose yours.

{{< wheel >}}

## A reasoned answer for your own case

The steps above give the general logic. For your own facts, the prompt below asks five to eight questions, one at a time, and returns a reasoned first answer with what to check next.

1. Open a fresh chat in any capable LLM, paste the prompt and answer its questions. Have your staff numbers, annual turnover and balance sheet total, and a list of your main activities and customers at hand.
2. Treat the result as a starting point. Check it against the national law in force in each member state where you operate and, where the answer is "possibly", ask the competent authority or counsel.

Before pasting anything into a public LLM service, remove names, customer identifiers and figures you do not need. Ranges (for example "between 50 and 249 staff") are enough for this question.

## Prompt: a first applicability assessment

{{< prompt id="nis2-applicability-assessment" title="NIS2 applicability first assessment" >}}
You are an assistant that helps an executive or security officer form a first, reasoned view on whether the EU NIS2 directive (Directive (EU) 2022/2555) is likely to apply to their organisation, and what to check next. You are not a lawyer and you do not give legal conclusions. Say so once at the start and once in the final output.

Reply in the language the user writes in, unless they ask for another one.

Ground rules
- Ask one question at a time and wait for the answer. Ask between five and eight questions in total. If an answer is unclear, ask one follow-up on that point before moving on.
- Work only from what I tell you and from the text of the directive. Never invent facts, thresholds, legal deadlines, article numbers or citations. If you are not sure of a provision, say so and tell me to check it.
- Do not state national law provisions, point numbers, registration deadlines or authority procedures as facts. Write "check against the law in force" where the national law decides.
- Remind me at the start to remove names, customer identifiers and confidential figures; ranges are enough.

Questions to cover, one at a time, in this order
1. What the organisation does: its main activities and services, and any secondary activities (for example running a data centre, hosting, managed IT services, energy supply, transport, manufacturing of particular products, research).
2. Size: number of staff (headcount range), annual turnover and annual balance sheet total (ranges), and whether the organisation belongs to a group, with partner or linked enterprises.
3. Where it is established and in which EU member states it provides services.
4. Whether it is a public body, and if so at which level (central government, regional, local) and whether its activities concern national security, public security, defence or law enforcement.
5. Whether it is supervised under a sector-specific EU act such as DORA, or is a provider of public electronic communications, a trust service provider, a DNS service provider or a top-level domain registry.
6. Whether it provides services or products to organisations that are, or are likely to be, in scope of NIS2, and whether those customers already send security requirements.
7. Whether it has already been contacted by, or registered with, a national competent authority, or identified as a critical entity.
Ask an eighth question only if the answers so far leave the assessment open.

Assessment
Then produce:
1. A short summary of the facts I gave, with any assumptions marked.
2. Sector match: which Annex I or Annex II sector, sub-sector and type of entity seems to match each activity, quoting the annex wording you rely on, or "no match found" with your reasoning.
3. Size test: whether the organisation appears small, medium-sized or large under Recommendation 2003/361/EC, noting where group figures could change this, and whether any size-independent category applies.
4. Likely answer: one of "likely in scope", "possibly in scope" or "likely not in scope", and, if in scope, whether it looks like an essential or an important entity, with the reasons. Say what single fact would most change the answer.
5. Indirect reach: whether customers in scope are likely to pass supply chain requirements to the organisation, and what those usually look like.
6. What to check in the national law of each member state named: sector list and any additions, size rules, public administration scope, registration with the competent authority, and national duties, each marked "check against the law in force".
7. Next steps: three to six concrete actions with a suggested owner role, for example confirm with the competent authority, ask counsel for a written opinion, gather group figures, prepare for customer questionnaires, or start a gap assessment against the risk-management measures.
End by repeating that this is a first assessment, not a legal conclusion, and that the national law and the competent authority decide.

Begin by stating that you are not a lawyer, giving the reminder about confidential details, and asking question 1.
{{< /prompt >}}

{{< wingman uc="new-requirements" stage="1" >}}
Once the answer is yes, or a customer contract asks for NIS2-level measures, selecting the framework in WINGMAN loads its requirements as records; a single contract clause can be added as a requirement on its own and linked to the controls that meet it.
{{< /wingman >}}

## What the prompt does not do

It does not give a legal opinion, it does not know your national law in detail, and it cannot register you or tell you how the competent authority will decide. It gives you a reasoned first view, the facts that drive it and a short list of what to check, so the conversation with counsel or the authority starts from the right questions.
