---
title: ISO 27001 ieviešana no Claude Code, posmu pa posmam
weight: 6
summary: Novent, izdomāts MI vadītu ventilācijas kontrolieru ražotājs, darbina ieviešanas prasmi Claude Code vidē ar WINGMAN. Komandas, jautājumi, atbildes un ieraksti, ko atstāja katrs no astoņiem posmiem. Tāpat var ieviest jebkuru ietvaru, kas ielādēts kā prasības.
for: [start, consultant]
use_cases: [new-requirements, risk-identification]
---

**Novent** ir izdomāts uzņēmums: 38 cilvēki, kas veido ventilācijas un gaisa kvalitātes kontrolierus, kurus vada MI modelis pēc telpu noslogojuma prognozēm. Kontrolieri klientu ēkās sazinās ar Novent Cloud; programmaparatūras atjauninājumi tiek izsūtīti attālināti. Nekustamo īpašumu grupa nākamajā līgumā prasa ISO 27001 sertifikātu.

Šī lapa seko vienam īstam ieviešanas prasmes izpildījumam Novent vajadzībām WINGMAN projektā: no tukša projekta ar importētu ISO/IEC 27001:2022 līdz ceļvedim ar atbildīgajiem un termiņiem. Atbildes sniegtas Novent vārdā; ieraksti, skaitļi un identifikatori ir tie, kas izpildījumā radās.

## Astoņi posmi īsumā

{{< stages label="Prasmes astoņi posmi" >}}
0 | Savienojums | Plāns un viens uzdevums katram posmam | 0-posms-savienojums
1 | Konteksts | Konteksts 12 sadaļās, 12 aktīvi ar īpašniekiem | 1-posms-organizācijas-konteksts
2 | Prasības | 138 prasības apstiprinātas tvērumā | 2-posms-prasības
3 | Esošie dokumenti | Lēmumi par 3 neformāliem dokumentiem, sašķiroti 24 vietturi | 3-posms-esošie-dokumenti
4 | Dokumenti | Saskaņoti 9 dokumenti, 6 uzrakstīti kā melnraksti | 4-posms-dokumenti
5 | Risku darbnīca | 10 riski, 6 virs apetītes, par katru pieņemts lēmums | 5-posms-risku-darbnīca
6 | Kontroles | 29 kontroles, pārklājuma pārskats, Piemērojamības paziņojums | 6-posms-kontroles
7 | Ceļvedis | 15 uzdevumi ar termiņiem, 8 periodiski plāni | 7-posms-ceļvedis-un-ikdienas-darbs
{{< /stages >}}

Katrs posms balstās uz iepriekšējā posma ierakstiem, un katrs beidzas ar pārbaudi, pirms to noslēdz.

## Kas nepieciešams

- WINGMAN projekts, kurā ietvars importēts kā prasības. Šeit: ISO/IEC 27001:2022, 138 prasību ieraksti (4.–10. punkts un 93 A pielikuma kontroles ar virsrakstiem).
- Claude Code ar prasmi `wingman-isms-implementation` un WINGMAN savienotāju.

Lejupielādējiet prasmi lapā [Noderīgi bezmaksas resursi]({{< relref "/free-resources" >}}), atarhivējiet to prasmju mapē, pievienojiet savienotāju un pierakstieties:

```bash
unzip wingman-isms-implementation.zip -d ~/.claude/skills/
```

```bash
claude mcp add --transport http wingman https://app.wingman.peakdefence.com/mcp
```

Pēc tam palaidiet `claude`, ierakstiet `/mcp`, izvēlieties `wingman` un pierakstieties ar piekļuves līmeni **Read & write** savam projektam. Pierakstīšanās ir tāda pati kā lapā [Savienojiet Claude ar WINGMAN]({{< relref "/trust/connect-claude" >}}).

## Kā prasme strādā

To vada ar vienu komandu:

| Komanda | Ko tā dara |
|---|---|
| `/wingman-isms-implementation` | Sāk vai turpina no vietas, kur beidzās iepriekšējā sesija |
| `/wingman-isms-implementation status` | Parāda astoņus posmus un to, kas katrā vēl atvērts |
| `/wingman-isms-implementation next` | Pāriet uz nākamo atvērto posmu |
| `/wingman-isms-implementation stage 5` | Atver vienu posmu, šeit risku darbnīcu |
| `/wingman-isms-implementation close 5` | Pārbauda posma pabeigšanas nosacījumus un to noslēdz |

