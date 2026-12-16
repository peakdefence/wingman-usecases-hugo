# WINGMAN use cases site

A Hugo site (no theme dependency, Hugo extended ≥ 0.146). Multilingual: English at `/`, Latvian at `/lv/`.

```
hugo server            # local preview at http://localhost:1313
hugo --gc --minify     # build to public/
```

## Where things live

| What | Where |
|---|---|
| Data model structure (entity types, positions, links, questions, gaps, use-case groups) | `data/graph.yaml` |
| Data model texts per language | `data/<lang>/model.yaml` |
| Home page structure: the situation cards and the four promises with their use cases | `data/home.yaml`, texts in `i18n/<lang>.toml` (`sit_*`, `prom_*`) |
| "Who it is for" pages, one per visitor situation: problems, glossary, the four promises from that angle, a self-check prompt, screens, what stays with people, and a question picker built from `ask` | `content/<lang>/for/<id>.md` (all in front matter), layout in `layouts/for/` |
| "How it works" pages: working with AI assistants, how AI is controlled, and data, hosting and AI (confirmed facts only; open points go to its question picker) | `content/<lang>/trust/`, layout in `layouts/trust/`; the question picker is `layouts/_partials/ask.html` |
| Step-by-step guides with screenshots of other products (so far: connecting Claude to WINGMAN). Screenshots are anonymised and kept outside the WINGMAN screen library | `content/<lang>/trust/connect-claude.md` and `work-with-claude.md` (prompts and worked examples on the fictional Corvexa workspace), images in `static/guides/<guide>/`, shortcode `layouts/_shortcodes/shot.html` |
| Worked examples on a fictional company (management review pack, audit trace, risk change trail, consultant report). `for` lists the "Who it is for" pages that show each sample | `content/<lang>/samples/`, layout in `layouts/samples/` |
| Glossary, built from the `terms` of the "Who it is for" pages plus its own front matter | `content/<lang>/glossary.md`, layout in `layouts/glossary/` |
| Main menu and footer sitemap: five groups built from the site's sections (`layouts/_partials/navdata.html`); labels in `i18n` (`nav_*`) | `layouts/_partials/header.html`, `footer.html` |
| Contact form at `/contact/` (Netlify Forms, form name `contact`; only email and message required; honeypot `bot-field` plus Netlify spam filtering, no reCAPTCHA). The question picker on "Who it's for" pages hands its message to the form. Set the notification email in Netlify: Site configuration > Forms > Form notifications. Optional extra buttons: `contactEmail` and `linkedinURL` | `content/<lang>/contact/`, `layouts/contact/`, `hugo.toml` `[params]` |
| Use cases, one page each, with stages in front matter | `content/<lang>/use-cases/<id>.md` |
| Sectors and regulations (NIS2, financial, ISO 27001/SOC 2, AI, CRA, GDPR) | `content/<lang>/sectors/<id>.md` |
| Videos (YouTube ids, titles per language, linked use cases and sectors) | `data/videos.yaml` |
| Screenshots and recordings of WINGMAN, one entry per capture, shown under use-case and sector stages and at `/library/` | `static/media/`, `data/media.yaml`, see `MEDIA.md` |
| Case studies | `content/<lang>/case-studies/*.md` |
| Knowledge base: guides and copy-and-paste prompts, one page per topic | `content/<lang>/knowledge-base/*.md`, shortcodes in `layouts/_shortcodes/prompt.html` and `wingman.html` |
| Interface strings | `i18n/<lang>.toml` |
| Visit counter (cookieless): functions, shared logic and tests | `netlify/functions/hit.mjs`, `netlify/functions/stats.mjs`, `netlify/lib/analytics.mjs` |
| Privacy page with the opt-out switch | `content/<lang>/privacy.md`, shortcode `layouts/_shortcodes/analytics-optout.html` |
| Layouts, styles, script | `layouts/`, `assets/css/main.css`, `assets/js/main.js` |

Fonts (Rubik, Nunito, Maven Pro) are self-hosted in `static/fonts/`. The site makes no third-party requests except YouTube thumbnails; the player loads from `youtube-nocookie.com` only after a visitor clicks play.

## Add a video

Append an entry to `data/videos.yaml`:

```yaml
- youtube: abc123XYZ          # id from youtu.be/<id>
  lang: en                    # language spoken in the video
  use_cases: [incident-handling]
  sectors: [nis2]              # optional: shown on these sector pages
  title: { en: "...", lv: "..." }
  description: { en: "...", lv: "..." }
```

It appears on the home page, the Videos page and every listed use-case page. Set `model: true` for videos about the data model itself.

## Add a screenshot or recording

