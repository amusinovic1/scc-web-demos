'use strict';

// Each item is [name, price in KM, key ingredients, optional matching photo].
const MENU = [
  ['burgeri', 'Burgeri', [
    ['Tri ubrusa burger Special s pomfritom', 16, '170 g junetine, jaje, dva sira, suho meso, BBQ i ranch, pomfrit', 'tri'],
    ['Mama burger Special s pomfritom', 15, '170 g junetine, gljive, švicarski sir, rukola, ulje tartufa, pomfrit', 'mama'],
    ['Ultimate burger Special s pomfritom', 15, '170 g junetine, jaje, suho meso, Carolina senf i ranch, pomfrit'],
    ['Italiano burger', 14, '170 g junetine, parmezan, rukola, paradajz, bosiljak'],
    ['Cheeseburger +', 14, '170 g junetine, dva sira, rukola, kiseli krastavci, Carolina senf'],
    ['Daddy burger', 14, '170 g junetine u jajetu, sir, BBQ, Carolina senf, salata'],
    ['Blue Cheeseburger', 13, '170 g junetine, plavi sir, karamelizirani luk, salata'],
    ['Cheeseburger', 13, '170 g junetine, sir, paradajz, kiseli krastavci, ranch'],
    ['Spicy burger', 12.5, '170 g junetine, chili, ljuta salsa, BBQ, karamelizirani luk'],
    ['Classic burger', 12.5, '170 g junetine, salata, kiseli krastavci, senf, ketchup i mayo'],
    ['BBQ fit burger', 12, '170 g junetine, BBQ, tikvica, patlidžan i salata'],
    ['Veggie burger', 12, '150 g veggie pljeskavice, sir, salata, Carolina senf i ranch'],
    ['Chicken burger', 11.5, '170 g pohovane piletine, sir, paradajz, Carolina senf i ranch', 'chicken'],
    ['Solo burger', 8.5, '170 g junetine i sos po izboru, bez salate'],
  ]],
  ['kombinacije', 'Meni kombinacije', [
    ['Meni 1', 7, 'Pomfrit, sok i sos uz izbor burgera'],
    ['Meni 2', 8, 'Country krompir, sok i sos uz izbor burgera'],
    ['Meni 3', 6.5, 'Sezonska salata i sok uz izbor burgera'],
    ['Meni XL', 10, 'Country krompir, pohovani luk, sok i sos'],
  ]],
  ['dorucak', 'Doručak', [
    ['Doručak šampiona', 12, 'Tri jaja, kobasice, povrće, salata i pecivo'],
    ['Omlet sa suhim mesom', 10, 'Tri jaja, suho meso, salata i pecivo'],
    ['Omlet sa sirom', 9, 'Tri jaja, sir, salata i pecivo'],
    ['Omlet s povrćem', 9, 'Tri jaja, povrće, salata i pecivo'],
  ]],
  ['piletina', 'Pileći zalogaji', [
    ['Chicken nuggets', 13, '480 g · pohovana piletina, pomfrit i sos po izboru'],
  ]],
  ['salate', 'Salate', [
    ['Tuna salata', 15, '400 g · tuna, grah, kukuruz, jaje, povrće i pecivo'],
    ['Burger salata', 15, '435 g · burger, sir, grah, povrće i preliv od plavog sira'],
    ['Pohovana pileća salata', 15, '430 g · pohovana piletina, masline, kukuruz, sir i ranch'],
    ['Pileća salata', 14, '450 g · marinirani pileći file, sir, kukuruz, povrće i ranch'],
    ['Veggie salata', 13, '330 g · bijeli sir, tikvica, patlidžan, grah, masline i ranch'],
  ]],
  ['prilozi', 'Prilozi', [
    ['Pohovani luk', 5.5, '150 g'], ['Dodatno meso', 5.5, '1 komad'],
    ['Crispers krompirići sa sosom', 5.5], ['Crispers krompirići', 5, '170 g'],
    ['Country krompir', 4.5, '170 g'], ['Pomfrit', 4, '170 g'],
    ['Sezonska salata', 4, '150 g'], ['Jaje', 1.5], ['Dodatni sir', 1.5],
  ]],
  ['sosevi', 'Sosevi', [
    ['Ranch sos', 2, '50 ml'], ['Ljuta salsa', 2, '50 ml'], ['Mayo', 2, '50 ml'],
    ['BBQ sos chili', 2, '50 ml'], ['BBQ sos', 2, '50 ml'], ['Blue cheese sos', 2, '50 ml'],
    ['Carolina senf', 2, '50 ml'], ['Ketchup', 1.5, '50 ml'],
  ]],
  ['pice', 'Piće', [
    ['Coca-Cola', 3, '250 ml'], ['Coca-Cola No Sugar', 3, '250 ml'],
    ['Ledeni čaj breskva', 3, '250 ml'], ['Cappy breskva', 3, '200 ml'],
    ['Ledeni čaj brusnica', 3, '250 ml'], ['Cappy jabuka', 3, '200 ml'],
    ['Cappy jagoda', 3, '200 ml'], ['Olimpija gazirana', 2, '330 ml'],
    ['Olimpija negazirana', 1.5, '330 ml'],
  ]],
];