Katrā posmā ir spēkā četri noteikumi:

1. **Tā intervē.** Viens jautājums pēc otra, vienkāršā valodā; ja atbildes nav, tā piedāvā savu.
2. **Nekas netiek ierakstīts bez „jā”.** Tā parāda, ko veidos, jūs apstiprināt, un tikai tad tā raksta.
3. **Tā veido ierakstus tieši**, ar to saitēm, un katru parāda ar nosaukumu un identifikatoru. Tā neatstāj ieteikumus gaidām vietā, kur jūs neskatīsieties.
4. **Saprātīgs minimums.** Mazākais dokumentu, risku un kontroļu kopums, kas nosedz prasības un ko uzņēmums spēs uzturēt aktuālu.

Posmi ir uzdevumi WINGMAN, zem viena plāna. Sesiju var pārtraukt jebkurā vietā; nākamā nolasa uzdevumus un turpina.

## 0. posms: savienojums

Prasme pārbauda savienotāju, atrod projektu, nolasa risku skalu un izveido plānu ar vienu uzdevumu katram posmam.

```
/wingman-isms-implementation
```

> **Prasme:** Redzu projektu Novent OU ar ielādētu ISO/IEC 27001:2022, 138 prasības. Risku skala ir 5 reiz 5, riska apetīte: vidējs. Vai izveidot ieviešanas plānu ar septiņiem posmu uzdevumiem, kas piešķirti jums?
>
> **Novent:** Jā.

Rezultāts: plāns PLN-37501 „Security framework implementation - Novent” un uzdevumi no TSK-37505 līdz TSK-37527, viens katram posmam.

## 1. posms: organizācijas konteksts

Aptuveni divdesmit jautājumu. Daži no tiem:

> **Prasme:** Ko Novent pārdod un kam?
>
> **Novent:** Ventilācijas un gaisa kvalitātes kontrolierus biroju un skolu ēkām un mākoņpakalpojumu, kas tos vada. Klienti ir ēku īpašnieki un apsaimniekotāji Baltijā un Ziemeļvalstīs.
>
> **Prasme:** Kas nodarītu vislielāko kaitējumu, ja noietu greizi?
>
> **Novent:** Bojāts programmaparatūras atjauninājums, kas sasniedz tūkstošiem kontrolieru. Pēc tam noslogojuma datu noplūde: tie rāda, kad telpas ir tukšas.
>
> **Prasme:** Kurš šodien lemj par drošību?
>
> **Novent:** Tehniskais direktors. Darbu dara platformas vadītājs un programmaparatūras vadītājs.

No atbildēm prasme izveidoja kontekstu 12 sadaļās: ko Novent dara, tvērums, ieinteresētās puses, juridiskie un līgumiskie pienākumi, lomu karte, riska apetīte un dokumentu pārvaldība. Pēc apstiprināšanas teksts tika saglabāts kā projekta konteksts, kur to lasa katrs nākamais posms un jebkura cita WINGMAN prasme.

Tā arī reģistrēja kā aktīvus 12 lietas, uz kurām balstās pārējais darbs, katram norādot biznesa un tehnisko īpašnieku: Novent Cloud, kontrolieri un to programmaparatūra, ēku telemetrijas un noslogojuma dati, programmaparatūras parakstīšanas atslēgas, pirmkods un noslogojuma modelis, MI noslogojuma prognoze, AWS, GitHub, Google Workspace, līgumražotājs, darbinieku klēpjdatori un inženieru komanda ar galvenajām lomām.

Viena praktiska piezīme. Demonstrācijas projektā ir viens WINGMAN lietotājs, tāpēc viņš visur ir īpašnieka aizstājējs, un katrā ierakstā ir rinda „Intended owner: CTO” (vai platformas vadītājs utt.). Savā projektā vispirms pievienojiet cilvēkus, un prasme viņus norādīs uzreiz.

## 2. posms: prasības

Prasme nolasa ielādēto un izstaigā to pa grupām, lai komanda zinātu, ko ir apņēmusies: pārvaldības sistēmas punkti, pēc tam A pielikuma organizatoriskās, personāla, fiziskās un tehnoloģiskās kontroles.

