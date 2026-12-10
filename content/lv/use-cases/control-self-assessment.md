---
title: Risku un kontroļu pašnovērtējums
uc: control-self-assessment
group: risk
weight: 75
summary: Procesu īpašnieki noteiktā ciklā novērtē savus riskus un kontroles, kas tos mazina, sākot no tā, kas noticis kopš iepriekšējās reizes.
standards:
- EBI iekšējās pārvaldības vadlīnijas
- COSO
- ISO 31000
stages:
- title: Kalendārs
  text: 'Novērtējums ir plāns: kuri procesi un riski tiek vērtēti, cik bieži un kurš atbild.'
  nodes:
  - plan
  - asset
  - risk
  - role
  links:
  - plan-asset
  - plan-risk
  - role-plan
  media:
  - plan-activities
  ai: Pēc grafika izveido novērtējuma uzdevumus katram procesam vai riskam.
  decides: Risku vadības funkcija nosaka ciklu.
- title: Kas mainījies
  text: 'Katrs novērtējums tiek sagatavots no tā, kas noticis kopš iepriekšējā: incidenti un zaudējumi, signāli, piemēram, rādītāji, un kontroļu izmaiņas.'
  nodes:
  - risk
  - incident
  - signal
  - control
  links:
  - incident-risk
  - signal-risk
  - control-risk
  media:
  - task-review-card
  ai: Sagatavo izmaiņu kopsavilkumu katram riskam.
  decides: Īpašnieks to izlasa pirms vērtēšanas.
- title: Novērtēšana
  text: Īpašnieks apstiprina vai maina katra riska vērtējumu un pasaka, vai katra kontrole joprojām darbojas, ar pierādījumiem.
  nodes:
  - role
  - risk
  - control
  - evidence
  links:
  - role-risk
  - role-control
  - control-evidence
  media:
  - risk-accept-1-suggestion
  - risk-accept-2-accepted
  ai: Ierosina vērtējuma izmaiņas ar pamatojumu; īpašnieks katru pieņem vai izlaiž.
  decides: Riska īpašnieks izlemj.
- title: Apstrīdēšana un darbības
  text: Otrā līnija apstrīd rezultātu. Vājai vai trūkstošai kontrolei tiek noteikta darbība ar atbildīgo un termiņu.
  nodes:
  - control
  - task
  - risk
  - role
  links:
  - control-task
  - control-risk
  - role-control
  media:
  - task-overdue
  ai: Uzskaita augstus riskus bez strādājošas kontroles un sagatavo darbības.
  decides: Otrā līnija apstrīd; kontroļu īpašnieki apņemas.
- title: Ziņošana
  text: Rezultāti apkopojas risku ziņojumā vadības institūcijai ar to, kas mainījies kopš iepriekšējā cikla.
  nodes:
  - plan
  - risk
  - document
  - role
  links:
  - plan-risk
  - plan-document
  - role-plan
  media:
  - risk-matrix
  ai: Sagatavo ziņojuma projektu no pabeigtajiem novērtējumiem.
  decides: Vadības institūcija lemj par darbībām.
---
