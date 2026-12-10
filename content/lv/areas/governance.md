---
title: Pārvaldība, politikas un lēmumi
short: Pārvaldība un lēmumi
area: governance
weight: 50
summary: Lomas un lēmumu tiesības, politikas ar īpašniekiem un pārskatīšanas datumiem, un vadības un valdes lēmumi, kas kļūst par uzdevumiem, kurus kāds pabeidz.
audience: Valdes, vadības institūcijas, valsts iestāžu vadītāji, valdes sekretāri un ikviens, kam jāparāda, kā lēmumi pieņemti un izpildīti.
standards:
- Korporatīvās pārvaldības kodeksi
- Iekšējās pārvaldības noteikumi un uzraudzības vadlīnijas
- ISO 37000
stages:
- title: Lomas un lēmumu tiesības
  text: Atbildības ir lomas neatkarīgi no tā, kurš tās ieņem. Katrs ieraksts pieder lomai, tāpēc īpašumtiesības pārdzīvo cilvēku maiņu.
  nodes: [role, person, document]
  links: [person-role, role-document]
  ai: Uzskaita ierakstus bez īpašnieka un lomas bez izpildītāja.
  decides: Vadība nozīmē.
  media: [set-access]
- title: Politikas un procedūras
  text: Politikām ir īpašnieki, versijas, apstiprināšanas datumi un pārskatīšanas cikli, un tās ir sasaistītas ar pienākumiem, ko tās interpretē.
  nodes: [document, requirement, role, plan]
  links: [requirement-document, role-document, plan-document]
  ai: Atgādina īpašniekiem pirms pārskatīšanas un iezīmē neapstiprinātus dokumentus.
  decides: Īpašnieks atjauno; vadības institūcija apstiprina.
  media: [doc-list]
- title: Vadības pārskats
  text: Vadības pārskats tiek salikts no ierakstiem ar riskiem, atbilstības statusu, auditu rezultātiem un atvērtajām darbībām.
  nodes: [plan, document, risk, conclusion]
  links: [plan-document, plan-risk]
  ai: Sagatavo materiālus un protokola projektu.
  decides: Vadības institūcija lemj.
  media: [task-calendar, brief-top]
- title: No lēmumiem uz uzdevumiem
  text: Katrs protokola lēmums kļūst par uzdevumu ar atbildīgo un termiņu, un neizpildītie atgriežas nākamajā sēdē.
  nodes: [document, task, person, plan]
  links: [document-task, person-task, task-plan]
  ai: Izveido uzdevumus no protokola un seko tiem.
  decides: Atbildīgie izpilda; vadības institūcija pārbauda.
  media: [task-overdue]
registers:
- entity: role
  title: Lomas un lēmumu tiesības
  text: Kurš ir atbildīgs, kurš atskaitās, ar ko konsultējas un kuru informē, neatkarīgi no tā, kurš ieņem lomu.
- entity: document
  title: Politikas, procedūras un protokoli
  text: Ar versijām, īpašniekiem, apstiprinājumiem un pārskatīšanas datumiem.
- entity: task
  title: Lēmumi un darbības
  text: Kas tika izlemts, kurš, kad, un vai tas ir izdarīts.
- entity: plan
  title: Pārvaldības kalendārs
  text: Vadības pārskati, politiku pārskatīšanas un ziņošana valdei vienā gada plānā.
use_cases:
- uc: policy-lifecycle
  text: Politikām ir īpašnieki, tās tiek laikus pārskatītas, apstiprinātas un darītas zināmas tiem, kam tās jāievēro.
- uc: management-review
  text: Materiāli tiek salikti no ierakstiem, un katrs lēmums kļūst par uzraudzītu uzdevumu.
- uc: roles-raci
  text: Lēmumu tiesības un īpašumtiesības ir pierakstītas un pārdzīvo cilvēku maiņu.
- uc: regular-reviews
  text: Politikas tiek pārskatītas savā ciklā, nevis tad, kad kāds atceras.
- uc: change-management
  text: Būtiskas izmaiņas tiek novērtētas un apstiprinātas, pirms tās notiek.
questions:
- q: Ko izlēma valde, un vai tas ir izdarīts?
  a: No protokola uz katru lēmumu, tā uzdevumu, atbildīgo un statusu.
- q: Kurām politikām nokavēta pārskatīšana vai tās nav apstiprinātas?
  a: Dokumenti pēc pārskatīšanas termiņa vai bez apstiprinājuma ir uzskaitīti ar īpašniekiem.
- q: Kam tas pieder tagad, kad cilvēks aizgāja?
  a: Īpašumtiesības ir piesaistītas lomai. Nozīmējiet lomu pēctecim, un visi ieraksti seko.
regs: [public-sector, nis2, financial]
for: [board, compliance]
---

Labu pārvaldību parāda tās atstātās pēdas: kurš bija atbildīgs, kas tika izlemts, uz kādas informācijas pamata un vai tas tika izpildīts. WINGMAN glabā lomas, politikas, vadības pārskatus un lēmumus kā sasaistītus ierakstus, tāpēc šīs pēdas pastāv, kāds tās nesaliek pirms pārbaudes.
