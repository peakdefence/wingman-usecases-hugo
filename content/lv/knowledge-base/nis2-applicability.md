---
title: Vai NIS2 attiecas uz jums?
kb: nis2-applicability
weight: 50
summary: "Lēmumu shēma, kas soli pa solim aizved līdz pirmajai atbildei, vai NIS2 uz jums attiecas, ko rezultāts jums nozīmē un kā izskatās gads, ja ietilpstat tvērumā."
regulations:
- NIS2 2. un 3. pants
- NIS2 I un II pielikums
- Nacionālās kiberdrošības likums
audience: Valdes priekšsēdētāji, tehnoloģiju vadītāji, drošības vadītāji
uc: new-requirements
updated: 2026-12-16
flow:
- id: activity
  q: Vai vismaz viena jūsu darbība ir uzskaitīta I vai II pielikumā?
  hint: Nozīme ir darbībai, nevis uzņēmuma nosaukumam vai galvenās darbības kodam.
  more:
  - q: Kuras nozares ir I pielikumā (augsta kritiskuma pakāpe)?
    a: Enerģētika; transports; banku darbība; finanšu tirgus infrastruktūras; veselība; dzeramais ūdens; notekūdeņi; digitālā infrastruktūra; IKT pakalpojumu pārvaldība (uzņēmumu starpā); valsts pārvalde; kosmoss.
  - q: Kuras nozares ir II pielikumā (citas kritiskas nozares)?
    a: Pasta un kurjeru pakalpojumi; atkritumu apsaimniekošana; ķīmisko vielu ražošana un izplatīšana; pārtikas ražošana, pārstrāde un izplatīšana; ražošana (tostarp medicīniskās ierīces, datori, elektroniskās un optiskās iekārtas, elektroiekārtas, mašīnas, mehāniskie transportlīdzekļi un citi transportlīdzekļi); digitālo pakalpojumu sniedzēji (tiešsaistes tirdzniecības vietas, meklētājprogrammas, sociālo tīklu platformas); pētniecība.
  - q: Mēs darām vairākas lietas. Kura no tām skaitās?
    a: 'Katru darbību vērtē atsevišķi. Ražotājs, kas citiem sniedz arī datu centra pakalpojumu, attiecībā uz šo darbību var ietilpt tvērumā.


      Pašā pielikumā katra nozare ir sadalīta apakšnozarēs un vienību veidos. Lasiet rindu, kas atbilst jūsu darbībai, nevis tikai nozares nosaukumu.'
  answers:
  - label: Jā
    to: special
  - label: Nē
    to: supplier
    kind: 'no'
- id: special
  q: Vai esat kāds no veidiem, ko aptver neatkarīgi no lieluma?
  hint: Daži vienību veidi ietilpst tvērumā arī tad, ja ir mazi.
  more:
  - q: Kuri veidi tie ir?
    a: '- Publisko elektronisko sakaru tīklu vai publiski pieejamu elektronisko sakaru pakalpojumu sniedzēji

      - Uzticamības pakalpojumu sniedzēji

      - Augstākā līmeņa domēna nosaukumu reģistri un DNS pakalpojumu sniedzēji

      - Centrālās valdības līmeņa valsts pārvaldes vienības, kā tās definē dalībvalsts (dalībvalstis var aptvert arī reģionālo un vietējo valsts pārvaldi)

      - Vienības, kas identificētas kā kritiskas vienības saskaņā ar Kritisko vienību noturības direktīvu

      - Vienīgais tāda pakalpojuma sniedzējs dalībvalstī, kurš ir būtisks kritisku sabiedrisku vai ekonomisku darbību uzturēšanai vai kura darbības traucējumi varētu būtiski ietekmēt sabiedrisko drošību, drošumu vai veselību'
  answers:
  - label: Jā
    to: exclusion
  - label: Nē
    to: size
    kind: 'no'
