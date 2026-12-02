---
title: Darbs WINGMAN no Claude
short: Darbs WINGMAN no Claude
slug_id: work-with-claude
weight: 14
summary: Kā formulēt lūgumus, lai Claude ierakstus un saites ieraksta WINGMAN tieši, un divi izstrādāti piemēri, kuros tajā pašā sarunā izmantots arī Google Drive, Google Docs un komandas tērzēšana.
ask:
- Palīdzība pastāvīgo norādījumu formulēšanā mūsu komandai
- Kādus citus rīkus var apvienot ar WINGMAN vienā sarunā
- Prasme, kas šādu uzdevumu katru reizi izpilda vienādi
- Kā tiek pārskatīti asistenta ieteikumi
next:
  ask: Demonstrācija, kā WINGMAN strādā kopā ar Claude, uz izdomātas organizācijas piemēra
---

Kad Claude ir savienots ([Savienojiet Claude ar WINGMAN]({{< relref "connect-claude" >}})), tam var uzticēt veselu darbu: izlasīt uzdevumu, atrast pareizo dokumentu, sagatavot izmaiņas, reģistrēt rezultātu un visu sasaistīt. Šajā lapā parādīts, kā to lūgt, lai rezultāts būtu redzams WINGMAN.

## Pasakiet, kā izmaiņas jāveic

Caur savienotāju Claude var mainīt WINGMAN divos veidos. Tas var rakstīt tieši: izveidot ierakstu, atjaunināt lauku, sasaistīt divus ierakstus. Vai arī tas var izveidot ieteikumu, proti, ierosinātas izmaiņas, kas gaida, līdz kāds tās pieņem.

Ja nepasakāt, kuru veidu vēlaties, Claude var izvēlēties ieteikumus. Ārēja asistenta izveidots ieteikums tiek saglabāts, taču pašlaik WINGMAN saskarnē pie ieraksta tas nav redzams, tāpēc izskatās, ka nekas nav noticis. Ja vēlaties, lai izmaiņas tur būtu, pasakiet to lūgumā: veidot un atjaunināt tieši un izveidot saites.

Claude arī mēdz izveidot ierakstu un apstāties. Saites prasiet vārdā, jo uzdevums, kas nav sasaistīts ar savu kontroli, prasību, risku un dokumentu, neparādās tur, kur cilvēki to meklē.

{{< prompt id="standing-instructions" title="Pastāvīgie norādījumi darbam ar WINGMAN" >}}
Kad kaut ko maini WINGMAN:
- Veido un atjaunini ierakstus tieši. Neizmanto ieteikumus (suggestions).
- Katru jaunu vai mainītu ierakstu sasaisti ar ierakstiem, uz kuriem tas attiecas (uzdevums, konstatējums, kontrole, prasība, risks, dokuments), un pasaki, kuras saites izveidoji.
- Pirms kaut ko raksti, parādi, ko grasies izveidot vai mainīt, un gaidi manu apstiprinājumu.
- Pirms aizpildi laukus, pārbaudi, kādi lauki un vērtības ieraksta veidam ir.
- Beigās uzskaiti katru ierakstu, ko izveidoji vai mainīji, ar ID un saiti, un pasaki, kas atšķiras no tā, ko lūdzu.
{{< /prompt >}}

Ielieciet to Claude projekta norādījumos vai ielīmējiet sarunas sākumā. Tiešai rakstīšanai vajadzīgs piekļuves līmenis **Read & write** vai **Full access**, ko izvēlējāties savienojot. Ar **Read only** Claude var lasīt un sagatavot melnrakstu, bet ne reģistrēt.

Tiešas izmaiņas tiek veiktas jūsu vārdā: vēsturē redzams jūsu vārds, un jūs par tām atbildat. Tāpēc norādījumos Claude tiek lūgts izmaiņas vispirms parādīt.

## 1. piemērs: slēgt audita uzdevumu ar jaunu procedūru

Šis piemērs atkārto īstu darba sesiju, pārstāstītu uz Corvexa Labs, izdomāta uzņēmuma mūsu demonstrācijas darba vidē. Iekšējā auditā konstatēts, ka nav pierakstīts, kas notiek ar iekārtām un piekļuvi, kad cilvēks aiziet. Zemāk minētie ieraksti šajā darba vidē pastāv.

**1. Pajautājiet, kur izmaiņām jābūt.** Claude izlasa uzdevumu un ar to saistīto kontroli un prasību WINGMAN, kopīgajā diskā sameklē esošās politikas un procedūras un atgriežas ar priekšlikumu. Nekas netiek mainīts.

{{< prompt id="ex1-find" title="Sāciet no uzdevuma" >}}
Šis ir uzdevums WINGMAN: [saite uz uzdevumu]. Kur jāveic procedūras papildinājums, lai izpildītu uzdevumā prasīto? Pārbaudi kopīgo disku ar mūsu politikām un procedūrām, sagatavo papildinājumu un parādi man, pirms kaut ko maini.
{{< /prompt >}}

**2. Ievirziet melnrakstu.** Claude vispirms piedāvāja jaunu sadaļu vispārējā politikā. Viens teikums to pārvērta vienas lappuses procedūrā ar trim lomām un četriem soļiem, kas izveidota kā Google dokuments melnrakstu mapē.

{{< prompt id="ex1-steer" title="Izlabojiet virzienu" >}}
Šī ir procedūra, tāpēc neliec to politikā. Atstāj tikai pašu nepieciešamāko.
{{< /prompt >}}