Drop the file into `static/media/<id>.<ext>`, add an entry to `data/media.yaml` with title and caption in both languages, and list the id under `media:` on the stage(s) it illustrates in the English use-case or sector file. It then shows under that stage, in both languages, and in the screen library at `/library/`. See `MEDIA.md` for the schema, naming and how to combine captures.

## Add a case study

```
hugo new content/en/case-studies/my-case.md
```

Fill in the front matter (`client`, `sector`, `standards`, `use_cases`, `videos`) and set `draft: false` to publish. Keep it anonymised: no company, people or tool names, and only results the client has confirmed. Put the Latvian version at the same file name under `content/lv/case-studies/` so the language switch links them. Each use-case page lists the case studies whose `use_cases` include it. The Case studies menu item and home section appear only once one is published.

The example `internal-iso-27001-audit.md` is a draft skeleton and is not built until `draft: false`. Preview drafts with `hugo server -D`.

## Add a knowledge base page

Copy a file in `content/en/knowledge-base/`. Front matter: `title`, `summary` (quote it if it contains a colon), `weight`, `regulations` (list, shown on the card and the page), `audience`, `uc` (a use-case id, linked at the bottom as "the same process in WINGMAN"), `updated`, optional `videos`.

Two shortcodes do the work in the body:

- `{{< prompt id="slug" title="..." >}} plain text {{< /prompt >}}` renders a prompt block with a copy button. The text inside is kept verbatim, so write it as it should be pasted into an LLM; Markdown is not rendered there.
- `{{< wingman uc="incident-handling" stage="4" >}} one or two sentences {{< /wingman >}}` renders the quiet "In WINGMAN" note with a link to that use case stage.

Pages are meant to be useful without WINGMAN; keep the WINGMAN note short and after the content it refers to. Translate at the same file name under each language folder. Prompts can stay in English in a translation when they tell the model to answer in the user's language; translate the framing text.

## Add or change a use case

Copy a file in `content/en/use-cases/`. Each stage has:

- `title`, `text`, `ai` (what WINGMAN and AI propose), `decides` (who confirms);
- `nodes`: entity ids lit on the graph;
- `links`: edges as `from-to`, either order, which must exist in `data/graph.yaml`;
- `conflict: true` (optional): draws the link as a conflict, e.g. segregation of duties.

`group` is one of `assurance`, `risk`, `operations`, `compliance`, `accountability`. `uc` is the stable id used by videos and case studies. Translate at the same file name under each language folder.

## Add or change an area page

Area pages (`content/<lang>/areas/<id>.md`) show WINGMAN by area of responsibility: risk management, compliance, internal control, internal audit, governance, third parties, continuity and information security. They use the same front matter as sector pages (`registers`, `stages`, `use_cases`, `questions`), plus:

- `area`: the area id; a video lists it under `areas:` in `data/videos.yaml` to appear on the page;
- `regs`: sector page ids shown as "Regulations in this area";
- `for`: persona page ids (`content/<lang>/for/`) shown as "Who works in this area".

Areas appear in the "Areas" menu group and on the home page, ordered by `weight`. Use-case pages list the areas and sectors that give them an angle.

## Add or change a sector page

Copy a file in `content/en/sectors/`. Front matter:

- `title`, `short` (label used on use-case pages), `weight`, `summary`, `audience`, `standards`;
- `registers`: `entity` (an entity id from `data/graph.yaml`), `title`, `text`: the registers WINGMAN keeps for this regulation;
- `stages`: the governance cycle on the graph, same format as use-case stages;
- `use_cases`: `uc` (a use-case id) and `text`: what the use case looks like under this regulation. Each listed use case shows the angle on its own page under "Sector angles";
- `questions`: `q` and `a`.

The body is a short introduction. Translate at the same file name under each language folder.

## Visit counter

The site counts visits itself, without cookies or third parties. The page script sends a beacon to `/api/hit` for the page view, for each `h2` and prompt block that scrolls into view, and for each prompt copied. The function hashes the visitor's address and browser with a random salt that changes every day, keeps the hash only inside that day's document, and replaces it by a count two days later. Known bots, Global Privacy Control, Do Not Track and the opt-out switch on `/privacy/` are honoured. Data lives in the Netlify Blobs store `hits`.

Campaign links: when a visitor lands with `utm_source` in the URL, the view also carries `utm_source`, `utm_medium`, `utm_campaign` and `utm_content`, cleaned to lower-case labels, and the stats page shows them in a "Campaigns" table with visits, daily uniques and landing pages. For LinkedIn ads, put this in the campaign's URL tracking parameters: `utm_source=linkedin&utm_medium=paid-social&utm_campaign={{CAMPAIGN_NAME}}&utm_content={{CREATIVE_ID}}`. Click identifiers such as `li_fat_id` are never read or stored.