- id: size
  q: Vai organizācija ir vismaz vidēja lieluma?
  hint: Parasti direktīva aptver vienības, kas ir vismaz vidējas saskaņā ar ES definīciju. Skaitiet grupu, nevis tikai savu uzņēmumu.
  more:
  - q: Kādas ir robežvērtības?
    a: 'Tās nosaka Komisijas Ieteikums 2003/361/EK.


      - **Mazs uzņēmums:** mazāk nekā 50 darbinieku, un gada apgrozījums vai bilances kopsumma nepārsniedz 10 miljonus eiro.

      - **Vidējs uzņēmums:** mazāk nekā 250 darbinieku, un gada apgrozījums nepārsniedz 50 miljonus eiro vai bilances kopsumma nepārsniedz 43 miljonus eiro.

      - **Liels uzņēmums:** pārsniedz vidējā uzņēmuma robežas.


      Ja neesat mazs uzņēmums, atbildiet „jā”.'
  - q: Esam mazs uzņēmums lielākā grupā. Vai esam mazi?
    a: Ne vienmēr. Saskaņā ar ieteikumu jūsu skaitļiem var nākties pieskaitīt partneruzņēmumu un saistīto uzņēmumu skaitļus, tāpēc lielas grupas mazs meitasuzņēmums var neskaitīties mazs.
  answers:
  - label: Jā
    to: exclusion
  - label: Nē, esam mazi
    to: supplier
    kind: 'no'
- id: exclusion
  q: Vai uz jums attiecas izņēmums vai nozarei specifisks ES tiesību akts?
  hint: Divas situācijas organizāciju pilnībā vai daļēji izņem no NIS2.
  more:
  - q: Kas ir izslēgts?
    a: Valsts pārvaldes vienības, kas veic darbības valsts drošības, sabiedriskās drošības, aizsardzības vai tiesībaizsardzības jomā.
  - q: Kas ir nozarei specifisks tiesību akts?
    a: Ja nozarei specifisks ES tiesību akts nosaka prasības, kas ir vismaz līdzvērtīgas NIS2, attiecīgo NIS2 noteikumu vietā piemēro šīs prasības. Zināmākais piemērs ir DORA finanšu vienībām.
  answers:
  - label: Nē
    to: category
  - label: Jā
    to: other
    kind: 'no'
- id: category
  q: Kurš no šiem jūs raksturo?
  hint: Ja ietilpstat tvērumā, esat vai nu būtiska, vai svarīga vienība. Pienākumi ir tie paši; atšķiras uzraudzība un naudas sodi.
  more:
  - q: Kuri veidi ir būtiski neatkarīgi no lieluma?
    a: To vidū kvalificēti uzticamības pakalpojumu sniedzēji, augstākā līmeņa domēna nosaukumu reģistri, DNS pakalpojumu sniedzēji un centrālās valdības vienības. Arī vidēja lieluma publisko elektronisko sakaru sniedzēji ir būtiski. Dalībvalstis var noteikt citas vienības kā būtiskas.
  - q: Kas ir liela vienība?
    a: 250 vai vairāk darbinieku, vai gada apgrozījums virs 50 miljoniem eiro un vienlaikus bilances kopsumma virs 43 miljoniem eiro. Var skaitīties arī grupas skaitļi.
  answers:
  - label: I pielikuma nozare un liela vienība
    to: essential
  - label: Veids, kas ir būtisks neatkarīgi no lieluma
    to: essential
  - label: 'Viss pārējais tvērumā: I pielikums un vidēja vienība vai II pielikums'
    to: important
- id: supplier
  branch: ja paši neietilpstat tvērumā
  q: Vai esat piegādātājs organizācijām, kas ietilpst tvērumā?
  hint: Piemēram, IT, programmatūra, mitināšana, pārvaldītie pakalpojumi vai komponentes būtiskām vai svarīgām vienībām.
  more:
  - q: Kāpēc tas ir svarīgi, ja likums uz mums neattiecas?
    a: Tvērumā esošām vienībām jārūpējas par piegādes ķēdes drošību, tostarp par attiecību drošību ar tiešajiem piegādātājiem un pakalpojumu sniedzējiem. Tās šīs prasības nodod jums ar līgumiem.
  answers:
  - label: Jā
    to: indirect
  - label: Nē
    to: none
    kind: 'no'
outcomes:
- id: essential
  tone: in
  wheel: true
  title: Visticamāk, būtiska vienība
  text: Jūs ietilpstat tvērumā, kategorijā ar visciešāko uzraudzību.
  means:
  - '**Pienākumi:** kiberdrošības riska pārvaldības pasākumi (21. pants), ziņošana par incidentiem (23. pants) un vadības institūcijas pienākumi (20. pants).'
  - '**Uzraudzība ir proaktīva:** pārbaudes, revīzijas un informācijas pieprasījumi iespējami jebkurā laikā.'
  - '**Naudas sodi:** maksimums ir vismaz 10 miljoni eiro vai 2 % no kopējā pasaules gada apgrozījuma, atkarībā no tā, kura summa ir lielāka.'
  - '**Vadība:** kā galējais līdzeklis ir iespējams pagaidu aizliegums personai valdes priekšsēdētāja vai likumiskā pārstāvja līmenī pildīt vadības funkcijas.'
  - '**Tālāk:** apstipriniet kategoriju un reģistrējieties, kā to prasa nacionālais likums.'
  links:
  - /sectors/nis2
  - /knowledge-base/management-body-nis2
  - /knowledge-base/incident-handling