> **Prasme:** Uz jūsu kontrolieriem attieksies Kibernoturības akts. Vai ielādēt tā prasības jau tagad, blakus ISO 27001?
>
> **Novent:** Tagad ne. Lēmuma datumu ierakstiet pienākumu reģistrā.

Rezultāts: tvērumā viens avots, 138 prasības; lēmums un tā turpinājums fiksēts posma uzdevumā.

## 3. posms: esošie dokumenti

Prasme pajautā, kas jau ir, un pārņem to, pirms raksta ko jaunu. Novent bija trīs neformāli dokumenti: drošības lapa vikivietnē, darbinieku uzņemšanas kontrolsaraksts un mākoņa dīkstāves rīcības instrukcija. Lēmumi, pa vienam katram: viki lapu aizstāj jauni noteikumi darbiniekiem; kontrolsaraksts paliek savā vietā kā uzņemšanas procesa pieraksts; rīcības instrukcija paliek kā darba instrukcija, uz kuru atsaucas incidentu procedūra.

Imports bija izveidojis arī 24 vietturus dokumentiem, kurus ietvars sagaida. Prasme tos uzskaitīja un atzīmēja, kuri būs īsti dokumenti, kuri ir reģistri, ko WINGMAN jau uztur (riski, aktīvi, uzdevumi), un kuri ir lielāka dokumenta sadaļas.

## 4. posms: dokumenti

Vispirms prasme pajautā, kur glabāt dokumentu tekstu. Novent izvēlējās vienkāršāko veidu: teksts ir pašā dokumenta ierakstā, blakus versijai, statusam un īpašniekam.

Pēc tam, pirms rakstīšanas, tiek saskaņots dokumentu kopums. Novent tie ir deviņi dokumenti, nevis divdesmit četri:

| Kods | Dokuments | Ieraksts |
|---|---|---|
| NOV-ISMS-01 | Informācijas drošības politika ar mērķiem, lomām un dokumentu noteikumiem | DOC-37476 |
| NOV-ISMS-02 | IDPS tvērums | DOC-37475 |
| NOV-ISMS-03 | Risku pārvaldības procedūra | DOC-37477 |
| NOV-ISMS-04 | Drošības noteikumi darbiniekiem | DOC-37484 |
| NOV-ISMS-05 | IT un darbības drošības procedūra: piekļuve, rezerves kopijas, kriptogrāfija, izstrāde, piegādātāji | DOC-37483 |
| NOV-ISMS-06 | Incidentu un darbības nepārtrauktības procedūra | DOC-37488 |
| NOV-ISMS-07 | Darbības nepārtrauktības plāns (plānots, top pēc pirmā atjaunošanas testa) | DOC-37489 |
| NOV-ISMS-08 | Piemērojamības paziņojums (6. posms) | DOC-37479 |
| NOV-ISMS-09 | Riska apstrādes plāns (6. posms) | DOC-37480 |

Katrs dokuments tiek sagatavots no konteksta, parādīts, izlabots un tad ierakstīts importa sagatavotajā vietturī kā versija 0.1 ar statusu „Planned”. Pārējie vietturi tagad norāda, kur to saturs atrodas: „sk. NOV-ISMS-05, 4. sadaļu” vai „aktīvu reģistrs WINGMAN”.

Prasme dokumentus neapstiprina. Apstiprināšana ir uzdevums cilvēkam, kurš paraksta: TSK-38021, izpilddirektors, 15. janvāris.

## 5. posms: risku darbnīca

Vispirms prasme divās minūtēs izskaidro metodi: risks ir notikums, ko vērtē pēc varbūtības un ietekmes no 1 līdz 5; par visu, kas pārsniedz vidēju līmeni, jāpieņem lēmums. Pēc tam tā aktīvu pa aktīvam jautā, kas var noiet greizi, un piedāvā formulējumu un vērtējumu, ko komanda izlabo.

> **Prasme:** Programmaparatūras parakstīšanas atslēga atrodas būvēšanas serverī, kuram var piekļūt divi cilvēki. Ja to nokopē, kāds cits var parakstīt programmaparatūru, ko jūsu kontrolieri pieņems. Varbūtība 3, ietekme 5?
>
> **Novent:** Piekrītam. Tas ir mūsu smagākais risks.

