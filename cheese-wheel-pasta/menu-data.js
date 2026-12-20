'use strict';

// Regular prices shown in the public SCC delivery listing, in KM.
// Each item is [name, price, selected ingredients]. Temporary promotions are omitted.
const MENU = [
  {
    "id": "baze",
    "title": "Baze za pastu",
    "filter": "pasta",
    "items": [
      [
        "Penne baza",
        10,
        ""
      ],
      [
        "Spaghetti baza",
        10,
        ""
      ],
      [
        "Gluten Free Penne baza",
        13,
        ""
      ]
    ]
  },
  {
    "id": "paste",
    "title": "Paste iz kuće",
    "filter": "pasta",
    "items": [
      [
        "Rome",
        13,
        "Penne · Alfredo · piletina"
      ],
      [
        "Milan",
        16.5,
        "Penne · Alfredo · piletina · gljive"
      ],
      [
        "Alba",
        19.5,
        "Spaghetti · tartuf · tikvice · cherry paradajz"
      ],
      [
        "Venice",
        15.5,
        "Spaghetti · Alfredo · piletina · brokula"
      ],
      [
        "Verona",
        13,
        "Spaghetti Paradajz · Piletina"
      ],
      [
        "Sicily",
        19,
        "Penne Alfredo · Kozice"
      ],
      [
        "Florence",
        19.5,
        "Penne Alfredo · Brokule · Tikvice · Paprika"
      ],
      [
        "Naples",
        12.5,
        "Penne · paradajz sos · gljive"
      ],
      [
        "Amalfi",
        19,
        "Spaghetti · tartuf · gljive · tikvice"
      ],
      [
        "Špinat pasta",
        12,
        ""
      ],
      [
        "Pink pasta",
        12,
        "Penne · pink sos · Grana Padano"
      ],
      [
        "Veggie spaghetti",
        14.5,
        "Spaghetti · tikvice · cherry paradajz · Alfredo"
      ],
      [
        "Arrabbiata",
        13,
        "Penne · tomato sauce · cherry · hot sauce"
      ],
      [
        "Chicken brokuli",
        15.5,
        "Penne · Alfredo · piletina · brokula"
      ],
      [
        "Fungi",
        12.5,
        "Penne Alfredo s gljivama i Grana Padanom"
      ],
      [
        "Tomato spaghetti",
        10,
        "Spaghetti · sos od paradajza"
      ],
      [
        "Shrimp pasta",
        19,
        "Spaghetti · Alfredo · kozice · Grana Padano"
      ]
    ]
  },
  {
    "id": "tortilje",
    "title": "Tortilje",
    "filter": "tortilje",
    "items": [
      [
        "Bankok tortilja",
        11,
        "120 g pohovana piletina · sir Cheddar · zelena salata · paradajz"
      ],
      [
        "Chicken classic tortilja",
        11,
        "120 g piletina · zelena salata · paradajz · kukuruz"
      ],
      [
        "Mexican tortilja",
        11,
        "120 g piletina · sir Cheddar · zelena salata · paradajz"
      ],
      [
        "Popsy tortilja",
        11,
        "120 g pohovana piletina · sir Cheddar · feta sir · paradajz"
      ],
      [
        "Qurrito tortilja",
        11,
        "120 g pohovana piletina · sir Cheddar · BBQ sos"
      ],
      [
        "Tex Mex tortilja",
        11,
        "120 g pohovana piletina · sir Cheddar · zelena salata · paradajz"
      ],
      [
        "Smash Tex Mex tortilja",
        14.9,
        "Tortilja · 200 g junećeg mesa · Tex Mex sos · edamer sir"
      ],
      [
        "Tortilja Chicken Crispy",
        11,
        ""
      ]
    ]
  },
  {
    "id": "tortilje-combo",
    "title": "Meni s tortiljama",
    "filter": "tortilje",
    "items": [
      [
        "Bankok tortilja COMBO",
        15.4,
        "Tortilja Bankok · pomfrit 160 g · piće po izboru"
      ],
      [
        "Chicken classic tortilja COMBO",
        15.4,
        "Chicken classic tortilja · pomfrit 160 g · piće po izboru"
      ],
      [
        "Mexican tortilja COMBO",
        15.4,
        "Tortilja Mexican · pomfrit 160 g · piće po izboru"
      ],
      [
        "Qurrito tortilja COMBO",
        15.4,
        "Tortilja Quritto · pomfrit 160 g · piće po izboru"
      ],
      [
        "Tex Mex tortilja COMBO",
        15.4,
        "Tortilja Tex Mex · pomfrit 160 g · piće po izboru"
      ],
      [
        "Tortilja Popsy COMBO",
        15.4,
        "Tortilja Pops · pomfrit 160 g · piće po izboru"
      ],
      [
        "Smash Tex Mex tortilja COMBO",
        18.3,
        "Tortilja · 200 g junećeg mesa · piće po izboruTex Mex sos · edamer sir"
      ],
      [
        "Tortilja Chicken Crispy MENI",
        15.4,
        ""
      ]
    ]
  },
  {
    "id": "burgeri",
    "title": "Burgeri",
    "filter": "burgeri",
    "items": [
      [
        "Single Smash Burger",
        11.9,
        "100 g junećeg mesa · cheddar sir · zelena salata · kečap"
      ],
      [
        "Double Smash",
        15.9,
        "200 g junećeg mesa (2 × 100 g) · dupli cheddar sir · zelena salata · Tex Mex sos i brioche pecivo."
      ],
      [
        "The Big Wheel",
        20.9,
        "300 g junećeg mesa (3 × 100 g) · tri kriške cheddar sira · zelena salata · Tex Mex sos i brioche pecivo."
      ]
    ]
  },
  {
    "id": "burgeri-combo",
    "title": "Burger meniji",
    "filter": "burgeri",
    "items": [
      [
        "Single Smash Burger COMBO",
        15.9,
        "100 g junećeg mesa · cheddar sir · zelena salata · kečap"
      ],
      [
        "Double Smash COMBO",
        19.9,
        "200 g junećeg mesa (2 × 100 g) · dupli cheddar sir · zelena salata · Tex Mex sos i brioche pecivo"
      ],
      [
        "The Big Wheel COMBO",
        24.9,
        "300 g junećeg mesa (3 × 100 g) · tri kriške cheddar sira · zelena salata · Tex Mex sos i brioche pecivo"
      ]
    ]
  },
  {
    "id": "salate",
    "title": "Salate",
    "filter": "ostalo",
    "items": [
      [
        "Bangkok salata",
        12,
        "120 g pohovana piletina · zelena salata · paradajz · krastavci"
      ],
      [
        "Burger salata",
        11,
        "100 g burger · zelena salata · paradajz · krastavci"
      ],
      [
        "Chicken classic salata",
        11,
        "120 g piletina · zelena salata · krastavac · kukuruz"
      ],
      [
        "Tex Mex salata",
        11,
        "120 g pohovana piletina · zelena salata · paradajz · krastavci"
      ]
    ]
  },
  {
    "id": "djeca",
    "title": "Dječiji meniji",
    "filter": "ostalo",
    "items": [
      [
        "Nuggets Kid's Meal",
        13.9,
        "Nuggetsi 4kom · pomfrit junior 100 g · Cappy Junior i igračka"
      ],
      [
        "Burger Kid's Meal",
        13.9,
        "Burger 60 g · pomfrit junior 100 g · Cappy Junior i igračka"
      ],
      [
        "Chickenburger Kid's Meal",
        13.9,
        ""
      ]
    ]
  },
  {
    "id": "deserti",
    "title": "Deserti kuće",
    "filter": "slatko",
    "items": [
      [
        "Palačinak Nutella banana",
        11,
        ""
      ],
      [
        "Palačinak Bueno",
        11,
        ""
      ],
      [
        "Palačinak Kinder",
        11,
        ""
      ],
      [
        "Palačinak Maxi King",
        11,
        ""
      ],
      [
        "Palačinak Raffaello",
        11,
        ""
      ],
      [
        "Palačinak Šumsko voće",
        11,
        ""
      ],
      [
        "Palačinak 1 m čoko",
        40,
        "Kombinacija čokoladnih i kokosovih namaza i posipa"
      ],
      [
        "Waffle Dubai",
        15.5,
        ""
      ],
      [
        "Dubai palačinak",
        15.5,
        ""
      ],
      [
        "Palačinak pistacija",
        12,
        ""
      ],
      [
        "Waffle Pistacija",
        13,
        ""
      ]
    ]
  },
  {
    "id": "palacinke",
    "title": "Palačinke",
    "filter": "slatko",
    "items": [
      [
        "Palačinak Banana white",
        11,
        "Namaz crounch · banana · preljev bijela čokolada · dekoracija crne mrvice"
      ],
      [
        "Palačinka Bounty",
        11,
        "Namaz Linolada kokos · preljev Nutella · dekoracija kokos"
      ],
      [
        "Palačinak Bueno black",
        11,
        "Namaz Bueno · preljev Nutella · dekoracija crne mrvice"
      ],
      [
        "Palačinak Bueno white",
        11,
        "Namaz Bueno · preljev bijela čokolada · dekoracija crne mrvice"
      ],
      [
        "Palačinak Ferrero",
        11,
        "Namaz Linolada gold · preljev Nutella · lješnjak · dekoracija crne mrvice"
      ],
      [
        "Palačinak Lino bijeli",
        11,
        ""
      ],
      [
        "Palačinak Lino black",
        11,
        ""
      ],
      [
        "Palačinak Lino kokos",
        11,
        ""
      ],
      [
        "Palačinak Nutella",
        11,
        "Namaz Nutella · preljev Nutella · dekoracija plazma"
      ],
      [
        "Palačinak Schwarzwald",
        11,
        "Namaz Nutella · krema · višnje · preljev Nutella"
      ],
      [
        "Palačinak Snickers",
        11,
        "Namaz Linolada gold · karamel · kikiriki · preljev Linolada black"
      ],
      [
        "Palačinak Twix White",
        11,
        "Namaz linolada white · karamel · preljev karamel i linolada white · plazma"
      ],
      [
        "Palačinak Twix",
        11,
        "Namaz Linolada black · karamel · preljev karamel i Linolada black · dekoracija plazma"
      ],
      [
        "Palačinak Višnja",
        11,
        "Namaz jagoda · preljev bijela čokolada · dekoracija crne mrvice"
      ]
    ]
  },
  {
    "id": "americke",
    "title": "Američke palačinke",
    "filter": "slatko",
    "items": [
      [
        "Američki palačinak Bueno",
        12,
        "Bueno American palačinka"
      ],
      [
        "Američki palačinak Cherry",
        12,
        "Namaz jagoda · preljev bijela čokolada"
      ],
      [
        "Američki palačinak Ferrero",
        12,
        "Namaz Linolada gold · preljev Nutella i lješnjak"
      ],
      [
        "Američki palačinak Maxi King",
        12,
        "Namaz Linolada gold · krema · karamel · lješnjak"
      ],
      [
        "Američki palačinak Nutella banana",
        12,
        "Namaz Nutella · banana · preljev Nutella"
      ],
      [
        "Američki palačinak Nutella",
        12,
        "Namaz nutella · preljev Nutella"
      ],
      [
        "Američki palačinak Snickers",
        12,
        "Namaz linolada gold · karamel · preljev linolada black"
      ],
      [
        "Američki palačinak Raffaello",
        12,
        "Namaz Linolada kokos · preljev bijela čokolada · kokos"
      ]
    ]
  },
  {
    "id": "sushi",
    "title": "Sushi palačinke",
    "filter": "slatko",
    "items": [
      [
        "Sushi Bueno",
        12,
        ""
      ],
      [
        "Sushi cherry",
        12,
        "Namaz višnja · preljev bijela čokolada · višnje"
      ],
      [
        "Sushi Ferrero Rocher",
        12,
        "Namaz Linolada gold · preljev nutella · lješnjak"
      ],
      [
        "Sushi Maxi King",
        12,
        "Namaz linolada gold · krema · lješnjak · karamel"
      ],
      [
        "Sushi Nutella banana",
        12,
        "Namaz Nutella · banana · preljev nutella"
      ],
      [
        "Sushi Schwarzwald",
        12,
        "Namaz nutella · krema · višnje · preljev nutella"
      ]
    ]
  },
  {
    "id": "prilozi",
    "title": "Prilozi",
    "filter": "ostalo",
    "items": [
      [
        "Pomfrit",
        3.5,
        ""
      ],
      [
        "Nuggets",
        4,
        ""
      ]
    ]
  },
  {
    "id": "pica",
    "title": "Pića",
    "filter": "pica",
    "items": [
      [
        "Negazirana voda",
        2.5,
        ""
      ],
      [
        "Gazirana voda",
        3,
        ""
      ],
      [
        "Coca-Cola Regular 250ml",
        3.5,
        ""
      ],
      [
        "Coca-Cola No Sugar 250ml",
        3.5,
        ""
      ],
      [
        "Fanta Orange 250ml",
        3.5,
        ""
      ],
      [
        "Schweppes Tonic",
        3.5,
        ""
      ],
      [
        "Schweppes Bitter Lemon",
        3.5,
        ""
      ],
      [
        "Schweppes Tangarine",
        3.5,
        ""
      ]
    ]
  }
];
