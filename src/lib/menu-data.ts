export interface MenuItem {
  pt: string;
  en?: string;
  price: string;
  desc?: string;
  veg?: boolean;
}

export interface SubSection {
  scriptName: string;
  items: MenuItem[];
}

export interface MenuTab {
  id: string;
  tabLabel: string;
  portugueseName: string;
  scriptName: string;
  note?: string;
  hours?: string;
  price?: string;
  items?: MenuItem[];
  subSections?: SubSection[];
  sections?: { portugueseName: string; scriptName: string; items: MenuItem[] }[];
  isLunch?: boolean;
  lunchItems?: { name: string; desc?: string }[];
}

export const menuTabs: MenuTab[] = [
  {
    id: "starters",
    tabLabel: "Starters",
    portugueseName: "ENTRADAS",
    scriptName: "starters",
    items: [
      { pt: "FIGADOS DE GALINHA", en: "CHICKEN LIVERS", price: "R 75.00", desc: "Grilled chicken livers served in peri-peri or lemon butter and herb sauce." },
      { pt: "MOELAS DE GALINHA", en: "CHICKEN GIBLETS", price: "R 79.00", desc: "Chicken giblets stewed the traditional Portuguese way with tomato, onion, bay leaves, garlic and white wine." },
      { pt: "CHOURIÇO ASSADO", en: "GRILLED CHOURIÇO", price: "R 98.00", desc: "A traditional Portuguese smoked pork sausage, grilled on an open flame." },
      { pt: "TRINCHADO", en: "STEAK CUBES", price: "R 90.00", desc: "Matured cubes of A-grade fillet, pan fried and stewed in garlic, bay leaves, olives and red wine." },
      { pt: "TRINCHADO DE FRANGO", en: "CHICKEN CUBES", price: "R 75.00", desc: "Cubes of chicken fillet, pan fried and stewed in a creamy lemon and herb or peri peri sauce." },
      { pt: "RISSÓIS DE CAMARÃO", en: "PRAWN CAKES", price: "R 74.00", desc: "Three deep fried crumbed prawn turnovers with a spicy cream filling." },
      { pt: "LULAS GRELHADAS", en: "GRILLED CALAMARI", price: "R 85.00", desc: "Grilled tender Falklands calamari, served in peri-peri or lemon butter and herb sauce." },
      { pt: "AMÉIJOA À BOLHÁO DE PATO", en: "CLAMS", price: "R 95.00 (Seasonal)", desc: "Clams in a shell, cooked in olive oil, garlic, white wine, black pepper, sea salt, coriander and fresh lemon juice." },
      { pt: "CARACÓIS DE ALHO", en: "GARLIC SNAILS", price: "R 95.00", desc: "Prepared in a garlic and herb butter, sprinkled with parmesan cheese. Served with malba toast." },
      { pt: "MEXILHÕES", en: "MUSSEL POT", price: "R 94.00", desc: "Mussels cooked in a creamy garlic white wine, leek and dill sauce served with malba toast." },
      { pt: "CAMARÃO À ALHINHO", en: "GARLIC PRAWNS", price: "R 92.00", desc: "Prawns in the shell pan fried in olive oil, whole garlic, sea salt, lemon juice and a touch of chili." },
      { pt: "OSTRAS", en: "OYSTERS", price: "SQ", desc: "The classic way with fresh lemon, black pepper and tabasco on the side. Ask your waiter for the available selections." },
    ],
  },
  {
    id: "salads-soups",
    tabLabel: "Salads & Soups",
    portugueseName: "SALADAS & SOPA",
    scriptName: "salads & soups",
    sections: [
      {
        portugueseName: "SALADAS",
        scriptName: "salads",
        items: [
          { pt: "SALADA PORTUGUESA", en: "PORTUGUESE SALAD", price: "R 66.00", desc: "Garden fresh mixed green salad topped with tomatoes, olives, cucumber and onions, dressed with a Portuguese dressing.", veg: true },
          { pt: "SALADA DE GALINHA", en: "CAJUN CHICKEN SALAD", price: "R 115.00", desc: "Garden fresh mixed green salad topped with tomatoes, Cajun chicken breast, avocado and feta cheese. Served with a French salad dressing." },
          { pt: "SALADA DE SALMÃO FUMADO", en: "SMOKED SALMON SALAD", price: "R 149.00", desc: "Garden fresh mixed green salad topped with smoked salmon, avocado, capers and chunky cottage cheese. Served with a French salad dressing." },
          { pt: "SALADA DE CAMARÃO E LULAS", en: "PRAWN AND CALAMARI SALAD", price: "R 159.00", desc: "Grilled calamari, prawns and avocado topped in a Portuguese salad with a French salad dressing." },
          { pt: "SALADA DE ALCACHOFRA", en: "ARTICHOKE SALAD", price: "R 105.00", desc: "Marinated artichokes in white wine vinegar, mustard, garlic and olive oil. Topped with avo on a Portuguese salad. Served with a vinaigrette dressing.", veg: true },
          { pt: "FIGADO DE GALINHA E CHOURIÇO", en: "CHICKEN LIVER AND CHOURIÇO SALAD", price: "R 120.00", desc: "Grilled chicken livers and chouriço, topped with feta and avo on a Portuguese salad. Served with dressing." },
          { pt: "PRESUNTO E QUEIJO AZUL", en: "PARMA HAM AND BLUE CHEESE SALAD", price: "R 120.00", desc: "Salad topped with presunto, blue cheese and avo. Served with chef's mayo dressing." },
        ],
      },
      {
        portugueseName: "SOPA",
        scriptName: "soups",
        items: [
          { pt: "CALDO VERDE", en: "PORTUGUESE GREEN SOUP", price: "R 65.00", desc: "Traditional Portuguese soup made from kale, potatoes, chouriço, garlic & olive oil." },
          { pt: "SOPA DE CAMARÃO", en: "PRAWN SOUP", price: "R 75.00", desc: "Prawn soup flavoured with aromatics and finished with creme fresh." },
        ],
      },
    ],
  },
  {
    id: "chicken-lamb",
    tabLabel: "Chicken & Lamb",
    portugueseName: "PRATO PRINCIPAL",
    scriptName: "mains",
    note: "All mains are served with a side of your choice.",
    subSections: [
      {
        scriptName: "chicken",
        items: [
          { pt: "PREGO", en: "CHICKEN", price: "R 99.00", desc: "Tender chicken served in a Portuguese roll with traditional sauce." },
          { pt: "TRINCHADO", en: "CHICKEN TRINCAHDO", price: "R 110.00", desc: "Pan-fried tender chicken fillet cubes in our chef's garlic and beer sauce. (Served spicy on request)" },
          { pt: "ESPETADA DE FRANGO", en: "CHICKEN SKEWERS", price: "R 155.00", desc: "250g of chargrilled deboned chicken thighs skewered the Portuguese way with onions and bell peppers, in a peri-peri or lemon and herb basting." },
          { pt: "FRANGO", en: "CHICKEN", price: "R 195.00 Full / R 110.00 Half", desc: "Spring chicken chargrilled to perfection in a peri-peri or lemon and herb basting." },
          { pt: "FRANGO DESOSSADO", en: "DEBONED CHICKEN", price: "R 160.00", desc: "Char-grilled deboned chicken in a peri-peri or lemon and herb sauce." },
          { pt: "PEITOS DE FRANGO", en: "CHICKEN BREASTS", price: "R 99.00", desc: "Char-grilled chicken breast fillets cooked to perfection in a peri-peri or lemon and herb sauce." },
          { pt: "CARIL DE FRANGO", en: "CHICKEN CURRY", price: "R 99.00", desc: "Mozambican style chicken curry gently simmered in coconut milk and coriander. Served with white rice." },
        ],
      },
      {
        scriptName: "lamb",
        items: [
          { pt: "COSTELETAS DE CARNEIRO", en: "LAMB CHOPS", price: "R 230.00", desc: "Three 120g lamb chops chargrilled to perfection in our Portuguese basting." },
          { pt: "PERNIL DE CARNEIRO", en: "LAMB SHANK", price: "R 240.00", desc: "Slow cooked lamb shank in red wine, bay leaves, rosemary, carrots and celery. Served on a bed of crushed baby potatoes." },
          { pt: "CARIL DE BORREGO", en: "LAMB CURRY", price: "R 210.00", desc: "Deboned lamb cubes cooked in an aromatic curry sauce. Served with white rice, papadam and sambal." },
        ],
      },
    ],
  },
  {
    id: "pork-fish",
    tabLabel: "Pork & Fish",
    portugueseName: "PRATO PRINCIPAL",
    scriptName: "mains",
    note: "All mains are served with a side of your choice.",
    subSections: [
      {
        scriptName: "pork",
        items: [
          { pt: "ENTRECOSTO DE PORCO", en: "PORK LOIN RIBS", price: "R 185.00", desc: "450g succulent pork ribs basted in our barbecue sauce." },
          { pt: "COSTELETAS DE PORCO", en: "PORK CHOPS", price: "R 155.00", desc: "Two 200g grilled pork loin chops, drizzled in olive oil, chilli, salt and lemon juice." },
        ],
      },
      {
        scriptName: "fish",
        items: [
          { pt: "PEIXE", en: "LINE FISH", price: "SQ", desc: "Grilled line fish served with lemon or garlic butter sauce. Ask your waiter for your line fish selection." },
          { pt: "HAROCA DO CABO", en: "KINGKLIP", price: "R 195.00", desc: "Grilled kingklip served with lemon or garlic butter sauce. (Blackened on request)" },
          { pt: "LULAS GRELHADAS", en: "GRILLED CALAMARI", price: "R 182.00", desc: "Tender Falklands calamari grilled and served in peri-peri or lemon butter and herb sauce." },
          { pt: "CAMARÃO DA AVÓ", en: "PAN FRIED PRAWNS", price: "R 320.00", desc: "Half a kilo of queen prawns, pan fried in Mom's secret sauce. Served spicy or lemon and herb." },
          { pt: "CAMARÃO", en: "KING PRAWNS", price: "R 298.00", desc: "Butterflied king prawns basted in Mom's secret sauce. Served with lemon butter sauce." },
          { pt: "CARIL MOÇAMBICANO", en: "MOZAMBICAN CURRY", price: "R 185.00 Prawns / R 205.00 Crab", desc: "Traditional Mozambican curry made with prawns or crab, coconut milk, masala, coriander, ginger and garlic. Served with rice." },
          { pt: "PRATO DE MARINHEIRO", en: "SHELLFISH PLATTER", price: "R 420.00", desc: "Grilled calamari, medium prawns, queen prawns, king prawns, fish and mussels." },
          { pt: "PRATO DE CAPITAO", en: "SEAFOOD PLATTER", price: "R 920.00", desc: "Grilled lobster, calamari, king prawn, queen prawn, medium prawn, fish and mussels. Choice of two sides." },
        ],
      },
    ],
  },
  {
    id: "traditional",
    tabLabel: "Traditional",
    portugueseName: "PRATOS TRADICIONAIS",
    scriptName: "traditional dishes",
    items: [
      { pt: "SARDINHAS ASSADAS", en: "GRILLED SARDINES", price: "R 175.00", desc: "Sardines grilled with coarse salt. Served with onions, olives, roasted green peppers and potatoes." },
      { pt: "BACALHAU ASSADO", en: "GRILLED COD FISH", price: "R 295.00", desc: "Grilled in olive oil and garlic. Served with roasted green peppers, baby potatoes, olives, chick peas & a boiled egg." },
      { pt: "BACALHAU Á BRÁZ", en: "PAN FRIED COD FISH", price: "R 235.00", desc: "Flaked cod fish, pan-fried with olive oil, parsley, garlic and onions. Tossed with thinly cut chips and bound with egg. Served with a Portuguese side salad." },
      { pt: "BACALHAU COM NATAS", en: "BAKED COD FISH", price: "R 245.00", desc: "Flaked cod fish, baked with potatoes, onions, garlic, cream, nutmeg and mustard sauce. Topped with parmesan cheese." },
      { pt: "FEIJOADA", en: "PORK BEAN STEW", price: "R 175.00", desc: "Traditional stew of pork with chouriço, morcela, onions and red kidney beans. Served with rice." },
      { pt: "ARROZ DE MARISCO", en: "SEAFOOD RICE", price: "R 205.00", desc: "Spicy tomato rice with clams, calamari, prawns, white wine and fresh coriander." },
      { pt: "CARNE DE PORCO À ALENTEJANA", en: "PORK AND CLAMS", price: "R 165.00", desc: "Pork belly, chouriço and clams cooked in olive oil, white wine, garlic, pimentão and coriander. Served with cubed potatoes." },
    ],
  },
  {
    id: "pasta",
    tabLabel: "Pasta",
    portugueseName: "MASSA",
    scriptName: "pasta",
    note: "Choice of penne or linguine.",
    items: [
      { pt: "FRANGO COM CHOURIÇO", en: "CHICKEN AND CHOURIÇO", price: "R 120.00", desc: "Succulent chicken fillet cooked with chouriço, served in a tomato, sweet basil, celery and carrot sauce." },
      { pt: "FILÉ DE BIFE COM COGUMELO E AZEITONA", en: "BEEF FILLET, MUSHROOM AND OLIVE", price: "R 140.00", desc: "Matured cubes of A-grade fillet, pan fried and stewed in garlic, olives and mushrooms." },
      { pt: "LULAS COM CAMARÃO", en: "CALAMARI AND PRAWN", price: "R 159.00", desc: "Grilled calamari and deshelled medium prawns in a ruby port wine sauce." },
      { pt: "MARISCO", en: "SEAFOOD", price: "R 195.00", desc: "A selection of seafood cooked in a tomato, coriander and garlic sauce." },
      { pt: "SALMÃO", en: "SALMON", price: "R 190.00", desc: "Fresh salmon cooked in a creamy garlic, parmesan and dill sauce." },
    ],
  },
  {
    id: "combos",
    tabLabel: "Combos",
    portugueseName: "COMBINAÇÃO",
    scriptName: "combos",
    note: "All combos are served with a side of your choice.",
    items: [
      { pt: "FRANGO COM CAMARÃO", en: "CHICKEN AND PRAWN", price: "R 210.00", desc: "Grilled half spring chicken and six medium pan fried prawns in Mom's secret sauce." },
      { pt: "PEITOS DE GALINHA COM CAMARÃO", en: "CHICKEN FILLET AND PRAWN", price: "R 179.00", desc: "250g chargrilled chicken fillet and six medium deshelled prawns pan fried in Mom's secret sauce." },
      { pt: "ENTRECOSTO COM FRANGO", en: "RIBS AND CHICKEN", price: "R 215.00", desc: "Succulent 300g grilled pork loin ribs and grilled half spring chicken." },
      { pt: "ENTRECOSTO COM CAMARÃO", en: "RIBS AND PRAWN", price: "R 220.00", desc: "300g grilled loin ribs and six medium pan fried prawns in Mom's secret sauce." },
      { pt: "BIFE E CAMARÃO", en: "STEAK AND PRAWN", price: "R 210.00", desc: "250g fillet steak and six medium deshelled prawns in a ruby port wine sauce." },
      { pt: "CAMARÃO À ALHINHO COM COSTELETAS", en: "GARLIC PRAWNS & LAMB CHOPS", price: "R 245.00", desc: "Three 120g grilled lamb loin chops and six medium prawns pan fried in garlic." },
      { pt: "CAMARÃO À ALHINHO COM COSTELETAS", en: "GARLIC PRAWNS & PORK CHOPS", price: "R 165.00", desc: "Two 200g grilled pork loin chops and six medium prawns pan-fried in olive oil, whole garlic, sea salt, lemon juice and a touch of chili." },
      { pt: "GRELHADO MISTO", en: "MIX GRILL", price: "R 225.00", desc: "Chouriço, calamari and grilled half spring chicken served with lemon and herb or peri-peri sauce." },
      { pt: "LULAS COM CAMARÃO", en: "CALAMARI AND PRAWN", price: "R 230.00", desc: "Grilled calamari tubes and six medium deshelled prawns served with Mom's secret sauce. (Served spicy on request)" },
      { pt: "PESCADA COM CAMARÃO", en: "HAKE AND PRAWN", price: "R 179.00", desc: "Grilled hake and six medium pan-fried prawns. Served with lemon and herb or peri-peri sauce." },
      { pt: "PESCADA COM LULAS E CAMARÃO", en: "HAKE, CALAMARI AND PRAWN", price: "R 190.00", desc: "Grilled hake, grilled calamari tubes and four medium pan-fried prawns with lemon and herb or peri-peri sauce." },
      { pt: "KINGKLIP COM CAMARÃO", en: "KINGKLIP AND PRAWN", price: "R 220.00", desc: "Grilled kingklip and six medium pan-fried prawns. With lemon and herb or peri-peri sauce." },
      { pt: "KINGKLIP COM LULAS E CAMARÃO", en: "KINGKLIP, CALAMARI AND PRAWN", price: "R 285.00", desc: "Grilled kingklip, grilled calamari tubes and four medium pan-fried prawns with lemon and herb or peri-peri sauce." },
      { pt: "GAMBAS À ALHINHO COM PEIXE", en: "GARLIC PRAWNS AND FISH", price: "SQ", desc: "Grilled line fish of the day, topped with six medium prawns deshelled fried in olive oil, garlic, chili, sea salt and fresh lemon juice." },
    ],
  },
  {
    id: "sides",
    tabLabel: "Sides",
    portugueseName: "PRATOS LATERAIS",
    scriptName: "sides",
    items: [
      { pt: "BATATAS FRITAS", en: "FLAT CUT POTATO CHIPS", price: "R 35.00" },
      { pt: "BATATA DOCE", en: "SWEET POTATOES", price: "R 30.00" },
      { pt: "BATATAS NOVAS", en: "BABY POTATOES", price: "R 28.00" },
      { pt: "ARROZ DE TOMATE", en: "TOMATO RICE", price: "R 30.00" },
      { pt: "ARROZ DE MANTEIGA", en: "WHITE RICE", price: "R 28.00" },
      { pt: "MILHO FRITO", en: "FRIED CUBED MIELIE MEAL", price: "R 25.00" },
      { pt: "SALADA PORTUGUESA", en: "PORTUGUESE SIDE SALAD", price: "R 28.00" },
      { pt: "VEGETAIS", en: "STIR FRY VEG", price: "R 35.00" },
    ],
  },
  {
    id: "sauces",
    tabLabel: "Sauces",
    portugueseName: "MOLHOS",
    scriptName: "sauces",
    items: [
      { pt: "MUSHROOM AND OLIVE SAUCE", price: "R 30.00" },
      { pt: "MADAGASCAN PEPPER SAUCE", price: "R 30.00" },
      { pt: "PORT WINE SAUCE", price: "R 30.00" },
      { pt: "MONKEY GLAND SAUCE", price: "R 30.00" },
      { pt: "BLUE CHEESE SAUCE", price: "R 30.00" },
      { pt: "GARLIC SAUCE", price: "R 30.00" },
    ],
  },
  {
    id: "desserts",
    tabLabel: "Desserts",
    portugueseName: "SOBREMESAS",
    scriptName: "desserts",
    items: [
      { pt: "PUDIN FLAN", en: "CRÈME CARAMEL", price: "R 49.00", desc: "A custard tart baked with condensed milk and vanilla extract, topped with a salted caramel sauce. Served with fresh cream or vanilla ice-cream." },
      { pt: "PAVLOVA DE AVELÃ", en: "HAZELNUT PAVLOVA", price: "R 82.00", desc: "Our delicious version of the meringue based traditional Portuguese dessert, flavoured with hazelnut & filled with dark chocolate & kahlua cream." },
      { pt: "MOUSSE DE CHOCOLATE", en: "CHOCOLATE MOUSSE", price: "R 60.00", desc: "A sweet and light mass of whipped chocolate mousse served with fresh cream or vanilla ice-cream." },
      { pt: "LEITE CREME", en: "CRÈME BRÛLÉE", price: "R 62.00", desc: "Portuguese style crème brûlée, flavoured with vanilla and cinnamon, topped with caramelised sugar." },
      { pt: "BOLO DE QUEIJO", en: "CHOCOLATE CHEESE CAKE", price: "R 82.00", desc: "Cream cheese layered with tennis biscuits, crispy mint chocolate, and sherry. Coated in Nutella." },
      { pt: "BOLO DE DIA", en: "CAKE OF THE DAY", price: "SQ", desc: "Please ask your waiter for the cake selection of the day." },
      { pt: "GELADO", en: "ICE-CREAM", price: "R 45.00", desc: "Creamy vanilla ice-cream topped with our home-made chocolate fudge sauce or home-made salted caramel sauce." },
    ],
  },
  {
    id: "lunch",
    tabLabel: "Lunch Menu",
    portugueseName: "THE LUNCH MENU",
    scriptName: "the lunch menu",
    hours: "Monday – Saturday | 12:00 – 15:00",
    price: "R99 per person",
    isLunch: true,
    lunchItems: [
      { name: "CHARGRILLED CHICKEN FILLET", desc: "Served with a side of your choice." },
      { name: "MOZAMBICAN CHICKEN CURRY" },
      { name: "TENDER CUT PEPPER RUMP", desc: "Served with a side of your choice." },
      { name: "FILLET AND MUSHROOM PASTA", desc: "Penne or linguine." },
      { name: "TRINCHADO", desc: "Beef or chicken / choice of side." },
      { name: "GRILLED CAJUN CHICKEN SALAD" },
      { name: "GRILLED PORK LOIN CHOPS", desc: "Served with a side of your choice." },
      { name: "ESPETADA", desc: "Beef or chicken / choice of side." },
    ],
  },
];
