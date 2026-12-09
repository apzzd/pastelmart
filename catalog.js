window.PastelCatalog = (() => {
  'use strict';

  const PACKS = [
    {
      id: 'bakery',
      name: 'Bakery Basics',
      unlockCost: 0,
      color: '#D8B47C',
      bg: '#F7EFE1',
      desc: 'Oven-fresh comforts and golden bakes for early risers.',
      items: [
        {
          code: 101, id: 'bread', name: 'Hearth & Crumb (Country Loaf)', icon: '🍞', cost: 2.2, price: 5.5,
          color: '#E3C18D', accent: '#FFF6E5', shape: 'loaf', shelfType: 'rack',
          origin: 'Stone-ground wheat and artisan sourdough starter',
          flavor: 'Slow-fermented country loaf with a crisp honey-golden crust and a soft, pillowy center.'
        },
        {
          code: 102, id: 'croissant', name: 'Maison Lune (Butter Croissant)', icon: '🥐', cost: 1.8, price: 4.5,
          color: '#E8C384', accent: '#F7DFB2', shape: 'croissant', shelfType: 'rack',
          origin: '27-layer cultured butter pastry',
          flavor: 'Delicate crescent pastry rolled with cultured butter into twenty-seven tender, flaky layers.'
        },
        {
          code: 103, id: 'baguette', name: 'Petit Matin (French Baguette)', icon: '🥖', cost: 1.6, price: 4.0,
          color: '#DFB77B', accent: '#FAF0DC', shape: 'baguette', shelfType: 'rack',
          origin: 'Heritage white and whole grain wheat',
          flavor: 'Slender golden baguette with a crackly crust and airy crumb, wrapped in parchment.'
        },
        {
          code: 104, id: 'bagel', name: 'Sunday Morning (Sesame Bagel)', icon: '🥯', cost: 1.2, price: 3.0,
          color: '#E4C794', accent: '#FFF8EB', shape: 'donut', shelfType: 'rack',
          origin: 'Boiled and baked chewy rye dough',
          flavor: 'Chewy, kettle-boiled golden ring generously coated in toasted white and black sesame seeds.'
        },
        {
          code: 105, id: 'pretzel', name: 'Bavaria Bakehouse (Salted Pretzel)', icon: '🥨', cost: 1.5, price: 3.8,
          color: '#CFA16E', accent: '#F5E7D3', shape: 'pretzel', shelfType: 'rack',
          origin: 'Lye-treated dough',
          flavor: 'Hand-twisted soft pretzel baked to a glossy mahogany hue and sprinkled with flaky salt.'
        },
        {
          code: 106, id: 'pancakes', name: 'Maple Hollow (Pancake Stack)', icon: '🥞', cost: 2.4, price: 6.0,
          color: '#E8C58E', accent: '#D89B56', shape: 'pancakes', shelfType: 'rack',
          origin: 'Whipped sweet cream & wildflower honey',
          flavor: 'Three plush, golden buttermilk pancakes topped with a melting pat of sweet honey butter.'
        },
        {
          code: 107, id: 'waffle', name: 'Gaufre Co. (Honey Waffle)', icon: '🧇', cost: 2.0, price: 5.0,
          color: '#DFB678', accent: '#F4DCA8', shape: 'waffle', shelfType: 'rack',
          origin: 'Cast-iron grilled batter with honey and vanilla',
          flavor: 'Crisp, deep-pocketed waffle lightly caramelized with wildflower honey and fragrant vanilla bean.'
        },
        {
          code: 108, id: 'flatbread', name: 'Olive Branch (Herb Flatbread)', icon: '🫓', cost: 2.0, price: 5.0,
          color: '#DEC498', accent: '#9AB38E', shape: 'flatbread', shelfType: 'rack',
          origin: 'Rosemary & flaky salt',
          flavor: 'Soft, blistered hearth flatbread brushed with golden olive oil and fresh garden rosemary.'
        },
        {
          code: 109, id: 'pie', name: 'Orchard Crust (Apple Tart)', icon: '🥧', cost: 2.8, price: 7.0,
          color: '#D6A876', accent: '#E5A68E', shape: 'pie', shelfType: 'rack',
          origin: 'Open-faced spiced apple',
          flavor: 'Crispy, buttery pastry crust filled with tender cinnamon-spiced orchard apples and warm brown sugar.'
        },
        {
          code: 110, id: 'cinnamon_roll', name: 'Sugar Swirl (Cinnamon Bun)', icon: '🍥', cost: 2.0, price: 5.0,
          color: '#E6C6A1', accent: '#FFFDF9', shape: 'roll', shelfType: 'rack',
          origin: 'Cinnamon pastry & cream glaze',
          flavor: 'Pillowy spiral bun ribboned with sweet cinnamon sugar and drizzled in creamy vanilla icing.'
        }
      ]
    },
    {
      id: 'produce',
      name: 'Fresh Produce',
      unlockCost: 100,
      color: '#7B9470',
      bg: '#DCE5D7',
      desc: 'Sun-dappled picks straight from the orchard and garden patch.',
      items: [
        {
          code: 201, id: 'apple', name: 'Pippin Orchard (Honeycrisp Apples)', icon: '🍎', cost: 2.0, price: 5.0,
          color: '#E49890', accent: '#9AB38E', shape: 'apple', shelfType: 'produce',
          origin: 'Hand-harvested from the orchard',
          flavor: 'Blushing coral-red apples with a crisp, juicy crunch and bright honeyed sweetness.'
        },
        {
          code: 202, id: 'avocado', name: 'Sunridge Grove (Hass Avocados)', icon: '🥑', cost: 2.2, price: 5.5,
          color: '#96B287', accent: '#D8C39E', shape: 'avocado', shelfType: 'produce',
          origin: 'Freshly imported from coastal groves',
          flavor: 'Creamy, buttery green fruit ripened slowly under warm coastal sunshine.'
        },
        {
          code: 203, id: 'peach', name: 'Sweetbriar Farms (Sunburst Peaches)', icon: '🍑', cost: 2.0, price: 5.0,
          color: '#EBB098', accent: '#F7D3BE', shape: 'peach', shelfType: 'produce',
          origin: 'Sun-ripened and quickly imported',
          flavor: 'Soft, fuzzy blush-toned peaches brimming with fragrant, sun-warmed summer nectar.'
        },
        {
          code: 204, id: 'strawberry', name: 'Berry Patch Co. (Garden Berries)', icon: '🍓', cost: 2.4, price: 6.0,
          color: '#E6969F', accent: '#9AB38E', shape: 'strawberry', shelfType: 'produce',
          origin: 'Locally-grown and ripened to perfection',
          flavor: 'Plump, heart-shaped ruby berries topped with fresh leafy green caps and jammy sweetness.'
        },
        {
          code: 205, id: 'lemon', name: 'Amalfi Sun (Meyer Lemons)', icon: '🍋', cost: 1.8, price: 4.5,
          color: '#EAD485', accent: '#A3B899', shape: 'lemon', shelfType: 'produce',
          origin: 'Imported from sunny orchards',
          flavor: 'Thin-skinned light yellow lemons with a sweet, floral citrus aroma and bright juice.'
        },
        {
          code: 206, id: 'carrot', name: 'Cottontail Acres (Heirloom Carrots)', icon: '🥕', cost: 1.6, price: 4.0,
          color: '#E6A67E', accent: '#8FB085', shape: 'carrot', shelfType: 'produce',
          origin: 'Locally-grown and pre-washed',
          flavor: 'Slender garden carrots with a crisp, earthy sweetness and feathery green tops.'
        },
        {
          code: 207, id: 'broccoli', name: 'Greenmeadow (Tender Broccoli)', icon: '🥦', cost: 1.5, price: 3.8,
          color: '#8EB084', accent: '#B8D1AE', shape: 'broccoli', shelfType: 'produce',
          origin: 'Locally-grown and pre-washed',
          flavor: 'Fluffy green florets on tender stalks, freshly harvested from cool morning fields.'
        },
        {
          code: 208, id: 'blueberry', name: 'Bluebell Hill (Wild Blueberries)', icon: '🫐', cost: 2.4, price: 6.0,
          color: '#98ACD0', accent: '#C6D4EC', shape: 'berries', shelfType: 'produce',
          origin: 'Locally-grown and ripened to perfection',
          flavor: 'Sweet, plump periwinkle berries protected in a cardboard carton.'
        },
        {
          code: 209, id: 'cherry', name: 'Redbird Orchards (Rainier Cherries)', icon: '🍒', cost: 3.2, price: 8.0,
          color: '#DF8E99', accent: '#96B287', shape: 'cherries', shelfType: 'produce',
          origin: 'Responsibly-sourced and hand-picked.',
          flavor: 'Glossy red twin cherries on slender green stems with delicate, sweet juice.'
        },
        {
          code: 210, id: 'greens', name: 'Dewdrop Greens (Butter Lettuce)', icon: '🥬', cost: 1.6, price: 4.0,
          color: '#A3C296', accent: '#DCEAD5', shape: 'lettuce', shelfType: 'produce',
          origin: 'Grown in a hydroponic glasshouse',
          flavor: 'Ruffled rosettes of tender green leaves with a crisp, delicate crunch.'
        }
      ]
    },
    {
      id: 'dairy',
      name: 'Dairy & Chilled',
      unlockCost: 150,
      color: '#697F94',
      bg: '#D9E2EA',
      desc: 'Creamery staples and cool sips kept fresh behind frosted glass.',
      items: [
        {
          code: 301, id: 'milk', name: 'Cloverfield Creamery (Meadow Milk)', icon: '🥛', cost: 2.4, price: 6.0,
          color: '#FFFDF9', accent: '#A8C2D6', shape: 'milk', shelfType: 'fridge',
          origin: 'Pasture-grazed cows',
          flavor: 'Pasteurized and chilled whole milk with a rich, creamy texture, sealed in a glass bottle.'
        },
        {
          code: 302, id: 'cheese', name: 'Petit Fromage (Creamy Brie)', icon: '🧀', cost: 4.0, price: 10.0,
          color: '#ECD084', accent: '#FFF7DF', shape: 'cheese', shelfType: 'fridge',
          origin: 'Cellar-aged and dipped in wax',
          flavor: 'Soft-ripened triple-cream wedge with a snowy white rind and a velvety center.'
        },
        {
          code: 303, id: 'butter', name: 'Golden Churn (Cultured Butter)', icon: '🧈', cost: 2.8, price: 7.0,
          color: '#EED994', accent: '#D9E2EA', shape: 'butter', shelfType: 'fridge',
          origin: 'Slow-churned from pasture-grazed cows',
          flavor: 'Slow-churned sweet cream butter flecked with fine sea salt and wrapped in wax paper.'
        },
        {
          code: 304, id: 'eggs', name: 'Marigold Coop (Pasture Eggs)', icon: '🥚', cost: 2.8, price: 7.0,
          color: '#E8D6C0', accent: '#F5EBE0', shape: 'eggs', shelfType: 'fridge',
          origin: 'Free-roam chickens',
          flavor: 'Speckled cream and pale-blue shells cradling golden yolks.'
        },
        {
          code: 305, id: 'yogurt', name: 'Velvet Spoon (Vanilla Yogurt)', icon: '🍨', cost: 2.0, price: 5.0,
          color: '#D5E0EB', accent: '#FFFDF9', shape: 'jar', shelfType: 'fridge',
          origin: 'Fermented and strained whole milk',
          flavor: 'Thick, cloud-soft strained yogurt dotted with fragrant vanilla bean seeds in a glass pot.'
        },
        {
          code: 306, id: 'oat_milk', name: 'Oat & Meadow (Barista Oat Milk)', icon: '🧃', cost: 2.2, price: 5.5,
          color: '#D6C8B6', accent: '#A3B899', shape: 'carton', shelfType: 'fridge',
          origin: 'Stone-milled nordic oats',
          flavor: 'Smooth, lightly sweet oat milk crafted to steam into velvety micro-foam.'
        },
        {
          code: 307, id: 'iced_latte', name: 'Café Breve (Chilled Latte)', icon: '🧋', cost: 2.2, price: 5.5,
          color: '#CCAFA0', accent: '#FFFDF9', shape: 'boba', shelfType: 'fridge',
          origin: 'Cold-infused espresso & cream',
          flavor: 'Chilled espresso swirled with sweet cream and caramel ribbons in a frosted glass bottle.'
        },
        {
          code: 308, id: 'kefir', name: 'Flora Cultured (Berry Kefir)', icon: '🥤', cost: 2.4, price: 6.0,
          color: '#DCADBC', accent: '#F5DCE4', shape: 'bottle', shelfType: 'fridge',
          origin: 'Probiotic fermented milk drink',
          flavor: 'Lightly effervescent cultured dairy smoothie blended with sweet, crushed summer raspberries.'
        },
        {
          code: 309, id: 'ice_cream', name: 'Cremeria Alba (Ice Cream Pint)', icon: '🍦', cost: 3.6, price: 9.0,
          color: '#E2CAD6', accent: '#FFFDF9', shape: 'pint', shelfType: 'fridge',
          origin: 'Churned and frozen sweet cream',
          flavor: 'Dense, frosty ice cream with a silky, melt-on-the-spoon finish.'
        },
        {
          code: 310, id: 'lemonade', name: 'Citrus Press (Sparkling Citrus)', icon: '🥂', cost: 1.8, price: 4.5,
          color: '#E8DC96', accent: '#DCE5D7', shape: 'bottle', shelfType: 'fridge',
          origin: 'Cold-pressed citrus blended with carbonated water',
          flavor: 'Crisp, bubbly cold-pressed lemon juice brightened with a gentle hint of garden mint.'
        }
      ]
    }, 
    {
      id: 'sweets',
      name: 'Sweet Treats',
      unlockCost: 200,
      color: '#B87D70',
      bg: '#F2DDD8',
      desc: 'Delicate confections and whimsical bakes for an afternoon sugar rush.',
      items: [
        {
          code: 401, id: 'cupcake', name: 'Jenna’s Bake Shop (Rose Cupcake)', icon: '🧁', cost: 2.0, price: 5.0,
          color: '#E8AEBD', accent: '#FFFDF9', shape: 'cupcake', shelfType: 'rack',
          origin: 'Damask rose buttercream and light fluffy cake',
          flavor: 'Tender almond sponge cake crowned with a swirled rosette of pink rose-flavored buttercream.'
        },
        {
          code: 402, id: 'donut', name: 'Uji Crumb (Matcha Donut)', icon: '🍩', cost: 1.8, price: 4.5,
          color: '#AEC4A3', accent: '#E8C58E', shape: 'donut', shelfType: 'rack',
          origin: 'Cake donut with matcha glaze',
          flavor: 'Soft cake donut ring dipped in earthy matcha glaze and decorated with tiny sugar blossoms.'
        },
        {
          code: 403, id: 'shortcake', name: 'Fraise Patisserie (Berry Shortcake)', icon: '🍰', cost: 3.0, price: 7.5,
          color: '#ECB4BE', accent: '#FFFDF9', shape: 'cake', shelfType: 'fridge',
          origin: 'Chantilly cream & strawberries',
          flavor: 'Featherlight vanilla sponge layered with whipped chantilly cream and sweet sliced strawberries.'
        },
        {
          code: 404, id: 'cookie', name: 'Biscuit Tin (Chocolate Chip Cookie)', icon: '🍪', cost: 1.6, price: 4.0,
          color: '#DFBE94', accent: '#9C7A68', shape: 'cookie', shelfType: 'rack',
          origin: 'Creamy cacao and sweet dough',
          flavor: 'Classic buttery cookie studded with dark chocolate chips and sprinkled with flaky sea salt.'
        },
        {
          code: 405, id: 'chocolate', name: 'Atelier Cacao (Sea Salt Chocolate)', icon: '🍫', cost: 3.2, price: 8.0,
          color: '#B38E7E', accent: '#E8C384', shape: 'chocolate', shelfType: 'rack',
          origin: 'Single-origin 68% cacao',
          flavor: 'Velvety dark chocolate ganache bar wrapped in gold foil and embossed paper.'
        },
        {
          code: 406, id: 'macaron', name: 'Maison Pastille (Pastel Macarons)', icon: '🍡', cost: 4.8, price: 12.0,
          color: '#DFBCD4', accent: '#A3B899', shape: 'macaron', shelfType: 'fridge',
          origin: 'Parisian almond meringue cookies',
          flavor: 'Crisp almond meringue shells sandwiching rose, pistachio, and vanilla cream.'
        },
        {
          code: 407, id: 'custard', name: 'Crème Douce (Caramel Flan)', icon: '🍮', cost: 2.4, price: 6.0,
          color: '#ECCB86', accent: '#B87D70', shape: 'pudding', shelfType: 'fridge',
          origin: 'Baked vanilla bean custard',
          flavor: 'Silky, tender vanilla bean egg custard topped with a glossy amber caramel glaze.'
        },
        {
          code: 408, id: 'candy', name: 'Sucre Rose (Peach Bonbons)', icon: '🍬', cost: 2.2, price: 5.5,
          color: '#EBB4A6', accent: '#F7DFD8', shape: 'candy', shelfType: 'rack',
          origin: 'Fruit juice and sugar',
          flavor: 'Chewy fruit drops dusted in fine snow sugar with a sweet, juicy peach center.'
        },
        {
          code: 409, id: 'lollipop', name: 'Sugarplum Confectionery (Swirl Lollipop)', icon: '🍭', cost: 1.4, price: 3.5,
          color: '#E6AFC6', accent: '#FFFDF9', shape: 'lollipop', shelfType: 'rack',
          origin: 'Hand-pulled ribbon candy',
          flavor: 'Hand-pulled strawberry-and-cream ribbon candy swirled into a pinwheel on a wooden stick.'
        },
        {
          code: 410, id: 'birthday_cake', name: 'Meringue & Co. (Chiffon Cake)', icon: '🎂', cost: 7.2, price: 18.0,
          color: '#EABCC5', accent: '#FFFDF9', shape: 'cake', shelfType: 'fridge',
          origin: 'Tiered layers of cake and sweet cream',
          flavor: 'Cloud-soft raspberry chiffon cake frosted in buttercream ribbons and dainty piping.'
        }
      ]
    },
    {
      id: 'pantry',
      name: 'Artisanal Pantry',
      unlockCost: 300,
      color: '#C9826B',
      bg: '#F3E1DA',
      desc: 'Small-batch jars, golden pours, and everyday kitchen treasures.',
      items: [
        {
          code: 501, id: 'honey', name: 'Meadowlark Apiary (Clover Honey)', icon: '🍯', cost: 4.8, price: 12.0,
          color: '#E4B56C', accent: '#FFF6E0', shape: 'honey', shelfType: 'rack',
          origin: 'Sourced from wild clover and apple blossoms',
          flavor: 'Raw golden wildflower honey with delicate floral notes of summer clover and apple blossom.'
        },
        {
          code: 502, id: 'coffee', name: 'Daybreak Roasters (Coffee Beans)', icon: '☕', cost: 6.4, price: 16.0,
          color: '#A88674', accent: '#E5D5C5', shape: 'pouch', shelfType: 'rack',
          origin: 'Imported coffee beans dark-roasted and ground',
          flavor: 'Small-batch dark-roast coffee beans with comforting notes of toasted hazelnut and cocoa.'
        },
        {
          code: 503, id: 'olive_oil', name: 'Villa Ulivo (Estate Olive Oil)', icon: '🫒', cost: 6.0, price: 15.0,
          color: '#A5B386', accent: '#E8DC96', shape: 'bottle', shelfType: 'rack',
          origin: 'First-harvest olives',
          flavor: 'Fruity, emerald-gold cold-pressed olive oil bottled in tinted apothecary glass.'
        },
        {
          code: 504, id: 'jam', name: 'Copper Kettle (Fig Preserve)', icon: '🫙', cost: 3.2, price: 8.0,
          color: '#C494A8', accent: '#F2DDD8', shape: 'jar', shelfType: 'rack',
          origin: 'Black mission figs & lemon',
          flavor: 'Simmered black mission fig spread brightened with lemon juice and capped with a gingham lid.'
        },
        {
          code: 505, id: 'pasta', name: 'Pastificio Sole (Fusilli)', icon: '🍝', cost: 2.2, price: 5.5,
          color: '#E6C88E', accent: '#DCE5D7', shape: 'pouch', shelfType: 'rack',
          origin: 'Durum semolina',
          flavor: 'Slow-dried golden durum wheat spirals textured to hold onto herb and tomato sauces.'
        },
        {
          code: 506, id: 'rice', name: 'Silver Grain (Jasmine Rice)', icon: '🍚', cost: 2.6, price: 6.5,
          color: '#E2DBD0', accent: '#A3B899', shape: 'pouch', shelfType: 'rack',
          origin: 'Harvested and imported from small farmer-owned paddys',
          flavor: 'Pearly long-grain jasmine rice that steams up fluffy and tender with a gentle floral aroma.'
        },
        {
          code: 507, id: 'salt', name: 'Tide & Brine (Flaky Sea Salt)', icon: '🧂', cost: 3.0, price: 7.5,
          color: '#C2CED6', accent: '#FFFDF9', shape: 'jar', shelfType: 'rack',
          origin: 'Sun-evaporated from coastal pools',
          flavor: 'Delicate, crisp pyramid-shaped sea salt crystals.'
        },
        {
          code: 508, id: 'chestnut', name: 'Autumn Woods (Roasted Chestnuts)', icon: '🌰', cost: 2.8, price: 7.0,
          color: '#BA8F78', accent: '#E6C6A1', shape: 'pouch', shelfType: 'rack',
          origin: 'Fire-Rrasted sweet chestnuts',
          flavor: 'Tender, sweet-earthy fire-roasted chestnuts peeled and ready for cozy autumn recipes.'
        },
        {
          code: 509, id: 'chili', name: 'La Vera Pantry (Smoked Paprika)', icon: '🌶️', cost: 2.8, price: 7.0,
          color: '#D88E80', accent: '#F3E1DA', shape: 'jar', shelfType: 'rack',
          origin: 'Oak-smoked and ground heirloom peppers',
          flavor: 'Velvety crimson spice powder made from smoked heirloom peppers with gentle warmth.'
        },
        {
          code: 510, id: 'peanut_butter', name: 'Stoneground Nut Co. (Almond Butter)', icon: '🥜', cost: 4.0, price: 10.0,
          color: '#D6AE86', accent: '#F7EFE1', shape: 'jar', shelfType: 'rack',
          origin: 'Roasted california almonds',
          flavor: 'Silky, slow-milled roasted almond butter touched with a sprinkle of sea salt.'
        }
      ]
    },
    {
      id: 'asian_snacks',
      name: 'Asian Street & Snack Bar',
      unlockCost: 500,
      color: '#D48A7E',
      bg: '#F4E1DC',
      desc: 'Savory street-cart favorites and sweet bites.',
      items: [
        {
          code: 601, id: 'takoyaki', name: 'Osaka Cart (Octopus Takoyaki)', icon: '🐙', cost: 3.6, price: 9.0,
          color: '#E4B57E', accent: '#FFFDF9', shape: 'takoyaki', shelfType: 'deli',
          origin: 'Cast-iron street griddle',
          flavor: 'Golden, crisp-edged batter puffs drizzled with savory-sweet sauce and creamy mayonnaise ribbons.'
        },
        {
          code: 602, id: 'taiyaki', name: 'Koi Pastry (Red Bean Taiyaki)', icon: '🐟', cost: 2.0, price: 5.0,
          color: '#E6BD84', accent: '#C98A92', shape: 'taiyaki', shelfType: 'rack',
          origin: 'Hokkaido azuki bean press',
          flavor: 'Warm, fish-shaped golden waffle cake crisp at the edges and filled with sweet azuki bean paste.'
        },
        {
          code: 603, id: 'onigiri', name: 'Kome Corner (Plum Onigiri)', icon: '🍙', cost: 1.6, price: 4.0,
          color: '#FFFDF9', accent: '#6E7A73', shape: 'onigiri', shelfType: 'deli',
          origin: 'Hand-shaped rice triangles',
          flavor: 'Fluffy hand-pressed rice triangle wrapped in crisp seaweed with a tangy pickled plum center.'
        },
        {
          code: 604, id: 'katsu_sando', name: 'Tokyo Bakery (Crispy Katsu Sando)', icon: '🥪', cost: 4.4, price: 11.0,
          color: '#E2B47C', accent: '#FFFDF9', shape: 'sandwich', shelfType: 'deli',
          origin: 'Crustless shokupan milk bread',
          flavor: 'Soft, crustless Japanese milk bread layered with a crunchy golden cutlet and tangy fruit sauce.'
        },
        {
          code: 605, id: 'tteokbokki', name: 'Myeongdong Cup (Spicy Tteokbokki)', icon: '🍢', cost: 3.0, price: 7.5,
          color: '#E49486', accent: '#FFFDF9', shape: 'cup', shelfType: 'deli',
          origin: 'Night market street cart',
          flavor: 'Chewy cylindrical rice cakes simmered in a glossy, sweet-and-spicy gochujang glaze.'
        },
        {
          code: 606, id: 'boba_tea', name: 'Boba & Co. (Brown Sugar Boba)', icon: '🧋', cost: 2.6, price: 6.5,
          color: '#DFC5A8', accent: '#6E5347', shape: 'boba', shelfType: 'fridge',
          origin: 'Warm tapioca balls & fresh milk',
          flavor: 'Caramelized brown sugar stripes swirled into chilled fresh milk over chewy tapioca pearls.'
        },
        {
          code: 607, id: 'cup_ramen', name: 'Night Stall (Cup Noodles)', icon: '🍜', cost: 1.6, price: 4.0,
          color: '#E8A89E', accent: '#FFFDF9', shape: 'cup', shelfType: 'rack',
          origin: 'Conveniently packaged to serve in minutes',
          flavor: 'Springy noodles in a cozy savory broth topped with a pink-swirl narutomaki fish cake and scallions.'
        },
        {
          code: 608, id: 'pocky_sticks', name: 'Glico & Co. (Strawberry Biscuit Sticks)', icon: '🥢', cost: 1.4, price: 3.5,
          color: '#EBB0BE', accent: '#E4C294', shape: 'pouch', shelfType: 'rack',
          origin: 'Crisp biscuit & berry cream',
          flavor: 'Crisp, slender toasted biscuit sticks dipped in sweet strawberry-milk cream.'
        },
        {
          code: 609, id: 'dango', name: 'Kyoto Tea House (Hanami Dango)', icon: '🍡', cost: 2.0, price: 5.0,
          color: '#E8AEBD', accent: '#A3C296', shape: 'skewer', shelfType: 'rack',
          origin: 'Tri-color sweet rice skewers',
          flavor: 'Three soft, chewy sweet rice dumplings in sakura pink, vanilla cream, and matcha green.'
        },
        {
          code: 610, id: 'egg_tart', name: 'Kowloon Bake (Flaky Egg Tart)', icon: '🥧', cost: 1.8, price: 4.5,
          color: '#ECC97E', accent: '#E6BE86', shape: 'pie', shelfType: 'rack',
          origin: '100-layer puff pastry shell and egg custard',
          flavor: 'Delicately layered puff pastry cup cradling a smooth, lightly caramelized egg custard.'
        }
      ]
    }, 
    {
      id: 'apothecary',
      name: 'Botanical Apothecary',
      unlockCost: 800,
      color: '#6D928B',
      bg: '#D7EAE6',
      desc: 'Calming botanicals and soothing herbal blends.',
      items: [
        {
          code: 701, id: 'lavender', name: 'Provence Balm (Lavender Salve)', icon: '🪻', cost: 5.6, price: 14.0,
          color: '#BFB2D2', accent: '#E6E0EE', shape: 'jar', shelfType: 'rack',
          origin: 'Alpine lavender fields',
          flavor: 'Soothing botanical salve infused with calming French lavender oil in a cute purple tin.'
        },
        {
          code: 702, id: 'tea', name: 'Kyoto Leaf (Matcha Tin)', icon: '🍵', cost: 8.8, price: 22.0,
          color: '#96BA9C', accent: '#DCE5D7', shape: 'can', shelfType: 'rack',
          origin: 'Uji shade-grown first harvest',
          flavor: 'Vibrant emerald shade-grown green tea powder sealed in a hand-painted tin.'
        },
        {
          code: 703, id: 'soap', name: 'Savon Doux (Oatmeal Soap)', icon: '🧼', cost: 3.2, price: 8.0,
          color: '#E2D4C2', accent: '#F8F5F0', shape: 'soap', shelfType: 'rack',
          origin: 'Cold-process shea & oat bar',
          flavor: 'Creamy hand-cut botanical soap bar blended with soothing colloidal oats and sweet almond.'
        },
        {
          code: 704, id: 'candle', name: 'Kiso Studio (Hinoki Candle)', icon: '🕯️', cost: 7.2, price: 18.0,
          color: '#E8CEA2', accent: '#FFF6E0', shape: 'candle', shelfType: 'rack',
          origin: 'Hand-poured soy & beeswax from local apiaries',
          flavor: 'Hand-poured beeswax and soy candle releasing calm, woodsy notes of Japanese cypress.'
        },
        {
          code: 705, id: 'bouquet', name: 'Bloom & Stem (Dried Peonies)', icon: '💐', cost: 7.6, price: 19.0,
          color: '#E6B0BC', accent: '#A3B899', shape: 'bouquet', shelfType: 'produce',
          origin: 'Air-dried garden stems',
          flavor: 'Soft blush-pink peonies air-dried at full bloom and tied gently with unbleached twine.'
        },
        {
          code: 706, id: 'lotion', name: 'Botanica Dew (Rosehip Serum)', icon: '🧴', cost: 8.4, price: 21.0,
          color: '#E2ACA6', accent: '#FFFDF9', shape: 'pump', shelfType: 'rack',
          origin: 'Cold-pressed rosehips & squalane',
          flavor: 'Silky botanical facial oil bottled in frosted rose-tinted glass for a dewy, gentle glow.'
        },
        {
          code: 707, id: 'hibiscus', name: 'Flora Infusions (Hibiscus Tea)', icon: '🌺', cost: 4.0, price: 10.0,
          color: '#E298A5', accent: '#F2DDD8', shape: 'pouch', shelfType: 'rack',
          origin: 'Dried crimson blooms blended with spices',
          flavor: 'Whole dried ruby hibiscus blossoms blended with sweet rosehips and fragrant orange peel.'
        },
        {
          code: 708, id: 'eucalyptus', name: 'Fern & Fog (Eucalyptus Stem)', icon: '🌿', cost: 3.6, price: 9.0,
          color: '#94B2A3', accent: '#D7EAE6', shape: 'plant', shelfType: 'produce',
          origin: 'Fresh stems grown in local greenhouses',
          flavor: 'Fresh silvery-green eucalyptus stems with a crisp, cooling woodland fragrance.'
        },
        {
          code: 709, id: 'chamomile', name: 'Chamomile Meadow (Chamomile Tea)', icon: '🌼', cost: 4.4, price: 11.0,
          color: '#EAD48E', accent: '#FFFDF9', shape: 'jar', shelfType: 'rack',
          origin: 'Whole dried flower heads blended with honey crystals and spices',
          flavor: 'Whole golden chamomile flower heads harvested in sunny meadows for a honey-sweet evening tea.'
        },
        {
          code: 710, id: 'succulent', name: 'Terracotta Pots (Potted Echeveria)', icon: '🪴', cost: 4.8, price: 12.0,
          color: '#98BAA5', accent: '#D4947E', shape: 'plant', shelfType: 'produce',
          origin: 'Handmade earthy clay planter',
          flavor: 'Plump, healthy green echeveria rosette nestled in a small handmade terracotta clay pot.'
        }
      ]
    },
    {
      id: 'beverages',
      name: 'Cozy Beverages & Café',
      unlockCost: 1000,
      color: '#9A7B6A',
      bg: '#EDE2DC',
      desc: 'Crafted café pours, botanical fizz, and comforting sips.',
      items: [
        {
          code: 801, id: 'cold_brew', name: 'Slow Drip Coffee (Velvet Cold Brew)', icon: '🧋', cost: 2.4, price: 6.0,
          color: '#A88674', accent: '#E5D5C5', shape: 'boba', shelfType: 'fridge',
          origin: '18-Hour Kyoto tower drip',
          flavor: 'Slow-dripped cold brew coffee with a smooth, chocolatey finish and gentle sweetness.'
        },
        {
          code: 802, id: 'rose_latte', name: 'Damask Café (Rosewater Latte)', icon: '☕', cost: 2.6, price: 6.5,
          color: '#E2B2A8', accent: '#FFFDF9', shape: 'cup', shelfType: 'rack',
          origin: 'Botanical espresso blend',
          flavor: 'Velvety steamed milk and espresso infused with fragrant rose petals and warm cardamom.'
        },
        {
          code: 803, id: 'yuzu_soda', name: 'Yuzu Press (Yuzu Fizz Can)', icon: '🥤', cost: 1.8, price: 4.5,
          color: '#EAD688', accent: '#FFFDF9', shape: 'can', shelfType: 'fridge',
          origin: 'Kochi mountain citrus',
          flavor: 'Sparkling Japanese mountain yuzu juice sealed in a cheerfully colored matte aluminum can.'
        },
        {
          code: 804, id: 'hojicha', name: 'Nara Tea Co. (Roasted Hojicha)', icon: '🍵', cost: 5.2, price: 13.0,
          color: '#B4A088', accent: '#EDE2DC', shape: 'pouch', shelfType: 'rack',
          origin: 'Gently roasted green tea',
          flavor: 'Porcelain-roasted green tea leaves offering a toasty, caramel-warm aroma and soothing flavor.'
        },
        {
          code: 805, id: 'peach_nectar', name: 'Bellini Orchards (White Peach Nectar)', icon: '🧃', cost: 2.6, price: 6.5,
          color: '#EBB098', accent: '#FFFDF9', shape: 'bottle', shelfType: 'fridge',
          origin: 'Pressed heirloom white peaches',
          flavor: 'Lush, velvety pressed white peach juice bottled in a charming miniature glass carafe.'
        },
        {
          code: 806, id: 'chai_blend', name: 'Cardamom House (Spiced Chai Tin)', icon: '🫖', cost: 5.6, price: 14.0,
          color: '#D48E78', accent: '#F3E1DA', shape: 'can', shelfType: 'rack',
          origin: 'Assam black tea & spices',
          flavor: 'Fragrant Assam black tea leaves blended with crushed green cardamom pods, cinnamon, and clove.'
        },
        {
          code: 807, id: 'elderflower', name: 'Hedgerow Tonics (Elderflower Cordial)', icon: '🥂', cost: 4.8, price: 12.0,
          color: '#DCE5D7', accent: '#FFFDF9', shape: 'bottle', shelfType: 'fridge',
          origin: 'Spring blossom infusion',
          flavor: 'Delicate, honeyed spring elderflower syrup bottled for mixing into sparkling water.'
        },
        {
          code: 808, id: 'cocoa_mix', name: 'Chocolaterie Alpine (Hot Cocoa)', icon: '🍫', cost: 5.2, price: 13.0,
          color: '#9C7B6C', accent: '#F2DDD8', shape: 'can', shelfType: 'rack',
          origin: 'Powdered cocoa and responsibly-sourced sugar',
          flavor: 'Fine couverture dark chocolate powder that melts into a rich, velvety mug of hot cocoa.'
        },
        {
          code: 809, id: 'coconut_water', name: 'Paloma Grove (Coco Water)', icon: '🥥', cost: 1.8, price: 4.5,
          color: '#D9E2EA', accent: '#FFFDF9', shape: 'carton', shelfType: 'fridge',
          origin: 'Young green coconuts',
          flavor: 'Light, naturally sweet coconut water fresh from tender young green coconuts.'
        },
        {
          code: 810, id: 'kombucha', name: 'Wild Ferment (Hibiscus Kombucha)', icon: '🍷', cost: 2.2, price: 5.5,
          color: '#D8AEBC', accent: '#F2DDD8', shape: 'bottle', shelfType: 'fridge',
          origin: 'Small-batch locally fermented',
          flavor: 'Sparkling small-batch botanical tea steeped with crimson hibiscus petals and fresh ginger and fermented.'
        }
      ]
    },
    {
      id: 'gelato',
      name: 'Frozen Gelato & Treats',
      unlockCost: 1500,
      color: '#8FA3B5',
      bg: '#D9E2EA',
      desc: 'Chilled scoops, fruity bars, and frosty indulgences.',
      items: [
        {
          code: 901, id: 'pistachio_gelato', name: 'Bronte Gelateria (Pistachio Gelato)', icon: '🍨', cost: 4.0, price: 10.0,
          color: '#AEC4A3', accent: '#F7EFE1', shape: 'pint', shelfType: 'fridge',
          origin: 'Roasted Sicilian pistachios',
          flavor: 'Chilly gelato flavored with Sicilian pistachios for a rich nutty finish.'
        },
        {
          code: 902, id: 'mango_sorbet', name: 'Sorbetto Sole (Mango Sorbet)', icon: '🥭', cost: 3.6, price: 9.0,
          color: '#ECC286', accent: '#FFF8EB', shape: 'pint', shelfType: 'fridge',
          origin: 'Sun-ripened mango purée',
          flavor: 'Smooth, sun-ripened Alphonso mango sorbet bursting with bright tropical fruit flavor.'
        },
        {
          code: 903, id: 'sakura_mochi', name: 'Mochi & Co. (Sakura Mochi)', icon: '🍡', cost: 3.4, price: 8.5,
          color: '#E8AEBD', accent: '#DCE5D7', shape: 'macaron', shelfType: 'fridge',
          origin: 'Sweet rice & hints of cherry blossom',
          flavor: 'Pillow-soft pink sweet rice cakes wrapped around delicate cherry-blossom vanilla ice cream.'
        },
        {
          code: 904, id: 'berry_pop', name: 'Paleta Creamery (Raspberry Cream Bar)', icon: '🍧', cost: 1.8, price: 4.5,
          color: '#E6969F', accent: '#FFFDF9', shape: 'popsicle', shelfType: 'fridge',
          origin: 'Swirled fruit & sweet cream',
          flavor: 'Hand-poured frozen bar marbling tart red raspberry purée with velvety meadow sweet cream.'
        },
        {
          code: 905, id: 'affogato_cup', name: 'Madagascar Cream (Frozen Custard)', icon: '🍦', cost: 3.8, price: 9.5,
          color: '#E8D6C0', accent: '#A88674', shape: 'pint', shelfType: 'fridge',
          origin: 'Double-fold bourbon vanilla custard',
          flavor: 'Rich frozen sweet-cream custard blended generously with fragrant bourbon vanilla extract.'
        },
        {
          code: 906, id: 'choco_tartufo', name: 'Piemonte Sweets (Hazelnut Tartufo)', icon: '🍩', cost: 2.6, price: 6.5,
          color: '#A88674', accent: '#DFBE94', shape: 'cookie', shelfType: 'fridge',
          origin: 'Gianduja gelato truffle',
          flavor: 'Rounded dome of roasted hazelnut-chocolate gelato dusted in a velvety coat of fine cocoa.'
        },
        {
          code: 907, id: 'yuzu_granita', name: 'Sicilia Ice (Citrus Granita)', icon: '🍋', cost: 3.0, price: 7.5,
          color: '#E8DC96', accent: '#FFFDF9', shape: 'jar', shelfType: 'fridge',
          origin: 'Flaked Italian citrus ice',
          flavor: 'Sparkling flaked citrus ice infused with aromatic yuzu juice and bright lemon zest.'
        },
        {
          code: 908, id: 'melon_ice', name: 'Hokkaido Frost (Melon Bar)', icon: '🍈', cost: 1.8, price: 4.5,
          color: '#A6C498', accent: '#E8F2E4', shape: 'popsicle', shelfType: 'fridge',
          origin: 'Creamy crown melon',
          flavor: 'Refreshing milk popsicle blended with sweet, fragrant Hokkaido crown melon.'
        },
        {
          code: 909, id: 'churro_bites', name: 'Canela Creamery (Cinnamon Ice Bites)', icon: '🥨', cost: 3.2, price: 8.0,
          color: '#DFB77B', accent: '#FFFDF9', shape: 'roll', shelfType: 'fridge',
          origin: 'Cinnamon sugar & sweet cream',
          flavor: 'Bite-sized cinnamon-sugar pastry puffs filled with cool, creamy vanilla bean gelato.'
        },
        {
          code: 910, id: 'parfait_jar', name: 'Parfait Maison (Berry Parfait Jar)', icon: '🧁', cost: 3.4, price: 8.5,
          color: '#DFBCD4', accent: '#FFFDF9', shape: 'cupcake', shelfType: 'fridge',
          origin: 'Patisserie glass layered with fresh berries, cake, and gelato',
          flavor: 'Pretty ribbons of berry compote, sponge cake, and sweet cream gelato layered in a glass jar.'
        }
      ]
    },
    {
      id: 'spices',
      name: 'Artisanal Spices & Oils',
      unlockCost: 2000,
      color: '#C9826B',
      bg: '#F3E1DA',
      desc: 'Prized culinary accents and aromatic infusions for elevated cooking.',
      items: [
        {
          code: 1001, id: 'truffle_oil', name: 'Alba Reserve (White Truffle Oil)', icon: '🫒', cost: 8.8, price: 22.0,
          color: '#E2C086', accent: '#FFFDF9', shape: 'bottle', shelfType: 'rack',
          origin: 'Piedmont autumn foraged truffles',
          flavor: 'Golden extra-virgin olive oil infused with the rich, earthy aroma of white Alba truffles.'
        },
        {
          code: 1002, id: 'saffron_jar', name: 'La Mancha Spice (Saffron Threads)', icon: '🌺', cost: 9.6, price: 24.0,
          color: '#D88E80', accent: '#E8C384', shape: 'jar', shelfType: 'rack',
          origin: 'Hand-harvested crimson threads',
          flavor: 'Delicate crimson saffron threads that can be used for infusions or cooking rice.'
        },
        {
          code: 1003, id: 'vanilla_bean', name: 'Bourbon Cured (Madagascar Vanilla)', icon: '🫘', cost: 7.6, price: 19.0,
          color: '#9C7B6C', accent: '#E8D6C0', shape: 'bottle', shelfType: 'rack',
          origin: 'Sun-cured grade-A vanilla bean pods',
          flavor: 'Plump, glossy sun-cured vanilla pods sealed inside a corked glass apothecary bottle.'
        }, ////// EDIT FROM HERE
        {
          code: 1004, id: 'pink_salt', name: 'Khewra Mill (Pink Salt Mill)', icon: '🧂', cost: 3.6, price: 9.0,
          color: '#E2B2A8', accent: '#FFFDF9', shape: 'jar', shelfType: 'rack',
          origin: 'Mineral-rich Himalayan salt crystals',
          flavor: 'Blush-pink mineral salt crystals in a refillable table grinder.'
        },
        {
          code: 1005, id: 'aged_balsamic', name: 'Modena Barrel (Aged Fig Balsamic)', icon: '🫙', cost: 7.2, price: 18.0,
          color: '#A6889B', accent: '#E6E0EE', shape: 'bottle', shelfType: 'rack',
          origin: '12-Year oak cask reduction',
          flavor: 'Velvety, syrupy Modena balsamic vinegar aged in wooden casks with sweet black fig.'
        },
        {
          code: 1006, id: 'yuzu_kosho', name: 'Kyushu Pantry (Green Yuzu Kosho)', icon: '🌶️', cost: 4.4, price: 11.0,
          color: '#96B287', accent: '#E8DC96', shape: 'jar', shelfType: 'rack',
          origin: 'Fermented citrus peel & chili',
          flavor: 'Aromatic emerald paste crafted from fermented green yuzu citrus peel, toasted chili, and sea salt.'
        },
        {
          code: 1007, id: 'sesame_oil', name: 'Goma Press (Toasted Sesame Oil)', icon: '🌰', cost: 4.8, price: 12.0,
          color: '#CFA16E', accent: '#F7EFE1', shape: 'bottle', shelfType: 'rack',
          origin: 'Pressed from slow-roasted sesame seeds',
          flavor: 'Rich, nutty first-press oil cold-pressed from slow-roasted golden sesame seeds.'
        },
        {
          code: 1008, id: 'lavender_sugar', name: 'Fleur de Sucre (Lavender Sugar)', icon: '🪻', cost: 3.8, price: 9.5,
          color: '#BFB2D2', accent: '#FFFDF9', shape: 'jar', shelfType: 'rack',
          origin: 'Cane sugar infused with lavender oil',
          flavor: 'Sparkling organic cane sugar infused with fragrant purple lavender.'
        },
        {
          code: 1009, id: 'porcini_dust', name: 'Forest Forager (Porcini Powder)', icon: '🍄', cost: 5.2, price: 13.0,
          color: '#BA8F78', accent: '#EDE7DD', shape: 'jar', shelfType: 'rack',
          origin: 'Wild woodland mushrooms',
          flavor: 'Finely milled wild woodland porcini mushrooms that add deep, cozy savory flavor.'
        },
        {
          code: 1010, id: 'citrus_zest', name: 'Valencia Confits (Candied Orange Peel)', icon: '🍊', cost: 4.4, price: 11.0,
          color: '#E6A67E', accent: '#FFF6E5', shape: 'jar', shelfType: 'rack',
          origin: 'Sugar-covered citrus peels',
          flavor: 'Glossy, sugar-glazed ribbons of sweet Valencia orange peel in a keepsake glass jar.'
        }
      ]
    },
    {
      id: 'noodles',
      name: 'Global Noodles & Dumplings',
      unlockCost: 2500,
      color: '#B87D70',
      bg: '#F2DDD8',
      desc: 'Artisanal strands and pleated parcels inspired by cozy noodle houses.',
      items: [
        {
          code: 1101, id: 'matcha_soba', name: 'Togakushi Mills (Matcha Soba)', icon: '🍜', cost: 2.8, price: 7.0,
          color: '#96BA9C', accent: '#E8DFD5', shape: 'pouch', shelfType: 'rack',
          origin: 'Buckwheat & uji green tea',
          flavor: 'Pale jade buckwheat noodles blended with Uji green tea and tied in neat bundles.'
        },
        {
          code: 1102, id: 'sanuki_udon', name: 'Kagawa Noodle Co. (Sanuki Udon)', icon: '🍝', cost: 2.4, price: 6.0,
          color: '#E8D2AE', accent: '#D9E2EA', shape: 'pouch', shelfType: 'rack',
          origin: 'Hand-kneaded thick wheat noodles',
          flavor: 'Plump, tender white wheat noodles kneaded with pure mountain spring water for a bouncy chew.'
        },
        {
          code: 1103, id: 'soup_dumpling', name: 'Bamboo Steamer (Xiaolongbao)', icon: '🥟', cost: 4.8, price: 12.0,
          color: '#E8CCA8', accent: '#DCE5D7', shape: 'dumpling', shelfType: 'deli',
          origin: 'Soft dumpling wrappers filled with broth',
          flavor: 'Delicate pleated soup dumplings filled with savory, ginger-infused broth and tender filling.'
        },
        {
          code: 1104, id: 'har_gow', name: 'Pearl Dim Sum (Crystal Har Gow)', icon: '🍤', cost: 4.6, price: 11.5,
          color: '#EBB098', accent: '#FFFDF9', shape: 'dumpling', shelfType: 'deli',
          origin: 'Translucent wheat-starch dumplings',
          flavor: 'Translucent, hand-pleated dim sum parcels showcasing rosy shrimp through a delicate wrapper.'
        },
        {
          code: 1105, id: 'char_siu_bao', name: 'Lotus Bun Bakery (Fluffy Lotus Bao)', icon: '🥮', cost: 3.2, price: 8.0,
          color: '#FFFDF9', accent: '#E2B2A8', shape: 'roll', shelfType: 'deli',
          origin: 'Steamed milk buns',
          flavor: 'Cloud-soft snow-white steamed milk buns stamped with a decorative pink blossom.'
        },
        {
          code: 1106, id: 'pho_kit', name: 'Saigon Herb Co. (Anise Pho Kit)', icon: '🍲', cost: 3.8, price: 9.5,
          color: '#D2B992', accent: '#9AB38E', shape: 'bowl', shelfType: 'rack',
          origin: 'Rice noodles with a star anise & cinnamon spice mix',
          flavor: 'Silky flat rice noodles bundled with a fragrant spice sachet of star anise and cinnamon.'
        },
        {
          code: 1107, id: 'chili_crisp', name: 'Sichuan Pantry (Chili Crisp)', icon: '🥫', cost: 4.4, price: 11.0,
          color: '#D88E80', accent: '#E8C384', shape: 'jar', shelfType: 'rack',
          origin: 'Crispy shallots & erjingtiao',
          flavor: 'Crunchy toasted shallots and fragrant chili flakes steeped in a rich, savory crimson oil.'
        },
        {
          code: 1108, id: 'rice_cakes', name: 'Seoul Rice Mill (Sliced Tteokbokki)', icon: '🍥', cost: 2.4, price: 6.0,
          color: '#E6E0EE', accent: '#FFFDF9', shape: 'pouch', shelfType: 'fridge',
          origin: 'Steamed rice cakes',
          flavor: 'Soft, chewy oval cakes of steamed short-grain rice ready for simmering in sauce.'
        },
        {
          code: 1109, id: 'scallion_pancake', name: 'Night Market Co. (Scallion Pancake)', icon: '🫓', cost: 2.8, price: 7.0,
          color: '#A3C296', accent: '#E3C18D', shape: 'flatbread', shelfType: 'fridge',
          origin: 'Flatbread flavored with scallions',
          flavor: 'Crisp, spiral-layered golden flatbread flecked throughout with fragrant green scallions.'
        },
        {
          code: 1110, id: 'sesame_noodle', name: 'Lantern Noodles (Sesame Noodles)', icon: '🥡', cost: 3.4, price: 8.5,
          color: '#D6AE86', accent: '#F2DDD8', shape: 'bento', shelfType: 'rack',
          origin: 'Roasted sesame & black vinegar',
          flavor: 'Sun-dried ribbon noodles paired with a creamy roasted sesame and black vinegar dressing.'
        }
      ]
    },
    {
      id: 'florals',
      name: 'Fresh Florals & Home Goods',
      unlockCost: 3000,
      color: '#7B9470',
      bg: '#DCE5D7',
      desc: 'Botanical stems, gentle scents, and handmade touches for a cozy home.',
      items: [
        {
          code: 1201, id: 'pastel_tulips', name: 'Keukenhof Blooms (Tulip Bunch)', icon: '🌷', cost: 5.6, price: 14.0,
          color: '#E8AEBD', accent: '#96B287', shape: 'bouquet', shelfType: 'produce',
          origin: 'Freshly cut tulips',
          flavor: 'Ten morning-cut blush-pink and buttercream tulips wrapped neatly in recycled kraft paper.'
        },
        {
          code: 1202, id: 'cherry_branch', name: 'Yoshino Florals (Blossom Branch)', icon: '🌸', cost: 6.4, price: 16.0,
          color: '#F4CCD5', accent: '#B38E7E', shape: 'bouquet', shelfType: 'produce',
          origin: 'Bundled flowering cherry branches',
          flavor: 'Graceful woody orchard branches budding with soft, cloud-pink five-petaled sakura blossoms.'
        },
        {
          code: 1203, id: 'sunflower_stem', name: 'Solstice Stems (Mini Sunflowers)', icon: '🌻', cost: 4.8, price: 12.0,
          color: '#EAD485', accent: '#8E6D5E', shape: 'bouquet', shelfType: 'produce',
          origin: 'Freshly cut sunflowers',
          flavor: 'Cheerful miniature golden sunflowers with warm brown centers for a sunny windowsill.'
        },
        {
          code: 1204, id: 'linen_mist', name: 'Maison Lin (Linen Room Spray)', icon: '🧴', cost: 6.4, price: 16.0,
          color: '#A8C2D6', accent: '#FFFDF9', shape: 'pump', shelfType: 'rack',
          origin: 'Fresh white tea & cotton scent',
          flavor: 'Fine botanical mist scented with white tea and soft cotton for a breezy, fresh ambiance.'
        },
        {
          code: 1205, id: 'soy_diffuser', name: 'Atelier Scent (Bergamot Diffuser)', icon: '🏺', cost: 8.8, price: 22.0,
          color: '#E3C18D', accent: '#EDE7DD', shape: 'candle', shelfType: 'rack',
          origin: 'Rattan reeds & citrus oil',
          flavor: 'Matte ceramic vessel with slender rattan reeds diffusing bright, sunny Calabrian bergamot.'
        },
        {
          code: 1206, id: 'bonsai_tree', name: 'Omiya Nursery (Tabletop Bonsai)', icon: '🌳', cost: 11.2, price: 28.0,
          color: '#8EB084', accent: '#D4947E', shape: 'plant', shelfType: 'produce',
          origin: 'Sculpted miniature bonsai juniper',
          flavor: 'Miniature evergreen juniper nestled peacefully in a glazed celadon ceramic dish.'
        },
        {
          code: 1207, id: 'clover_pot', name: 'Clover & Clay (Oxalis Pot)', icon: '☘️', cost: 4.8, price: 12.0,
          color: '#96B287', accent: '#E8D6C0', shape: 'plant', shelfType: 'produce',
          origin: 'Butterfly-leaf lucky shamrock',
          flavor: 'Delicate butterfly-shaped shamrock leaves in a cream clay pot that fold gently at dusk.'
        },
        {
          code: 1208, id: 'beeswax_taper', name: 'Apiary Candles (Taper Candles)', icon: '🕯️', cost: 5.6, price: 14.0,
          color: '#E8C58E', accent: '#FFFDF9', shape: 'candle', shelfType: 'rack',
          origin: 'Hand-dipped pure beeswax sourced from local apiaries',
          flavor: 'Pair of slender hand-dipped golden beeswax candles scented with sandalwood that give off a warm glow.'
        },
        {
          code: 1209, id: 'silk_ribbon', name: 'Ruban Studio (Woven Gift Ribbon)', icon: '🎀', cost: 3.6, price: 9.0,
          color: '#E2B2A8', accent: '#F7EFE1', shape: 'candy', shelfType: 'rack',
          origin: 'Carefully-woven silk gift ribbon',
          flavor: 'Soft dusty-rose silk ribbon wound on a smooth turned-wood spool.'
        },
        {
          code: 1210, id: 'monstera_leaf', name: 'Kiln & Leaf (Ceramic Vase & Fern)', icon: '🌿', cost: 7.6, price: 19.0,
          color: '#98BAA5', accent: '#FFFDF9', shape: 'plant', shelfType: 'produce',
          origin: 'Baby fern grown in a local greenhouse',
          flavor: 'Wheel-thrown speckled stoneware bud vase holding a fresh, feathery green fern frond.'
        }
      ]
    },
    {
      id: 'halloween',
      name: 'Halloween Harvest',
      unlockCost: 200,
      seasonal: 'halloween',
      color: '#D48A5E',
      bg: '#F7E7D8',
      desc: 'Playfully spooky nibbles and autumn goodies for crisp October nights. (Limited edition - available during October only)',
      items: [
        {
          code: 1301, id: 'sugar_pumpkin', name: 'Patchwork Farm (Sugar Pumpkin)', icon: '🎃', cost: 2.4, price: 6.0,
          color: '#F0A460', accent: '#96B287', shape: 'apple', shelfType: 'produce',
          origin: 'Harvested ripe from local farms',
          flavor: 'Plump, sweet heirloom sugar pumpkin harvested from autumn vines for cozy seasonal baking.'
        },
        {
          code: 1302, id: 'candy_corn', name: 'Cobweb Confectionery (Candy Corn Jar)', icon: '🍬', cost: 2.2, price: 5.5,
          color: '#F5C97B', accent: '#FFFDF9', shape: 'jar', shelfType: 'rack',
          origin: 'Sugar and natural dyes',
          flavor: 'Sweet tri-color candies layered inside a ribbon-tied apothecary glass jar.'
        },
        {
          code: 1303, id: 'ghost_cookie', name: 'Midnight Oven (Ghost Sugar Cookies)', icon: '👻', cost: 2.8, price: 7.0,
          color: '#F7F4EF', accent: '#DFBCD4', shape: 'cookie', shelfType: 'rack',
          origin: 'Vanilla bean royal icing and shortbread',
          flavor: 'Tender vanilla shortbread ghosts glazed in glossy white icing with sweet rosy cheeks.'
        },
        {
          code: 1304, id: 'caramel_apple', name: 'Orchard Spell (Caramel Dip Apple)', icon: '🍎', cost: 2.4, price: 6.0,
          color: '#E08279', accent: '#E4B56C', shape: 'lollipop', shelfType: 'rack',
          origin: 'Honeycrisp apples & sea salt caramel',
          flavor: 'Crisp orchard honeycrisp apple dipped in buttery sea-salt caramel on a wooden stick.'
        },
        {
          code: 1305, id: 'witch_brew', name: 'Cauldron & Co. (Fizzy Apple Brew)', icon: '🧪', cost: 3.2, price: 8.0,
          color: '#A594C8', accent: '#DCE5D7', shape: 'bottle', shelfType: 'fridge',
          origin: 'Spiced blackberry & cider fizzy drink',
          flavor: 'Sparkling twilight-plum apple cider steeped with sweet blackberries, star anise, and clove.'
        }
      ]
    },
    {
      id: 'christmas',
      name: 'Winter Holidays',
      unlockCost: 200,
      seasonal: 'christmas',
      color: '#6D928B',
      bg: '#D7EAE6',
      desc: 'Festive cocoa, gingerbread, and twinkling tree ornaments. (Limited edition - available during December only)',
      items: [
        {
          code: 1401, id: 'gingerbread', name: 'Nutmeg Hearth (Gingerbread Pal)', icon: '🍪', cost: 2.4, price: 6.0,
          color: '#C9966B', accent: '#FFFDF9', shape: 'cookie', shelfType: 'rack',
          origin: 'Molasses & warm ginger spiced cookie',
          flavor: 'Crisp-edged spiced molasses cookie piped with snowy vanilla icing and cute candy buttons.'
        },
        {
          code: 1402, id: 'candy_cane', name: 'North Star Sweets (Peppermint Canes)', icon: '🍬', cost: 1.8, price: 4.5,
          color: '#E88B8B', accent: '#FFFDF9', shape: 'candy', shelfType: 'rack',
          origin: 'Hand-twisted Oregon peppermint',
          flavor: 'Crisp red and white striped peppermint candy canes tied together with a festive bow.'
        },
        {
          code: 1403, id: 'hot_cocoa', name: 'Fireside Mug (Marshmallow Cocoa)', icon: '☕', cost: 3.2, price: 8.0,
          color: '#9C7A65', accent: '#FFFDF9', shape: 'can', shelfType: 'rack',
          origin: 'Velvet cacao & vanilla marshmallows',
          flavor: 'Warm, velvety Belgian hot chocolate topped with soft, pillowy vanilla marshmallows.'
        },
        {
          code: 1404, id: 'ornament', name: 'Tinsel & Pine (Glass Bauble)', icon: '🎄', cost: 4.0, price: 10.0,
          color: '#92B8A3', accent: '#E8D6C0', shape: 'apple', shelfType: 'rack',
          origin: 'Hand-blown frosted glass ornament made by local craftsmen',
          flavor: 'Delicate sage-frosted glass ornament painted with snowy garlands and an antique brass cap.'
        },
        {
          code: 1405, id: 'snowman_treat', name: 'Snowdrift Bakery (Frosty Meringue)', icon: '⛄', cost: 2.6, price: 6.5,
          color: '#F5F7FA', accent: '#E8A89E', shape: 'cupcake', shelfType: 'rack',
          origin: 'Whipped vanilla bean meringue cookie',
          flavor: 'Crisp, cloud-light vanilla meringue snowman piped with a cozy little scarf and tiny top hat.'
        }
      ]
    }
  ];

  const PRODUCT_MAP = {};
  PACKS.forEach(pack => {
    pack.items.forEach(item => {
      PRODUCT_MAP[item.id] = {
        ...item,
        packId: pack.id,
        packName: pack.name,
        packColor: pack.color,
        packBg: pack.bg
      };
    });
  });

  const UPGRADE_DEFS = [
    {
      id: 'checkoutSpeed',
      name: 'Express Register',
      desc: 'Upgrade barcode scanners and bagging counter for faster customer checkouts.',
      maxLevel: 6,
      baseCost: 85,
      costMult: 1.85,
      formatEffect: (lvl) => `${(1 + lvl * 0.35).toFixed(2)}x Scan Speed`
    },
    {
      id: 'appeal',
      name: 'Pastel Window Display',
      desc: 'Warm floral planters and window signage attract neighbors more frequently.',
      maxLevel: 6,
      baseCost: 95,
      costMult: 1.9,
      formatEffect: (lvl) => `Up to ${3 + lvl * 2} Shoppers`
    },
    {
      id: 'floorSize',
      name: 'Expand Floor Space',
      desc: 'Knock down the back wall to add more floor tiles for extra display shelves.',
      maxLevel: 7,
      baseCost: 300,
      costMult: 1.95,
      formatEffect: (lvl) => {
        const dims = getGridDimensions(lvl);
        return `${dims.cols} × ${dims.rows} Tiles`;
      }
    },
    {
      id: 'shelfCapacity',
      name: 'Deep Tiered Shelving',
      desc: 'Increase the maximum item capacity of every display shelf in your store.',
      maxLevel: 6,
      baseCost: 120,
      costMult: 1.95,
      formatEffect: (lvl) => `${12 + lvl * 4} Items / Shelf`
    },
    {
      id: 'autoRestock',
      name: 'Morning Stock Assistant',
      desc: 'A helpful clerk periodically replenishes shelves from your backroom inventory.',
      maxLevel: 5,
      baseCost: 140,
      costMult: 2.05,
      formatEffect: (lvl) => lvl === 0 ? 'Manual Only' : `Restocks every ${Math.max(1.5, 9 - lvl * 1.6).toFixed(1)}s`
    },
    {
      id: 'basketSize',
      name: 'Woven Market Baskets',
      desc: 'Roomy wicker baskets encourage shoppers to pick up more items per visit.',
      maxLevel: 5,
      baseCost: 160,
      costMult: 2.0,
      formatEffect: (lvl) => `Up to ${3 + lvl} Items / Visit`
    },
    {
      id: 'wholesaleDiscount',
      name: 'Supplier Co-op Contract',
      desc: 'Negotiate bulk discounts on all wholesale pantry crate orders.',
      maxLevel: 5,
      baseCost: 220,
      costMult: 2.1,
      formatEffect: (lvl) => lvl === 0 ? 'Standard Rates' : `-${lvl * 6}% Crate Cost`
    },
    {
      id: 'autoOrder',
      name: 'Smart Pantry Auto-Order',
      desc: 'Automatically orders +12 crates from suppliers when an unlocked item runs low.',
      maxLevel: 4,
      baseCost: 320,
      costMult: 2.25,
      formatEffect: (lvl) => lvl === 0 ? 'Manual Crates' : `Reorder < ${lvl * 6} Total`
    },
    {
      id: 'tipJar',
      name: 'Hospitality & Tip Jar',
      desc: 'Complimentary tea samples and warm service earn bonus tips on every checkout.',
      maxLevel: 5,
      baseCost: 450,
      costMult: 2.15,
      formatEffect: (lvl) => lvl === 0 ? 'No Bonus' : `+${lvl * 8}% Checkout Bonus`
    }
  ];

  function getGridDimensions(floorLevel) {
    return {
      cols: 7 + floorLevel,
      rows: 5 + Math.min(5, Math.floor((floorLevel + 1) * 0.75))
    };
  }

  return {
    PACKS,
    PRODUCT_MAP,
    UPGRADE_DEFS,
    getGridDimensions
  };
})();