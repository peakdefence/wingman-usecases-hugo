---
title: Darbības nepārtrauktība un noturība
short: Nepārtrauktība un noturība
area: continuity
weight: 70
summary: Kritiskie procesi un funkcijas ar pieļaujamo dīkstāves laiku, atkarībām aiz tiem, atjaunošanas risinājumiem un testiem, kas pierāda, ka tie darbojas.
audience: Darbības nepārtrauktības vadītāji, darbības un risku funkcijas un organizācijas, kurām uzraugam jāparāda darbības noturība.
standards:
- ISO 22301
- DORA darbības noturība
- NIS2 darbības nepārtrauktība
stages:
- title: Kritiskie procesi
  text: Procesi un funkcijas tiek ierakstīti ar to, no kā tie atkarīgi, ieskaitot cilvēkus, sistēmas, telpas un piegādātājus.
  nodes: [asset, supplier, role]
  links: [asset-asset, supplier-asset, role-asset]
  ai: Sagatavo atkarību karti no esošajiem ierakstiem.
  decides: Procesu īpašnieki apstiprina.
  media: [asset-detail]
- title: Ietekme laika gaitā
  text: Katram procesam darbības pārtraukuma ietekme laika gaitā nosaka atjaunošanas mērķus.
  nodes: [asset, document, risk]
  links: [document-asset, risk-asset]
  ai: Vada darbības ietekmes analīzi un ierosina atjaunošanas mērķus.
  decides: Procesa īpašnieks tos nosaka; vadība apstiprina.
- title: Atjaunošanas risinājumi un testi
  text: Atjaunošanas kontroles un plāni ir sasaistīti ar procesiem, ko tie aizsargā, un testi rada pierādījumus.
  nodes: [control, asset, evidence, plan]
  links: [control-asset, control-evidence, plan-asset]
  ai: Plāno testus un iezīmē plānus, kas nekad nav testēti.
  decides: Īpašnieki veic testus.
- title: Darbības traucējums
  text: Kad notiek traucējums, incidents parāda, kuri procesi ir skarti, kādi termiņi piemērojami un kas seko.
  nodes: [incident, asset, risk, task]
  links: [incident-asset, incident-risk, incident-task]
  ai: Parāda skartos procesus un sagatavo turpmākos uzdevumus.
  decides: Incidenta vadītājs izlemj.
  media: [inc-detail]
registers:
- entity: asset
  title: Kritiskie procesi un atkarības
  text: No kā organizācija ir atkarīga un no kā atkarīga katra tās daļa.
- entity: document
  title: Darbības ietekmes analīzes un plāni
  text: Atjaunošanas mērķi, darbības nepārtrauktības plāni un testu ziņojumi.
- entity: control
  title: Atjaunošanas risinājumi
  text: Rezerves kopijas, alternatīvas telpas, manuāli apvedceļi un to īpašnieki.
- entity: evidence
  title: Testu rezultāti
  text: Pierādījumi, ka atjaunošana darbojas, ar datumiem.
use_cases:
- uc: business-impact-analysis
  text: Ietekme laika gaitā un atjaunošanas mērķi katram procesam.
- uc: incident-handling
  text: Traucējums parāda, ko tas skar un kam jānotiek tālāk.
- uc: supplier-evaluation
  text: Kritiskajiem piegādātājiem ir izejas plāni un alternatīvas.
questions:
- q: Kas apstājas, ja šī sistēma vai piegādātājs pārtrauc darbību?
  a: No sistēmas vai piegādātāja uz katru procesu, kas no tā atkarīgs, ar atjaunošanas mērķiem.
- q: Kuri atjaunošanas plāni nekad nav testēti?
  a: Plāni un kontroles bez testu pierādījumiem ir uzskaitīti kā nepilnības.
regs: [financial, nis2]
for: [risk, board]
---

Darbības nepārtrauktība ir par to, ko organizācija nevar pārtraukt darīt, un no kā tas ir atkarīgs. WINGMAN glabā procesus, atkarības, atjaunošanas mērķus un testus kā sasaistītus ierakstus, tāpēc sistēmas, telpu vai piegādātāja zaudēšanas ietekme ir redzama, pirms tā notiek.
