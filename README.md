# Séria – bezplatná aplikácia na iPhone

Toto je verzia ako webová aplikácia pre plochu iPhonu. Nepotrebuje App Store, Xcode ani Apple Developer Program. Po prvom otvorení sa jej súbory uložia do vyrovnávacej pamäte a tréning sa dá zapisovať aj bez internetu. Tréningové záznamy sa ukladajú v úložisku webovej aplikácie na iPhone; server dostáva iba požiadavky na samotné súbory aplikácie.

## Bezplatné zverejnenie

Aby Safari mohlo aplikáciu pridať na plochu a uložiť jej offline súbory, musí byť prvýkrát dostupná cez HTTPS. Jednoduchá bezplatná možnosť je GitHub Pages:

1. Vytvor na GitHube verejný repozitár, napríklad `seria-app`.
2. Nahraj obsah tohto priečinka priamo do koreňa repozitára: `index.html`, `app.js`, `styles.css`, `manifest.webmanifest`, `sw.js` a `icon.svg`.
3. V repozitári otvor **Settings → Pages** a nastav publikovanie z vetvy `main`, priečinka `/ (root)`.
4. Po zverejnení otvor adresu v Safari na iPhone. Bude mať tvar `https://TVOJE-MENO.github.io/seria-app/`.
5. V Safari ťukni na **Zdieľať → Pridať na plochu** a aplikáciu otvor novou ikonou **Séria**.
6. Nechaj ju raz načítať pri pripojení na internet; potom je možné ju používať offline.

GitHub Pages je dostupné bez poplatku vo verejných repozitároch s GitHub Free. To znamená, že zdrojový kód stránky bude verejný. Záloha tvojich tréningov nie je súčasťou repozitára a aplikácia ju naň nenahráva. GitHub uvádza, že pri návšteve Pages zaznamenáva IP adresu kvôli bezpečnosti. [GitHub Pages – dostupnosť](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [údaje o návštevách](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)

## Zálohovanie tréningov

V **Nastavenia** použi **Uložiť zálohu**. Na iPhone si v zdieľacom okne vyber **Uložiť do Súborov**. Ak v budúcnosti vymeníš iPhone alebo sa lokálne úložisko vymaže, cez **Obnoviť zálohu** načítaš JSON súbor späť.

Aplikácia zároveň požiada iOS o trvalý režim úložiska. WebKit uvádza, že môže dáta odstrániť pri nedostatku miesta alebo po dlhom nepoužívaní a že udelenie trvalého režimu závisí od jeho pravidiel. Preto si zálohu občas ulož do Súborov; je to bezplatné a dáta zostanú pod tvojou kontrolou. [WebKit: pravidlá úložiska](https://webkit.org/blog/14403/updates-to-storage-policy/)

## Obsah

- Dva upraviteľné full-body plány A/B pre dve návštevy fitka týždenne.
- Zoznam cvikov s alternatívami a možnosťou pridania či odstránenia cvikov.
- Záznam váhy a opakovaní pre každú sériu a checklist dokončenia.
- Návrh progresu pri splnení horného limitu opakovaní vo všetkých sériách.
- Graf váh a osobné rekordy.
- Voliteľný týždenný záznam telesnej hmotnosti.
- Záloha a obnova dát zo súboru.