**3. Apstipriniet, publicējiet un reģistrējiet tieši.** Šis ir lūgums, kurā formulējumam ir nozīme.

{{< prompt id="ex1-record" title="Publicēt un reģistrēt" >}}
Apstiprināts. Saglabā procedūru kā PDF publicēto procedūru mapē. Pēc tam WINGMAN, tieši un bez ieteikumiem: augšupielādē procedūru kā dokumentu, sasaisti to ar uzdevumu, kontroli un prasību, sasaisti uzdevumu ar risku, ko tas mazina, pievieno uzdevumam komentāru, kur atrodas PDF, un iestati uzdevuma statusu Done.
{{< /prompt >}}

Kas pēc tam ir WINGMAN:

- **Dokuments DOC-37229, Corvexa – Return of Assets Procedure v1.0.** Satur procedūras tekstu. Sasaistīts ar uzdevumu, kontroli un prasību.
- **Uzdevums TSK-37221, Implement return of assets procedure.** Statuss Done, piešķirts procesa īpašniekam, ar noslēguma komentāru. Sasaistīts ar dokumentu, kontroli CTL-30756 Automated joiner-mover-leaver provisioning, prasību REQ-31335 Return of assets (ISO/IEC 27001 A.5.11) un risku RSK-30890 Former employee or contractor retains access.
- **Ārpus WINGMAN, sākotnējā sesijā.** Melnraksts Google Docs un PDF publicēto procedūru mapē.

**4. Paziņojiet komandai.** Claude sagatavo paziņojumu, parāda to un komandas tērzēšanā publicē tikai pēc "sūti".

{{< prompt id="ex1-announce" title="Paziņot" >}}
Sagatavo īsu paziņojumu par jauno procedūru komandas tērzēšanai, ar saitēm uz PDF un WINGMAN dokumentu. Vispirms parādi man tekstu.
{{< /prompt >}}

## 2. piemērs: reģistrēt neatbilstību kā konstatējumu un sasaistīt uzdevumu

Tajā pašā sesijā nākamais uzdevums prasīja neatbilstību procedūru. Jauna dokumenta vietā Claude iekšējā audita procedūrai pievienoja vienu īsu sadaļu. Tajā teikts, ka katra neatbilstība tiek reģistrēta kā konstatējums un tās korektīvās darbības ir uzdevumi, kas sasaistīti ar šo konstatējumu. Pēc tam tā tika reģistrēts iepriekšējā audita rezultāts.

{{< prompt id="ex2-finding" title="Reģistrēt konstatējumu un sasaistīt uzdevumu" >}}
Reģistrē šo neatbilstību WINGMAN tieši, nevis kā ieteikumu: izveido konstatējumu (Finding), kas klasificēts kā neliela neatbilstība, sasaisti to ar prasību un kontroli, uz ko tas attiecas, un sasaisti korektīvo uzdevumu ar konstatējumu. Atstāj konstatējumu statusā "Pending verification", lai es pats to pārbaudu un slēdzu.
{{< /prompt >}}

Kas pēc tam ir WINGMAN:

- **Konstatējums FND-37216, No documented procedure for return of assets (A.5.11).** Neliela neatbilstība, statuss Pending verification. Sasaistīts ar prasību REQ-31335, kontroli CTL-30756 un uzdevumu TSK-37221.
- **Konstatējuma slēgšana paliek cilvēka ziņā.** Claude to pārcēla uz Pending verification un tur apstājās.

Vienu lietu no šīs sesijas vērts pārņemt. Claude tika lūgts norādīt konstatējuma "veidu", un tas vispirms izveidoja jaunas veida vērtības. Tad tas atklāja, ka konstatējumus klasificē ar iebūvētu vērtējumu (būtiska neatbilstība, neliela neatbilstība, novērojums, uzlabojuma iespēja, atbilstība), izdzēsa izveidoto un par to pateica. Ja lūdzat vispirms pārbaudīt laukus, kā pastāvīgajos norādījumos, no šī līkuma var izvairīties.

## Viena saruna, vairāki rīki

1. piemērā vienā sarunā izmantoti četri rīki: WINGMAN uzdevumam un ierakstiem, Google Drive esošo procedūru atrašanai un PDF publicēšanai, Google Docs melnrakstam un komandas tērzēšana paziņojumam. Tāpat var izmantot e-pastu vai Slack. Katrs rīks Claude ir atsevišķs savienotājs ar savu pieslēgšanos un savām tiesībām.

Rezultāts glabājas WINGMAN. Melnraksts var būt Docs un diskusija tērzēšanā, bet dokuments, uzdevums, konstatējums un saites starp tiem ir vienuviet, kur auditors vai vadītājs tiem vēlāk var izsekot.

## Ko pārbaudīt pēc tam

- **Pārskats.** Palūdziet ierakstu sarakstu ar saitēm un dažus atveriet. Aprakstītajā sesijā Claude uzskaitīja arī to, kas atšķīrās no lūgtā, piemēram, PDF, kas izveidots no apstiprinātā teksta bez uzņēmuma veidnes.
- **Saites.** Atveriet uzdevumu un pārliecinieties, ka tam ir kontrole, prasība, risks un dokuments.
- **Kas atstāts jums.** Konstatējuma pārbaude, dokumenta apstiprināšana un riska pieņemšana ir lēmumi ar cilvēka vārdu. Sk. [Kā tiek kontrolēts MI]({{< relref "ai-control" >}}).
