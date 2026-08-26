/* Central product list. Fields: id, category, name, price, sizes, image, bestseller.
   category must match a page: "fan", "shorts", "player", "retro",
   "embroidered", "clearance". sizes: [] means out of stock (shows
   "Notify me" instead of "Add to cart"). image: path to a file in
   your images/ folder — subfolders are fine, e.g. "images/Retro/bayern-away.jpg" —
   leave "" if you don't have the photo yet, a placeholder box shows instead.
   bestseller: true shows the item in the homepage Bestsellers section. */
//wavewears\images\Fan version

const PRODUCTS = [

  {
    id: 1,
    category: "fan",
    name: "AJAX Third FV",
    price: 749,
    sizes: ["S", "M", "L", "XL"],
    image: "images/Fan version/AJAX_3rd.jpeg",
    bestseller: false
  },
  {
    id: 2,
    category: "fan",
    name: "Arsenal Away",
    price: 749,
    sizes: ["M", "L"],
    image: "images/Fan version/ARS_away.jpeg",
    bestseller: false
  },
  {
    id: 3,
    category: "fan",
    name: "Bayern Munich Home",
    price: 699,
    sizes: ["M", "L"],
    image: "images/Fan version/BAY_FV.jpeg",
    bestseller: false
  },
  {
    id: 4,
    category: "fan",
    name: "Chelsea Third",
    price: 699,
    sizes: ["M", "L"],
    image: "images/Fan version/CHE_3rd..jpeg",
    bestseller: false
  },
  {
    id: 5,
    category: "fan",
    name: "Chelsea Home FV",
    price: 699,
    sizes: ["M", "L"],
    image: "images/Fan version/CHE_FV.jpeg",
    bestseller: false
  },
  {
    id: 6,
    category: "fan",
    name: "Man city away",
    price: 749,
    sizes: ["M", "L"],
    image: "images/Fan version/City_away.jpeg",
    bestseller: false
  },
  {
    id: 7,
    category: "fan",
    name: "City Third full sleeve",
    price: 849,
    sizes: ["M", "L"],
    image: "images/Fan version/City_3rd_full",
    bestseller: false
  },
  {
    id: 8,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 9,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 10,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 11,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 12,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 13,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 14,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 15,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 16,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 17,
    category: "fan",
    name: "Merseyside Red Away",
    price: 1999,
    sizes: ["M", "L"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 18,
    category: "fan",
    name: "Blaugrana Third",
    price: 2199,
    sizes: [],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 19,
    category: "fan",
    name: "Bavarian Home '01",
    price: 2299,
    sizes: ["S", "M", "L", "XL"],
    image: "images/Fan version/",
    bestseller: false
  },
  {
    id: 20,
    category: "fan",
    name: "United Home",
    price: 699,
    sizes: ["M", "L"],
    image: "images/Fan version/UTD_FV.jpeg",
    bestseller: false
  },


  {
    id: 5,
    category: "shorts",
    name: "Old Trafford Shorts Set",
    price: 2799,
    sizes: ["S", "M", "L"],
    image: "",
    bestseller: true
  },
  {
    id: 6,
    category: "shorts",
    name: "Canarinha Away Set",
    price: 2599,
    sizes: ["M", "L", "XL"],
    image: "",
    bestseller: false
  },
  {
    id: 7,
    category: "shorts",
    name: "Parisian Home Set",
    price: 2999,
    sizes: ["S", "M"],
    image: "",
    bestseller: false
  },

  {
    id: 8,
    category: "player",
    name: "Vecchia Signora Away",
    price: 4499,
    sizes: ["M", "L"],
    image: "",
    bestseller: false
  },
  {
    id: 9,
    category: "player",
    name: "Santiago Bernabeu Home",
    price: 4799,
    sizes: [],
    image: "",
    bestseller: false
  },
  {
    id: 10,
    category: "player",
    name: "Etihad Home",
    price: 4599,
    sizes: ["S", "M", "L", "XL"],
    image: "",
    bestseller: true
  },

  {
    id: 11,
    category: "retro",
    name: "Canarinha Home '98",
    price: 1599,
    sizes: ["S", "M", "L"],
    image: "",
    bestseller: false
  },
  {
    id: 12,
    category: "retro",
    name: "Bavarian Away '99",
    price: 1499,
    sizes: [],
    image: "",
    bestseller: false
  },

  {
    id: 13,
    category: "embroidered",
    name: "Custom Name + Number Home",
    price: 3299,
    sizes: ["S", "M", "L", "XL"],
    image: "",
    bestseller: false
  },
  {
    id: 14,
    category: "embroidered",
    name: "Custom Name + Number Away",
    price: 3399,
    sizes: ["M", "L"],
    image: "",
    bestseller: false
  },

  {
    id: 15,
    category: "clearance",
    name: "Old Trafford Away",
    price: 1699,
    sizes: ["S", "XL"],
    image: "",
    bestseller: false
  },
];