Setup on Netlify: set the environment variable `STATS_TOKEN` to a long random string of letters and digits only, for example the output of `openssl rand -hex 32` (required; the stats page returns 503 without it). Symbols such as `#`, `&`, `%` or `+` break when the token is pasted into a URL, so avoid them and optionally `HIT_SECRET` as an extra ingredient of the daily hash. Then open `https://<site>/api/stats?token=<STATS_TOKEN>`: per day, per page and per section tables, `&days=7|30|90`, `&page=/path/` to filter the section table, `&format=json` for raw numbers. Uniques are per UTC day and summed over the period.

Run `npm test` for the logic tests. `npm install` is only needed for the functions; Hugo itself has no npm dependency.

## Add a language (e.g. Estonian)

1. In `hugo.toml`, add `[languages.et]` with `languageName`, `languageCode`, `contentDir = "content/et"` and a `weight`.
2. Copy `i18n/en.toml` to `i18n/et.toml` and translate it.
3. Copy `data/en/model.yaml` to `data/et/model.yaml` and translate it. Any key you leave out falls back to English.
4. Copy `content/en/` to `content/et/` and translate it. Untranslated pages simply don't exist in that language.
5. Add `et:` titles and descriptions to `data/videos.yaml`. These fall back to `en`.

The language switcher and the `hreflang` tags pick up new languages automatically.

## Deep links

- `/#e-risk` opens an entity in the explorer.
- `/#questions` and `/#gaps` open those explorer modes.
- `/use-cases/<id>/#stage-3` opens a use case at a stage.

## Campaign page: ISMS move-in

A standalone offer page at `/iso27001-move-in/` in English, Latvian (`/lv/` under it), Lithuanian (`/lt/`) and Estonian (`/et/`), with an order form. It is not in the menu, the footer sitemap or `sitemap.xml`, and it carries `noindex`: it is reached only from campaign links.

| What | Where |
|---|---|
| Dates, prices, video, form name, links to the terms | `data/movein/config.yaml` |
| Texts per language | `data/movein/<lang>.yaml` (same keys in each) |
| Pages (front matter only) and confirmation pages | `content/en/iso27001-move-in/` |
| Layout, styles, script | `layouts/movein/`, `layouts/_partials/movein/`, `assets/css/movein.css`, `assets/js/movein.js` |
| Video and poster | `static/movein/` |

Switch-off: after `offer_ends_at` the order form is replaced by "talk to us"; after `closes_at` every language shows the "offer has ended" notice. Both are checked in the visitor's browser and again at build time, so no rebuild is needed on the day. To take the page down for good, delete the folders above.

Order form: Netlify Forms, form name `move-in-order` (company, name and work email required; subscription period of 1, 2 or 3 years in `period-years`; honeypot `bot-field`). Set the notification email in Netlify under Forms > Form notifications. No payment is taken. While `terms_url` and `dpa_url` are empty the confirmation box says the agreement is sent for signature; fill both in to switch it to "I accept the subscription terms and the data processing agreement".

The pages live in the English content tree on purpose: Lithuanian and Estonian are not site languages, and adding them would publish half-translated copies of the whole site.

Language check: before changing a `data/movein/<lang>.yaml` file, run the `language-check` agent (`.claude/agents/language-check.md`) on it and apply what it confirms.

### Second campaign page: MK 397 (Latvian only)

`/mk397/` uses the same layouts with its own data set: `data/mk397/config.yaml` (dates, prices, form name `mk397-order`, `base`, `default_lang`) and `data/mk397/lv.yaml` (texts). A campaign page picks its data set with the front matter key `movein_data` (default `movein`); pages are in `content/en/mk397/`. Differences from the ISMS move-in page, all driven by data: no video (the hero shows `hero_facts`, the recurring deadlines with their MK 397 points), no language switcher (one language), and extra sections from `blocks` (reporting and audit, services, sectors). The legal facts on the page were checked against MK noteikumi Nr. 397 on likumi.lv; recheck them when the regulation changes.

To add another campaign page: copy `data/mk397/` to a new folder, set `base` and `form_name`, and add a `content/en/<name>/_index.md` and `thanks.md` with `movein_data: <folder>`.

The hero video is `static/media/videos/wingman-mk397-lv.mp4` (set under `video` in `data/mk397/config.yaml`). The same file is listed in `data/videos.yaml` with `only_langs: [lv]` and `sectors: [nis2]`, so it also appears on the Latvian NIS2 / NKDL sector page and in the Latvian video lists; that entry does not link to the campaign page.
