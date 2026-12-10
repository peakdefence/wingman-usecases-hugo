---
title: Atbilstības vadība
short: Atbilstības vadība
area: compliance
weight: 20
summary: Katrs pienākums no likumiem, uzraugiem, vadlīnijām, standartiem un līgumiem kā ieraksts, sasaistīts ar to, ko jau darāt, ar nepilnībām, atbildīgajiem un ziņojumiem, ko prasa uzraugi.
audience: Atbilstības speciālisti un juristi jebkurā nozarē un valstī, arī organizācijās, kuras uzrauga vairāki uzraugi vienlaikus.
standards:
- Jebkuras valsts likumi un normatīvie akti
- Uzraudzības vadlīnijas un uzraugu pieprasījumi
- ISO 37301
- Līgumi un iekšējie noteikumi
stages:
- title: Pienākumu katalogs
  text: Katrs pienākums ir ieraksts, kas glabāts pa punktiem neatkarīgi no avota. Pienākumi, kas prasa to pašu, ir sasaistīti savā starpā.
  nodes: [requirement, document]
  links: [requirement-requirement, requirement-document]
  ai: Sadala jaunu tekstu pienākumos un ierosina sasaisti ar esošajiem.
  decides: Atbilstības īpašnieks apstiprina interpretāciju.
  media: [req-detail]
- title: Sasaiste ar esošo
  text: Katrs pienākums ir sasaistīts ar kontrolēm, dokumentiem un procesiem, kas to izpilda. Ko nekas neizpilda, ir nepilnība.
  nodes: [requirement, control, document, asset]
  links: [requirement-control, control-document, control-asset]
  ai: Sasaista pienākumus ar esošajām kontrolēm un uzskaita nepilnības.
  decides: Atbilstības īpašnieks saskaņo nepilnību sarakstu.
  media: [ctl-detail, brief-gaps]
- title: Nepilnību novēršana
  text: Katra nepilnība kļūst par uzdevumu vai plānotu kontroli ar atbildīgo un termiņu, apkopotu vienā atbilstības plānā.
  nodes: [control, task, plan, role]
  links: [control-task, task-plan, role-plan]
  ai: Sagatavo plānu un atgādina atbildīgajiem, tuvojoties termiņiem.
  decides: Atbildīgie apņemas ievērot termiņus; vadība apstiprina plānu.
  media: [plan-detail, task-overdue]
- title: Pierādījumi un ziņošana
  text: Kontrolēm ir pierādījumi ar derīguma termiņu. Pašnovērtējumi un ziņojumi uzraugiem tiek sagatavoti no tiem pašiem ierakstiem.
  nodes: [control, evidence, conclusion, requirement]
  links: [control-evidence, conclusion-requirement]
  ai: Saliek ziņojumu katrai prasībai ar ierosināto izpildes līmeni un pamatojumu.
  decides: Konkrēta persona pārskata un apstiprina pirms iesniegšanas.
  media: [brief-top]
- title: Regulējuma izmaiņas
  text: Jauns likums, uzrauga vēstule vai grozītas vadlīnijas ienāk kā signāls un tiek izsekotas līdz pienākumiem, kontrolēm un atbildīgajiem, ko tās ietekmē.
  nodes: [signal, requirement, control, task]
  links: [requirement-control, control-task]
  ai: Salīdzina jauno tekstu ar esošajiem pienākumiem un ierosina izmaiņas.
  decides: Atbilstības īpašnieks izlemj, kas mainās.
  media: [sig-inbox]
registers:
- entity: requirement
  title: Pienākumu katalogs
  text: Pienākumi no visiem avotiem pa punktiem, sasaistīti savā starpā starp likumiem, standartiem un līgumiem.
- entity: control
  title: Pasākumi un kontroles
  text: Ko organizācija dara, lai izpildītu katru pienākumu, ar īpašnieku un pierādījumiem.
- entity: document
  title: Politikas un interpretācijas
  text: Kā katrs pienākums piemērojams šeit, pierakstīts un apstiprināts.
- entity: conclusion
  title: Atbilstības statuss
  text: Apstiprinātais izpildes līmenis katram pienākumam, salīdzināms starp cikliem.
- entity: task
  title: Atbilstības plāns
  text: Darbības nepilnību novēršanai ar atbildīgajiem un termiņiem.
use_cases:
- uc: regulatory-change
  text: Likuma vai vadlīniju izmaiņa tiek izsekota līdz pienākumiem, kontrolēm un īpašniekiem, ko tā ietekmē.
- uc: new-requirements
  text: Jauns regulējums sākas no tā, kas jau ir izpildīts, un darbā pārvēršas tikai reālās nepilnības.
- uc: regular-reviews
  text: Politikas, pienākumi un pierādījumi tiek pārskatīti katrs savā ciklā.
- uc: gdpr-dpia
  text: Datu aizsardzības pienākumi atrodas tajā pašā katalogā kā visi citi avoti.
- uc: management-review
  text: Vadība redz atbilstības statusu, kavētās darbības un pieņemamos lēmumus.
questions:
- q: Kurus pienākumus nekas neizpilda?
  a: Pienākumi bez kontroles vai tikai ar kontrolēm bez aktuāliem pierādījumiem ir uzskaitīti ar to īpašniekiem.
- q: Ko mums maina šis jaunais likums?
  a: No jaunajiem pienākumiem uz esošajiem, ar kuriem tie sasaistīti, kontrolēm, kas tos jau izpilda, un atlikušajām nepilnībām.
- q: Vai varam sagatavot ziņojumu uzraugam jau šodien?
  a: Tas tiek sagatavots no ierakstiem, ar ierosināto statusu katrai prasībai, ko pārskata un apstiprina konkrēta persona.
regs: [financial, gdpr, ai-governance, nis2]
for: [compliance, board]
---

Prasības organizācijā ienāk no daudziem virzieniem vienlaikus: nacionālie likumi, ES regulas, uzraugu vadlīnijas, nozares standarti, klientu līgumi un pašas organizācijas iekšējie noteikumi. WINGMAN glabā katru pienākumu vienreiz, sasaista pārklājošos pienākumus savā starpā un ar kontrolēm, kas tos izpilda, tāpēc jauna prasība sākas no tā, kas jau ir ieviests, neatkarīgi no tā, no kura uzrauga vai valsts tā nāk.
