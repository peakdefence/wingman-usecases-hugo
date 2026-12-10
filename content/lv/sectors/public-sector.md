---
title: Publiskais sektors – iekšējā kontrole, revīziju ieteikumi un atbildība
short: Publiskais sektors
sector: public-sector
weight: 15
summary: Vadīt iestādes risku vadību, iekšējās kontroles sistēmu un revīziju ieteikumu izpildi uz viena ierakstu kopuma un parādīt augstākai iestādei un Valsts kontrolei, kas izlemts un izdarīts.
audience: Ministrijas, aģentūras, pašvaldības un citas publiskas personas institūcijas, kā arī valsts un pašvaldību kapitālsabiedrības, kas ievēro publiskā sektora pārvaldības noteikumus.
standards:
- Iekšējās kontroles sistēmas prasības iestādēm
- Prasības korupcijas un interešu konflikta riska novēršanai
- Valsts kontroles ieteikumi
- COSO un INTOSAI vadlīnijas
- IIA Globālie iekšējā audita standarti
stages:
- title: Kompetence un pienākumi
  text: Tas, kas iestādei jādara, izriet no tās darbības likuma vai nolikuma, nozares likumiem, Ministru kabineta noteikumiem un augstākas iestādes norādījumiem. Katrs pienākums ir ieraksts, kas sasaistīts ar iekšējiem noteikumiem, kuri to interpretē.
  nodes: [requirement, document, role]
  links: [requirement-requirement, requirement-document, role-document]
  ai: Sadala likumu vai noteikumus pienākumos un ierosina sasaisti ar esošajiem iekšējiem noteikumiem.
  decides: Jurists vai atbilstības vadītājs apstiprina interpretāciju.
  media: [req-detail]
- title: Funkcijas, pakalpojumi un riski
  text: Iestādes funkcijas un publiskie pakalpojumi ir ierakstīti ar to īpašniekiem. Riski to izpildei, no stratēģiskajiem līdz darbības riskiem, tiek novērtēti katrai funkcijai un apkopoti iestādes līmenī.
  nodes: [asset, risk, role]
  links: [risk-asset, role-asset, role-risk, risk-risk]
  ai: Vada risku intervijas ar funkciju īpašniekiem un sagatavo risku projektus.
  decides: Funkciju īpašnieki apstiprina; iestādes vadītājs apstiprina reģistru.
  media: [risk-matrix, risk-detail]
- title: Iekšējās kontroles sistēma
  text: Katrai kontrolei ir īpašnieks, biežums un riski un pienākumi, kam tā kalpo, tāpēc iekšējās kontroles sistēmu var parādīt tādu, kāda tā ir šodien.
  nodes: [control, risk, requirement, role]
  links: [control-risk, requirement-control, role-control]
  ai: Sasaista pienākumus un riskus ar esošajām kontrolēm un uzskaita tos, kam kontroles nav.
  decides: Vadība nozīmē īpašniekus.
  media: [ctl-detail, brief-gaps]
- title: Korupcijas un interešu konflikta riski
  text: Funkcijas, kas pakļautas korupcijas vai interešu konflikta riskam, tiek novērtētas tāpat kā jebkurš cits risks, un pasākumi pret tiem ir kontroles ar īpašniekiem, rakstiskām procedūrām un pierādījumiem.
  nodes: [risk, asset, control, document]
  links: [risk-asset, control-risk, control-document]
  ai: Ierosina tipiskus riskus pakļautajām funkcijām, piemēram, iepirkumiem, atļauju izsniegšanai un maksājumiem, lai īpašnieki tos novērtētu.
  decides: Funkciju īpašnieki novērtē riskus; iestādes vadītājs apstiprina pasākumus.
- title: Revīziju un auditu ieteikumi
  text: Iekšējā audita un Valsts kontroles ieteikumi kļūst par darbībām ar atbildīgajiem un termiņiem, kas tiek uzraudzītas, līdz tās slēdz ar pierādījumu.
  nodes: [audit, finding, task, evidence, plan]
  links: [audit-finding, finding-task, evidence-finding, task-plan]
  ai: Atgādina atbildīgajiem un uzskaita kavētos ieteikumus.
  decides: Auditors apstiprina slēgšanu.
  media: [task-overdue]
- title: Ziņošana un uzraudzība
  text: Iestādes vadītājs pēc kalendāra pārskata riskus, kontroles, atvērtos ieteikumus un kavētās darbības, un pārskati augstākai iestādei tiek sagatavoti no tiem pašiem ierakstiem.
  nodes: [plan, document, role, risk]
  links: [role-plan, plan-document, plan-risk]
  ai: Sagatavo pārskata materiālus un ziņojuma projektu no aktuālajiem ierakstiem.
  decides: Iestādes vadītājs izlemj un paraksta.
  media: [brief-top, task-calendar]
