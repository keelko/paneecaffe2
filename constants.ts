import { Product, Extra } from './types';

export const RESTAURANT_ADDRESS = "Via Pasquale Stanislao Mancini 13, 83031 Ariano Irpino (AV)";

export const DELIVERY_FEE = 3;

export const REMOVABLE_INGREDIENTS = ['formaggio', 'bacon', 'insalata', 'pomodoro', 'cipolla', 'cetrioli'];

export const EXTRAS_BURGER: Extra[] = [
    { name: 'Bacon', price: 1 },
    { name: 'Doppio Formaggio', price: 1 },
    { name: 'Doppio Hamburger', price: 4 },
];

export const EXTRAS_SAUCES: Extra[] = [
    { name: 'Ketchup', price: 0 },
    { name: 'Maionese', price: 0 },
    { name: 'Barbecue', price: 0 },
    { name: 'Cetriolini', price: 1 },
];

export const FRY_SAUCES: Extra[] = [
    { name: 'Ketchup', price: 0 },
    { name: 'Maionese', price: 0 },
    { name: 'Barbecue', price: 0 },
];

export const DRINKS: Product[] = [
  { id: 101, name: "Coca Cola", price: 0, description: "33cl", image: "https://i.imgur.com/I39zBFO.png", category: 'drink', isDrink: true },
  { id: 102, name: "Fanta", price: 0, description: "33cl", image: "https://i.imgur.com/kgcxxR1.png", category: 'drink', isDrink: true },
  { id: 103, name: "Sprite", price: 0, description: "33cl", image: "https://i.imgur.com/SBHwZQ7.png", category: 'drink', isDrink: true },
  { id: 104, name: "Estathé Limone", price: 0, description: "33cl", image: "https://i.imgur.com/mAxJlOq.png", category: 'drink', isDrink: true },
  { id: 108, name: "Estathé Pesca", price: 0, description: "33cl", image: "https://i.imgur.com/evKbSj3.png", category: 'drink', isDrink: true },
  { id: 105, name: "Birra Castello", price: 0, description: "33cl", image: "https://i.imgur.com/jDzSoLh.png", category: 'drink', isDrink: true },
  { id: 106, name: "Acqua Naturale", price: 0, description: "33cl", image: "https://i.imgur.com/w8aQbQc.png", category: 'drink', isDrink: true },
  { id: 107, name: "Acqua Frizzante", price: 0, description: "33cl", image: "https://i.imgur.com/cPU8HfW.png", category: 'drink', isDrink: true },
];

