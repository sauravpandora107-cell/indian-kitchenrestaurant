// Menu for Indian Kitchen & Bar – from the restaurant's printed TAKEAWAY MENY (photos on the Google Maps listing).
// Used both for showing the menu and for online orders (pickup / drive-through).
// Loaded into MySQL by `npm run db:seed` (or `npm run db:seed -- --reset-menu` to replace an existing menu).
// After seeding, the menu is managed from the admin panel – this file is only the starting point.
// Allergens: G=Gluten/hvete, N=Cashewnøtter, E=Egg, L=Melk/laktose, ML=Mandel, SE=Sennep, SK=Skalldyr, S=Soya
// opt = customer chooses spice level + allergies (all main dishes are served with rice)

const categories = [
  { name: 'Forretter', name_en: 'Starters', note: '', note_en: '' },
  { name: 'Suppe', name_en: 'Soup', note: '', note_en: '' },
  { name: 'Barnemeny', name_en: "Children's menu", note: '', note_en: '' },
  { name: 'Gryteretter', name_en: 'Curries',
    note: 'Velg kylling (Kr 199,-), lam (Kr 219,-) eller svinekjøtt (Kr 179,-). Serveres med ris.',
    note_en: 'Choose chicken (NOK 199), lamb (NOK 219) or pork (NOK 179). Served with rice.' },
  { name: 'Sjømat gryte', name_en: 'Seafood curry', note: 'Serveres med ris.', note_en: 'Served with rice.' },
  { name: 'Grillet retter', name_en: 'Grill dishes',
    note: 'Serveres med varm spesiell saus (L/G), ris og salat. Velg styrke på sausen.',
    note_en: 'Served with a hot special sauce (L/G), rice and salad. Choose the strength of the sauce.' },
  { name: 'Vegetar gryte', name_en: 'Vegetable curry', note: 'Serveres med ris.', note_en: 'Served with rice.' },
  { name: 'Nanbrød', name_en: 'Naan bread', note: 'Alle nanbrød inneholder gluten og laktose.', note_en: 'All naan bread contains gluten and lactose.' },
  { name: 'Tilbehør', name_en: 'Sides', note: '', note_en: '' },
  { name: 'Drikke', name_en: 'Drinks', note: '', note_en: '' },
  { name: 'Dessert', name_en: 'Dessert', note: '', note_en: '' },
];

const items = [];
const add = (cat, o) => items.push({ cat, code: '', variant: '', allergens: '', desc: '', opt: false, ...o });

// Forretter
[['1', 'Onion Ring', '', 75, 'Løkringer panert i kikertmel, rismel og krydder, frityrstekt i wok.'],
 ['2', 'Samosa', 'G', 75, 'Grønnsaker, løk, poteter og krydder rullet i tynt deigark.'],
 ['3', 'Prawn Pakoda', '', 85, 'Krydrede reker med urter, panert i kikertmel, rismel og krydder, stekt i wok.'],
 ['4', 'Chicken Pakoda', '', 85, 'Innbakte kyllingbiter, panert i kikertmel med urter og krydder.']]
  .forEach(([code, name, allergens, price, desc]) => add('Forretter', { code, name, allergens, price, desc }));

// Suppe
add('Suppe', { code: '1', name: 'Chicken Soup', allergens: 'L', price: 85, desc: 'Små kyllingbiter i kyllingkraft med urter, krydder og krem.' });
add('Suppe', { code: '2', name: 'Linsesuppe', allergens: 'L', price: 85, desc: 'Deilig linsesuppe fra Sør-India laget av gule linser, urter, milde indiske krydder og krem.' });

// Barnemeny
add('Barnemeny', { code: 'B1', name: 'Pølse og pommes frites', price: 65, desc: 'Sausage and French fries.' });
add('Barnemeny', { code: 'B2', name: 'Pommes frites', allergens: 'S/L', price: 45, desc: 'French fries.' });

