# Media library — how screenshots and recordings of WINGMAN are stored and used

This file is written for whoever (or whatever) creates and updates content on this site: a person, or an
agent such as Claude with the `wingman-demo-capture` skill. Read it before touching `data/media.yaml`,
`static/media/` or the `media:` lists in use-case front matter. The feature map behind it (every use-case
stage mapped to a WINGMAN screen, with fit and gaps) lives in the working doc
"WINGMAN feature map and capture plan"; this file is the part that must stay with the repo.

## Where things live

| What | Where |
|---|---|
| The files (stills and recordings) | `static/media/<id>.<ext>` — the id is the file name |
| One entry per file: what it shows, for whom, in which language | `data/media.yaml` |
| Which captures a use-case stage shows | `media: [ids]` on the stage in `content/en/use-cases/<uc>.md` |
| Which captures a sector stage shows | `media: [ids]` on the stage in `content/en/sectors/<id>.md` |
| How a figure renders | `layouts/_partials/media.html` (one figure), `media-strip.html` (a row of figures) |
| Where a stage's figures appear | `layouts/_partials/stage-explorer.html`: a full-width row under the graph; the script shows the current stage's row only |
| Full-size view | `assets/js/main.js` opens a figure in a lightbox; without script the link opens the file |
| The browsable catalogue | `/library/`, `layouts/library/section.html`, filter by screen and kind |
| Labels per language | `i18n/<lang>.toml`, keys `area_*`, `library_*`, `media_label`, `step` |

Only the English use-case and sector files carry `media:`. The Latvian page shows the same captures for the
stage at the same index (it falls back to the English stage), so translations never repeat the ids. Captions
come from `data/media.yaml` in the page language, with English as fallback. Unknown ids and entries with
`status: pending` are skipped silently, so a stage may reference a capture that is planned but not yet
dropped in. The build never breaks because of media.

## The entry

```yaml
- id: task-review-card            # stable key; also the file name
  file: media/task-review-card.jpg
  type: image                     # image | gif | video
  area: tasks                     # the WINGMAN screen, see the list below
  action: false                   # true for a recording of the user doing something
  entities: [task, risk]          # ids from data/graph.yaml that are visible in the capture
  env: dev                        # dev | stage — the tenant; record ids in the caption exist there
  lang: lv                        # optional: on-screen UI language when not English
  sequence: { key: risk-accept, step: 2 }   # optional: stills that belong to one flow, in order
  width: 1105
  height: 1092
  status: pending                 # only while the file is missing
  title:   { en: "…", lv: "…" }
  caption: { en: "…", lv: "…" }   # one or two sentences: what the viewer is looking at and why it matters
```

Areas: `brief`, `plans`, `tasks`, `risks`, `controls`, `requirements`, `assets`, `vulnerabilities`,
`incidents`, `signals`, `threats`, `documents`, `audits`, `graph`, `ask` (the Ask Wingman panel),
`palette` (⌘K), `settings`, `email` (notifications outside the app).

Naming: `<area-or-flow>-<what>` for a still (`risk-matrix`, `plan-activities`), `<flow>` for a recording
(`ask-incident-detect`), `<flow>-<n>-<state>` for the stills that narrate a recording step by step
(`risk-accept-1-suggestion`, `risk-accept-2-accepted`, `risk-confirm-3-completed`). A recording and its
stills share the `sequence.key`.

## What exists today (16 October 2026)

Stills are JPEG or PNG from a 1105×1092 (dev) or 1232×960 (stage) viewport, light theme, sidebar open,
Ask Wingman closed unless the capture is about it. Recordings are GIFs from the stage tenant, downscaled to 960×748
with their original frame timing kept (they are step-by-step recordings with frames held 0.3–2.8 s, so do
not force a fixed frame delay). Keep each under 5 MB, or convert to MP4 and set `type: video`.

