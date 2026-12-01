# Séria – bezplatná aplikácia na iPhone

Toto je verzia ako webová aplikácia pre plochu iPhonu. Nepotrebuje App Store, Xcode ani Apple Developer Program. Po prvom otvorení sa jej súbory uložia do vyrovnávacej pamäte a tréning sa dá zapisovať aj bez internetu. Tréningové záznamy sa ukladajú v úložisku webovej aplikácie na iPhone; server dostáva iba požiadavky na samotné súbory aplikácie.

## Používanie na iPhone

1. Otvor [Sériu v Safari na iPhone](https://miskorobo-lang.github.io/seria-app/).
2. Ťukni na **Zdieľať → Pridať na plochu** a pridaj ikonu **Séria**.
3. Otvor novú ikonu pri pripojení na internet, aby sa načítali offline súbory.
4. Potom aplikáciu môžeš spúšťať z plochy aj bez internetu.

Po zverejnení novej verzie zostáva ikona na ploche rovnaká. Pri ďalšom otvorení s internetom si aplikácia načíta aktualizované súbory; ak ešte vidíš starú verziu, úplne ju zavri a znovu otvor, keď si online. Znova ju pridávať na plochu netreba.

Aplikácia je zdarma hostovaná cez GitHub Pages. Repozitár a zdrojový kód sú verejné. Tréningové záznamy zostávajú v úložisku aplikácie na iPhone a stránka ich na server nenahráva. GitHub uvádza, že pri návšteve Pages zaznamenáva IP adresu kvôli bezpečnosti. [GitHub Pages – dostupnosť](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [údaje o návštevách](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)

## Zálohovanie tréningov

Dokončený tréning sa automaticky uloží v aplikácii na iPhone. Ďalší raz stačí otvoriť tréning a posledné série sa predvyplnia; **Uložiť zálohu** netreba stláčať po každom tréningu. V **Nastavenia** môžeš zálohu občas uložiť cez **Uložiť zálohu**. Na iPhone si v zdieľacom okne vyber **Uložiť do Súborov**. Ak v budúcnosti vymeníš iPhone alebo sa lokálne úložisko vymaže, cez **Obnoviť zálohu** načítaš JSON súbor späť.

Aplikácia zároveň požiada iOS o trvalý režim úložiska. WebKit uvádza, že môže dáta odstrániť pri nedostatku miesta alebo po dlhom nepoužívaní a že udelenie trvalého režimu závisí od jeho pravidiel. Preto si zálohu občas ulož do Súborov; je to bezplatné a dáta zostanú pod tvojou kontrolou. [WebKit: pravidlá úložiska](https://webkit.org/blog/14403/updates-to-storage-policy/)

## Obsah

- Upraviteľné a pomenovateľné tréningy; môžeš vytvoriť nové plány aj pomenovať cviky podľa seba.
- Katalóg cvikov s alternatívami a možnosťou pridania vlastných cvikov.
- Záznam váhy a opakovaní pre každú sériu, pridanie alebo odobratie série a označenie rozcvičovacích sérií.
- Časovač 90-sekundovej prestávky počas tréningu a potvrdenie pred zahodením rozpracovaných sérií.
- Pri otvorení tréningu sa predvyplnia posledné váhy a počet sérií daného cviku.
- Ukážkové dvojice záberov pohybu v realistickom anatomickom štýle s červeným zvýraznením zapájaných svalov pri vybraných cvikoch; pri ostatných cvikoch je dostupný textový návod.
- Vytvorenie vlastného tréningu priamo z domovskej obrazovky, odstránenie plánov a návrh tréningu pre celé telo, hornú/spodnú časť, tlakové alebo ťahové cviky a stred tela.
- História tréningov s mesačným kalendárom a detailom váh a opakovaní; jednotlivý chybný záznam možno po potvrdení odstrániť.
- Návrh progresu pri splnení horného limitu opakovaní vo všetkých sériách.
- Graf váh a osobné rekordy.
- Voliteľný týždenný záznam telesnej hmotnosti.
- Záloha a obnova dát zo súboru.
- Obnova zálohy najprv ukáže, koľko plánov a tréningov nahradí; skúšobné údaje sú oddelené a po ukončení skúšky sa odstránia.
- V nastaveniach možno po potvrdení vymazať miestne údaje a vrátiť sa k dvom prednastaveným tréningom.
- Oddelený skúšobný režim v Nastaveniach na overenie uloženia záznamov medzi týždňami; nemení skutočné tréningy.
