---
title: Iekšējā kontrole
short: Iekšējā kontrole
area: control
weight: 30
summary: Kontroles ar īpašniekiem, biežumu un pierādījumiem, pašnovērtējumi pēc kalendāra, pienākumu nodalīšana un nepilnības, kas tiek uzraudzītas līdz slēgšanai.
audience: Iekšējās kontroles funkcijas, finanšu un darbības vadītāji un valsts iestādes, kurām jāuztur iekšējās kontroles sistēma.
standards:
- COSO iekšējās kontroles ietvars
- Nacionālās iekšējās kontroles prasības valsts iestādēm
- Iekšējās pārvaldības vadlīnijas (finanšu nozare)
stages:
- title: Procesi un riski
  text: Tvērumā esošie procesi tiek ierakstīti ar to īpašniekiem, un katra procesa riski tiek ar tiem sasaistīti.
  nodes: [asset, risk, role]
  links: [risk-asset, role-asset, role-risk]
  ai: Sagatavo procesu sarakstu un tipiskos riskus no esošajiem dokumentiem.
  decides: Procesu īpašnieki apstiprina.
  media: [asset-list]
- title: Kontroles un īpašnieki
  text: Katra kontrole ir ieraksts ar to, ko tā dara, kam tā pieder, cik bieži tā tiek veikta un kuriem riskiem un prasībām tā kalpo.
  nodes: [control, role, risk, requirement]
  links: [role-control, control-risk, requirement-control]
  ai: Ierosina kontroles riskiem, kuriem to nav, un iezīmē kontroles bez īpašnieka.
  decides: Vadība nozīmē īpašniekus.
  media: [ctl-detail]
- title: Pašnovērtējums un testēšana
  text: Pašnovērtējumi un kontroļu testi notiek pēc kalendāra. Katrs rada pierādījumu ar aptverto periodu.
  nodes: [plan, control, evidence, task]
  links: [control-evidence, control-task, task-plan]
  ai: Sagatavo katru novērtējumu ar izmaiņām un atgādina par kavētajiem.
  decides: Kontroļu īpašnieki novērtē; otrā līnija apstrīd.
  media: [plan-activities, task-review-card]
- title: Nepilnības un darbības
  text: Neizdevies tests vai vāja kontrole kļūst par nepilnību ar darbību, atbildīgo un termiņu, sasaistītu ar risku, ko tā atstāj atvērtu.
  nodes: [finding, task, control, risk]
  links: [finding-task, control-task, control-risk]
  ai: Sagatavo darbību un seko tai līdz slēgšanai.
  decides: Kontroles īpašnieks apņemas novērst.
  media: [task-overdue]
- title: Pienākumu nodalīšana
  text: Pienākumi pieder lomām, un cilvēki ieņem lomas, tāpēc var pārbaudīt, vai vienai personai nav divu lomu, kurām jābūt nodalītām.
  nodes: [person, role, control]
  links: [person-role, role-control]
  ai: Jūsu asistents var uzskaitīt cilvēkus, kuriem ir lomas, ko esat nosaukuši par nesavienojamām.
  decides: Vadība pārdala lomas vai pieņem konfliktu ar pamatojumu.
  conflict: true
registers:
- entity: control
  title: Kontroļu reģistrs
  text: Katra kontrole ar aprakstu, īpašnieku, biežumu, riskiem, ko tā mazina, un prasībām, ko tā izpilda.
- entity: evidence
  title: Pierādījumi
  text: Apliecinājums, ka katra kontrole veikta, ar aptverto periodu un derīguma termiņu.
- entity: role
  title: Lomas un īpašnieki
  text: Kontroļu īpašnieki, procesu īpašnieki un apstiprinātāji neatkarīgi no tā, kurš šodien ieņem lomu.
- entity: finding
  title: Nepilnības
  text: Kontroles, kuru trūkst, kas ir slikti izveidotas vai netiek veiktas, katra ar darbību.
- entity: plan
  title: Novērtējumu kalendārs
  text: Gadam plānotie pašnovērtējumi, testi un pārskatīšanas.
use_cases:
- uc: control-self-assessment
  text: Īpašnieki novērtē savas kontroles noteiktā ciklā, sākot no tā, kas noticis kopš iepriekšējās reizes.
- uc: roles-raci
  text: Kontroļu īpašumtiesības ir skaidras, un pienākumu nodalīšanu var pārbaudīt pēc tā, kuram ir kura loma.
- uc: regular-reviews
  text: Pašnovērtējumi un pārskatīšanas notiek pēc kalendāra, nevis pēc atmiņas.
- uc: auditing
  text: Iekšējais audits pārbauda tās pašas kontroles un pierādījumus, ko uztur pirmā un otrā līnija.
- uc: management-review
  text: Vadība redz, kuras kontroles nedarbojas, kuras darbības kavējas un kas jāizlemj.
questions:
- q: Kurām kontrolēm nav aktuālu pierādījumu?
  a: Kontroles, kuru pierādījumiem beidzies derīgums vai kuriem tie nekad nav pievienoti, ir uzskaitītas ar īpašniekiem.
- q: Kurš veic un apstiprina vienu un to pašu?
  a: Cilvēki un viņu lomas ir ieraksti, tāpēc var uzskaitīt un pārskatīt, kur pārklājas lomas, ko esat nosaukuši par nesavienojamām.
- q: Kuras nepilnības vēl ir atvērtas?
  a: No katras nepilnības uz tās darbību, atbildīgo, termiņu un risku, ko tā atstāj atvērtu.
regs: [public-sector, financial, iso27001-soc2]
for: [internal-control, auditor]
---

Iekšējās kontroles noteikumi un labā prakse visur prasa vienu un to pašu: definētas kontroles, konkrētus īpašniekus, regulāru novērtēšanu, pierādījumus, ka kontroles darbojas, nodalītus pienākumus un novērstas nepilnības. WINGMAN glabā katru no tiem kā sasaistītus ierakstus, tāpēc kontroles sistēmu var parādīt jebkurā brīdī, nevis atjaunot pirms audita.