| Flow or screen | Ids | Tells the story of |
|---|---|---|
| Daily brief and register checks | `brief-top`, `brief-gaps` | security-operations, risk-review 5, roles-raci 3, new-requirements 2 |
| Plans and the review cadence | `plans-list`, `plan-detail`, `plan-activities`, `task-calendar` | regular-reviews 1, risk-review 1, management-review 1 |
| A review task, end to end | `task-review-card`, `task-review-start`, `ask-skill-task` (+ `-1-help`, `-2-completed`) | risk-review 1–2, regular-reviews 4 |
| Accepting a suggestion on a risk | `risk-review-card`, `risk-accept-1-suggestion`, `risk-accept-2-accepted`, `risk-confirm-3-completed` | risk-review 4, incident-handling 5, change-management 5 |
| Reporting and triaging a signal | `sig-report-1-form`, `sig-report-2-reviewing`, `sig-inbox`, `notif-email-signal` | risk-identification 4, incident-handling 1, security-operations 5 |
| Chat-driven incident registration | `ask-incident-detect` (+ `-1-suggestion`, `-2-accepted`), `inc-detail-registered` | incident-handling 1 |
| Incident triage with suggestions | `ask-skill-incident-triage` (+ `-1-steps` … `-4-accepted`) | incident-handling 2–3 and 5 |
| Authority notification | `ask-skill-incident-authority-notice` (+ `-1`, `-2`), `ask-skill-incident-triage-2-notice` | incident-handling 4 |
| Records and their links | `risk-list`, `risk-matrix`, `risk-detail`, `ctl-detail`, `req-detail`, `asset-list`, `asset-detail`, `vuln-list`, `vuln-detail`, `inc-detail`, `doc-list` | most "link" stages |
| The graph | `rec-graph`, `graph-global` | vulnerability-impact 2, new-requirements 3, any dependency stage |
| Entry points | `ask-scope`, `palette-create`, `set-access` | incident-handling 4, change-management 4, roles-raci 1 |

### Latvian UI captures (30 October 2026)

29 stills with ids `lv-*`, taken on the stage tenant "Valsts iestāde A" (demo data) at 1447×840 with Ask
Wingman open, for the Latvian video on the Nacionālās kiberdrošības likums and MK noteikumi Nr. 397. Flows:
`lv-ask-mk397-gaps` (requirements without a working control), `lv-inc-register` (incident registered from
chat, accepted, record created as INCIDENT-29582), `lv-early-warning` (CERT.LV early warning: mandatory
fields, drafts, follow-up tasks) and `lv-selfassess` (Compliance Review of REQ-9408 with a task suggestion).
They fit the NIS2 sector stages on the Latvian page; they are not yet referenced from any `media:` list.

### ISO 27001 ISMS captures (2 November 2026)

32 stills for the ISO 27001 ISMS videos, focused on Plans and Tasks. `lv-isms-*` were taken on "Valsts iestāde A"
(Latvian UI, 1447×840 or 1482×812 or 1568×765), `en-isms-*` on "PeakDefence OU" (English UI, 1568×765); all demo
data. Flows: `lv-isms-plan` (annual ISMS plan drafted with Wingman: ask, instruction, month-by-month schedule,
configuration, activities, generated tasks), `lv-isms-review` and `en-isms-review` (a generated review task: prepared
card, Risk Review skill, findings, completion and accepted suggestion), `lv-isms-a59` and `en-isms-a59` (ISO 27001
A.5.9: how to implement it, and the audit evidence it needs) and `en-isms-plan` (the "Regular ISMS core activities"
plan: tasks, activities, instruction). Not yet referenced from any `media:` list.

### Non-security use-case captures (10 December 2026)

