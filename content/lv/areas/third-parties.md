---
title: Trešās puses un ārpakalpojumi
short: Trešās puses
area: thirdparty
weight: 60
summary: Piegādātāji un ārpakalpojumi ar pakalpojumiem, ko tie atbalsta, novērtējumi pirms sadarbības, līgumi un izejas plāni, un uzraudzība pēc tam.
audience: Iepirkumu, piegādātāju vadības, ārpakalpojumu un atbilstības funkcijas regulētās nozarēs un valsts sektorā.
standards:
- EBI vadlīnijas par ārpakalpojumiem
- DORA informācijas reģistrs
- NIS2 piegādes ķēdes drošība
- Publisko iepirkumu noteikumi
stages:
- title: Reģistrs
  text: Katrs piegādātājs tiek ierakstīts ar pakalpojumiem, procesiem un datiem, kas no tā atkarīgi.
  nodes: [supplier, asset]
  links: [supplier-asset, asset-asset]
  ai: Aizpilda piegādātāja ierakstu no pieprasījuma, līguma un publiskiem avotiem.
  decides: Pieprasītājs apstiprina.
  media: [asset-list]
- title: Kritiskums un novērtējums
  text: Kritiskums izriet no tā, ko piegādātājs atbalsta. Kritiskie piegādātāji tiek novērtēti pirms sadarbības pret jūsu prasībām.
  nodes: [supplier, risk, audit, document]
  links: [risk-supplier, audit-supplier, supplier-document]
  ai: Ierosina kritiskumu un pārbauda atbildes pret saņemtajiem pierādījumiem.
  decides: Biznesa īpašnieks un otrā līnija izlemj.
- title: Līgums un izeja
  text: Līgumi, datu apstrādes noteikumi un izejas plāni glabājas pie piegādātāja un tiek pārbaudīti pret prasītajiem noteikumiem.
  nodes: [supplier, document, requirement]
  links: [supplier-document, requirement-document]
  ai: Jūsu asistents var salīdzināt līgumu ar prasītajiem noteikumiem un uzskaitīt, kas, šķiet, trūkst, lai cilvēks to pārbaudītu.
  decides: Juristi un iepirkumi apstiprina.
- title: Uzraudzība
  text: Piegādātāju paziņojumi, incidenti un plānoti atkārtoti novērtējumi uztur ierakstu aktuālu.
  nodes: [signal, supplier, plan, incident, asset]
  links: [signal-supplier, incident-supplier, plan-asset]
  ai: Seko piegādātāju ziņām un atkārtotu novērtējumu datumiem.
  decides: Piegādātāja īpašnieks rīkojas.
  media: [sig-inbox]
registers:
- entity: supplier
  title: Piegādātāju un ārpakalpojumu reģistrs
  text: Katra trešā puse ar sniegtajiem pakalpojumiem, kritiskumu, līgumu, novērtējuma datumu un izejas plānu.
- entity: asset
  title: Atbalstītie pakalpojumi un procesi
  text: Kas ir atkarīgs no katra piegādātāja, tāpēc piegādātāja kļūme uzreiz parāda savu ietekmi.
- entity: document
  title: Līgumi un novērtējumi
  text: Līgumi, datu apstrādes līgumi, anketas un izejas plāni.
- entity: risk
  title: Trešo pušu riski
  text: Riski, kas nosauc piegādātāju, tajā pašā skalā kā visi pārējie riski.
use_cases:
- uc: supplier-evaluation
  text: No pieprasījuma līdz lēmumam un turpmākai uzraudzībai.
- uc: business-impact-analysis
  text: Kuri procesi apstājas, ja piegādātājs pārtrauc darbību, un cik ilgi tas ir pieļaujams.
- uc: incident-handling
  text: Piegādātāju incidenti tiek izsekoti līdz pakalpojumiem un riskiem, ko tie ietekmē.
questions:
- q: Kuri kritiskie procesi ir atkarīgi no viena piegādātāja?
  a: No procesa uz aktīviem, uz kuriem tas balstās, un piegādātājiem, kas tos nodrošina.
- q: Kuri kritiskie piegādātāji nav atkārtoti novērtēti?
  a: Piegādātāji pēc novērtējuma termiņa ir uzskaitīti ar to īpašniekiem.
regs: [financial, nis2, gdpr]
for: [compliance, risk]
---

Trešo pušu risks ir vienāds visās nozarēs: jūs esat atkarīgi no organizācijām, kuras nekontrolējat. WINGMAN ieraksta katru piegādātāju tajā pašā modelī, kur ir jūsu procesi, riski un kontroles, tāpēc tā kritiskums izriet no tā, kas no tā atkarīgs, un piegādātāja problēma uzreiz parāda savu ietekmi.
