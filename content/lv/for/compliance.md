---
title: Uzraugi pievieno arvien jaunas prasības, un mums jāparāda, ka izpildām katru
short: Atbilstības speciālistiem
summary: Prasības nāk no likumiem, uzraugiem, uzraudzības vadlīnijām, standartiem un klientu līgumiem, bieži vairākās valstīs vienlaikus. WINGMAN glabā katru pienākumu kā ierakstu, sasaista to ar to, ko jau darāt, un ar citiem avotiem, kas prasa to pašu, un no tiem pašiem ierakstiem sagatavo ziņojumus, ko prasa uzraugs.
weight: 20
slug_id: compliance
problems:
- q: Katrs jauns regulējums sākas ar jaunu izklājlapu.
  a: 'Pienākums ir ieraksts, kas glabāts pa punktiem neatkarīgi no avota: likums, uzraugs, standarts, līgums vai iekšējs noteikums. Pienākumi no dažādiem avotiem ir sasaistīti savā starpā, tāpēc jauns regulējums sākas no tā, kas jau ir izpildīts.'
- q: Es nevaru pateikt, kuras mūsu kontroles izpilda kuru prasību.
  a: 'Katrs pienākums ir sasaistīts ar kontrolēm un dokumentiem, kas to izpilda, un katra kontrole – ar pierādījumiem, ka tā izpildīta. Pienākums bez kontroles vai tikai ar novecojušiem pierādījumiem parādās kā nepilnība.'
- q: Uzraugs prasa pašnovērtējumu, un mēs to katru reizi rakstām no nulles.
  a: 'Pašnovērtējums tiek sagatavots no ierakstiem: katrai prasībai – kontroles, to statuss un pierādījumi, ar ierosināto izpildes līmeni un pamatojumu. Jūs to pārskatāt un labojat; konkrēta persona to apstiprina.'
- q: Kad mainās likums, neviens nezina, ko tas ietekmē.
  a: 'Prasības izmaiņa parāda, kuras kontroles, procesi, dokumenti un īpašnieki no tās ir atkarīgi. Darbs nepilnības novēršanai kļūst par uzdevumiem ar atbildīgajiem un termiņiem.'
- q: Īpašnieki apsola labot, un solījums pazūd e-pastos.
  a: 'Katra saskaņotā darbība ir uzdevums, kas sasaistīts ar pienākumu, kuram tā kalpo. Kavētās darbības ir uzskaitītas pēc nosaukuma, un vēsture parāda, kurš ko un kad izlēma.'
terms:
- t: Pienākums
  d: Viena lieta, ko no jums prasa likums, uzraugs, standarts, līgums vai iekšējs noteikums, glabāta kā atsevišķs ieraksts.
- t: Sasaiste
  d: Saite starp dažādu avotu pienākumiem, kas prasa to pašu, tā ka viena kontrole der visiem.
- t: Nepilnība
  d: Pienākums, ko vēl nekas neizpilda vai ko izpilda tikai kontrole bez aktuāla pierādījuma.
- t: Pierādījums
  d: 'Apliecinājums, ka kontrole tiešām izpildīta: ieraksts, pārskats, žurnāla eksports. Tam ir datums un derīguma termiņš.'
does:
  knowledge: Pienākumi no visiem avotiem atrodas vienā katalogā, sasaistīti savā starpā un ar kontrolēm, dokumentiem, procesiem un īpašniekiem, kas tos izpilda.
  projects: Kad jāpiemēro jauns likums vai uzrauga prasība, to sadala pienākumos, sasaista ar esošo un nepilnībām izveido plānu ar atbildīgajiem un termiņiem.
  regular: Politikas, kontroles un pienākumi tiek pārskatīti katrs savā ciklā, pierādījumi tiek atjaunoti pirms derīguma beigām, un ziņojumi uzraugam tiek sagatavoti no aktuālajiem ierakstiem.
  events: Uzrauga vēstule, jaunas vadlīnijas vai audita konstatējums ienāk kā signāls, kas sasaistīts ar pienākumiem, uz kuriem tas attiecas. WINGMAN ierosina, ko mainīt; atbilstības īpašnieks izlemj.
prompt:
  title: Sadaliet jaunu prasību pienākumos
  lede: Ielīmējiet jauna regulējuma, vadlīniju vai līguma punkta tekstu. Tas pārvērš tekstu pienākumu sarakstā, ko varat sasaistīt ar to, ko jau darāt.
  text: |-
    Tu esi pieredzējis atbilstības speciālists. Atbildi valodā, kurā es rakstu.

    Es ielīmēšu likuma, uzrauga vadlīniju, standarta punkta vai līguma punkta tekstu. Pēc tam es varbūt bez nosaukumiem aprakstīšu, kas organizācijā jau ir ieviests.

    Dod man tabulu ar vienu rindu katram pienākumam:
    - Atsauce: panta, daļas vai punkta numurs tieši tā, kā tas ir tekstā.
    - Pienākums vienā vienkāršā teikumā, kas sākas ar darbības vārdu ("Uzturēt...", "Ziņot...", "Apstiprināt...").
    - Kurš organizācijā parasti par to atbild.
    - Kādi pierādījumi parādītu, ka tas izpildīts.
    - Ja aprakstīju esošos pasākumus: vai tie šķiet to aptveram, daļēji aptveram vai neaptveram, un kāpēc.

    Pēc tam atsevišķi uzskaiti termiņus, ziņošanas pienākumus un vadības institūcijas apstiprinājumus.

    Noteikumi:
    - Izmanto tikai manis ielīmēto tekstu. Nepievieno pienākumus no atmiņas par citiem likumiem.
    - Ja teksts ir neviennozīmīgs vai atkarīgs no definīcijas citur, pasaki to, nevis min.
    - Tā nav juridiska konsultācija; atzīmē, kur man jākonsultējas ar juristu.
media:
- req-detail
- ctl-detail
- brief-gaps
yours:
- Likuma interpretācija. WINGMAN glabā tekstu un jūsu interpretāciju blakus; ko prasība nozīmē jums, izlemj jūsu atbilstības un juridiskie speciālisti.
- Uzraugam sūtītā apstiprināšana. WINGMAN sagatavo ziņojumu projektus no ierakstiem; konkrēta persona tos apstiprina un nosūta.
- Nepilnības pieņemšana. Ja izlemjat pienākumu neizpildīt vai vēl neizpildīt, lēmums un tā īpašnieks tiek saglabāti.
ask:
- Kuri likumi, regulējumi un standarti jau ir pieejami kā prasību katalogi
- Kā pievienot mūsu valsts normatīvos aktus un mūsu līgumus
- Kā tiek eksportēts ziņojums uzraugam
use_cases:
- regulatory-change
- policy-lifecycle
- new-requirements
- regular-reviews
- gdpr-dpia
- management-review
sectors:
- financial
- gdpr
- nis2
- ai-governance
next:
  title: Apskatiet jaunu prasību, kas sasaistīta ar jau esošo
  text: Varam parādīt vienu jaunu prasību no tās teksta līdz pienākumiem, kontrolēm, kas tos jau izpilda, un atlikušajām nepilnībām izdomātā organizācijā vai ar jūsu izvēlētu regulējumu.
  ask: Demonstrācija par viena regulējuma sadalīšanu pienākumos un sasaisti ar esošajām kontrolēm
---