Desmit riski, katram īpašnieks un saites ar aktīviem, kurus tas skar, un kontrolēm, kas to jau mazina:

| Risks | Vērtējums | Lēmums |
|---|---|---|
| RSK-37965 Programmaparatūras parakstīšanas atslēga nozaudēta vai ļaunprātīgi izmantota | Augsts, 15 | Mazināt |
| RSK-37975 Ievainojamība izplatītajā programmaparatūrā nav laikus atrasta vai novērsta | Augsts, 12 | Mazināt |
| RSK-37972 Neatļauts vai kļūdains programmaparatūras atjauninājums sasniedz kontrolierus | Augsts, 10 | Mazināt |
| RSK-37985 Drošība atkarīga no diviem galvenajiem cilvēkiem | Augsts, 9 | Izpilddirektors akceptējis līdz 2027. gada 30. jūnijam |
| RSK-37979 Izpausti klientu noslogojuma dati | Augsts, 8 | Mazināt |
| RSK-37982 Piegādātāja atteice vai kompromitēšana | Augsts, 8 | Mazināt |
| Vēl četri: mākoņa dīkstāve, novēlota incidenta paziņošana, kļūdains modeļa rezultāts, nokavēts termiņš | Vidējs, katram 6 | Uzraudzīt |

Akcepts ir komentārs pie riska: kurš akceptēja un līdz kuram datumam.

## 6. posms: kontroles

Kontrole šeit ir tas, ko Novent dara, Novent vārdiem, nevis A pielikuma rindas kopija. Prasme sagrupē prasības, katrai grupai pajautā, kas tiek darīts šodien, un piedāvā kontroles ar godīgu statusu.

> **Prasme:** Kurš un cik bieži pārbauda, vai cilvēkiem piešķirtā piekļuve joprojām ir vajadzīga?
>
> **Novent:** Regulāri neviens. Piekļuvi noņemam, kad cilvēks aiziet.
>
> **Prasme:** Tad „Joiner and leaver process” ir ieviesta, bet „Quarterly access rights review” ir plānota. Izveidošu uzdevumu pirmajai pārskatīšanai. Atbildīgais platformas vadītājs, termiņš 31. janvāris?

Rezultāts: 29 kontroles. 11 ir ieviestas, un katrai nosaukts pierādījums (pierakstīšanās ar divpakāpju verifikāciju, šifrēti klēpjdatori, infrastruktūra kodā, ikdienas rezerves kopijas, koda izmaiņu pārskatīšana, pakāpeniska programmaparatūras izplatīšana ar atriti un citas). 18 ir plānotas, katrai ir uzdevums, atbildīgais un termiņš.

Pārklājuma pārskats par 138 prasībām:

| | Prasības |
|---|---|
| Nosedz ieviesta kontrole | 55 |
| Nosedz tikai plānota kontrole | 82 |
| Nepiemērojama, ar ierakstītu pamatojumu | 1 (A.8.30 Ārpakalpojumā nodota izstrāde; Novent izstrādi ārpakalpojumā nenodod) |
| Atvērtas | 0 |

No šīm saitēm prasme uzrakstīja Piemērojamības paziņojumu (93 rindas: 92 piemērojamas, 52 ieviestas, 40 plānotas, 1 nepiemērojama) un riska apstrādes plānu, abus kā versiju 0.1 ar apstiprināšanas uzdevumu izpilddirektoram (TSK-38094).

## 7. posms: ceļvedis un ikdienas darbs

Atlikuši 15 uzdevumi ar atbildīgajiem un termiņiem no 2027. gada 15. janvāra līdz 30. jūnijam. Prasme tos sakārto: vispirms līgumu un likuma termiņi, tad riski virs apetītes, tad tas, kas jāredz sertifikācijas auditoram.

