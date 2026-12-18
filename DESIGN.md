# Vinkällaren: designprinciper

Sidan ska kännas som ett genomarbetat verk, men varje element ska bete sig likadant var det än står. Samma typ av sak ser alltid ut och reagerar på samma sätt.

## Grund

| | |
|---|---|
| Färger | `#0E0B09` bakgrund · `#C9A45C` guld (rubriker, linjer, knappar) · `#EDE6DA` brödtext · `#541D26` vinrött (accentytor) |
| Typsnitt | Instrument Serif för rubriker · Jost för brödtext · Rouge Script **bara** för korta känslorader, aldrig för information |
| Rubrikmönster | Liten guldrubrik i versaler → stor serifrubrik där ett ord står i kursiv guld |
| Rörelse | `--dur` 0.6 s för all hover och alla val · `--dur-reveal` 1.2 s när innehåll tonar in · alltid samma kurva |
| Riktning | Allt som ritas eller fylls rör sig **från vänster till höger** |

## Hover: en regel per typ av element

1. **Textlänkar** (meny, topprad, sidfot, menyns sidomeny, textlänk med pil, klickbara rader): texten blir guld och en guldlinje ritas från vänster. Finns en pil växer den.
2. **Knappar:** över guldknappen sveper en ljusglans, kantknappen fylls med guld.
3. **Valbara kontroller** (datum, tider, tillfällen, +/−): hover ger guldkant, och det som är valt får guldfyllning med mörk text.
4. **Det som inte går att klicka på** (bilder, rätter, siffror, citat) har **ingen** hover. Hover betyder att något är klickbart.

Aktiv sida eller sektion: linjen syns hela tiden och texten är ljus. Kantknappen *Boka bord* fylls i guld när man är på bokningssidan.

## Knapphierarki

| Nivå | Utseende | Används till |
|---|---|---|
| Primär | Guldknapp, utan pil | Bara bokning: *Boka bord*, *Boka provningsmenyn*, *Bekräfta bokning* |
| Sekundär | Kantknapp, med pil | Navigering till en annan sida, t.ex. *Hela menyn* |
| Tertiär | Kursiv textlänk med pil | Lågmälda vägar vidare, t.ex. *Se menyn*, *Vår historia* |

Undantag: *Boka bord* i sidhuvudet är en kantknapp, så att den inte konkurrerar med sidans egen guldknapp.

## Bilder: två typer

- **I innehållet:** komponenten `Figure`, med en tunn guldram förskjuten bakom bilden. Rätter, glas och rum beskärs tätt.
- **Bakom text:** fotot fyller hela bredden och tonas mot `#0E0B09` på den sida där texten står (hero, sidhero, *Boka din kväll*, bokningspanelen).

Alla foton har samma ljus: levande ljus, stenvalv, mörk ek, inga ansikten. Ingen bild används två gånger.

## Uppgifter

Adress, telefon och öppettider finns bara i `src/data.js`.
