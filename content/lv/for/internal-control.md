---
title: Iekšējā kontrole jāveic pēc noteikumiem, un jāpierāda, ka tā darbojas
short: Iekšējai kontrolei un otrajai aizsardzības līnijai
summary: Iekšējās kontroles noteikumi un labā prakse sagaida definētas kontroles, konkrētus īpašniekus, regulāru pašnovērtējumu un pierādījumus, ka kontroles darbojas. WINGMAN glabā katru kontroli kā ierakstu ar īpašnieku, biežumu un pierādījumiem, veic novērtējumus pēc kalendāra un katru nepilnību pārvērš darbībā, kas tiek uzraudzīta līdz tās slēgšanai.
weight: 30
slug_id: internal-control
problems:
- q: Mūsu kontroļu apraksti ir dokumentā, ko neviens neatver.
  a: 'Katra kontrole ir ieraksts: ko tā dara, kam tā pieder, cik bieži tā tiek veikta un kuriem riskiem un prasībām tā kalpo. Rakstītā procedūra un ieraksts atrodas blakus.'
- q: Pašnovērtējums ir anketa, ko izsūta reizi gadā.
  a: 'Pašnovērtējumi ir plānoti katrai kontrolei vai procesam pēc kalendāra. Katrs tiek sagatavots ar to, kas mainījies kopš iepriekšējā, un īpašnieks to apstiprina vai labo.'
- q: Mēs sakām, ka kontroles darbojas, bet nevaram to parādīt.
  a: 'Pierādījums ir piesaistīts kontrolei, ko tas apliecina, ar aptverto periodu un derīguma termiņu. Kontrole bez aktuāla pierādījuma parādās kā nepilnība.'
- q: Nepilnības tiek pierakstītas un tad aizmirstas.
  a: 'Nepilnība kļūst par uzdevumu ar atbildīgo un termiņu, kas sasaistīts ar kontroli un risku, uz ko tā attiecas. Kavētās darbības ir uzskaitītas pēc nosaukuma, līdz tās tiek slēgtas.'
- q: Viena persona gan veic, gan apstiprina vienu un to pašu kontroli.
  a: 'Kontroles un apstiprinājumi pieder lomām, un cilvēki ieņem lomas. Tāpēc var pārbaudīt, kur vienai personai ir divas lomas, kurām jābūt nodalītām.'
terms:
- t: Kontroles īpašnieks
  d: Loma, kas atbild par to, lai kontrole tiktu veikta un pierādīta. Vienai personai var būt vairākas lomas.
- t: Pašnovērtējums
  d: Kontroles īpašnieka paša regulāra pārbaude, ka kontrole ir labi izveidota un tiešām tiek veikta.
- t: Nepilnība
  d: Kontrole, kuras trūkst, kas ir slikti izveidota vai netiek veikta, kā aprakstīts.
- t: Pienākumu nodalīšana
  d: Nesavienojamu uzdevumu, piemēram, maksājuma sagatavošanas un apstiprināšanas, nodošana dažādiem cilvēkiem.
does:
  knowledge: Kontroles, īpašnieki, procesi, riski un prasības ir sasaistīti ieraksti, tāpēc katra kontrole parāda, kāpēc tā pastāv un ko tā aptver.
  projects: Kontroļu sistēmas izveide vai atjaunošana kļūst par plānu, no procesu un risku saraksta līdz kontrolēm, īpašniekiem un procedūrām.
  regular: Pašnovērtējumi, kontroļu testi un pārskatīšanas notiek pēc kalendāra, īpašnieki saņem atgādinājumus, un ir redzams, kur pierādījumiem beidzas derīgums.
  events: Neizdevies tests, audita konstatējums vai incidents tiek sasaistīts ar kontroli, uz ko tas attiecas. Nepilnība kļūst par darbību, un riska vērtējums tiek pārskatīts.
prompt:
  title: Pārbaudiet vienu procesu, vai netrūkst kontroļu
  lede: Aprakstiet vienu procesu bez nosaukumiem. Tas uzskaita kontroles, kādas būtu sagaidāmas, un jautājumus procesa īpašniekam.
  text: |-
    Tu esi pieredzējis iekšējās kontroles speciālists. Atbildi valodā, kurā es rakstu.

    Es bez nosaukumiem aprakstīšu vienu procesu, piemēram, iepirkumus, algu aprēķinu, piekļuves piešķiršanu vai sūdzību izskatīšanu: tā soļus, kurš ko dara un kas tiek fiksēts.

    Dod man:
    - Galvenos šī procesa riskus, katru vienā teikumā.
    - Katram riskam – kontroli, ko tu sagaidītu, un vai mans apraksts to parāda.
    - Kur pienākumi būtu jānodala un vai mans apraksts tos nodala.
    - Kādi pierādījumi parādītu, ka katra kontrole tiešām tiek veikta.
    - Piecus jautājumus procesa īpašniekam.

    Noteikumi:
    - Izmanto tikai to, ko es aprakstu. Ja kaut kas nav aprakstīts, saki, ka tas nav zināms, nevis pieņem.
    - Ja prasība ir atkarīga no konkrēta likuma vai iekšēja noteikuma, pasaki to un neizdomā.
    Atbildes apjoms – viena lapa.
media:
- plan-activities
- task-review-card
- task-overdue
yours:
- Kontroļu izveide. WINGMAN tās glabā, sasaista un atgādina īpašniekiem; kāda ir laba kontrole jūsu procesam, izlemjat jūs.
- Spriedums, vai kontrole darbojas. Pierādījumi ir piesaistīti un datēti; vai tie ir pietiekami, izlemj īpašnieks un pārbaudītājs.
- Nepilnības pieņemšana. Ja nepilnība tiek pieņemta, nevis novērsta, lēmums un tā pieņēmējs tiek saglabāti.
ask:
- Kā tiek importēta mūsu esošā kontroļu matrica
- Vai pašnovērtējuma jautājumi var sekot mūsu pašu veidnei
- Kā iekšējais audits saņem piekļuvi tikai lasīšanai
use_cases:
- control-self-assessment
- roles-raci
- regular-reviews
- auditing
- management-review
sectors:
- financial
- iso27001-soc2
- public-sector
next:
  title: Apskatiet kontroli no īpašnieka līdz pierādījumam
  text: Varam parādīt vienu procesu ar tā kontrolēm, īpašniekiem, pašnovērtējumu un pierādījumiem izdomātā organizācijā vai jūsu pašu procesā.
  ask: Demonstrācija par vienu procesu ar tā kontrolēm, īpašniekiem un pierādījumiem
---