- id: important
  tone: in
  wheel: true
  title: Visticamāk, svarīga vienība
  text: Jūs ietilpstat tvērumā ar tādiem pašiem pienākumiem kā būtiskai vienībai un vieglāku uzraudzību.
  means:
  - '**Pienākumi:** tie paši, kas būtiskām vienībām: riska pārvaldības pasākumi (21. pants), ziņošana par incidentiem (23. pants) un vadības institūcijas pienākumi (20. pants).'
  - '**Uzraudzība ir reaktīva:** iestāde rīkojas pēc pierādījumiem vai norādēm, ka vienība neievēro prasības.'
  - '**Naudas sodi:** maksimums ir vismaz 7 miljoni eiro vai 1,4 % no kopējā pasaules gada apgrozījuma, atkarībā no tā, kura summa ir lielāka.'
  - '**Tālāk:** apstipriniet kategoriju un reģistrējieties, kā to prasa nacionālais likums.'
  links:
  - /sectors/nis2
  - /knowledge-base/management-body-nis2
  - /knowledge-base/incident-handling
- id: other
  tone: side
  title: NIS2 vietā piemēro citus noteikumus
  text: Vai nu esat izslēgti, vai arī attiecīgo NIS2 noteikumu vietā piemēro nozarei specifisku ES tiesību aktu, piemēram, DORA.
  means:
  - Jūsu drošības un ziņošanas pienākumus nosaka šis tiesību akts un tā uzraugs.
  - Jautājiet juristam, kuri NIS2 noteikumi uz jums tomēr attiecas un vai nacionālais likums jūsu gadījumu regulē citādi.
  links:
  - /sectors/financial
- id: indirect
  tone: side
  wheel: true
  title: Paši neietilpstat tvērumā, bet jūs skar klienti
  text: Likums jūs tieši nesaista. Tvērumā esošie klienti savus piegādes ķēdes pienākumus nodos jums.
  means:
  - Gaidiet drošības anketas, līguma noteikumus par paziņošanu par incidentiem un revīzijas tiesībām, kā arī pieprasījumus pēc kontroļu pierādījumiem.
  - 'Plānojiet tās tāpat kā jebkuru klienta prasību: viens atbilžu un pierādījumu kopums, kas tiek uzturēts aktuāls.'
  - Atbildi pārbaudiet vēlreiz, kad mainās jūsu darbības, lielums vai grupa.
  links:
  - /knowledge-base/security-questionnaire
- id: none
  tone: out
  title: Pagaidām, visticamāk, jūs tas neskar
  text: Pēc šīm atbildēm NIS2 jūs neskar ne tieši, ne caur klientiem.
  means:
  - Pārbaudiet vēlreiz, kad mainās jūsu darbības, lielums, grupas struktūra vai klienti.
  - Nacionālais likums var pievienot nozares vai vienības, tāpēc pārbaudiet spēkā esošo likumu valstī, kurā esat reģistrēti.
