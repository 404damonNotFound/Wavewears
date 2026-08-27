/* Central product list. Fields: id, category, name, price, sizes, image, bestseller.
   category must match a page: "fan", "sets", "player", "retro",
   "embroidered", "clearance". sizes: ["S","M","L","XL"] means out of stock (shows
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
    price: 799,
    sizes: ["S", "M", "L", "XL"],
    image: "images/Fan version/AJAX_3rd.jpeg",
    bestseller: false
  },
  {
    id: 2,
    category: "fan",
    name: "Arsenal Away",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/ARS_away.jpeg",
    bestseller: false
  },
  {
    id: 3,
    category: "fan",
    name: "Bayern Munich Home",
    price: 699,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/BAY_FV.jpeg",
    bestseller: false
  },
  {
    id: 4,
    category: "fan",
    name: "Chelsea Third",
    price: 699,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/CHE_3rd.jpeg",
    bestseller: false
  },
  {
    id: 5,
    category: "fan",
    name: "Chelsea Home FV",
    price: 699,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/CHE_FV.jpeg",
    bestseller: false
  },
  {
    id: 6,
    category: "fan",
    name: "Man city away",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/City_away.jpeg",
    bestseller: false
  },
  {
    id: 7,
    category: "fan",
    name: "City Third full sleeve",
    price: 849,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/City_third_full.jpeg",
    bestseller: false
  },
  {
    id: 8,
    category: "fan",
    name: "Man City Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/City_FV.jpeg",
    bestseller: false
  },
  {
    id: 9,
    category: "fan",
    name: "Man City Home Full Sleeve",
    price: 849,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/City_full.jpeg",
    bestseller: false
  },
  {
    id: 10,
    category: "fan",
    name: "Barcelona Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/FCB_FV.jpeg",
    bestseller: false
  },
  {
    id: 11,
    category: "fan",
    name: "Barcelona Away",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/FCB_away.jpeg",
    bestseller: true
  },
  {
    id: 12,
    category: "fan",
    name: "Juventus Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/JUV_FV.jpeg",
    bestseller: false
  },
  {
    id: 13,
    category: "fan",
    name: "Liverpool Away",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/LIV_away.jpeg",
    bestseller: false
  },
  {
    id: 14,
    category: "fan",
    name: "Liverpool Home Full Sleeve",
    price: 849,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/Liv_full.jpeg",
    bestseller: false
  },
  {
    id: 15,
    category: "fan",
    name: "PSG Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/PSG_FV.jpeg",
    bestseller: false
  },
  {
    id: 16,
    category: "fan",
    name: "Real Madrid Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/RM_FV.jpeg",
    bestseller: true
  },
  {
    id: 17,
    category: "fan",
    name: "Man United Home Full Sleeve",
    price: 849,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/UTD_full.jpeg",
    bestseller: false
  },
  {
    id: 20,
    category: "fan",
    name: "United Home",
    price: 699,
    sizes: ["S","M","L","XL"],
    image: "images/Fan version/UTD_FV.jpeg",
    bestseller: false
  },


  {
    id: 21,
    category: "sets",
    name: "United Home 2025",
    price: 799,
    sizes: ["S", "M", "L"],
    image: "images/Sets/utd25_home.jpeg",
    bestseller: true
  },
  {
    id: 22,
    category: "sets",
    name: "PSG Home Set",
    price: 799,
    sizes: ["S", "M"],
    image: "images/Sets/PSG_home.png",
    bestseller: false
  },

  {
    id: 23,
    category: "player",
    name: "Real Madrid Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/RM-home.jpeg",
    bestseller: false
  },
  {
    id: 24,
    category: "player",
    name: "Man City Home",
    price: 799,
    sizes: ["S", "M", "L", "XL"],
    image: "images/Player version/City-home.jpeg",
    bestseller: false
  },

  {
    id: 25,
    category: "player",   
    name: "Arsenal Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Arsenal-home.jpeg",
    bestseller: false
  },
  {
    id: 26,
    category: "player",
    name: "Barcelona 4th",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Barca-4th.jpeg",
    bestseller: false
  },
  {
    id: 27,
    category: "player",
    name: "Bayern Munich Away",
    price: 849,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Bayern-away.jpeg",
    bestseller: false
  },
  {
    id: 28,
    category: "player",
    name: "Bayern Munich Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Bayern-home.jpeg",
    bestseller: false
  },
  {
    id: 29,
    category: "player",
    name: "Chelsea Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Chelsea-home.jpeg",
    bestseller: false
  },
  {
    id: 30,
    category: "player",
    name: "Man City Away",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/City-away.jpeg",
    bestseller: false
  },
  {
    id: 31,
    category: "player",
    name: "Barcelona Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/FCB-home.jpeg",
    bestseller: false
  },
  {
    id: 32,
    category: "player",
    name: "Juventus Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Juve-home.jpeg",
    bestseller: false
  },
  {
    id: 33,
    category: "player",
    name: "Liverpool Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Liverpool-home.jpeg",
    bestseller: false
  },
  {
    id: 34,
    category: "player",
    name: "Real Madrid Third",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Madrid-3rd.jpeg",
    bestseller: false
  },
  {
    id: 35,
    category: "player",
    name: "AC Milan Away",
    price: 849,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Milan-away.jpeg",
    bestseller: false
  },
  {
    id: 36,
    category: "player",
    name: "AC Milan Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Milan-home.jpeg",
    bestseller: false
  },
  {
    id: 37,
    category: "player",
    name: "Portugal PN",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Portugal-PN.jpeg",
    bestseller: false
  },
  {
    id: 38,
    category: "player",
    name: "PSG Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/PSG-home.jpeg",
    bestseller: false
  },
  {
    id: 39,
    category: "player",
    name: "PSG Pre-Match",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/PSG-pre.jpeg",
    bestseller: false
  },
  {
    id: 40,
    category: "player",
    name: "Man United Away",
    price: 849,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Utd-away.jpeg",
    bestseller: false
  },
  {
    id: 41,
    category: "player", 
    name: "Man United Home",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Player version/Utd-home.jpeg",
    bestseller: false
  },

{
    id: 42,
    category: "sets",
    name: "Argentina Away Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Arg_away.png",
    bestseller: false
  },
  {
    id: 43,
    category: "sets",
    name: "Arsenal Away Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Ars_away.png",
    bestseller: false
  },
  {
    id: 44,
    category: "sets",
    name: "Arsenal Away Set 2027",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Ars_away27.png",
    bestseller: false
  },
  {
    id: 45,
    category: "sets",
    name: "Arsenal Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Ars_home.png",
    bestseller: false
  },
  {
    id: 46,
    category: "sets",
    name: "Barcelona Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Bar_home.jpeg",
    bestseller: false
  },
  {
    id: 47,
    category: "sets",
    name: "Bayern Munich Away Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Bay_away.jpeg",
    bestseller: false
  },
  {
    id: 48,
    category: "sets",
    name: "Chelsea Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Che_home.png",
    bestseller: false
  },
  {
    id: 49,
    category: "sets",
    name: "Man City Third Set 2025",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/City_25-3rd.jpeg",
    bestseller: false
  },
  {
    id: 50,
    category: "sets",
    name: "Borussia Dortmund Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Dor_home.png",
    bestseller: false
  },
  {
    id: 51,
    category: "sets",
    name: "England Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Eng_home.jpeg",
    bestseller: false
  },
  {
    id: 52,
    category: "sets",
    name: "Barcelona 125 Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/FCB_125.jpeg",
    bestseller: false
  },
  {
    id: 53,
    category: "sets",
    name: "Germany Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Ger_home.png",
    bestseller: false
  },
  {
    id: 54,
    category: "sets",
    name: "Inter Milan Away Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/IM_away.jpeg",
    bestseller: false
  },
  {
    id: 55,
    category: "sets",
    name: "Inter Milan Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Inter_home.png",
    bestseller: false
  },
  {
    id: 56,
    category: "sets",
    name: "Juventus Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Juv_home.png",
    bestseller: false
  },
  {
    id: 57,
    category: "sets",
    name: "Liverpool Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Liv_home.jpeg",
    bestseller: false
  },
  {
    id: 58,
    category: "sets",
    name: "AC Milan Home Set 2025",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Milan_25home.jpeg",
    bestseller: false
  },
  {
    id: 59,
    category: "sets",
    name: "AC Milan Away Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Milan_away.png",
    bestseller: false
  },
  {
    id: 60,
    category: "sets",
    name: "AC Milan Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Milan_home.png",
    bestseller: false
  },
  {
    id: 61,
    category: "sets",
    name: "Portugal Away Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Por_away.png",
    bestseller: false
  },
  {
    id: 62,
    category: "sets",
    name: "Portugal Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Por_home.png",
    bestseller: false
  },
  {
    id: 63,
    category: "sets",
    name: "Real Madrid Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/RM_home.jpeg",
    bestseller: false
  },
  {
    id: 64,
    category: "sets",
    name: "Spain Away Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Spa_away.png",
    bestseller: false
  },
  {
    id: 65,
    category: "sets",
    name: "Man United Home Set",
    price: 799,
    sizes: ["S","M","L","XL"],
    image: "images/Sets/Utd_home.png",
    bestseller: false
  },
  {
    id: 66,
    category: "retro",
    name: "AC Milan 06-07 Away",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/AC Milan 06-07 Away.png",
    bestseller: false
  },
  {
    id: 67,
    category: "retro",
    name: "AC Milan 06-07 Home Full sleeve",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/AC Milan 06-07 Home Full sleeve.png",
    bestseller: false
  },
  {
    id: 68,
    category: "retro",
    name: "AC Milan 09-10 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/AC Milan 09-10 Home.png",
    bestseller: false
  },
  {
    id: 69,
    category: "retro",
    name: "AC Milan 13-14 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/AC Milan 13-14 Home.png",
    bestseller: false
  },
  {
    id: 70,
    category: "retro",
    name: "Argentina 06 Home Full sleeve",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Argentina 06 Home Full sleeve.png",
    bestseller: false
  },
  {
    id: 71,
    category: "retro",
    name: "Argentina 2006 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Argentina 2006 Home.png",
    bestseller: false
  },
  {
    id: 72,
    category: "retro",
    name: "Argentina 2014 Away",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Argentina 2014 Away.png",
    bestseller: false
  },
  {
    id: 73,
    category: "retro",
    name: "Arsenal 05-06 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Arsenal 05-06 Home.png",
    bestseller: false
  },
  {
    id: 74,
    category: "retro",
    name: "Arsenal 2007-08 Away",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Arsenal 2007-08 Away.png",
    bestseller: false
  },
  {
    id: 75,
    category: "retro",
    name: "Arsenal 2007-08 Third",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Arsenal 2007-08 Third.png",
    bestseller: false
  },
  {
    id: 76,
    category: "retro",
    name: "Barcelona 2005-2006 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Barcelona 2005-2006 Home.png",
    bestseller: false
  },
  {
    id: 77,
    category: "retro",
    name: "Barcelona 2014-15 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Barcelona 2014-15 Home.png",
    bestseller: false
  },
  {
    id: 78,
    category: "retro",
    name: "Barcelona1499 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Barcelona1999 Home.png",
    bestseller: false
  },
  {
    id: 79,
    category: "retro",
    name: "Bayern 1998 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Bayern 1998 Home.png",
    bestseller: false
  },
  {
    id: 80,
    category: "retro",
    name: "Brazil 1998 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Brazil 1998 Home.png",
    bestseller: false
  },
  {
    id: 81,
    category: "retro",
    name: "Brazil 2002 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Brazil 2002 Home.png",
    bestseller: false
  },
  {
    id: 82,
    category: "retro",
    name: "Chelsea 2011-2012 Home UCL kit",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Chelsea 2011-2012 Home UCL kit.png",
    bestseller: false
  },
  {
    id: 83,
    category: "retro",
    name: "France 1998 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/France 1998 Home.png",
    bestseller: false
  },
  {
    id: 84,
    category: "retro",
    name: "France 2006 Away",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/France 2006 Away.png",
    bestseller: false
  },
  {
    id: 85,
    category: "retro",
    name: "Germany 2014 Away",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Germany 2014 Away.png",
    bestseller: false
  },
  {
    id: 86,
    category: "retro",
    name: "Germany 2014 WC Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Germany 2014 WC Home.png",
    bestseller: false
  },
  {
    id: 87,
    category: "retro",
    name: "Inter Milan 1997-98 Away",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Inter Milan 1997-98 Away.png",
    bestseller: false
  },
  {
    id: 88,
    category: "retro",
    name: "Liverpool 1993-1995 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Liverpool 1993-1995 Home.png",
    bestseller: false
  },
  {
    id: 89,
    category: "retro",
    name: "Man united 04-05 Third",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Man united 04-05 Third.png",
    bestseller: false
  },
  {
    id: 90,
    category: "retro",
    name: "Man United 09-10 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Man United 09-10 Home.png",
    bestseller: false
  },
  {
    id: 91,
    category: "retro",
    name: "Manchester United 06-07 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Manchester United 06-07 Home.png",
    bestseller: false
  },
  {
    id: 92,
    category: "retro",
    name: "Portugal 2012 Away",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Portugal 2012 Away.png",
    bestseller: false
  },
  {
    id: 93,
    category: "retro",
    name: "Real Madrid 2011-12 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Real Madrid 2011-12 Home.png",
    bestseller: false
  },
  {
    id: 94,
    category: "retro",
    name: "Real Madrid 2016-17 Away kit",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Real Madrid 2016-17 Away kit.png",
    bestseller: false
  },
  {
    id: 95,
    category: "retro",
    name: "Real Madrid 2017-18 Third",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Real Madrid 2017-18 Third.png",
    bestseller: false
  },
  {
    id: 96,
    category: "retro",
    name: "Spain 2010 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Spain 2010 Home.png",
    bestseller: false
  },
  {
    id: 97,
    category: "retro",
    name: "Sporting CP 2002-2003 Home",
    price: 1399,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/Sporting CP 2002-2003 Home.png",
    bestseller: false
  },
  {
    id: 98,
    category: "retro",
    name: "United 08 Away",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/United 08 Away.png",
    bestseller: true
  },
  {
    id: 99,
    category: "retro",
    name: "United 08 Home",
    price: 1499,
    sizes: ["S","M","L","XL"],
    image: "images/Retro/United 08 Home.png",
    bestseller: false
  },

];