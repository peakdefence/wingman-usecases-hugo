---
title: Organizācijas un darbības risku vadība
short: Risku vadība
area: risk
weight: 10
summary: Viena risku hierarhija stratēģiskajiem, darbības, finanšu, atbilstības, reputācijas un drošības riskiem, ar īpašniekiem, risku apetīti, kontrolēm un notikumiem, kas to maina.
audience: Risku vadītāji un otrā aizsardzības līnija jebkurā organizācijā, no valsts iestādēm līdz bankām.
standards:
- ISO 31000
- COSO ERM
- DORA un EBI iekšējās pārvaldības vadlīnijas (finanšu nozare)
stages:
- title: Taksonomija un apetīte
  text: Organizācijas līmeņa riski ir vienas hierarhijas augšā. Procesu un struktūrvienību riski apkopojas tajos, katram ir īpašnieks un vieta attiecībā pret risku apetīti.
  nodes: [risk, role, document]
  links: [risk-risk, role-risk, role-document]
  ai: Ierosina hierarhiju no esošajiem reģistriem un risku apetītes paziņojuma.
  decides: Risku vadības funkcija ierosina; vadības institūcija apstiprina.
  media: [risk-matrix, risk-list]
- title: Risku identificēšana
  text: Īpašnieki strukturētā intervijā identificē riskus saviem mērķiem. Katrs risks tiek sasaistīts ar procesiem, aktīviem un piegādātājiem, uz ko tas attiecas.
  nodes: [risk, asset, supplier, role]
  links: [risk-asset, risk-supplier, role-risk]
  ai: Uzdod jautājumus, salīdzina atbildes ar esošajiem riskiem un sagatavo jaunus.
  decides: Riska īpašnieks apstiprina katru risku.
  media: [risk-detail]
- title: Novērtēšana un apstrāde
  text: Katram riskam ir varbūtība, ietekme un apstrādes lēmums. Kontroles, kas to mazina, ir sasaistītas, un plānotajām kontrolēm ir uzdevumi ar atbildīgajiem un termiņiem.
  nodes: [risk, control, task, plan]
  links: [control-risk, control-task, task-plan]
  ai: Ierosina vērtējumus ar pamatojumu un atkārtoti izmanto jau esošās kontroles.
  decides: Riska īpašnieks novērtē; vadības institūcija pieņem atlikušo risku.
  media: [risk-accept-1-suggestion, risk-accept-2-accepted, risk-confirm-3-completed]
- title: Notikumi un rādītāji
  text: Zaudējumi un gandrīz notikušie gadījumi tiek reģistrēti kā incidenti, un galvenie riska rādītāji un audita rezultāti ienāk kā signāli. Abi maina vērtējumus starp pārskatīšanām.
  nodes: [signal, incident, risk, finding]
  links: [signal-risk, signal-incident, incident-risk]
  ai: Sasaista katru notikumu ar riskiem, ko tas skar, un ierosina vērtējuma izmaiņu.
  decides: Riska īpašnieks izmaiņu pieņem vai noraida.
  media: [sig-inbox, risk-review-card]
- title: Pārskatīšana un ziņošana
  text: Pārskatīšanas notiek katram riskam pēc kalendāra, un valde redz reģistru attiecībā pret apetīti ar to, kas mainījies kopš iepriekšējās reizes.
  nodes: [plan, risk, role, document]
  links: [plan-risk, role-plan, role-document]
  ai: Sagatavo katru pārskatīšanu no izmaiņām un risku ziņojuma projektu.
  decides: Vadības institūcija lemj par darbībām.
  media: [task-review-card, brief-top]
registers:
- entity: risk
  title: Risku reģistrs un hierarhija
  text: Stratēģiskie, darbības, finanšu, atbilstības, reputācijas, datu aizsardzības un drošības riski vienā skalā, apkopoti līdz organizācijas līmenim.
- entity: control
  title: Kontroles
  text: Ko organizācija dara, lai mazinātu katru risku, ar īpašniekiem, biežumu un pierādījumiem.
- entity: incident
  title: Incidenti, arī zaudējumi
  text: Kas patiešām notika, reģistrēts kā incidents ar cēloni un riskiem, ko tas īstenoja. Zaudējumu summu var glabāt pielāgotā laukā.
- entity: signal
  title: Rādītāji un notikumi
  text: Signāli, piemēram, galvenie riska rādītāji, sūdzības, ziņas, piegādātāju paziņojumi un audita rezultāti, katrs izvērtēts un sasaistīts ar riskiem.
- entity: asset
  title: Procesi un aktīvi
  text: Procesi, pakalpojumi un aktīvi, attiecībā pret kuriem tiek vērtēti riski.
use_cases:
- uc: control-self-assessment
  text: Procesu īpašnieki noteiktā ciklā novērtē savus riskus un kontroles, un otrā līnija rezultātu apstrīd.
- uc: risk-identification
  text: Intervējiet katru īpašnieku par riskiem viņa mērķiem, ne tikai IT.
- uc: risk-review
  text: Plānotas pārskatīšanas katram riskam, sagatavotas no tā, kas mainījies kopš iepriekšējās.
- uc: business-impact-analysis
  text: Procesa zaudēšanas ietekme laika gaitā, kas nosaka darbības risku vērtējumus.
- uc: incident-handling
  text: Incidenti, arī zaudējumi, īsteno riskus un atjauno to vērtējumus.
questions:
- q: Kur mēs pārsniedzam risku apetīti?
  a: No risku matricas uz riskiem virs apetītes, ar to īpašniekiem, kontrolēm un apstrādes lēmumiem.
- q: Kuriem šī ceturkšņa notikumiem vajadzēja mainīt vērtējumu?
  a: No signāliem un incidentiem uz riskiem, ko tie skar, parādot, kuras pārskatīšanas tos ņēma vērā.
- q: Kuriem riskiem nav strādājošas kontroles?
  a: Riski bez kontroles vai ar kontrolēm, kuru pierādījumiem beidzies derīgums, ir uzskaitīti kā nepilnības.
regs: [public-sector, financial, nis2]
for: [risk, board]
---

Lielākā daļa organizāciju jau vada riskus, tikai ne vienuviet. Darbības riski ir pie procesu īpašniekiem, finanšu riski – finansēs, atbilstības riski – atbilstības funkcijā un drošības riski – IT. WINGMAN uztur tos kā vienu sasaistītu ierakstu hierarhiju vienā skalā, tāpēc valdes skats apkopojas no riskiem, ko īpašnieki patiešām vada.
