/* Central product list. Edit prices, names, tags, and categories here —
   every page pulls from this one file. category must match a page:
   "fan", "shorts", "player", "embroidered", "clearance" */

const PRODUCTS = [
  { id: 1, name: "Rossoneri '94 Home", club: "AC Milan", price: 2499, category: "fan", tags: ["retro", "home", "serie a"] , inStock: true },
  { id: 2, name: "Merseyside Red Away", club: "Liverpool", price: 1999, category: "fan", tags: ["away", "prem", "current"] , inStock: true },
  { id: 3, name: "Blaugrana Third", club: "Barcelona", price: 2199, category: "fan", tags: ["third", "la liga", "current"] , inStock: false },
  { id: 4, name: "Bavarian Home '01", club: "Bayern Munich", price: 2299, category: "fan", tags: ["retro", "home", "bundesliga"] , inStock: true },

  { id: 5, name: "Old Trafford Shorts Set", club: "Man United", price: 2799, category: "shorts", tags: ["home", "prem", "current"] , inStock: true },
  { id: 6, name: "Canarinha Away Set", club: "Brazil NT", price: 2599, category: "shorts", tags: ["retro", "away", "national"] , inStock: true },
  { id: 7, name: "Parisian Home Set", club: "PSG", price: 2999, category: "shorts", tags: ["home", "ligue 1", "current"] , inStock: true },

  { id: 8, name: "Vecchia Signora Away", club: "Juventus", price: 4499, category: "player", tags: ["away", "serie a", "current", "player issue"] , inStock: true },
  { id: 9, name: "Santiago Bernabeu Home", club: "Real Madrid", price: 4799, category: "player", tags: ["home", "la liga", "current", "player issue"] , inStock: false },
  { id: 10, name: "Etihad Home", club: "Man City", price: 4599, category: "player", tags: ["home", "prem", "current", "player issue"] , inStock: true },

  { id: 11, name: "Custom Name + Number Home", club: "AC Milan", price: 3299, category: "embroidered", tags: ["home", "serie a", "personalised"] , inStock: true },
  { id: 12, name: "Custom Name + Number Away", club: "Liverpool", price: 3399, category: "embroidered", tags: ["away", "prem", "personalised"] , inStock: true },
  { id: 13, name: "Custom Badge + Number Third", club: "Barcelona", price: 3499, category: "embroidered", tags: ["third", "la liga", "personalised"] , inStock: true },

  { id: 14, name: "Bavarian Away '99", club: "Bayern Munich", price: 1499, category: "clearance", tags: ["retro", "away", "bundesliga", "sale"] , inStock: false },
  { id: 15, name: "Old Trafford Away", club: "Man United", price: 1699, category: "clearance", tags: ["away", "prem", "sale"] , inStock: true },
  { id: 16, name: "Canarinha Home '98", club: "Brazil NT", price: 1599, category: "clearance", tags: ["retro", "home", "national", "sale"] , inStock: true },
];
