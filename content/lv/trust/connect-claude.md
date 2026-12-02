---
title: Savienojiet Claude ar WINGMAN
short: Savienojiet Claude ar WINGMAN
slug_id: connect-claude
weight: 12
summary: Pievienojiet WINGMAN kā savienotāju Claude sešos soļos, lai sarunā varētu jautāt par saviem riskiem, kontrolēm, uzdevumiem un dokumentiem un tos atjaunināt. Tas aizņem apmēram divas minūtes.
ask:
- Palīdzība Claude savienošanā ar mūsu darba vidi
- Kā savienot citu asistentu, piemēram, ChatGPT
- Kādu piekļuves līmeni jūs ieteiktu mūsu komandai
- Pilns MCP rīku saraksts
next:
  ask: Demonstrācija, kā WINGMAN strādā kopā ar Claude, uz izdomātas organizācijas piemēra
---

## Pirms sākat

Jums vajadzīgs WINGMAN konts un Claude konts vietnē claude.ai. Savienotāja adrese visiem WINGMAN klientiem ir viena; savu darba vidi izvēlaties 5. solī. Claude saskarne ir angļu valodā, tāpēc pogu nosaukumi šeit doti tā, kā tie redzami ekrānā.

```
https://app.wingman.peakdefence.com/mcp
```

## 1. Atveriet Plugins un pievienojiet pielāgotu savienotāju

Claude kreisajā sānjoslā atveriet **Plugins**. Augšā pa labi noklikšķiniet uz **Add** un izvēlieties **Add custom connector**.

{{< shot src="guides/connect-claude/1-add.webp" w="1400" h="392" alt="Claude lapa Plugins ar atvērtu izvēlni Add, kurā iezīmēts Add custom connector" >}}

## 2. Dodiet nosaukumu un ielīmējiet adresi

Ierakstiet nosaukumu, ko atpazīsiet, piemēram, `Wingman`. Otrajā laukā ielīmējiet savienotāja adresi un noklikšķiniet uz **Continue**.

{{< shot src="guides/connect-claude/2-url.webp" w="1040" h="806" narrow="true" alt="Dialoglodziņš Add custom connector ar ierakstītu nosaukumu Wingman un savienotāja adresi" >}}

## 3. Atstājiet noteiktos iestatījumus un noklikšķiniet uz Add

Claude nolasa pareizos iestatījumus no WINGMAN un atzīmē tos ar **Detected**: **Sign in now** un **Register automatically**. Atstājiet tos, kā ir, ritiniet uz leju un noklikšķiniet uz **Add**.

{{< shot src="guides/connect-claude/3-auth.webp" w="1040" h="1812" narrow="true" alt="Autentifikācijas iestatījumi ar izvēlētu Sign in now un Register automatically un pogu Add" >}}

## 4. Pieslēdzieties WINGMAN

Atveras PeakDefence Console pieslēgšanās lapa. Pieslēdzieties tāpat, kā parasti pieslēdzaties WINGMAN: ar lietotājvārdu un paroli, **Google** vai **Microsoft**.

{{< shot src="guides/connect-claude/4-signin.webp" w="840" h="1180" narrow="true" alt="PeakDefence Console pieslēgšanās lapa ar lietotājvārdu, paroli un Google un Microsoft iespējām" >}}

## 5. Izvēlieties, ko Claude drīkst darīt, un apstipriniet

Izvēlieties piekļuves līmeni un darba vidi, kurā Claude strādās, tad noklikšķiniet uz **Authorize**.

- **Read only.** Claude var skatīt jūsu WINGMAN datus.
- **Read & write.** Claude var arī veidot un atjaunināt.
- **Full access.** Claude var arī dzēst.

Claude nekad nesaņem vairāk tiesību, nekā ir jūsu WINGMAN lietotājam. Ja šaubāties, sāciet ar Read only; vēlāk varat savienot vēlreiz ar plašāku līmeni.

{{< shot src="guides/connect-claude/5-consent.webp" w="844" h="1840" narrow="true" alt="Piekrišanas lapa, kurā izvēlas piekļuves līmeni un darba vidi, ar pogām Authorize un Cancel" >}}

## 6. Pārbaudiet, vai savienojums izveidots

Jūs nonākat atpakaļ Claude un redzat paziņojumu **Connected**. WINGMAN tagad ir sarakstā **Your plugins**. Sāciet jaunu sarunu un pamēģiniet: `Parādi mūsu atvērtos riskus Wingman`.

{{< shot src="guides/connect-claude/6-done.webp" w="1400" h="588" alt="Claude lapa Plugins, kur sadaļā Your plugins redzams pielāgotais savienotājs Wingman" >}}

## Ja kaut kas nav kārtībā

- **Pieslēgšanās termiņš beidzies (Sign-in expired).** Atveriet **Plugins** un pie WINGMAN noklikšķiniet uz **Reconnect**. Pieslēdzieties un apstipriniet vēlreiz.
- **Nepareiza darba vide vai piekļuves līmenis.** Pie WINGMAN noklikšķiniet uz **⋯**, izvēlieties **Disconnect**, tad savienojiet vēlreiz un 5. solī izvēlieties citādi.
- **Noņemt savienotāju.** Pie WINGMAN noklikšķiniet uz **⋯** un izvēlieties **Remove**.
- **Nav izvēles "Add custom connector".** Jūsu Claude darba vidē var būt ierobežots, kas drīkst pievienot savienotājus. Lūdziet savam Claude administratoram to pievienot ar augstāk norādīto adresi.

Ekrānuzņēmumi ir no claude.ai pārlūkprogrammā. Tajos redzamais savienotāja nosaukums, darba vide un konts ir piemēri. Ko asistents var darīt pēc savienošanas, aprakstīts lapā [Darbojas ar jūsu MI asistentu]({{< relref "ai-assistants" >}}), bet kā to lūgt, lapā [Darbs WINGMAN no Claude]({{< relref "work-with-claude" >}}).