wheel:
  types:
  - id: essential
    label: Būtiska vienība
    note: Uzraudzība ir proaktīva. Revīzija, pārbaude vai informācijas pieprasījums var pienākt jebkurā laikā, tāpēc pierādījumiem jābūt aktuāliem visu gadu.
  - id: important
    label: Svarīga vienība
    note: 'Tie paši pienākumi, uzraudzība pēc fakta: iestāde rīkojas pēc pierādījumiem vai norādēm par prasību neievērošanu.'
  - id: supplier
    label: Piegādātājs tvērumā esošām vienībām
    note: Pienākumu no paša likuma nav. Ritmu nosaka klientu līgumi un anketas.
  quarters:
  - label: 1. cet.
    theme: Lemt
    items:
    - text: Vadības institūcija apstiprina riska pārvaldības pasākumus un gada plānu.
      for:
      - essential
      - important
    - text: Vadības institūcijas locekļi apgūst apmācību.
      for:
      - essential
      - important
    - text: Pārbaudiet, vai tvērums un reģistrācijas dati joprojām ir pareizi (pakalpojumi, lielums, kontaktpersonas), un ziņojiet par izmaiņām, kā to prasa nacionālais likums.
      for:
      - essential
      - important
    - text: Uzskaitiet klientus, kas ietilpst tvērumā, un drošības noteikumus viņu līgumos.
      for:
      - supplier
    - text: Vadība vienojas, ko šogad apņematies pret klientiem.
      for:
      - supplier
  - label: 2. cet.
    theme: Novērtēt
    items:
    - text: Pārskatiet riska novērtējumu katram tvērumā esošam pakalpojumam.
      for:
      - essential
      - important
    - text: Pārskatiet kritiskos piegādātājus un drošības noteikumus viņu līgumos.
      for:
      - essential
      - important
    - text: Pārskatiet savus riskus un kontroles, uz kurām paļaujas klienti.
      for:
      - supplier
    - text: 'Atjaunojiet pierādījumus, ko prasa klienti: politikas, sertifikātus, testu ziņojumus.'
      for:
      - supplier
  - label: 3. cet.
    theme: Pārbaudīt
    items:
    - text: Incidentu reaģēšanas mācības, tostarp kurš un līdz kuram laikam ziņo iestādei.
      for:
      - essential
      - important
    - text: Pārbaudiet, vai spējat paziņot klientiem līgumos noteiktajā termiņā.
      for:
      - supplier
    - text: Rezerves kopiju atjaunošanas un darbības nepārtrauktības testi.
      for:
      - essential
      - important
      - supplier
    - text: Drošības apmācība darbiniekiem.
      for:
      - essential
      - important
      - supplier
  - label: 4. cet.
    theme: Izvērtēt
    items:
    - text: 'Novērtējiet pasākumu efektivitāti: iekšējais audits vai pašvērtējums pret prasībām.'
      for:
      - essential
      - important
    - text: Vadības institūcija izskata rezultātus un apstiprina nākamā gada prioritātes un budžetu.
      for:
      - essential
      - important
    - text: 'Turiet gatavu audita materiālu kopumu: iestāde var veikt revīziju vai pārbaudi arī bez iepriekšēja incidenta.'
      for:
      - essential
    - text: Atjaunojiet standarta atbildes uz anketām un pārskatiet, ko klienti gada laikā prasīja.
      for:
      - supplier
  always:
  - text: 'Būtisks incidents: agrīnais brīdinājums 24 stundu laikā, paziņojums 72 stundu laikā, galīgais ziņojums mēneša laikā.'
    for:
    - essential
    - important
  - text: Katru ceturksni vadības institūcija redz risku ekspozīciju, incidentus un kavētos darbus.
    for:
    - essential
    - important
  - text: 'Incidents, kas skar klientu: paziņojiet līgumā noteiktajā termiņā.'
    for:
    - supplier
  - text: 'Būtiskas izmaiņas (jauna sistēma, piegādātājs vai pakalpojums): atjaunojiet riska novērtējumu.'
    for:
    - essential
    - important
    - supplier
  note: Direktīva nosaka pienākumus, nevis mēnešus, tāpēc šis ir ritma piemērs. Daļu datumu nosaka nacionālais likums. Latvijā kiberdrošības pašvērtējuma ziņojumu un kiberdrošības pārvaldnieka pienākumus nosaka Nacionālās kiberdrošības likums un Ministru kabineta noteikumi Nr. 397; to biežumu un termiņus pārbaudiet spēkā esošajā normatīvajā aktā.
---

Tas, vai NIS2 uz jums attiecas, izriet no īsas lēmumu ķēdes: ko jūs darāt, cik liela ir organizācija un vai kāds īpašs noteikums jūs iekļauj vai izslēdz. Sekojiet soļiem no augšas uz leju. Katram solim ir atverami skaidrojumi, un katra atbilde norāda uz nākamo soli vai rezultātu. Rezultāts ir pirmā atbilde; izšķir nacionālais likums un dažās valstīs arī kompetentā iestāde.

## Sekojiet lēmumiem

{{< flow >}}

## Pēc tam pārbaudiet nacionālo likumu

