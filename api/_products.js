// Text for the /products/<id> pages. The key is the item id in the database.
// Rates are not written here: api/product.js adds the saved rate.
// facts: [label, value]; "items" lists every form of the product that is priced on the page.
const a = (u, t) => `<a class="ext" href="${u}">${t}</a>`;
const ul = (l) => `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>`;

export const PRODUCTS = {
  chokar: {
    name: "Chokar (Wheat Bran)", ur: "چوکر", img: "/img/p/chokar.webp", items: ["chokar"], cat: "byproducts",
    title: "Chokar Price in Karachi (Wheat Bran 34 kg) | AB Trader",
    h1: "Chokar (Wheat Bran) Price in Karachi",
    desc: "Chokar (wheat bran) rate in Karachi per 34 kg bori from AB Trader, Bhains Colony. Protein, fibre and energy values, buying tips and WhatsApp order.",
    lead: "AB Trader sells chokar (wheat bran) wholesale in 34 kg bori from Bhains Colony, Karachi. It is a bran feed with about 15–16% protein, used in the daily wanda of cows and buffaloes.",
    facts: [["Dry matter", "87%"], ["Protein (CP)", "15.9%"], ["Fat", "3.9%"], ["Crude fibre", "10.4%"], ["NDF fibre", "39.8%"], ["Energy (TDN)", "78.1%"]], source: "TMR Pakistan Feed Library",
    body: `<h2>What to check when you buy chokar</h2>${ul(["<strong>Bag weight:</strong> our bori is 34 kg. Other sellers may use a different weight, so compare the rate per kg.", "<strong>Dryness:</strong> good chokar is dry, light and flaky. Refuse damp or lumpy bags.", "<strong>Purity:</strong> too much fine dust, sand or husk can mean it has been mixed."])}
<h2>How it is used</h2><p>Mix chokar with grain for energy, khal or soybean meal for protein, and a ${a("/products/mineral-mix", "mineral mix")} for calcium. See our ${a("/blog/chokar-wheat-bran-guide", "chokar feeding guide")} for amounts.</p>`,
    ro: "Chokar gandum ka chilka hai. AB Trader Bhains Colony Karachi mein 34 kg ki bori milti hai. Khareedte waqt fi kg rate, wazan aur khushki zaroor check karein.",
    faq: [["What is the weight of one bori of chokar?", "One bori of chokar at AB Trader is 34 kg."]],
  },
  "banola-khal": {
    name: "Banola Khal (Cottonseed Cake)", ur: "بنولہ کھل", img: "/img/p/banola-khal.jpg", items: ["banola-khal"], cat: "protein",
    title: "Banola Khal Price in Karachi (Cottonseed Cake) | AB Trader",
    h1: "Banola Khal (Cottonseed Cake) Price in Karachi",
    desc: "Banola khal (cottonseed cake) rate per kg in Karachi from AB Trader, Bhains Colony. About 23% protein, fat and fibre values, safety tips and WhatsApp order.",
    lead: "AB Trader sells banola khal (cottonseed cake) per kg from Bhains Colony, Karachi. It gives protein, fat and fibre together, so it is widely used for milking buffaloes and cows.",
    facts: [["Dry matter", "93.5%"], ["Protein (CP)", "23.0%"], ["Fat", "9.5%"], ["Crude fibre", "26.2%"], ["NDF fibre", "50.3%"], ["Energy (TDN)", "63.4%"]], source: "UVAS",
    body: `<h2>What to check when you buy khal</h2>${ul(["<strong>Dryness:</strong> break a piece. It should be dry inside, with no mould.", "<strong>Smell:</strong> a musty or sour smell means poor storage.", "<strong>Protein:</strong> compare the cost per kg of protein, not only the rate per kg."])}
<h2>Use it safely</h2>${ul(["Damp khal can carry aflatoxin, which can pass into milk. Never feed mouldy khal, and ask your vet about a toxin binder.", "Do not give banola khal to young calves without a vet's advice, because it contains gossypol.", "Change to a new khal slowly, over 7 to 10 days."])}
<p>Not sure which khal to buy? Read ${a("/blog/banola-khal-vs-sarso-khal-vs-soybean-meal", "banola khal vs sarso khal vs soybean meal")}.</p>`,
    ro: "Banola khal mein protein, chikna'i aur resha teeno hote hain, is liye doodh wali bhains aur gaaye ke liye aam istemal hoti hai. Khal khushk honi chahiye. Phaphoondi lagi khal kabhi na khilayein.",
    faq: [["How much protein is in banola khal?", "AB Trader lists banola khal at 23.0% protein, with UVAS as the source. Values change from lot to lot."]],
  },
  "soybean-meal": {
    name: "Soybean Meal", ur: "سویابین میل", img: "/img/p/soybean-meal.webp", items: ["soybean-meal"], cat: "protein",
    title: "Soybean Meal Price in Karachi, Pakistan | AB Trader",
    h1: "Soybean Meal Price in Karachi",
    desc: "Soybean meal rate per kg in Karachi from AB Trader, Bhains Colony. About 48% protein for dairy and feed mills, nutrient values and WhatsApp order.",
    lead: "AB Trader sells soybean meal per kg from Bhains Colony, Karachi, for dairy farms, feed mills and traders. With about 48% protein, it has the most protein of the meals and khals we list.",
    facts: [["Dry matter", "87.9%"], ["Protein (CP)", "48%"], ["Fat", "1.9%"], ["Crude fibre", "6.8%"], ["NDF fibre", "16.6%"], ["Energy (TDN)", "84.3%"]], source: "TMR Pakistan",
    body: `<h2>When soybean meal is worth it</h2>${ul(["High-milk cows and buffaloes that need more protein in a small amount of feed.", "Rations where the fodder is low in protein.", "Feed mills that need a steady, high-protein ingredient."])}
<h2>Compare the real cost</h2><p>Soybean meal costs more per kg than khal, but it also carries more protein. Divide the rate by the protein share to compare. Our ${a("/blog/banola-khal-vs-sarso-khal-vs-soybean-meal", "protein comparison guide")} shows how, and the free ${a("/balancing", "Feed Balancing")} tool finds the cheapest mix.</p>`,
    ro: "Soybean meal mein taqreeban 48% protein hota hai. Zyada doodh wale janwaron aur feed mills ke liye munasib hai. Rate ka muqabla protein ke hisaab se karein, sirf fi kg rate se nahi.",
    faq: [["How much protein is in soybean meal?", "AB Trader lists soybean meal at about 48% protein. Values change from lot to lot."]],
  },
  makai: {
    name: "Makai (Maize)", ur: "مکئی", img: "/img/p/makai.webp", items: ["makai", "makai-dalya", "makai-powder"], cat: "grains",
    title: "Makai Price in Karachi (Maize, Dalya, Powder) | AB Trader",
    h1: "Makai (Maize) Price in Karachi: Whole, Dalya and Powder",
    desc: "Makai (maize) rate per kg in Karachi from AB Trader: whole makai, makai dalya and makai powder for cattle feed. Energy and protein values, WhatsApp order.",
    lead: "AB Trader sells makai (maize) for animal feed in three forms: whole grain, dalya (cracked) and powder (ground). Makai is mainly an energy feed, with about 88% TDN and 9% protein.",
    facts: [["Dry matter", "87.3%"], ["Protein (CP)", "9.1%"], ["Fat", "4.0%"], ["Crude fibre", "2.2%"], ["NDF fibre", "10.6%"], ["Energy (TDN)", "88.1%"]], source: "feed-grade average composition, whole maize",
    body: `<h2>Whole, dalya or powder?</h2>${ul(["<strong>Whole makai:</strong> stores well, but cows and buffaloes digest cracked or ground grain better.", "<strong>Makai dalya:</strong> cracked grain, a common choice for milking animals.", "<strong>Makai powder:</strong> mixes evenly into wanda. It also ferments faster in the rumen, so do not give a lot in one feed."])}
<h2>How it is used</h2><p>Makai gives energy but little protein. Balance it with ${a("/products/soybean-meal", "soybean meal")} or ${a("/products/banola-khal", "banola khal")}, and add ${a("/products/chokar", "chokar")} for fibre. See an example mix in our ${a("/blog/milking-buffalo-feed-guide", "milking buffalo guide")}.</p>`,
    ro: "Makai taaqat (energy) wali feed hai. AB Trader par sabut makai, makai dalya aur makai powder teeno milte hain. Doodh wale janwaron ke liye dalya aam pasand hai. Protein ke liye khal ya soybean meal saath milayein.",
    faq: [["Which makai is best for milking animals?", "Makai dalya (cracked maize) is a common choice, because cows and buffaloes digest cracked grain better than whole grain."]],
  },
  "mineral-mix": {
    name: "Mineral Mix", ur: "منرل مکس", img: "/img/p/mineral-mix.jpg", items: ["mineral-mix"], cat: "additives",
    title: "Mineral Mix for Cows and Buffaloes, Karachi Price | AB Trader",
    h1: "Mineral Mix for Cows and Buffaloes: Price in Karachi",
    desc: "Mineral mix rate per kg in Karachi from AB Trader, Bhains Colony, for dairy cows and buffaloes. Why animals need it, how to use it and WhatsApp order.",
    lead: "AB Trader sells mineral mix per kg for dairy cows and buffaloes from Bhains Colony, Karachi. It adds minerals that grain, chokar and fodder often do not supply in the right balance.",
    facts: [], source: "",
    body: `<h2>Why milking animals need minerals</h2>${ul(["Milk carries out calcium and phosphorus every day, and the ration has to replace them.", "Chokar and grains are high in phosphorus but low in calcium.", "A lack of minerals can show up as less milk, weak bones or poor fertility. Ask your vet if you see these signs."])}
<h2>How to use it</h2>${ul(["Follow the amount on the product label. Our example dairy mix uses 2 kg in every 100 kg of wanda.", "Mix it evenly, so every animal gets its share.", "Do not add extra on top of other mineral products without advice. Too much of some minerals is harmful."])}
<p>Ask us on WhatsApp for the composition of the current stock. We also sell ${a("/products#additives", "DCP, salt, feed grade soda, toxin binder and bypass fat")}. See the full example in our ${a("/blog/milking-buffalo-feed-guide", "milking buffalo guide")}.</p>`,
    ro: "Doodh ke sath calcium aur phosphorus rozana nikalte hain, is liye doodh wale janwar ko mineral mix ki zaroorat hoti hai. Miqdaar label ke mutabiq dein aur wande mein achi tarah milayein.",
    faq: [["How much mineral mix should I add to wanda?", "Follow the product label. Our example dairy mix uses 2 kg of mineral mix in 100 kg of wanda."]],
  },
};