42 stills and 2 recordings from the stage tenant, demo projects "Bank" (records in English) and "Valsts iestāde A"
(records in Latvian), at 1232×960. The app collapses the sidebar below 1280 px, so these frames show the icon rail.
Every still exists with the English interface (`fin-*`, `en-pub-*`) and the Latvian interface (`lv-fin-*`, `lv-pub-*`).
Flows: regulatory change (`fin-signal-guideline`, `fin-req-*`, `fin-ctl-outsourcing-register`, recording
`fin-ask-regulatory-change`), risk and control self-assessment (`fin-risk-*`, `fin-incident-loss`, `fin-signal-kri`,
`fin-ctl-four-eyes`), audit recommendations (`*-pub-audit`, `*-pub-finding`, `*-pub-task-*`, `*-pub-ctl-conflict`,
recording `lv-pub-ask-recommendations`), policy lifecycle (`*-pub-doc-*`, `*-pub-policy-review-task`,
`*-pub-risk-conflict`) and the Brief of the Bank project (`fin-brief-top`). Referenced from the stages of
regulatory-change, control-self-assessment, audit-recommendations and policy-lifecycle with the English-interface ids.
The two recordings were assembled from five full-frame captures each (panel open, question typed, waiting, answer,
end of answer), held 1.5–4 s; the 35–50 s wait for the answer is not shown. In eight `fin-*` stills and in
`fin-ask-regulatory-change` the AI brief card is collapsed to its header, because those briefs did not regenerate
in English on that day; retake them with the card open once they do.

Each of these entries also carries `notes` (English, not shown on the site): what is in frame, the interface
language, the state of the AI card, any person's name, and what the frame is good for. Read it before choosing
between the variants of a still.

## How to combine captures on a stage

A stage carries one idea; its media strip should show that idea in two to four frames, in the order a
reader would experience it. The pattern that works:

1. **The trigger** — where the person is when the stage starts (an email, the Brief, a task, a signal card).
2. **The AI part** — what WINGMAN prepared or proposed (a brief, a suggestion card, a skill's steps).
3. **The decision** — the human accepting, skipping, confirming, choosing an outcome.
4. **The result** — the record afterwards (status changed, score moved, task done, incident linked).

Put the recording first when one exists, then the stills that let a reader see the frames at their own
pace. Reuse a still across stages freely — one capture of the Brief's gap list serves five use cases — but
do not put the same still twice on one page unless the two stages really look at different parts of it.
Keep captions about what is visible; the stage `text` and `ai` fields already say what the stage means.

Where the use-case text promises something the UI does not show (audit evidence and findings, segregation
of duties, document diffs, RACI beyond owner pairs), leave the stage without media rather than show an
unrelated screen; the gaps are listed in the feature-map doc.

## Capturing new material

Setup: the stage tenant for anything involving chat or skills (its AI worker answers in 20–40 s); dev or
stage for plain screens. Viewport 1232×960 or wider, light theme, sidebar open. Before recording a flow,
make sure the records it needs exist and look right (an incident with status and type, a risk with an
open review, a task with a brief). Record the whole arc from trigger to result; stop on the changed state.
Blur member e-mails, webhook secrets and anything from a customer tenant.

Then: drop the file into `static/media/`, add the entry to `data/media.yaml` with title and caption in
both languages, and add the id to the stage(s) it belongs to. Open `/library/` and the use-case page in `hugo server` and
check the strip. If a recording is still on someone's machine, add its entry with
`status: pending` so the stills carry the stage meanwhile.

Record ids seen in captions (INCIDENT-29043, RSK-1487, TSK-25129 …) are demo data on the named tenant and
may change; they are fine on the public site, but do not treat them as stable references.

## Known issues to keep out of the frame

Seen on 16 October 2026: the Tasks board view renders empty because its columns do not match the task
statuses; the Overdue quick view counts completed and cancelled tasks; clicking a skill chip while a record
is scoped can send the label as text and mis-route (type the ask in words instead); the triage skill can
emit a suggestion with a wrong id followed by a corrected duplicate. Crop or re-record around these until
they are fixed.
