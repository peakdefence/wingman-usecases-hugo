---
title: Risku vadībai jāaptver visa organizācija, ne tikai IT
short: Risku vadītājiem
summary: Valde prasa vienotu risku ainu, bet stratēģiskie, darbības, finanšu, atbilstības un drošības riski ir dažādās izklājlapās pie dažādiem cilvēkiem. WINGMAN uztur tos kā vienu sasaistītu ierakstu hierarhiju ar īpašniekiem, risku apetīti un kontrolēm, un maina tos, kad kaut kas notiek, nevis tikai ikgadējā pārskatīšanā.
weight: 10
slug_id: risk
problems:
- q: Katra struktūrvienība uztur savu risku sarakstu, un tie savā starpā nesakrīt.
  a: 'Riski ir ieraksti vienā hierarhijā. Procesu un struktūrvienību riski apkopojas organizācijas līmeņa riskos, ko skatās valde, visi vienā skalā, tāpēc izmaiņas zemākā līmenī ir redzamas augstākā.'
- q: Reģistrs tiek atjaunots reizi gadā, pirms jāiesniedz ziņojums.
  a: 'Risku pārskatīšanas ir plānotas katram riskam, ar īpašnieku un termiņu. Katra pārskatīšana tiek sagatavota no tā, kas noticis kopš iepriekšējās: saistītie incidenti (arī zaudējumi un gandrīz notikušie gadījumi), signāli, piemēram, rādītāji, audita konstatējumi un uzdevumi.'
- q: Mēs sakām, ka mums ir risku apetīte, bet neviens nevar parādīt, kur to pārsniedzam.
  a: 'Katram riskam ir varbūtība, ietekme un vērtējums, un risku matrica parāda, kur reģistrs atrodas attiecībā pret noteikto apetīti. Riski virs apetītes ir uzskaitīti pēc nosaukuma, ar īpašnieku un apstrādes lēmumu.'
- q: Notika zaudējumi, un neviens nepārbaudīja, kuram riskam tie pieder.
  a: 'Zaudējumi vai gandrīz notikuši gadījumi tiek reģistrēti kā incidenti un sasaistīti ar riskiem, kurus tie īstenoja. WINGMAN ierosina vērtējuma izmaiņu ar pamatojumu, un riska īpašnieks to pieņem vai noraida.'
- q: Kontroles ir uzskaitītas, bet neviens nezina, vai tās vēl darbojas.
  a: 'Kontrole ir sasaistīta ar riskiem, ko tā mazina, un ar pierādījumiem, ka tā izpildīta. Pierādījumam ir datums un derīguma termiņš, tāpēc kontrole bez aktuāla pierādījuma parādās kā nepilnība pirms nākamās pārskatīšanas.'
terms:
- t: Risku hierarhija
  d: Riski, kas sasaistīti no detalizētiem procesu riskiem līdz dažiem organizācijas līmeņa riskiem, kurus seko valde, tā ka katrs līmenis apkopojas nākamajā.
- t: Risku apetīte
  d: Riska līmenis, ko organizācija ir gatava pieņemt; to nosaka vadības institūcija. Riski, kas novērtēti augstāk, tiek atzīmēti kā pārsniedzoši apetīti.
- t: Riska apstrāde
  d: Kas izlemts par risku, piemēram, mazināt to ar kontrolēm, pieņemt, nodot vai novērst.
- t: Galvenais riska rādītājs
  d: Rādītājs, kas brīdina, kad risks pieaug, piemēram, kavēti saskaņojumi vai darbinieku mainība kritiskā komandā. WINGMAN tas ienāk kā signāls.