NIS2 ir direktīva, tāpēc saistoši ir tie pienākumi, kurus nosaka nacionālais likums katrā dalībvalstī, kurā esat reģistrēti vai, dažiem digitālajiem pakalpojumiem, kurā ir jūsu galvenā uzņēmējdarbības vieta. Nacionālie likumi var pievienot nozares vai vienības, definēt valsts pārvaldi un noteikt, kā notiek reģistrācija.

Latvijā direktīvu pārņem Nacionālās kiberdrošības likums un tam pakārtotie Ministru kabineta noteikumi. Par būtisko un svarīgo subjektu reģistrāciju lemj kompetentā iestāde, un likums nosaka arī savus nacionālos pienākumus, piemēram, norīkotu kiberdrošības pārvaldnieku. Robežvērtības, reģistrācijas soļus un termiņus pārbaudiet spēkā esošajā normatīvajā aktā, nevis šajā lapā.

## Kā izskatās gads

Ietilpšana tvērumā nav vienreizējs projekts. Tie paši darbi atkārtojas katru gadu, un tas, kādi tie ir, ir atkarīgs no rezultāta, pie kura nonācāt. Izvēlieties savu.

{{< wheel >}}

## Pamatota atbilde jūsu gadījumam

Soļi augstāk parāda vispārīgo loģiku. Jūsu faktiem zemāk esošā uzvedne pa vienam uzdod piecus līdz astoņus jautājumus un sniedz pamatotu pirmo atbildi ar to, kas jāpārbauda tālāk.

1. Atveriet jaunu sarunu jebkurā pietiekami spējīgā valodas modelī, ielīmējiet uzvedni un atbildiet uz tās jautājumiem. Turiet pa rokai darbinieku skaitu, gada apgrozījumu un bilances kopsummu, kā arī galveno darbības veidu un klientu sarakstu.
2. Rezultātu uztveriet kā sākumpunktu. Pārbaudiet to spēkā esošajā nacionālajā likumā katrā dalībvalstī, kurā darbojaties, un, ja atbilde ir „iespējams”, jautājiet kompetentajai iestādei vai juristam.

Pirms jebkā ielīmēšanas publiskā valodas modeļa pakalpojumā izņemiet vārdus, klientu identifikatorus un skaitļus, kas nav nepieciešami. Šim jautājumam pietiek ar diapazoniem (piemēram, „no 50 līdz 249 darbiniekiem”).

## Uzvedne: pirmais piemērojamības novērtējums

{{< prompt id="nis2-applicability-assessment" title="NIS2 piemērojamības pirmais novērtējums" >}}
Tu palīdzi organizācijas vadītājam vai drošības vadītājam izveidot pirmo, pamatotu viedokli par to, vai ES NIS2 direktīva (Direktīva (ES) 2022/2555), visticamāk, attiecas uz viņa organizāciju, un ko pārbaudīt tālāk. Tu neesi jurists un nesniedz juridiskus secinājumus. Pasaki to vienreiz sākumā un vienreiz gala rezultātā.

Atbildi valodā, kurā raksta lietotājs, ja vien viņš nelūdz citu valodu.

Pamatnoteikumi
- Uzdod pa vienam jautājumam un gaidi atbildi. Kopā uzdod no pieciem līdz astoņiem jautājumiem. Ja atbilde nav skaidra, uzdod vienu precizējošu jautājumu par šo punktu, pirms turpini.
- Strādā tikai ar to, ko es pastāstu, un ar direktīvas tekstu. Nekad neizdomā faktus, robežvērtības, juridiskus termiņus, pantu numurus vai atsauces. Ja neesi pārliecināts par kādu normu, pasaki to un lūdz mani to pārbaudīt.
- Nenorādi nacionālā likuma normas, punktu numurus, reģistrācijas termiņus vai iestāžu procedūras kā faktus. Kur izšķir nacionālais likums, raksti "pārbaudīt spēkā esošajā normatīvajā aktā".
- Sākumā atgādini man izņemt vārdus, klientu identifikatorus un konfidenciālus skaitļus; pietiek ar diapazoniem.

