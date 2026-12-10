---
title: Iekšējais audits
short: Iekšējais audits
area: audit
weight: 40
summary: Uz riskiem balstīts audita plāns, auditi no tvēruma līdz secinājumiem, konstatējumi, kas sasaistīti ar pierādījumiem, un ieteikumi, kas tiek uzraudzīti līdz slēgšanai, arī ārējo un valsts auditoru ieteikumi.
audience: Iekšējā audita funkcijas uzņēmumos un valsts iestādēs un revīzijas komitejas, kurām tās atskaitās.
standards:
- IIA Globālie iekšējā audita standarti
- ISO 19011
- Ārējo un valsts auditoru ieteikumi
stages:
- title: Uz riskiem balstīts audita plāns
  text: Audita plāns seko risku reģistram. Vispirms augsti riski un jomas, kas sen nav auditētas.
  nodes: [plan, audit, risk]
  links: [plan-audit, plan-risk]
  ai: Jūsu asistents var sagatavot gada plāna projektu no ierakstos esošajiem riskiem, iepriekšējiem auditiem un atvērtajiem konstatējumiem.
  decides: Iekšējā audita vadītājs ierosina; revīzijas komiteja apstiprina.
  media: [plans-list]
- title: Tvērums un deklarētās kontroles
  text: Katram auditam nosaka tvērumu – prasības, procesus vai struktūrvienības. Dokumenti tiek lasīti, lai atrastu organizācijas deklarētās kontroles.
  nodes: [audit, requirement, document, control]
  links: [audit-requirement, audit-document, audit-control]
  ai: Sasaista dokumentus ar prasībām, norādot atsauces uz punktiem.
  decides: Auditors apstiprina tvērumu.
  media: [doc-list]
- title: Pierādījumi un konstatējumi
  text: Pierādījumi tiek izvērtēti, un katrs konstatējums atsaucas uz pierādījumiem, uz kuriem tas balstās.
  nodes: [audit, evidence, finding]
  links: [audit-evidence, evidence-finding, audit-finding]
  ai: Sagatavo konstatējumu projektus no pierādījumiem un ierosina nozīmīgumu.
  decides: Auditors apstiprina vai maina katru konstatējumu.
  media: [ctl-detail]
- title: Secinājumi un ieteikumi
  text: Apstiprinātie konstatējumi kļūst par secinājumiem katrai prasībai, un katrs ieteikums kļūst par uzraudzītu darbību.
  nodes: [finding, conclusion, requirement, task]
  links: [finding-conclusion, conclusion-requirement, finding-task]
  ai: Sagatavo ziņojuma projektu un darbības ar ierosinātiem atbildīgajiem.
  decides: Vadība saskaņo darbības un termiņus.
- title: Ieteikumu izpildes uzraudzība
  text: Iekšējo, ārējo un valsts auditoru ieteikumi tiek uzraudzīti līdz slēgšanai, ar pierādījumu, ka novēršana veikta.
  nodes: [task, plan, evidence, finding]
  links: [task-plan, evidence-finding, finding-task]
  ai: Atgādina atbildīgajiem un ziņo revīzijas komitejai par kavētajiem ieteikumiem.
  decides: Auditors apstiprina slēgšanu.
  media: [task-overdue]
registers:
- entity: audit
  title: Audita joma un plāns
  text: Auditi ar to tvērumu, sasaistīti ar riskiem un prasībām, ko tie aptver.
- entity: finding
  title: Konstatējumi
  text: Novērojumi un neatbilstības, katrs ar atsauci uz pierādījumiem.
- entity: conclusion
  title: Secinājumi
  text: Apstiprinātais rezultāts katrai prasībai un tvērumam, salīdzināms gadu no gada.
- entity: task
  title: Ieteikumi un darbības
  text: Katrs iekšējo vai ārējo auditoru ieteikums ar atbildīgo, termiņu un statusu.
- entity: evidence
  title: Pierādījumi
  text: Kas tika izvērtēts, kad un kurš to darīja.
use_cases:
- uc: audit-recommendations
  text: Katrs jebkura auditora ieteikums tiek uzraudzīts, līdz to slēdz ar pierādījumu.
- uc: auditing
  text: Viens audits no tvēruma līdz secinājumiem, katrs apgalvojums izsekojams līdz pierādījumam.
- uc: audit-scopes
  text: Viens audits vairākām struktūrvienībām vai produktiem, katram savi secinājumi.
- uc: regular-reviews
  text: Ieteikumu izpildes uzraudzība notiek pēc kalendāra.
- uc: management-review
  text: Revīzijas komiteja redz atvērtos ieteikumus un kavētās darbības.
questions:
- q: Vai pagājušā gada ieteikums ir izpildīts?
  a: No ieteikuma uz tā darbību, pierādījumu un apstiprināto secinājumu.
- q: Uz ko balstās šis apgalvojums ziņojumā?
  a: No konstatējuma uz pierādījumiem, uz kuriem tas atsaucas, un prasību, uz ko tas attiecas.
- q: Kuras jomas sen nav auditētas?
  a: No risku reģistra uz auditiem, kas aptvēra katru risku, un to laiku.
regs: [public-sector, iso27001-soc2, financial]
for: [auditor, internal-control]
---

Iekšējam auditam katrs apgalvojums jāizseko līdz pierādījumam un katrs ieteikums – līdz tā izpildei. WINGMAN glabā audita plānu, auditus, konstatējumus, secinājumus un darbības kā sasaistītus ierakstus blakus riskiem un kontrolēm, uz ko tie attiecas, tāpēc audits strādā ar tiem pašiem ierakstiem kā pirmā un otrā līnija, nevis ar atsevišķu kopiju. Tas neaizstāj auditora spriedumu: auditors apstiprina katru konstatējumu un secinājumu.
