---
title: Politiku dzīves cikls
uc: policy-lifecycle
group: accountability
weight: 115
summary: Nodrošināt, ka politikām un iekšējiem noteikumiem ir īpašnieki, tie tiek laikus pārskatīti, tos apstiprina pareizie cilvēki un zina tie, kam tie jāievēro.
standards:
- Iekšējās pārvaldības noteikumi
- ISO 27001 5.2 un 7.5
- ISO 37301
stages:
- title: Reģistrs
  text: Katra politika un iekšējais noteikums ir ieraksts ar īpašnieka lomu, versiju un pienākumiem, ko tas interpretē.
  nodes:
  - document
  - role
  - requirement
  links:
  - role-document
  - requirement-document
  media:
  - doc-list
  ai: Uzskaita dokumentus bez īpašnieka vai bez saites ar pienākumu.
  decides: Vadība nozīmē īpašniekus.
- title: Pārskatīšana pēc grafika
  text: Katram dokumentam ir pārskatīšanas cikls. Pārskatīšana pirms termiņa pienāk īpašniekam kā uzdevums.
  nodes:
  - plan
  - document
  - task
  links:
  - plan-document
  - document-task
  - task-plan
  media:
  - task-calendar
  ai: Izveido pārskatīšanas uzdevumus un atgādina par kavētajiem.
  decides: Īpašnieks pārskata.
- title: Atjaunošana
  text: Politikas izmaiņa parāda kontroles, ko tā apraksta, un procesus, ko tā aptver, tāpēc prakse mainās kopā ar tekstu.
  nodes:
  - document
  - control
  - asset
  links:
  - control-document
  - document-asset
  media:
  - ctl-detail
  ai: Uzskaita kontroles un procesus, uz ko attiecas mainītās sadaļas.
  decides: Īpašnieks atjauno dokumentu; kontroļu īpašnieki apstiprina.
- title: Apstiprināšana
  text: Jauno versiju apstiprina loma, kurai ir tiesības to apstiprināt, un apstiprinājums tiek saglabāts ar datumu.
  nodes:
  - document
  - role
  - person
  links:
  - role-document
  - person-role
  ai: Sagatavo apstiprināšanas pieprasījumu ar to, kas mainīts un kāpēc.
  decides: Apstiprinošā loma apstiprina.
- title: Iepazīstināšana
  text: Cilvēki, kam politika jāievēro, saņem uzdevumu to izlasīt un apliecināt, tāpēc ir ieraksts par to, kas tika informēts.
  nodes:
  - document
  - task
  - person
  links:
  - document-task
  - person-task
  media:
  - task-list
  ai: Izveido uzdevumus attiecīgajiem cilvēkiem un seko tiem.
  decides: Katrs cilvēks apliecina.
---