| Kad | Uzdevums |
|---|---|
| 15. janv. | Apstiprināt pirmo dokumentu kopumu; apstiprināt Piemērojamības paziņojumu un riska apstrādes plānu |
| 31. janv. | Pārcelt parakstīšanas atslēgu uz atslēgu pārvaldības pakalpojumu ar divu personu apstiprinājumu; pirmā piekļuves tiesību pārskatīšana |
| Febr. | Drošības kontaktu saraksts; ievainojamību apstrāde izplatītajai programmaparatūrai; pienākumu reģistrs; incidentu mācības ar paziņošanu 72 stundu laikā |
| Marts | Aktīvu inventarizācija un klasifikācija; mērķu pārskats; pirmās drošības mācības; piegādātāju pārbaudes |
| 30. apr. | Darbības nepārtrauktības plāns un pirmais atjaunošanas tests |
| 31. maijs | Iecelt iekšējo auditoru; pirmais iekšējais audits |
| 30. jūn. | Pirmais vadības pārskats |

Darbs, kas atkārtojas, kļūst par astoņiem periodiskiem plāniem: piekļuves tiesību pārskatīšana reizi ceturksnī; aktīvu un piegādātāju pārskatīšana un rezerves kopiju atjaunošanas tests reizi pusgadā; risku pārskatīšana, dokumentu pārskatīšana, drošības mācības, iekšējais audits un vadības pārskats reizi gadā. Prasme tos izveido kā melnrakstus ar intervālu aprakstā; atkārtošanos iestatāt un katru plānu aktivizējat WINGMAN saskarnē.

Visbeidzot prasme iedod vienas lappuses ikdienas darba ceļvedi (kas darāms katru nedēļu, ceturksni un gadu un kura prasme katrā reizē palīdz), noslēdz posmu uzdevumus ar datētām piezīmēm un izdrukā kopsavilkumu.

## Kas pēc izpildījuma ir WINGMAN

| Ieraksti | Skaits |
|---|---|
| Prasības, katra sasaistīta ar vismaz vienu kontroli vai atzīmēta kā nepiemērojama | 138 |
| Aktīvi ar īpašniekiem | 12 |
| Uzrakstīti pārvaldības dokumenti (un vēl viens plānots) | 8 |
| Riski ar īpašnieku, vērtējumu, aktīviem un kontrolēm | 10 |
| Kontroles | 29 |
| Atvērti uzdevumi ar atbildīgo un termiņu | 15 |
| Periodiski plāni | 8 |

Izpildījums ir dažas darba sesijas. Novent tas nepadara sertificētu. Dokumenti vēl jāapstiprina, 18 kontroles jāievieš, un kontrolēm jādarbojas un jāatstāj pierādījumi, pirms notiek iekšējais audits, vadības pārskats un sertifikācijas institūcijas auditi. Izpildījums katram no šiem soļiem iedod atbildīgo, datumu un vietu WINGMAN.

## Tāds pats izpildījums citam ietvaram

Nekas no iepriekš aprakstītā nav raksturīgs tieši ISO 27001, izņemot prasības. Prasme nolasa visu, kas projektā ielādēts kā prasības, un posmu pa posmam strādā ar to: NIS2 vai Nacionālās kiberdrošības likums, DORA, Kibernoturības akts, SOC 2, klienta drošības pielikums, iekšējs standarts.

Kas mainās:

- **2. posmā** ir citi avoti. Ja ielādēti divi, piemēram, ISO 27001 un NIS2, prasme izstaigā abus.
- **4. posmā** tiek prasīti dokumenti, kurus sagaida attiecīgais ietvars. Piemērojamības paziņojums ir ISO 27001 dokuments; DORA tā vietā prasa IKT trešo pušu pakalpojumu līgumu reģistru.
- **6. posmā** tās pašas kontroles tiek sasaistītas ar vairāk prasībām. Novent kontrole „Incident response with 72-hour notification” ar vienu kontroli un vienu pierādījumu nosegtu gan ISO 27001 incidentu kontroles, gan NIS2 ziņošanas pienākumu.

Konteksts, aktīvi, riski, uzdevumi un periodiskie plāni paliek, kā ir. Otrs ietvars lielākoties ir otrs gājiens caur 6. posmu.

## Saistītās lapas

- [Savienojiet Claude ar WINGMAN]({{< relref "/trust/connect-claude" >}})
- [Darbs WINGMAN no Claude]({{< relref "/trust/work-with-claude" >}})
- [ISO 27001 no nulles, pirmās trīs dienas]({{< relref "iso27001-first-days" >}})