registers:
- entity: requirement
  title: Kompetence un pienākumi
  text: Pienākumi no darbības likuma vai nolikuma, nozares likumiem, Ministru kabineta noteikumiem un norādījumiem, sasaistīti ar iekšējiem noteikumiem un kontrolēm.
- entity: asset
  title: Funkcijas un publiskie pakalpojumi
  text: Ko iestāde nodrošina, ar īpašniekiem un to, no kā katra funkcija ir atkarīga.
- entity: risk
  title: Risku reģistrs
  text: Stratēģiskie, darbības, finanšu, atbilstības, korupcijas un drošības riski vienā skalā.
- entity: control
  title: Iekšējās kontroles sistēma
  text: Kontroles ar īpašniekiem, biežumu, riskiem, ko tās mazina, un pienākumiem, ko tās izpilda.
- entity: finding
  title: Revīziju un auditu ieteikumi
  text: Iekšējā audita un Valsts kontroles ieteikumi, katrs ar savu darbību un statusu.
- entity: document
  title: Iekšējie noteikumi un lēmumi
  text: Noteikumi, rīkojumi, procedūras un protokoli ar īpašniekiem, apstiprināšanas un pārskatīšanas datumiem.
- entity: role
  title: Atbildības
  text: Kurš atbild par katru funkciju, risku un kontroli, neatkarīgi no tā, kurš ieņem amatu.
use_cases:
- uc: regulatory-change
  text: Jauns vai grozīts likums vai Ministru kabineta noteikumi parāda, kurus iekšējos noteikumus un kontroles tie ietekmē.
- uc: audit-recommendations
  text: Iekšējā audita un Valsts kontroles ieteikumi tiek uzraudzīti, līdz tos slēdz ar pierādījumu.
- uc: risk-identification
  text: Risku intervijas ar katras funkcijas īpašnieku, aptverot vairāk nekā IT.
- uc: roles-raci
  text: Atbildības ir piesaistītas amatiem un lomām, tāpēc tās pārdzīvo darbinieku maiņu vai reorganizāciju.
- uc: regular-reviews
  text: Riski, iekšējie noteikumi un kontroles tiek pārskatīti pēc kalendāra, ko apstiprina iestādes vadītājs.
- uc: auditing
  text: Iekšējais audits strādā ar tiem pašiem ierakstiem, un tā ieteikumi kļūst par uzraudzītām darbībām.
- uc: new-requirements
  text: Jauns likums vai Ministru kabineta noteikumi tiek sasaistīti ar to, ko iestāde jau dara.
- uc: management-review
  text: Iestādes vadītājs vienā pārskatā redz riskus, atvērtos ieteikumus un kavētās darbības.
- uc: supplier-evaluation
  text: Ārpakalpojumi un piegādātāji tiek novērtēti un uzraudzīti tāpat kā jebkura cita atkarība.
questions:
- q: Kuri revīziju ieteikumi vēl ir atvērti, un kas par tiem atbild?
  a: No katra ieteikuma uz tā darbību, atbildīgo, termiņu un pierādījumu, ka tas izpildīts.
- q: Vai varam parādīt, kā mūsu iekšējās kontroles sistēma darbojas šodien?
  a: No katras funkcijas uz tās riskiem, kontrolēm, kas tos mazina, to īpašniekiem un pierādījumiem.
- q: Kuras funkcijas ir pakļautas korupcijas riskam, un ko mēs ar to darām?
  a: No funkcijām, kas atzīmētas kā pakļautas, uz to riskiem un ieviestajām kontrolēm un procedūrām.
- q: Ko šie jaunie noteikumi prasa no mums, ko vēl nedarām?
  a: No jaunajiem pienākumiem uz kontrolēm, kas tos jau izpilda, un atlikušajām nepilnībām.
---

Publiskā sektora iestādes atskaitās vairāk nekā vienam uzraugam: augstākai iestādei vai domei, valdības noteiktajām iekšējās kontroles prasībām, iekšējam auditam un Valsts kontrolei. Katrs savā formā prasa vienu un to pašu: zināmus riskus, strādājošas kontroles, konkrētus atbildīgos un pierādījumus, ka ieteikumi ir izpildīti.

Citās valstīs noteikumi un augstākā revīzijas iestāde ir citi, bet struktūra ir tā pati. WINGMAN glabā pienākumus, funkcijas, riskus, kontroles, ieteikumus un lēmumus kā vienu sasaistītu ierakstu kopumu, kurā jūsu valsts noteikumi ir ielādēti kā pienākumi. Iestādes, uz kurām attiecas arī kiberdrošības regulējums, piemēram, Nacionālās kiberdrošības likums, uztur to tajā pašā ierakstu kopumā kā vēl vienu pienākumu kopu.
