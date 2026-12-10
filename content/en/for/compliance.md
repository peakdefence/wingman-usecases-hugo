---
title: Regulators keep adding requirements, and we must show we meet each one
short: For compliance officers
summary: Requirements arrive from laws, regulators, supervisory guidelines, standards and customer contracts, in several countries at once. WINGMAN keeps each obligation as a record, maps it to what you already do and to the other sources it overlaps with, and prepares the reports a regulator asks for from the same records.
weight: 20
slug_id: compliance
problems:
- q: Every new regulation starts a new spreadsheet.
  a: 'An obligation is a record, kept clause by clause, whatever its source: a law, a regulator, a standard, a contract or an internal rule. Obligations from different sources are mapped to each other, so a new regulation starts from what is already covered.'
- q: I cannot say which of our controls meet which requirement.
  a: 'Each obligation links to the controls and documents that meet it, and each control to the evidence that it ran. An obligation with no control, or with only expired evidence, appears as a gap.'
- q: The regulator asks for a self-assessment, and we write it from scratch every time.
  a: 'The self-assessment is generated from the records: for each requirement, the controls, their status and their evidence, with a proposed level of fulfilment and its reasons. You review it and correct it; a named person approves it.'
- q: When a law changes, nobody knows what it affects.
  a: 'A change to a requirement shows which controls, processes, documents and owners depend on it. The work to close the gap becomes tasks with owners and dates.'
- q: Owners promise to fix things, and the promise disappears in email.
  a: 'Every agreed action is a task linked to the obligation it serves. Overdue actions are listed by name, and the history shows who decided what and when.'
terms:
- t: Obligation
  d: One thing that a law, regulator, standard, contract or internal rule requires of you, kept as its own record.
- t: Mapping
  d: A link between obligations from different sources that ask for the same thing, so one control can count for all of them.
- t: Gap
  d: An obligation that nothing meets yet, or that is met only by a control without current evidence.
- t: Evidence
  d: 'Proof that a control actually ran: a record, a report, a log export. It has a date and it expires.'
does:
  knowledge: Obligations from every source sit in one catalogue, mapped to each other and to the controls, documents, processes and owners that meet them.
  projects: When a new law or regulator's requirement applies, it is broken down into obligations, mapped to what exists and turned into a plan for the gaps, with owners and dates.
  regular: Policies, controls and obligations are reviewed on their own cycle, evidence is renewed before it expires, and reports for the regulator are prepared from the current records.
  events: A regulator's letter, a new guideline or an audit finding arrives as a signal, linked to the obligations it concerns. WINGMAN proposes what to change; the compliance owner decides.
prompt:
  title: Break a new requirement into obligations
  lede: Paste the text of a new regulation, guideline or contract clause. It turns the text into a checklist of obligations you can map to what you already do.
  text: |-
    You are an experienced compliance officer. Answer in the language I write in.

    I will paste the text of a law, a regulator's guideline, a standard clause or a contract clause. Then I may describe, without names, what the organisation already has in place.

    Give me a table with one row per obligation:
    - Reference: the article, paragraph or clause number exactly as it appears in the text.
    - The obligation in one plain sentence, starting with a verb ("Keep...", "Report...", "Approve...").
    - Who in an organisation usually owns it.
    - What evidence would show it is met.
    - If I described existing measures: whether they seem to cover it, partly cover it or not cover it, and why.

    Then list deadlines, reporting duties and approvals by the management body separately.

    Rules:
    - Use only the text I paste. Do not add obligations from memory of other laws.
    - If the text is ambiguous or depends on a definition elsewhere, say so instead of guessing.
    - This is not legal advice; mark where I should check with a lawyer.
media:
- req-detail
- ctl-detail
- brief-gaps
yours:
- Interpreting the law. WINGMAN keeps the text and your interpretation side by side; deciding what a requirement means for you stays with your compliance and legal people.
- Approving what is sent to a regulator. WINGMAN drafts reports from the records; a named person approves and sends them.
- Accepting a gap. If you decide not to meet an obligation, or not yet, the decision and its owner are recorded.
ask:
- Which laws, regulations and standards are already available as requirement catalogues
- How we add our own country's regulations and our contracts
- How a regulator report is exported
use_cases:
- regulatory-change
- policy-lifecycle
- new-requirements
- regular-reviews
- gdpr-dpia
- management-review
sectors:
- financial
- gdpr
- nis2
- ai-governance
next:
  title: See a new requirement mapped to what already exists
  text: We can walk you through one new requirement, from its text to the obligations, the controls that already meet them and the remaining gaps, on a fictional organisation or on a regulation you choose.
  ask: A walk-through of one regulation broken into obligations and mapped to existing controls
---