// Gryteretter – Kylling K.n = 199, Lam L.n = 219, Svinekjøtt P.n = 179 (no number 13)
[[1, 'Tikka Masala', 'L', 'Stekte kjøttbiter med urter, løk, paprika, tomatsaus, krydder og fløte.'],
 [2, 'Mushroom', 'L/N', 'Stekte kjøttbiter kokt med sopp, krydder, urter, cashewnøttpuré-saus og fløte.'],
 [3, 'Saus 11', 'L/N', 'Stekte kjøttbiter kokt med en eksotisk kombinasjon av krydder, saus, kokos, cashewnøttpuré og fløte.'],
 [4, 'Bhuna', '', 'Sterke stekte kjøttbiter kokt med urter, løk, tomat, krydder og saus.'],
 [5, 'Mango', 'L/N', 'Stekte kjøttbiter kokt med urter, krydder, mango, cashewnøttpuré-saus og fløte.'],
 [6, 'Butter', 'L/N', 'Stekte kjøttbiter med spesiell cashewnøttpuré, urte-tomatsaus, krydder og fløte.'],
 [7, 'Palak', 'L', 'Stekt kjøtt kokt med spinat, urtesaus, krydder og fløte.'],
 [8, 'Korma', 'L/N', 'Stekte kjøttbiter kokt i saus med cashewnøttpuré og fløte.'],
 [9, 'Vindaloo', 'L', 'Stekte kjøttbiter kokt i en spesiell saus med urter og krydder fra Goa i Vest-India.'],
 [10, 'Jalfrezi', 'L', 'Stekte kjøttbiter kokt med løk, paprika, urter, krydder, tomatsaus og fløte.'],
 [11, 'Madras', 'L', 'Stekte kjøttbiter kokt med urter, løk, tomat og krydder i kokosbasert saus fra Sør-India.'],
 [12, 'Garlic Butter', 'L/G', 'Stekte kjøttbiter kokt med hakket hvitløk, løk, paprika og fløte- og krydderbasert saus.'],
 [14, 'Achari Masala', 'L', 'Stekte kjøttbiter kokt i karri-masala-yoghurtsaus med tradisjonelle hjemmelagde achari-krydder.'],
 [15, 'Kolhapuri', 'SE', 'Stekte kjøttbiter kokt med urter og eksotiske krydder i kolhapuri-saus.'],
 [16, 'Sabzi', '', 'Stekte kjøttbiter kokt sammen med grønnsaker i karrisaus med urter og krydder.'],
 [17, 'Kadai', '', 'Stekt og kokt kjøtt med løk, paprika, urter, krydder og indisk tomatsaus.'],
 [18, 'Rogan Josh', '', 'Kjøttbiter stekt og kokt med urter, krydder, tomatpuré og spesiell kashmiri rød chili.'],
 [19, 'Do Pyaza', '', 'Stekte kjøttbiter tilberedt med urter, krydder og tykk saus.'],
 [20, 'Xacuti', '', 'Tradisjonell karrirett fra Goa med kokos, krydderblanding og tamarind.']]
  .forEach(([n, name, allergens, desc]) => {
    add('Gryteretter', { code: 'K' + n, name, variant: 'Kylling', allergens, price: 199, desc, opt: true });
    add('Gryteretter', { code: 'L' + n, name, variant: 'Lam', allergens, price: 219, desc, opt: true });
    add('Gryteretter', { code: 'P' + n, name, variant: 'Svinekjøtt', allergens, price: 179, desc, opt: true });
  });

// Sjømat gryte
[['S1', 'Prawn Curry', 'SK', 239, 'Reker kokt med urter, masala-karrisaus og krydder.'],
 ['S2', 'Fish Curry', '', 239, 'Fisk kokt med urter og masala-karrisaus.'],
 ['S3', 'Fish Masala', 'S', 219, 'Fisk kokt med grønn og rød paprika og løk, stekt med eksotisk bangla-karri.'],
 ['S4', 'Chilli Garlic Prawn', 'L', 239, 'Reker stekt med chili, hakket hvitløk, løk, paprika, fløte og krydderbasert saus.']]
  .forEach(([code, name, allergens, price, desc]) => add('Sjømat gryte', { code, name, allergens, price, desc, opt: true }));

// Grillet retter
[['G1', 'Chicken Tikka', 'L/E', 289, 'Kyllingbiter marinert i en krydret yoghurtblanding og grillet.'],
 ['G2', 'Garlic Chicken (Haryali)', 'L/E', 289, 'Kyllingbiter marinert i puré av urter, hvitløk, ingefær, grønn chili, krydder og tykk yoghurt.'],
 ['G3', 'Malai Chicken', 'L/E/N', 289, 'Kyllingbiter marinert i aromatiske krydder, litt urter, pisket krem og kremost, grillet.'],
 ['G4', 'Achari Chicken', 'L/E/SE', 289, 'Benfri kylling marinert i yoghurt, urter og spesielle achari-krydder.'],
 ['G5', 'Lamb Tikka', 'L', 299, 'Mørt lam marinert i en krydret urte- og yoghurtblanding og grillet.'],
 ['G6', 'Pork Garlic Burra', 'L', 299, 'Mørt svinekjøtt marinert i en krydret urte- og yoghurtblanding og grillet.'],
 ['G7', 'Mixed Grill', 'L', 329, 'Blanding av alle grillede retter.']]
  .forEach(([code, name, allergens, price, desc]) => add('Grillet retter', { code, name, allergens, price, desc, opt: true }));