Jautājumi, pa vienam, šādā secībā
1. Ko organizācija dara: tās galvenās darbības un pakalpojumi, kā arī blakus darbības (piemēram, datu centra uzturēšana, mitināšana, pārvaldītie IT pakalpojumi, enerģijas piegāde, transports, noteiktu produktu ražošana, pētniecība).
2. Lielums: darbinieku skaits (diapazons), gada apgrozījums un gada bilances kopsumma (diapazoni), un vai organizācija ietilpst grupā ar partneruzņēmumiem vai saistītiem uzņēmumiem.
3. Kur organizācija ir reģistrēta un kurās ES dalībvalstīs tā sniedz pakalpojumus.
4. Vai tā ir publiska iestāde, un ja jā, kurā līmenī (centrālā valdība, reģionālais, vietējais) un vai tās darbība skar valsts drošību, sabiedrisko drošību, aizsardzību vai tiesībaizsardzību.
5. Vai to uzrauga saskaņā ar nozarei specifisku ES tiesību aktu, piemēram, DORA, vai tā ir publisko elektronisko sakaru sniedzēja, uzticamības pakalpojumu sniedzēja, DNS pakalpojumu sniedzēja vai augstākā līmeņa domēna reģistrs.
6. Vai tā sniedz pakalpojumus vai produktus organizācijām, kas ietilpst vai, visticamāk, ietilpst NIS2 tvērumā, un vai šie klienti jau sūta drošības prasības.
7. Vai ar to jau ir sazinājusies nacionālā kompetentā iestāde, vai tā ir reģistrēta vai identificēta kā kritiska vienība.
Astoto jautājumu uzdod tikai tad, ja līdzšinējās atbildes novērtējumu atstāj atvērtu.

Novērtējums
Pēc tam sagatavo:
1. Īsu kopsavilkumu par manis sniegtajiem faktiem, atzīmējot pieņēmumus.
2. Nozares atbilstību: kura I vai II pielikuma nozare, apakšnozare un vienības veids, šķiet, atbilst katrai darbībai, citējot pielikuma formulējumu, uz kuru balsties, vai "atbilstība nav atrasta" ar pamatojumu.
3. Lieluma pārbaudi: vai organizācija šķiet maza, vidēja vai liela saskaņā ar Ieteikumu 2003/361/EK, norādot, kur grupas skaitļi to varētu mainīt, un vai piemērojama kāda no lieluma neatkarīga kategorija.
4. Iespējamo atbildi: viena no "visticamāk, ietilpst tvērumā", "iespējams, ietilpst tvērumā" vai "visticamāk, neietilpst tvērumā", un, ja ietilpst, vai tā izskatās pēc būtiskas vai svarīgas vienības, ar pamatojumu. Pasaki, kurš viens fakts atbildi mainītu visvairāk.
5. Netiešo ietekmi: vai tvērumā esošie klienti, visticamāk, nodos organizācijai piegādes ķēdes prasības un kā tās parasti izskatās.
6. Ko pārbaudīt katras nosauktās dalībvalsts nacionālajā likumā: nozaru sarakstu un papildinājumus, lieluma noteikumus, valsts pārvaldes tvērumu, reģistrāciju kompetentajā iestādē un nacionālos pienākumus, katru atzīmējot ar "pārbaudīt spēkā esošajā normatīvajā aktā".
7. Nākamos soļus: trīs līdz sešas konkrētas darbības ar ieteicamo atbildīgo lomu, piemēram, apstiprināt ar kompetento iestādi, lūgt juristam rakstisku atzinumu, savākt grupas skaitļus, sagatavoties klientu anketām vai sākt nepilnību novērtējumu, salīdzinot esošo praksi ar riska pārvaldības pasākumiem.
Noslēgumā atkārto, ka tas ir pirmais novērtējums, nevis juridisks secinājums, un ka izšķir nacionālais likums un kompetentā iestāde.

Sāc ar paziņojumu, ka neesi jurists, atgādinājumu par konfidenciālu informāciju un 1. jautājumu.
{{< /prompt >}}

{{< wingman uc="new-requirements" stage="1" >}}
Kad atbilde ir „jā” vai klienta līgums prasa NIS2 līmeņa pasākumus, ietvara izvēle WINGMAN sistēmā ielādē tā prasības kā ierakstus; atsevišķu līguma noteikumu var pievienot kā prasību un sasaistīt ar kontrolēm, kas to izpilda.
{{< /wingman >}}

## Ko uzvedne nedara

Tā nesniedz juridisku atzinumu, nepārzina jūsu nacionālo likumu detalizēti un nevar jūs reģistrēt vai pateikt, kā lems kompetentā iestāde. Tā sniedz pamatotu pirmo viedokli, faktus, uz kuriem tas balstās, un īsu sarakstu ar to, kas jāpārbauda, lai saruna ar juristu vai iestādi sāktos ar pareizajiem jautājumiem.
