/* Central product list. Fields: id, category, name, price, sizes, image, bestseller.
   category must match a page: "fan", "shorts", "player", "retro",
   "embroidered", "clearance". sizes: [] means out of stock (shows
   "Notify me" instead of "Add to cart"). image: path to a file in
   your images/ folder — subfolders are fine, e.g. "images/Retro/bayern-away.jpg" —
   leave "" if you don't have the photo yet, a placeholder box shows instead.
   bestseller: true shows the item in the homepage Bestsellers section. */

const PRODUCTS = [
  { id: 1, category: "fan", name: "Rossoneri '94 Home", price: 2499, sizes: ["S", "M", "L", "XL"], image: "", bestseller: true },
  { id: 2, category: "fan", name: "Merseyside Red Away", price: 1999, sizes: ["M", "L"], image: "", bestseller: false },
  { id: 3, category: "fan", name: "Blaugrana Third", price: 2199, sizes: [], image: "", bestseller: false },
  { id: 4, category: "fan", name: "Bavarian Home '01", price: 2299, sizes: ["S", "M", "L", "XL"], image: "", bestseller: false },

  { id: 5, category: "shorts", name: "Old Trafford Shorts Set", price: 2799, sizes: ["S", "M", "L"], image: "", bestseller: true },
  { id: 6, category: "shorts", name: "Canarinha Away Set", price: 2599, sizes: ["M", "L", "XL"], image: "", bestseller: false },
  { id: 7, category: "shorts", name: "Parisian Home Set", price: 2999, sizes: ["S", "M"], image: "", bestseller: false },

  { id: 8, category: "player", name: "Vecchia Signora Away", price: 4499, sizes: ["M", "L"], image: "", bestseller: false },
  { id: 9, category: "player", name: "Santiago Bernabeu Home", price: 4799, sizes: [], image: "", bestseller: false },
  { id: 10, category: "player", name: "Etihad Home", price: 4599, sizes: ["S", "M", "L", "XL"], image: "", bestseller: true },

  { id: 11, category: "retro", name: "Canarinha Home '98", price: 1599, sizes: ["S", "M", "L"], image: "", bestseller: false },
  { id: 12, category: "retro", name: "Bavarian Away '99", price: 1499, sizes: [], image: "", bestseller: false },

  { id: 13, category: "embroidered", name: "Custom Name + Number Home", price: 3299, sizes: ["S", "M", "L", "XL"], image: "", bestseller: false },
  { id: 14, category: "embroidered", name: "Custom Name + Number Away", price: 3399, sizes: ["M", "L"], image: "", bestseller: false },

  { id: 15, category: "clearance", name: "Old Trafford Away", price: 1699, sizes: ["S", "XL"], image: "", bestseller: false },
];
