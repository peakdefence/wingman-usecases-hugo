---
title: Informācijas un kiberdrošība
short: Informācijas drošība
area: security
weight: 80
summary: Informācijas drošības pārvaldības sistēma uz tā paša ierakstu kopuma kā viss pārējais, ar aktīviem, draudiem, ievainojamībām, incidentiem un ISO 27001, NIS2 un līdzīgu ietvaru kontrolēm.
audience: Informācijas drošības vadītāji un pārvaldnieki un organizācijas, kas sertificējas atbilstoši ISO 27001 vai uz kurām attiecas NIS2.
standards:
- ISO/IEC 27001
- NIS2 un nacionālie kiberdrošības likumi
- SOC 2
- Kibernoturības akts
stages:
- title: Tvērums un aktīvi
  text: Tvērumā esošie pakalpojumi, sistēmas un dati ir aktīvi ar atkarībām un īpašniekiem.
  nodes: [asset, supplier, role]
  links: [asset-asset, supplier-asset, role-asset]
  ai: Sagatavo aktīvu karti no esošajiem ierakstiem.
  decides: Īpašnieki apstiprina.
  media: [asset-list, graph-global]
- title: Draudi un ievainojamības
  text: Draudi un ievainojamības padara riska scenārijus konkrētus, un skeneru rezultāti un brīdinājumi nonāk uz aktīviem, kuros tie ir.
  nodes: [threat, vulnerability, asset, risk]
  links: [threat-vulnerability, vulnerability-asset, vulnerability-risk, threat-risk]
  ai: Salīdzina brīdinājumus ar aktīviem un ierosina vērtējuma izmaiņas.
  decides: Risku īpašnieki izlemj.
  media: [vuln-detail, vuln-list]
- title: Kontroles un pierādījumi
  text: Drošības kontroles vienlaikus izpilda vairāku ietvaru prasības, un tām ir pierādījumi.
  nodes: [requirement, control, evidence]
  links: [requirement-control, control-evidence]
  ai: Sasaista ietvarus ar esošajām kontrolēm un iezīmē novecojušus pierādījumus.
  decides: Kontroļu īpašnieki iesniedz pierādījumus.
  media: [ctl-detail]
- title: Incidenti
  text: Drošības incidentiem ir ziņošanas termiņi, ziņojumi un turpmākās darbības, un tie atjauno riskus, ko īstenoja.
  nodes: [signal, incident, risk, document]
  links: [signal-incident, incident-risk, incident-document]
  ai: Klasificē incidentus un sagatavo ziņojumu projektus.
  decides: Incidentu vadītājs izlemj, par ko ziņot.
  media: [ask-skill-incident-triage-1-steps]
registers:
- entity: asset
  title: Aktīvu uzskaite
  text: Pakalpojumi, sistēmas un dati ar īpašniekiem un klasifikāciju.
- entity: vulnerability
  title: Ievainojamības
  text: No skenēšanas, testiem un brīdinājumiem, piesaistītas aktīviem, ar novēršanas uzdevumiem.
- entity: threat
  title: Draudi
  text: Jūsu nozarei būtiski apdraudējuma avoti un notikumi, sasaistīti ar riskiem, ko tie ietekmē.
- entity: incident
  title: Drošības incidenti
  text: Ar termiņiem, ziņojumiem un gūtajām mācībām.
use_cases:
- uc: security-operations
  text: Ikdienas drošības darbs notiek caur plāniem un uzdevumiem.
- uc: vulnerability-impact
  text: Brīdinājumi un skenēšanas rezultāti nonāk uz aktīviem un riskiem, ko tie ietekmē.
- uc: incident-handling
  text: No pirmā signāla līdz ziņojumam un risku pārskatīšanai.
- uc: change-management
  text: Izmaiņām pirms ieviešanas novērtē drošības ietekmi.
questions:
- q: Vai šī jaunā ievainojamība attiecas uz mums?
  a: No brīdinājuma uz aktīviem, kuros tā ir, un riskiem, ko tā palielina.
- q: Vai šodien varam pierādīt šo ISO 27001 kontroli?
  a: No punkta uz tā kontrolēm un to aktuālajiem pierādījumiem.
regs: [iso27001-soc2, nis2, cra]
for: [ciso, start, solo]
---

Informācijas drošība ir viena no jomām, ko aptver WINGMAN, un tā darbojas uz tā paša ierakstu kopuma kā pārējās: aktīvi, riski, kontroles un pierādījumi ir kopīgi ar risku vadību, atbilstību un auditu. Drošībai specifiskās daļas – draudi un ievainojamības – papildina šo ierakstu kopumu, nevis atrodas atsevišķā rīkā.
