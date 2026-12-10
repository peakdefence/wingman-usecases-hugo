---
title: Audita ieteikumu izpildes uzraudzība
uc: audit-recommendations
group: assurance
weight: 25
summary: Iekšējo, ārējo un valsts auditoru ieteikumi kļūst par darbībām ar atbildīgajiem un termiņiem, kas tiek uzraudzītas, līdz tās slēdz ar pierādījumu.
standards:
- IIA Globālie iekšējā audita standarti
- ISO 19011
- Ārējo un valsts auditoru ieteikumi
stages:
- title: Reģistrēšana
  text: Katrs ieteikums tiek reģistrēts vienreiz pie audita, no kura tas nāk, neatkarīgi no auditora, ar prasību, uz ko tas attiecas.
  nodes:
  - audit
  - finding
  - requirement
  links:
  - audit-finding
  - audit-requirement
  ai: Izlasa audita ziņojumu un sagatavo vienu ierakstu katram ieteikumam.
  decides: Auditu koordinators apstiprina.
- title: Darbības saskaņošana
  text: Katram ieteikumam tiek noteikta darbība, konkrēta persona un termiņš, kas saskaņots ar vadību.
  nodes:
  - finding
  - task
  - person
  links:
  - finding-task
  - person-task
  media:
  - task-list
  ai: Ierosina darbību un atbildīgo pēc tā, kam pieder joma.
  decides: Vadība saskaņo darbību un termiņu.
- title: Uzraudzība
  text: Darbības atrodas vienā plānā. Atbildīgie saņem atgādinājumus, un kavētās darbības ir uzskaitītas konkrēti.
  nodes:
  - task
  - plan
  - role
  links:
  - task-plan
  - role-plan
  media:
  - task-overdue
  ai: Atgādina atbildīgajiem un uzskaita kavēto.
  decides: Atbildīgie izpilda.
- title: Slēgšana ar pierādījumu
  text: Darbība tiek slēgta, kad pierādījums parāda, ka tā izdarīta, nevis kad kāds tā saka. Auditors apstiprina rezultātu.
  nodes:
  - finding
  - evidence
  - conclusion
  - task
  links:
  - evidence-finding
  - finding-conclusion
  - finding-task
  ai: Pārbauda, vai katrai slēgtajai darbībai ir pievienots pierādījums.
  decides: Auditors apstiprina slēgšanu.
- title: Ziņošana un mācības
  text: Par atvērtajiem un kavētajiem ieteikumiem ziņo vadības institūcijai un revīzijas komitejai. Ieteikums, kas atkārtojas, ir iemesls pārskatīt risku un kontroli aiz tā.
  nodes:
  - plan
  - audit
  - risk
  - control
  links:
  - plan-audit
  - plan-risk
  - control-risk
  media:
  - brief-gaps
  ai: Sagatavo statusa ziņojumu un norāda uz ieteikumiem, kas atkārtojas.
  decides: Vadības institūcija lemj.
---
