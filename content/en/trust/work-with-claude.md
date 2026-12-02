---
title: Working in WINGMAN from Claude
short: Working in WINGMAN from Claude
slug_id: work-with-claude
weight: 14
summary: How to phrase requests so Claude writes records and links straight into WINGMAN, with two worked examples that also use Google Drive, Google Docs and team chat in the same conversation.
ask:
- Help with wording standing instructions for our team
- Which other tools can be combined with WINGMAN in one conversation
- A skill that runs this kind of task the same way every time
- How suggestions from an assistant are reviewed
next:
  ask: A walk-through of WINGMAN connected to Claude, on a fictional organisation
---

Once Claude is connected ([Connect Claude to WINGMAN]({{< relref "connect-claude" >}})), you can hand it a whole piece of work: read a task, find the right document, draft the change, record the result and link everything together. This page shows how to ask for that so the result is visible in WINGMAN.

## Say how the change should be made

Through the connector Claude can change WINGMAN in two ways. It can write directly: create a record, update a field, link two records. Or it can raise a suggestion, a proposed change that waits for someone to accept it.

If you do not say which, Claude may choose suggestions. A suggestion raised by an external assistant is stored, but at present it is not shown on the record in the WINGMAN interface, so it looks as if nothing happened. When you want the change to be there, say so in the request: create and update directly, and create the relationships.

Claude also tends to create a record and stop. Ask for the links by name, because a task that is not linked to its control, requirement, risk and document does not show up where people look for it.

{{< prompt id="standing-instructions" title="Standing instructions for WINGMAN work" >}}
When you change anything in WINGMAN:
- Create and update records directly. Do not use suggestions.
- Link every new or changed record to the records it relates to (task, finding, control, requirement, risk, document) and tell me which links you made.
- Before you write anything, show me what you are about to create or change and wait for my approval.
- Check which fields and values a record type has before you fill them in.
- When you finish, list every record you created or changed, with its ID and a link, and say what differs from what I asked for.
{{< /prompt >}}

Put this in the instructions of a Claude project, or paste it at the start of a conversation. Writing directly needs the **Read & write** or **Full access** level chosen when you connected. With **Read only**, Claude can read and draft but not record.

Direct changes are made as you: the history shows your name, and you are accountable for them. That is why the instructions above ask Claude to show the change first.

## Example 1: close an audit task with a new procedure

This follows a real working session, retold on Corvexa Labs, a fictional company in our demo workspace. An internal audit found that nobody had written down what happens to equipment and access when someone leaves. The records below exist in that workspace.

**1. Ask where the change belongs.** Claude reads the task and the control and requirement linked to it in WINGMAN, searches the shared drive for the existing policies and procedures, and comes back with a proposal. Nothing is changed.

{{< prompt id="ex1-find" title="Start from the task" >}}
Here is a task in WINGMAN: [link to the task]. Where should the procedure update go to meet what the task asks for? Check the shared drive with our policies and procedures, draft the update and show it to me before you change anything.
{{< /prompt >}}

**2. Steer the draft.** Claude first proposed a new section in the general policy. One sentence turned it into a one-page procedure with three roles and four steps, created as a Google Doc in the drafts folder.

{{< prompt id="ex1-steer" title="Correct the direction" >}}
This is a procedure, so keep it out of the policy. Keep it to the minimum.
{{< /prompt >}}

**3. Approve, publish and record directly.** This is the request where the wording matters.

{{< prompt id="ex1-record" title="Publish and record" >}}
Approved. Save the procedure as a PDF in the published procedures folder. Then, in WINGMAN, directly and without suggestions: upload the procedure as a document, link it to the task, the control and the requirement, link the task to the risk it reduces, add a comment on the task saying where the PDF is, and set the task to Done.
{{< /prompt >}}

What is in WINGMAN afterwards:

- **Document DOC-37229, Corvexa – Return of Assets Procedure v1.0.** Holds the procedure text. Linked to the task, the control and the requirement.
- **Task TSK-37221, Implement return of assets procedure.** Status Done, assigned to the process owner, with a closing comment. Linked to the document, to control CTL-30756 Automated joiner-mover-leaver provisioning, to requirement REQ-31335 Return of assets (ISO/IEC 27001 A.5.11) and to risk RSK-30890 Former employee or contractor retains access.
- **Outside WINGMAN, in the original session.** The draft in Google Docs and the PDF in the published procedures folder.

**4. Tell the team.** Claude drafts the announcement, shows it, and posts it to the team chat only after "send".

{{< prompt id="ex1-announce" title="Announce" >}}
Draft a short announcement of the new procedure for the team chat, with links to the PDF and the WINGMAN document. Show me the text first.
{{< /prompt >}}

## Example 2: log a non-conformity as a finding and link its task

In the same session the next task asked for a non-conformity procedure. Instead of a new document, Claude added one short section to the internal audit procedure. The section says that each non-conformity is logged as a finding and its corrective actions are tasks linked to that finding. Then it recorded the earlier audit result that way.

{{< prompt id="ex2-finding" title="Log the finding and link the task" >}}
Log this non-conformity in WINGMAN directly, not as a suggestion: create a Finding classified as a minor non-conformity, link it to the requirement and the control it concerns, and link the corrective task to the finding. Leave the finding in "Pending verification" so I can check it and close it myself.
{{< /prompt >}}

What is in WINGMAN afterwards:

- **Finding FND-37216, No documented procedure for return of assets (A.5.11).** Minor non-conformity, status Pending verification. Linked to requirement REQ-31335, control CTL-30756 and task TSK-37221.
- **Closing the finding stays with a person.** Claude moved it to Pending verification and stopped there.

One thing from this session is worth copying. Claude was asked for a finding "type" and first created new type values. It then found that findings are classified by a built-in verdict (major non-conformity, minor non-conformity, observation, opportunity for improvement, conformity), removed what it had created and said so. Asking it to check the fields first, as in the standing instructions, avoids the detour.

## One conversation, several tools

Example 1 used four tools in one conversation: WINGMAN for the task and the records, Google Drive to find the existing procedures and publish the PDF, Google Docs for the draft, and the team chat for the announcement. The same works with email or Slack. Each tool is a separate connector in Claude, with its own sign-in and its own permissions.

WINGMAN is where the result is kept. The draft can live in Docs and the discussion in chat, but the document, the task, the finding and the links between them are in one place where an auditor or a manager can follow them later.

## What to check afterwards

- **The report.** Ask for the list of records with links, and open a few. In the session above Claude also listed what differed from the request, such as a PDF generated from the approved text without the company template.
- **The links.** Open the task and confirm the control, requirement, risk and document are on it.
- **What was left to you.** Verifying a finding, approving a document and accepting a risk are decisions with a person's name on them. See [How AI is controlled]({{< relref "ai-control" >}}).
