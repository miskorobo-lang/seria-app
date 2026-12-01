# Séria – bezplatná aplikácia na iPhone

Toto je verzia ako webová aplikácia pre plochu iPhonu. Nepotrebuje App Store, Xcode ani Apple Developer Program. Po prvom otvorení sa jej súbory uložia do vyrovnávacej pamäte a tréning sa dá zapisovať aj bez internetu. Tréningové záznamy sa ukladajú v úložisku webovej aplikácie na iPhone; server dostáva iba požiadavky na samotné súbory aplikácie.

## Používanie na iPhone

1. Otvor [Sériu v Safari na iPhone](https://miskorobo-lang.github.io/seria-app/).
2. Ťukni na **Zdieľať → Pridať na plochu** a pridaj ikonu **Séria**.
3. Otvor novú ikonu pri pripojení na internet, aby sa načítali offline súbory.
4. Potom aplikáciu môžeš spúšťať z plochy aj bez internetu.

Aplikácia je zdarma hostovaná cez GitHub Pages. Repozitár a zdrojový kód sú verejné. Tréningové záznamy zostávajú v úložisku aplikácie na iPhone a stránka ich na server nenahráva. GitHub uvádza, že pri návšteve Pages zaznamenáva IP adresu kvôli bezpečnosti. [GitHub Pages – dostupnosť](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [údaje o návštevách](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)

## Zálohovanie tréningov

V **Nastavenia** použi **Uložiť zálohu**. Na iPhone si v zdieľacom okne vyber **Uložiť do Súborov**. Ak v budúcnosti vymeníš iPhone alebo sa lokálne úložisko vymaže, cez **Obnoviť zálohu** načítaš JSON súbor späť.

Aplikácia zároveň požiada iOS o trvalý režim úložiska. WebKit uvádza, že môže dáta odstrániť pri nedostatku miesta alebo po dlhom nepoužívaní a že udelenie trvalého režimu závisí od jeho pravidiel. Preto si zálohu občas ulož do Súborov; je to bezplatné a dáta zostanú pod tvojou kontrolou. [WebKit: pravidlá úložiska](https://webkit.org/blog/14403/updates-to-storage-policy/)

## Obsah

- Dva upraviteľné full-body plány A/B pre dve návštevy fitka týždenne.
- Zoznam cvikov s alternatívami a možnosťou pridania či odstránenia cvikov.
- Záznam váhy a opakovaní pre každú sériu, pridanie alebo odobratie série a označenie rozcvičovacích sérií.
- Pri otvorení tréningu sa predvyplnia posledné váhy a počet sérií daného cviku.
- Vysvetlenie polohy, pohybu a technických tipov pri cvikoch priamo v aplikácii.
- Návrh progresu pri splnení horného limitu opakovaní vo všetkých sériách.
- Graf váh a osobné rekordy.
- Voliteľný týždenný záznam telesnej hmotnosti.
- Záloha a obnova dát zo súboru.
- Oddelený skúšobný režim v Nastaveniach na overenie uloženia záznamov medzi týždňami; nemení skutočné tréningy.