does:
  knowledge: Stratēģiskie, darbības, finanšu, atbilstības, reputācijas un drošības riski ir ieraksti vienā hierarhijā, sasaistīti ar procesiem, piegādātājiem un kontrolēm, uz kuriem tie attiecas. Reģistrs ir tas pats, ko lasa valde.
  projects: Risku novērtējums notiek kā strukturēta intervija ar katru īpašnieku. Rezultāti tiek ierakstīti kā riski ar vērtējumiem un ierosinātu apstrādi, un nekas netiek izveidots bez īpašnieka apstiprinājuma.
  regular: Pārskatīšanas notiek katram riskam pēc jūsu noteiktā kalendāra. Katra tiek sagatavota no tā, kas mainījies kopš iepriekšējās, un īpašnieks apstiprina vai maina vērtējumu.
  events: Incidenti (arī zaudējumi), audita konstatējumi un rādītāji, kas pārsniedz slieksni, tiek reģistrēti kā incidenti un signāli, kas sasaistīti ar riskiem, ko tie skar. WINGMAN ierosina vērtējuma izmaiņu; riska īpašnieks izlemj.
prompt:
  title: Pārbaudiet savu risku reģistru desmit minūtēs
  lede: Ielīmējiet anonimizētu risku reģistra izvilkumu. Tas pārbauda struktūru, nevis jūsu darbību, un pasaka, ko labot vispirms.
  text: |-
    Tu esi pieredzējis organizācijas risku vadītājs, kas pārskata jebkuras nozares organizācijas risku reģistru. Atbildi valodā, kurā es rakstu.

    Es ielīmēšu risku reģistra izvilkumu bez nosaukumiem: risku nosaukumus, aprakstus, īpašniekus, varbūtību, ietekmi, kontroles un pārskatīšanas datumus, cik nu tie man ir.

    Pārbaudi izvilkumu un dod man:
    - Riskus, kas apraksta cēloni vai notikumu, bet ne sekas organizācijas mērķiem.
    - Riskus bez īpašnieka, bez vērtējuma vai bez pārskatīšanas datuma.
    - Augsti vērtētus riskus, kuriem nav kontroles vai apstrādes lēmuma.
    - Dublikātus un riskus, kas patiesībā ir vairāki riski vienā.
    - Kuri riski izskatās pēc struktūrvienības līmeņa riskiem un kuri pēc organizācijas līmeņa riskiem, un kā tie varētu apkopoties.
    - Piecus jautājumus trīs augstāko risku īpašniekiem nākamajā pārskatīšanā.

    Noteikumi:
    - Izmanto tikai to, ko es ielīmēju. Neizdomā riskus, kontroles vai skaitļus.
    - Ja atbilde ir atkarīga no organizācijas risku apetītes vai metodikas, pasaki to, nevis min.
    Atbildes apjoms – viena lapa.
media:
- risk-matrix
- risk-detail
- risk-confirm-3-completed
yours:
- Risku apetītes un metodikas noteikšana. WINGMAN izmanto jūsu izvēlēto skalu; tas to neizvēlas jūsu vietā.
- Risku vērtēšana un apstrādes lēmumi. WINGMAN ierosina izmaiņas ar pamatojumu; riska īpašnieks katru pieņem vai noraida.
- Atlikušā riska pieņemšana. Lēmums un tā pieņēmējs tiek saglabāti, bet lēmums paliek cilvēku ziņā.
ask:
- Kā tiek importēts mūsu esošais risku reģistrs un metodika
- Vai WINGMAN var izmantot mūsu pašu risku skalu un kategorijas
- Kā tiek sagatavoti risku ziņojumi valdei
use_cases:
- control-self-assessment
- risk-identification
- risk-review
- business-impact-analysis
- incident-handling
sectors:
- financial
- nis2
- public-sector
next:
  title: Apskatiet vienu riska izmaiņu no signāla līdz vēsturei
  text: Varam parādīt risku reģistru, pārskatīšanu un vienu riska izmaiņu izdomātā organizācijā vai jūsu pašu reģistra izvilkumā.
  ask: 30 minūšu demonstrācija par risku reģistru un risku pārskatīšanu izdomātā organizācijā
---