// Vegetar gryte
[['V1', 'Mixed Vegetable Curry', '', 185, 'Blandede grønnsaker kokt med urter, krydder og karrisaus.'],
 ['V2', 'Miloni Tarkari', 'L', 199, 'Blandede grønnsaker kokt med urter, krydder, Bombay-spinatkarrisaus og krem.'],
 ['V3', 'Dal Makhani', 'L', 185, 'Hel urad dal, røde kidneybønner og chana dal, langtidskokt med urter, krydder, tomat-smørsaus og krem.'],
 ['V4', 'Chana Masala', '', 185, 'Kokte kikerter i karrisaus med løk, tomat, urter og krydder.'],
 ['V5', 'Vegetable Korma', 'L/N', 199, 'Blandede grønnsaker tilberedt i en fyldig karri-cashewnøttsaus og fløte.'],
 ['V6', 'Palak Paneer', 'L', 199, 'Indisk cottage cheese i spinatkarrisaus og fløte.'],
 ['V7', 'Chana Paneer', 'L', 199, 'Kokte kikerter og indisk cottage cheese i krydret karrisaus.'],
 ['V8', 'Mutter Paneer', 'N/L', 199, 'Grønne erter og cottage cheese i krydret karrisaus med cashewnøttpuré og fløte.'],
 ['V9', 'Paneer Makhani', 'N/L', 199, 'Cottage cheese med spesiell cashewnøttpuré, tomatsaus, krydder og krem.']]
  .forEach(([code, name, allergens, price, desc]) => add('Vegetar gryte', { code, name, allergens, price, desc, opt: true }));

// Nanbrød (all contain gluten + lactose; the nut naan also cashew + almond per its ingredients)
[['1', 'Nan', 39, 'G/L', ''], ['2', 'Chilli & Garlic Nan', 49, 'G/L', ''], ['3', 'Garlic Nan', 45, 'G/L', ''],
 ['4', 'Cheese Nan', 55, 'G/L', ''], ['5', 'Koriander Nan', 45, 'G/L', ''],
 ['6', 'Nøtter Nan', 70, 'G/L/N/ML', 'Cashewnøtter, rosiner, kokos, mandler, smør og sukker.']]
  .forEach(([code, name, price, allergens, desc]) => add('Nanbrød', { code, name, allergens, price, desc }));

// Tilbehør
[['1', 'Green Salad', '', 59, ''], ['2', 'Mint Chutney', 'L', 25, ''], ['3', 'Mango Chutney', '', 25, ''],
 ['4', 'Achar (Pickle)', 'SE', 25, ''], ['5', 'Tamarind Chutney', '', 25, ''], ['6', 'Papad', '', 25, ''],
 ['7', 'Raita', 'L', 49, 'Perfekt til krydret mat. Yoghurtdipp med agurk, løk, tomat og krydder.']]
  .forEach(([code, name, allergens, price, desc]) => add('Tilbehør', { code, name, allergens, price, desc }));

// Drikke
add('Drikke', { code: '1', name: 'Mango Lassi', allergens: 'L', price: 55, desc: 'Mango og yoghurt – passer godt til maten, og er sunt også.' });
['Cola', 'Cola Zero', 'Fanta', 'Solo', 'Sprite', '7up', 'Eplemost', 'Pepsi Max', 'Mineralvann']
  .forEach((variant) => add('Drikke', { name: 'Mineralvann / Brus', variant, price: 45 }));

// Dessert
add('Dessert', { code: 'D1', name: 'Gulab Jamun', allergens: 'L/G', price: 70, desc: 'Kuler av inndampet melk, frityrstekt og dyppet i sukkersirup.' });
add('Dessert', { code: 'D2', name: 'Oreo Dream Cake', allergens: 'G/L', price: 90, desc: 'Lag av mørk sjokolade.' });

module.exports = { categories, items };
