import type { Dict } from "./types";

/* ------------------------------------------------------------------------- */
/*  English content. Keep the same shape as ar.ts — the type will tell you    */
/*  if something is missing.                                                  */
/* ------------------------------------------------------------------------- */

export const en: Dict = {
  meta: {
    title: "Ahwa — a downtown Cairo coffee house since 1957",
    description:
      "Coffee on the fire, mint tea in a glass, and the same marble table since 1957. Ahwa, on the corner of Abdel Khalek Tharwat, downtown Cairo.",
  },
  brand: { name: "أهوة", latin: "AHWA", since: "Since 1957", tagline: "Coffee house · Downtown Cairo" },
  nav: { home: "Home", menu: "Menu", story: "The story", gallery: "Gallery", visit: "Visit" },
  ui: {
    switchTo: "العربية",
    seeMenu: "See the menu",
    findUs: "How to find us",
    book: "Save a table",
    openMaps: "Open the map",
    call: "Call us",
    seeAll: "See all",
    all: "All",
    menu: "Menu",
    hours: "Hours",
    address: "Address",
    phone: "Phone",
    email: "Email",
    backHome: "Back to the coffee house",
  },
  hero: {
    eyebrow: "Downtown · Cairo · Since 1957",
    lines: ["Coffee on the fire,", "and a place", "to sit."],
    intro:
      "Ahwa has stood on the same corner since 1957. We roast every morning, the mint tea is still made in a glass, and the table you sit at has been sat at for sixty years.",
    openToday: "Open today from 6am",
    stamp: { top: "Since", mid: "1957", bottom: "Downtown" },
    photoNote: "the corner",
  },
  marquee: ["Roasted here", "Tea in a glass", "Marble tables", "Backgammon", "Since 1957", "Downtown Cairo"],
  intro: {
    label: "About the place",
    title: "One cup of coffee, sixty years on the same corner",
    paragraphs: [
      "Hag Abdel Hamid opened Ahwa in 1957 with two tables and a copper pot. Today there are eight tables, the same pot, and the same corner table for whoever wants to read alone.",
      "We are not a coffee shop that sells drinks. We are a place people sit in. No loud music, nobody hurrying you, and the cup is on the table before you have finished asking.",
    ],
    stats: [
      { value: "1957", label: "Doors opened" },
      { value: "8", label: "Tables" },
      { value: "6am", label: "The roast starts" },
      { value: "2am", label: "Last order" },
    ],
  },
  signatures: {
    label: "What we are known for",
    title: "Three things to order first",
    intro: "The menu is short on purpose. What we like, we make every day; what we don't, we tell you we don't have.",
    items: [
      {
        name: "Turkish coffee",
        desc: "Our own roast, cooked on hot sand, served with a glass of water.",
        price: 25,
        badge: "Most ordered",
      },
      {
        name: "Mint tea",
        desc: "Koshary tea and fresh mint, in a glass warmed before it is poured.",
        price: 20,
        badge: "Everyone's order",
      },
      {
        name: "Basbousa",
        desc: "Semolina, coconut and syrup, cut warm from the tray.",
        price: 40,
        badge: "Goes early",
      },
    ],
  },
  menu: {
    eyebrow: "The menu",
    title: "Everything we make, written down",
    intro: "Four sections, one kitchen. When something runs out it runs out: the batches are small and the demand is not.",
    sections: [
      {
        id: "coffee",
        title: "Coffee",
        note: "The beans are roasted here every morning. If you take it plain, say so.",
        dishes: [
          { name: "Turkish coffee", desc: "Plain, medium or sweet, cooked on the sand.", price: 25, badge: "Most ordered" },
          { name: "French coffee", desc: "Finely ground beans, brewed on steam.", price: 35 },
          { name: "Coffee with milk", desc: "Turkish coffee with boiled milk, extra sugar if you like.", price: 40 },
          { name: "Cardamom coffee", desc: "Turkish coffee with cardamom ground in with the beans.", price: 30, tag: "New" },
          { name: "Espresso", desc: "One shot, small cup, a glass of water.", price: 30 },
        ],
      },
      {
        id: "drinks",
        title: "Not coffee",
        note: "Everything is made to order, so give us four minutes.",
        dishes: [
          { name: "Mint tea", desc: "Koshary tea and fresh mint, in a glass.", price: 20, badge: "Everyone's order" },
          { name: "Tea with milk", desc: "Boiled tea and milk, sugar on the side.", price: 30 },
          { name: "Karkade", desc: "Hibiscus, hot or iced, depending on the weather.", price: 25 },
          { name: "Sahlab", desc: "Thick sahlab, cinnamon and nuts on top.", price: 45 },
          { name: "Fenugreek", desc: "Freshly ground fenugreek with honey.", price: 30 },
          { name: "Cinnamon milk", desc: "Boiled milk with cinnamon, sweetened with honey.", price: 35 },
        ],
      },
      {
        id: "food",
        title: "Light food",
        note: "Cooked on the fire in the kitchen behind the counter, never in a microwave.",
        dishes: [
          { name: "Foul and ta'meya", desc: "A bowl of foul with oil and chilli, four ta'meya, baladi bread.", price: 55, badge: "Breakfast" },
          { name: "Feteer meshaltet", desc: "With clarified butter, honey or old cheese.", price: 75 },
          { name: "Eggs with basterma", desc: "Eggs, onion and basterma, in the pan.", price: 65, tag: "Spicy" },
          { name: "White cheese and tomato", desc: "White cheese, tomato and chilli, warm bread.", price: 45 },
          { name: "Eggs with milk", desc: "Eggs beaten with milk, browned in butter.", price: 50 },
        ],
      },
      {
        id: "sweet",
        title: "Sweet",
        note: "Made in-house every morning. When the tray is empty, that is the menu.",
        dishes: [
          { name: "Basbousa", desc: "Semolina, coconut and syrup, cut warm.", price: 40, badge: "Goes early" },
          { name: "Om Ali", desc: "In a clay dish, with nuts and milk poured over.", price: 60 },
          { name: "Rice pudding", desc: "Thick rice pudding, served cold.", price: 35 },
          { name: "Konafa", desc: "Konafa with cheese, browned to order.", price: 70 },
        ],
      },
    ],
    notes: {
      title: "Good to know",
      items: [
        "Prices are in Egyptian pounds and include service.",
        "Cash or wallet. No cards.",
        "Tell us about allergies before you order.",
        "The shisha stopped in 2019. That decision is not coming back.",
      ],
    },
  },
  story: {
    eyebrow: "The story",
    title: "The man who sat at table four",
    paragraphs: [
      "Hag Abdel Hamid opened Ahwa in 1957 with two tables and a copper pot on the corner of Abdel Khalek Tharwat. He used to say coffee is not a trade, it is a place to sit, and that a man drinking standing up is not a customer.",
      "Sixty years later the place is on the same corner, and the marble table in the corner is the same table. Table four was where a poet wrote every morning, and to this day nobody sits there unless the room is full.",
      "We do not change things to be fashionable. We replaced the chairs when they wore out, we put in fans, and we left the rest alone: the beans, the mint, the glass, and the man pouring the tea.",
    ],
    quote: "The coffee goes cold. The sitting does not.",
    quoteBy: "Hag Abdel Hamid, 1962",
    values: [
      { title: "Roasted here", text: "Green beans come from the Attaba market and are roasted behind the counter every morning." },
      { title: "On the fire", text: "No espresso machine makes Turkish coffee. A pot, hot sand, and a hand that knows when to lift it." },
      { title: "A table to sit at", text: "Nobody gets your table until you leave. Stay, and order again." },
    ],
  },
  gallery: {
    eyebrow: "Gallery",
    title: "The place, in the morning",
    intro: "Photographs from Ahwa: the light through the window at seven, the beans roasting, and the tables before they fill.",
    shots: [
      { src: "/images/hero.jpg", alt: "The corner of the coffee house in warm light", caption: "The corner, 7am", ratio: "portrait" },
      { src: "/images/turkish.jpg", alt: "A copper pot and a cup of Turkish coffee", caption: "The pot, first cup", ratio: "square" },
      { src: "/images/dallah.jpg", alt: "Brass coffee pots on a shelf", caption: "The old pots", ratio: "portrait" },
      { src: "/images/mint.jpg", alt: "Mint tea poured into a glass", caption: "Mint tea", ratio: "square" },
      { src: "/images/backgammon.jpg", alt: "A backgammon board and cassette tapes", caption: "The backgammon corner", ratio: "landscape" },
      { src: "/images/warm.jpg", alt: "The room in low light", caption: "The room after sunset", ratio: "landscape" },
      { src: "/images/baklava.jpg", alt: "A plate of sweet pastries", caption: "The sweet tray, morning", ratio: "portrait" },
      { src: "/images/night.jpg", alt: "The shopfront at night", caption: "The front, 11pm", ratio: "portrait" },
    ],
  },
  visit: {
    eyebrow: "Visit",
    title: "Come and sit with us",
    intro: "We are on the corner of Abdel Khalek Tharwat, two minutes from Talaat Harb square. Look for the brass sign and the pot in the window.",
    addressLines: ["7 Abdel Khalek Tharwat", "Downtown, Cairo"],
    hours: [
      { days: "Saturday – Thursday", time: "6:00 – 02:00" },
      { days: "Friday", time: "8:00 – 02:00" },
    ],
    phone: "+20 2 2574 1180",
    email: "salam@ahwa.cafe",
    note: "Cash or wallet. The corner table can be held if you call us a day ahead.",
    mapTitle: "The corner of Abdel Khalek Tharwat",
    mapCta: "Open the map",
  },
  footer: {
    note: "A demo site built as a design template. Every name, price and address here is invented.",
    madeBy: "Template by",
  },
};
