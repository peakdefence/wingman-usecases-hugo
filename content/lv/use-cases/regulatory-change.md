---
title: Regulējuma izmaiņas
uc: regulatory-change
group: compliance
weight: 95
summary: Kad mainās likums, vadlīnijas vai uzrauga norādījums, redzēt, ko tas ietekmē, saplānot darbu un parādīt, ka tas izdarīts.
standards:
- Jebkuras valsts likumi un normatīvie akti
- Uzraudzības vadlīnijas
- ISO 37301
stages:
- title: Pamanīšana
  text: Jauns likums, grozītas vadlīnijas vai uzrauga vēstule tiek reģistrēta kā signāls, kas sasaistīts ar atbilstības risku, uz ko tas attiecas.
  nodes:
  - signal
  - risk
  - requirement
  links:
  - signal-risk
  media:
  - sig-inbox
  ai: Apkopo izmaiņu un ierosina, kurus esošos pienākumus tā varētu skart.
  decides: Atbilstības īpašnieks izvērtē.
- title: Salīdzināšana
  text: Jaunais teksts tiek sadalīts pienākumos un sasaistīts ar jau ierakstītajiem, tāpēc izceļas tikai tas, kas patiešām ir jauns vai mainīts.
  nodes:
  - requirement
  - document
  links:
  - requirement-requirement
  - requirement-document
  media:
  - req-detail
  ai: Ierosina pienākumus un to sasaisti ar atsaucēm uz tekstu.
  decides: Atbilstības īpašnieks apstiprina interpretāciju.
- title: Ietekme
  text: Katrs mainītais pienākums parāda kontroles, procesus, iekšējos noteikumus un īpašniekus, kas no tā atkarīgi.
  nodes:
  - requirement
  - control
  - asset
  - document
  - role
  links:
  - requirement-control
  - control-asset
  - control-document
  - role-control
  media:
  - ctl-detail
  ai: Uzskaita, kas tiek ietekmēts un kur jauno pienākumu vēl nekas neizpilda.
  decides: Kontroļu un procesu īpašnieki apstiprina.
- title: Plāns
  text: Nepilnības kļūst par uzdevumiem plānā ar atbildīgo lomu, un termiņi tiek noteikti pret dienu, kad izmaiņa stājas spēkā.
  nodes:
  - control
  - task
  - plan
  - role
  links:
  - control-task
  - task-plan
  - role-plan
  media:
  - plan-detail
  ai: Sagatavo plānu un atgādina atbildīgajiem, tuvojoties termiņam.
  decides: Atbildīgā loma apstiprina plānu.
- title: Apstiprināšana
  text: Kad darbs ir izdarīts, tiek pievienoti pierādījumi, un katra mainītā pienākuma statuss tiek apstiprināts un saglabāts.
  nodes:
  - control
  - evidence
  - conclusion
  - requirement
  links:
  - control-evidence
  - conclusion-requirement
  ai: Saliek statusu pa pienākumiem vadībai vai uzraugam.
  decides: Konkrēta persona apstiprina katru statusu.
---
