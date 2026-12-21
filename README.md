# SCC web demonstracije

Demo stranice za poslovnice u Sarajevo City Centru. Zajednički katalog je u korijenu, a svaka stranica ima vlastiti javni link i QR kod.

- [Kimono Sushi Bar](https://amusinovic1.github.io/scc-web-demos/kimono/) · treći sprat
- [Stretto Caffe & Restaurant](https://amusinovic1.github.io/scc-web-demos/stretto/) · prizemlje
- [Mama Burgers](https://amusinovic1.github.io/scc-web-demos/mama-burgers/) · treći sprat
- [Cheese Wheel Pasta](https://amusinovic1.github.io/scc-web-demos/cheese-wheel-pasta/) · treći sprat
- [PlayLand](https://amusinovic1.github.io/scc-web-demos/playland/) · četvrti sprat
- [En Studio](https://amusinovic1.github.io/scc-web-demos/en-studio/) · treći sprat
- [Family S](https://amusinovic1.github.io/scc-web-demos/family-s/) · etaža −1
- [Food Gallery](https://amusinovic1.github.io/scc-web-demos/food-gallery/) · treći sprat
- [Madam’Choco](https://amusinovic1.github.io/scc-web-demos/madam-choco/) · treći sprat
- [Kiss Kiss Coffee & Tea Bar](https://amusinovic1.github.io/scc-web-demos/kiss-kiss/) · drugi sprat
- [Tea and Coffee Corner](https://amusinovic1.github.io/scc-web-demos/tea-coffee-corner/) · prizemlje
- [Neki Nakit](https://amusinovic1.github.io/scc-web-demos/neki-nakit/) · prvi sprat
- [Behar Silver Shop](https://amusinovic1.github.io/scc-web-demos/behar-silver/) · prvi sprat
- [OKO Loccole](https://amusinovic1.github.io/scc-web-demos/oko-loccole/) · prvi sprat
- [Pashalook](https://amusinovic1.github.io/scc-web-demos/pashalook/) · drugi sprat
- [Butik Viva](https://amusinovic1.github.io/scc-web-demos/butik-viva/) · etaža −1
- [Mobitel Studio Group](https://amusinovic1.github.io/scc-web-demos/mobitel-studio/) · etaža −1
- [GameShop Creed](https://amusinovic1.github.io/scc-web-demos/gameshop-creed/) · etaža −1
- [Hemijska čistiona Boos](https://amusinovic1.github.io/scc-web-demos/cistiona-boos/) · etaža −1
- [Express Change](https://amusinovic1.github.io/scc-web-demos/express-change/) · prizemlje
- [Nargila Shop Coco](https://amusinovic1.github.io/scc-web-demos/nargila-shop-coco/) · etaža −1
- [Quraishi](https://amusinovic1.github.io/scc-web-demos/quraishi/) · drugi sprat
- [Star Time](https://amusinovic1.github.io/scc-web-demos/star-time/) · prizemlje i prvi sprat
- [CityIce SCC](https://amusinovic1.github.io/scc-web-demos/cityice-scc/) · treći sprat

GitHub Pages poslužuje statične datoteke iz grane `main`. Za lokalni pregled pokreni `python -m http.server 8000` iz korijena repozitorija.

Kimono, Mama Burgers i Cheese Wheel Pasta koriste javne ponude za dostavu. Meniji i cijene se uređuju u datotekama `menu-data.js` unutar direktorija svake stranice. Stretto koristi javno dostupne fotografije štampanog menija i pojedinačne objave o ponudi. PlayLand koristi SCC objavu o preseljenju i kontakt iz adresara. Upit se priprema lokalno u pregledniku i može se kopirati u poruku. Izvori su povezani na stranicama. Poslovnica prije preuzimanja demoa potvrđuje informacije i prava na fotografije.

En Studio preuzima telefon, sprat i broj lokala iz SCC adresara. Cjenovnik je u `en-studio/index.html` i odgovara javnom profilu na SrediMe, gdje je salon prikazan kao JL Studio. Rezervacije se završavaju na SrediMe. Fotografije dolaze sa SCC profila i SrediMe profila salona.

Family S koristi telefon, lokaciju i logo iz SCC adresara. Slike cvjetnih aranžmana su generisane ilustracije. Obrazac priprema detalje za telefonski poziv i radi lokalno u pregledniku.

Food Gallery koristi telefon, lokaciju i galeriju sa SCC profila. Naslovna fotografija je ilustracija. Urednik `food-gallery/urednik.html` čuva skicu u pregledniku i izvozi `dnevni-meni.json`. Za objavu se preuzetom datotekom zamijeni `food-gallery/dnevni-meni.json`. Javni meni prikazuje ponudu samo kad datum odgovara današnjem datumu u Sarajevu. Za ostale datume stranica prikazuje telefonski kontakt.