export const PRODUCTS: Product[] = [
  // Hamburger
  {
    id: 1, name: "Classico", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, provola, insalata, pomodoro e bacon.",
    image: "https://i.imgur.com/lfr748L.png",
    ingredients: ["Hamburger di Manzo", "Provola (formaggio)", "Insalata", "Pomodoro", "Bacon"],
  },
  {
    id: 2, name: "Cheeseburger", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, cheddar, bacon, cipolla caramellata, insalata e pomodoro.",
    image: "https://i.imgur.com/HLsIWkf.png",
    ingredients: ["Hamburger di Manzo", "Cheddar (formaggio)", "Bacon", "Cipolla caramellata", "Insalata", "Pomodoro"],
  },
  {
    id: 3, name: "Signore degli Anelli", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, provola, bacon, anelli di cipolla, maionese e salsa bbq.",
    image: "https://i.imgur.com/jBrbC85.png",
    ingredients: ["Hamburger di Manzo", "Provola (formaggio)", "Bacon", "Anelli di Cipolla", "Maionese", "Salsa BBQ"],
  },
  {
    id: 4, name: "Smash Classic", price: 10, menuPrice: 15, category: 'hamburger',
    description: "Doppio smashburger da 90g, provola, cipolla caramellata, bacon e cavolo alla senape.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Doppio Smashburger 90g", "Provola (formaggio)", "Cipolla Caramellata", "Bacon", "Cavolo alla Senape"],
  },
  {
    id: 5, name: "Smash American", price: 10, menuPrice: 15, category: 'hamburger',
    description: "Doppio smashburger da 90g, cheddar, crispy bacon, cetriolini e salsa cane's.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Doppio Smashburger 90g", "Cheddar (formaggio)", "Crispy Bacon", "Cetriolini", "Salsa Cane's"],
  },
  {
    id: 6, name: "Smash Pork", price: 12, menuPrice: 17, category: 'hamburger',
    description: "Smashburger da 90g, pulled pork, cheddar, bacon e salsa cane's.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Smashburger 90g", "Pulled Pork", "Cheddar (formaggio)", "Bacon", "Salsa Cane's"],
  },
  
  // Sandwiches di Maiale
  {
    id: 7, name: "Hot Dog", price: 7, menuPrice: 12, category: 'sandwich-maiale',
    description: "Wurstel di maiale affumicato, cheddar, bacon, ketchup o senape.",
    image: "https://i.imgur.com/glsyTCF.png",
    ingredients: ["Wurstel di Maiale Affumicato", "Cheddar (formaggio)", "Bacon", "Ketchup o Senape"],
  },
  {
    id: 8, name: "Big Pork", price: 10, menuPrice: 15, category: 'sandwich-maiale',
    description: "Maialino cotto a bassa temperatura in forno a legna, cheddar e bacon.",
    image: "https://i.imgur.com/UU4X8Wu.png",
    ingredients: ["Maialino a bassa temperatura", "Cheddar (formaggio)", "Bacon"],
  },
  {
    id: 9, name: "Pork Mustard", price: 10, menuPrice: 15, category: 'sandwich-maiale',
    description: "Maialino cotto a bassa temperatura nella birra e rub, cavolo alla senape.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Maialino cotto nella birra", "Cavolo alla Senape"],
  },
  
  // Sandwiches di Pollo
  {
    id: 10, name: "Pec Chicken", price: 8, menuPrice: 13, category: 'sandwich-pollo',
    description: "Petto di pollo panato e fritto, provola, insalata e tzatziki.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Petto di Pollo Panato", "Provola (formaggio)", "Insalata", "Tzatziki"],
  },
  {
    id: 11, name: "Chicken Crunch", price: 10, menuPrice: 15, category: 'sandwich-pollo',
    description: "Pollo alla paprika pastellato e fritto, insalata, stealth fries e salsa allo yogurt.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Pollo alla Paprika", "Insalata", "Stealth Fries", "Salsa allo Yogurt"],
  },
  {
    id: 12, name: "Pol - Corn", price: 10, menuPrice: 15, category: 'sandwich-pollo',
    description: "Pollo impanato nei corn flakes, salsa yogurt, pomodoro, insalata e salsa sweet chili.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Pollo impanato nei Corn Flakes", "Salsa Yogurt", "Pomodoro", "Insalata", "Salsa Sweet Chili"],
  },

  // Vegetariano
  {
    id: 13, name: "Vegetariano", price: 9, menuPrice: 14, category: 'veggy',
    description: "Melanzana dorata e fritta, provola panata e fritta, datterino bruciacchiato e maionese al basilico.",
    image: "https://i.imgur.com/tIYW0rW.png",
    ingredients: ["Melanzana dorata e fritta", "Provola panata e fritta (formaggio)", "Datterino bruciacchiato", "Maionese al basilico"],
  },

  // Menu Kids & Junior
  {
    id: 14, name: "Menù Kids", price: 10, category: 'kids-junior',
    description: "Miniburger, ketchup, maionese, patatine fritte e bibita.",
    image: "https://picsum.photos/seed/menukids/600/400",
    ingredients: ["Miniburger", "Ketchup", "Maionese", "Patatine Fritte", "Bibita"],
  },
  {
    id: 15, name: "Menù Junior", price: 10, category: 'kids-junior',
    description: "Hamburger, cheddar, bacon, patatine fritte, ketchup/maionese e bibita.",
    image: "https://picsum.photos/seed/menujunior/600/400",
    ingredients: ["Hamburger", "Cheddar (formaggio)", "Bacon", "Patatine Fritte", "Ketchup/Maionese", "Bibita"],
  },

  // Chips
  {
    id: 16, name: "Patate Classiche", price: 4, category: 'chips',
    description: "Porzione di patatine fritte classiche.",
    image: "https://i.imgur.com/ywR7B4G.png",
  },
  {
    id: 17, name: "Patate Bacon e Cheddar", price: 6, category: 'chips',
    description: "Patatine fritte con bacon croccante e cheddar fuso.",
    image: "https://picsum.photos/seed/chipsbacon/600/400",
  },
  {
    id: 18, name: "Patate Pulled Pork e Cheddar", price: 8, category: 'chips',
    description: "Patatine fritte con pulled pork, cheddar fuso e salsa bbq.",
    image: "https://picsum.photos/seed/chipspulled/600/400",
  },

  // Starter
  {
    id: 19, name: "Alette di Pollo Fritte", price: 5, category: 'starter',
    description: "6 Pezzi di alette di pollo croccanti e saporite.",
    image: "https://picsum.photos/seed/alette/600/400",
  },
  {
    id: 20, name: "Nuggets di Pollo", price: 5, category: 'starter',
    description: "6 Pezzi di bocconcini di pollo panati e fritti.",
    image: "https://picsum.photos/seed/nuggets/600/400",
  },
  {
    id: 21, name: "Anelli di Cipolla e Salsa Crispy", price: 5, category: 'starter',
    description: "8 Pezzi di anelli di cipolla in pastella con salsa crispy.",
    image: "https://picsum.photos/seed/cipollaanelli/600/400",
  },
  {
    id: 22, name: "Baby Crunch", price: 6, category: 'starter',
    description: "6 Pezzi di stick di pollo panati e fritti con salsa cane's.",
    image: "https://picsum.photos/seed/babycrunch/600/400",
  },

  // Box
  {
    id: 23, name: "Baby Crunch Box", price: 8, category: 'box',
    description: "Stick di pollo panati e fritti, patatine fritte, anelli di cipolla e salsa cane's.",
    image: "https://picsum.photos/seed/babybox/600/400",
  },
  {
    id: 24, name: "Chicken Box", price: 14, category: 'box',
    description: "Componi la tua box scegliendo 3 tipi di pollo: Alette (5pz), Nuggets (5pz), Baby crunch (5pz), Stick di pollo ai corn flakes (5pz). Comprende salse cane's, tzatziki, bbq.",
    image: "https://i.imgur.com/dAHbcNK.jpeg",
  },

  // Dolci
  {
    id: 25, name: "Donuts", price: 2, category: 'dolci',
    description: "Ciambella fritta e glassata, vari gusti disponibili.",
    image: "https://i.imgur.com/sXk8UTp.png",
  },
  
  // Bibite standalone
  { id: 29, name: "Acqua Naturale", price: 1, description: "Naturale 33cl", image: "https://i.imgur.com/w8aQbQc.png", category: 'drink', isDrink: true },
  { id: 35, name: "Acqua Frizzante", price: 1, description: "Frizzante 33cl", image: "https://i.imgur.com/cPU8HfW.png", category: 'drink', isDrink: true },
  { id: 30, name: "Coca Cola", price: 2, description: "33cl", image: "https://i.imgur.com/I39zBFO.png", category: 'drink', isDrink: true },
  { id: 31, name: "Fanta", price: 2, description: "33cl", image: "https://i.imgur.com/kgcxxR1.png", category: 'drink', isDrink: true },
  { id: 32, name: "Sprite", price: 2, description: "33cl", image: "https://i.imgur.com/SBHwZQ7.png", category: 'drink', isDrink: true },
  { id: 33, name: "Estathé Limone", price: 2, description: "33cl", image: "https://i.imgur.com/mAxJlOq.png", category: 'drink', isDrink: true },
  { id: 36, name: "Estathé Pesca", price: 2, description: "33cl", image: "https://i.imgur.com/evKbSj3.png", category: 'drink', isDrink: true },
  { id: 34, name: "Birra Castello", price: 2, description: "33cl", image: "https://i.imgur.com/jDzSoLh.png", category: 'drink', isDrink: true },
];