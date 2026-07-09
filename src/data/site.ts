/**
 * Dreamette Dinsmore central site data.
 * Update business details, hours, menu items, and specials here.
 */

export const business = {
  name: "Dreamette Dinsmore",
  tagline: "Jacksonville's Northside scoop of joy",
  address: {
    street: "6755 Dunn Ave Suite 325",
    city: "Jacksonville",
    state: "FL",
    zip: "32219",
    full: "6755 Dunn Ave Suite 325, Jacksonville, FL 32219",
  },
  instagram: {
    handle: "@dreamette.dinsmore",
    url: "https://www.instagram.com/dreamette.dinsmore",
  },
  award: "Jax Best Ice Cream 2025 · News4JAX",
  awardStory: {
    url: "https://www.news4jax.com/jax-best/2025/11/04/jaxbest-2025-dont-sleep-on-this-winner-dreamette-named-best-ice-cream-in-jacksonville/",
    // Official News4JAX YouTube upload of the award surprise.
    youtubeId: "MujiKNHFZo4",
  },
  neighborhood: "Dinsmore / Northside Jacksonville",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dreamette+Dinsmore+6755+Dunn+Ave+Suite+325+Jacksonville+FL+32219",
};

/** Hours as shown on the storefront sign (Instagram photo). Confirm before publishing. */
export const hours = [
  { days: "Monday – Friday", time: "1:00 PM – 9:00 PM*" },
  { days: "Saturday – Sunday", time: "12:00 PM – 9:00 PM*" },
];
export const hoursNote =
  "*From the posted storefront sign. Double-check current hours on Instagram before visiting.";

export interface MenuItem {
  name: string;
  description: string;
  price?: string;
  tags?: string[];
}

export interface MenuCategory {
  id: string;
  title: string;
  /** Iconify icon name, e.g. "lucide:ice-cream-cone". */
  icon: string;
  blurb: string;
  items: MenuItem[];
}

/** Official Dreamette Dinsmore menu. */
export const menuAllergyNote =
  "Our products may contain or have come in contact with various nuts, wheat, milk, and/or eggs.";

export const menu: MenuCategory[] = [
  {
    id: "soft-serve",
    title: "Soft Serve Flavors",
    icon: "lucide:ice-cream-cone",
    blurb: "Swirled fresh all day. Available in cones, cups, shakes, sundaes, and more.",
    items: [
      { name: "Vanilla", description: "The nostalgic classic.", tags: ["Classic"] },
      { name: "Chocolate", description: "Rich, chocolatey soft serve.", tags: ["Classic"] },
      { name: "Strawberry", description: "Sweet and fruity.", tags: ["Classic"] },
      {
        name: "Pineapple Dole Whip",
        description: "Tropical pineapple soft serve.",
        tags: ["Dairy Free"],
      },
      { name: "Swirled Vanilla / Chocolate", description: "Can't decide? Get both.", tags: ["Fan Favorite"] },
      { name: "Swirled Vanilla / Strawberry", description: "Creamy vanilla meets sweet strawberry." },
    ],
  },
  {
    id: "cones",
    title: "Cones",
    icon: "lucide:candy",
    blurb: "Cake cones in four sizes. Add a dipped shell for $0.89.",
    items: [
      { name: "Kids Cone", description: "Just-right size for little scoopers.", price: "$2.65" },
      { name: "Small Cone", description: "A sweet little treat.", price: "$3.35" },
      { name: "Medium Cone", description: "Our most popular size.", price: "$4.15", tags: ["Popular"] },
      { name: "Large Cone", description: "Go big. Customers say small is already huge!", price: "$4.75" },
      { name: "Dipped Cone", description: "Add a magic-shell dip top to any cone.", price: "+$0.89", tags: ["Signature"] },
    ],
  },
  {
    id: "cups",
    title: "Cups",
    icon: "lucide:cup-soda",
    blurb: "All the creamy goodness, no cone required.",
    items: [
      { name: "Kids Cup", description: "Perfect for little ones.", price: "$2.65" },
      { name: "Small Cup", description: "A sweet little treat.", price: "$3.35" },
      { name: "Medium Cup", description: "A generous serving.", price: "$4.15" },
      { name: "Large Cup", description: "Plenty to share, or not.", price: "$4.75" },
    ],
  },
  {
    id: "waffle-cones",
    title: "Waffle Cones",
    icon: "lucide:cookie",
    blurb: "Fresh-pressed waffle crunch in every bite.",
    items: [
      { name: "Medium Waffle Cone", description: "Classic waffle cone, medium size.", price: "$4.75" },
      { name: "Large Waffle Cone", description: "Extra waffle, extra happiness.", price: "$5.59" },
    ],
  },
  {
    id: "waffle-bowls",
    title: "Waffle Bowls",
    icon: "lucide:ice-cream-bowl",
    blurb: "Soft serve served in a fresh waffle bowl.",
    items: [
      { name: "One Topping Waffle Bowl", description: "Your choice of one topping.", price: "$6.65" },
      { name: "Hot Fudge Brownie Waffle Bowl", description: "Warm brownie, cold soft serve, waffle bowl.", price: "$7.59", tags: ["Customer Favorite"] },
      { name: "Apple Cobbler Waffle Bowl", description: "Apple cobbler topped with soft serve.", price: "$7.59" },
    ],
  },
  {
    id: "banana-splits",
    title: "Banana Splits",
    icon: "lucide:banana",
    blurb: "Served in a cup with chocolate syrup, strawberries, pineapples, banana, walnuts, and a cherry.",
    items: [
      { name: "Small Banana Split", description: "All the classic split toppings in a cup.", price: "$5.50" },
      { name: "Medium Banana Split", description: "A bigger split for bigger appetites.", price: "$6.50" },
      { name: "Large Banana Split", description: "The full Dreamette split experience.", price: "$7.50", tags: ["Shareable"] },
    ],
  },
  {
    id: "shakes",
    title: "Shakes",
    icon: "lucide:milk",
    blurb: "Hand-spun and thick. Mix in fruit, nuts, or candy favorites.",
    items: [
      { name: "Small Shake", description: "Thick, creamy, and worth every sip.", price: "$4.75" },
      { name: "Medium Shake", description: "A little more to love.", price: "$5.75" },
      { name: "Large Shake", description: "The biggest shake on the board.", price: "$6.75" },
      {
        name: "Fruit Mix-ins",
        description: "Banana, blueberry, cherry, coconut, mango, peach, pineapple, strawberry.",
      },
      {
        name: "Nut Mix-ins",
        description: "Almonds, peanuts, pecans, walnuts.",
      },
      {
        name: "Candy & Classic Flavors",
        description:
          "Andes Mint, banana pudding, brownie, Butterfinger, caramel, cookie dough, coffee, cheesecake, chocolate, Cinnamon Toast Crunch, Fruity Pebbles, Heath, honeymoon, M&M, mocha, Nilla Wafer, Oreo, pina colada, Reese's, Thin Mint, turtle, Twix, vanilla, salted caramel, Snickers.",
      },
    ],
  },
  {
    id: "sundaes",
    title: "Sundaes",
    icon: "lucide:sparkles",
    blurb: "Piled high with your favorite toppings.",
    items: [
      { name: "Small Sundae", description: "Soft serve with your choice of toppings.", price: "$4.50" },
      { name: "Medium Sundae", description: "More scoops, more toppings.", price: "$5.50" },
      { name: "Large Sundae", description: "Go all out.", price: "$6.50" },
      {
        name: "Topping Options",
        description:
          "Almonds, Andes Mint, banana, blueberry, Butterfinger, butterscotch, cherry, Heath, hot caramel, hot fudge, M&M, Nilla Wafer, cookie dough, Cinnamon Toast Crunch, Oreo, peanuts, peach, pecan, pineapple, sour worm, sprinkles, strawberry, turtles, Twix, walnut.",
      },
    ],
  },
  {
    id: "slushies",
    title: "Slushies",
    icon: "lucide:droplets",
    blurb: "Icy, fruity, and extra refreshing on a Florida day.",
    items: [
      { name: "Small Slushy", description: "Cool off with a classic icy treat.", price: "$3.15" },
      { name: "Medium Slushy", description: "A bigger chill.", price: "$3.75" },
      { name: "Large Slushy", description: "Maximum refreshment.", price: "$4.25" },
      {
        name: "Flavors",
        description:
          "Banana, cherry, cotton candy, grape, lime, mango, orange, peach, pina colada, tiger blood, strawberry, watermelon.",
        tags: ["Customer Favorite"],
      },
    ],
  },
  {
    id: "freezes",
    title: "Freezes",
    icon: "lucide:snowflake",
    blurb: "Creamy frozen treats blended to perfection.",
    items: [
      { name: "Small Freeze", description: "Smooth, cold, and delicious.", price: "$4.75" },
      { name: "Medium Freeze", description: "A little more freeze.", price: "$5.29" },
      { name: "Large Freeze", description: "The biggest freeze on the menu.", price: "$6.25" },
    ],
  },
  {
    id: "floats",
    title: "Soda Floats",
    icon: "lucide:glass-water",
    blurb: "Fizzy soda topped with soft serve.",
    items: [
      { name: "Small Soda Float", description: "An old-school favorite.", price: "$4.65" },
      { name: "Medium Soda Float", description: "More fizz, more fun.", price: "$5.30" },
      { name: "Large Soda Float", description: "The full float experience.", price: "$6.10" },
    ],
  },
  {
    id: "specialty",
    title: "Specialty",
    icon: "lucide:star",
    blurb: "Take-home treats and grab-and-go favorites.",
    items: [
      { name: "Ice Cream Bar", description: "A classic frozen bar on a stick.", price: "$3.49" },
      { name: "Pint To-Go", description: "Take the Dreamette magic home.", price: "$6.99" },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    icon: "lucide:cup-soda",
    blurb: "Cold fountain drinks and bottled water.",
    items: [
      { name: "Fountain Soda", description: "Coke, Diet Coke, Sprite, Fanta Orange, or root beer.", price: "$1.75" },
      { name: "Water", description: "Bottled water.", price: "$1.25" },
    ],
  },
];

export interface Review {
  quote: string;
  attribution: string;
  stars: number;
  localGuide?: boolean;
}

/** Real Google reviews, lightly trimmed for length. */
export const reviews: Review[] = [
  {
    quote:
      "The service at this Dreamette has been consistently great, true to brand. The ice cream is delicious and a good price. Good for all ages and any size group.",
    attribution: "Dr. JAY",
    stars: 5,
    localGuide: true,
  },
  {
    quote:
      "We love this Dreamette. Mr. Will is awesome and always has a smile! Come try that sweet potato brulee, it's the bomb!",
    attribution: "Zair Ford",
    stars: 5,
  },
  {
    quote: "Great customer service. This red velvet ice cream was pretty good.",
    attribution: "Fatboy Kaiya",
    stars: 5,
  },
  {
    quote:
      "Some of the best soft serve ice cream in the city. Banana split made just right. Took my son for ice cream, nothing like a little family time.",
    attribution: "Deidre W",
    stars: 5,
  },
  {
    quote:
      "My new favorite ice cream shop. The prices are super affordable compared to the serving sizes. 10 out of 10 would recommend you take a trip and see the crew at this location.",
    attribution: "Richard Weatherford",
    stars: 5,
  },
  {
    quote:
      "The service was great and the guy at the window highly recommended the P-Co bowl. IT WAS DELICIOUS!! Definitely will be back!",
    attribution: "Nikki Beavers",
    stars: 5,
    localGuide: true,
  },
  {
    quote: "Hands down the best ice cream with every flavor you can want.",
    attribution: "Brian Selph",
    stars: 5,
    localGuide: true,
  },
  {
    quote:
      "We don't get by this shopping plaza much anymore but service is great and ice cream is always good.",
    attribution: "Jax Reviews",
    stars: 5,
    localGuide: true,
  },
  {
    quote:
      "My first time at Dreamette! Service was good and so was the ice cream sundae! They have milkshakes, floats, and ice cream pops as well. It's really a nice menu.",
    attribution: "Denise Manah",
    stars: 5,
  },
  {
    quote:
      "Got a couple of dipped cones here. They were tasty. Walk up to the window, place your order, and enjoy at the outdoor tables. Overall it was a nice cold treat.",
    attribution: "Johnny T",
    stars: 4,
    localGuide: true,
  },
  {
    quote:
      "This ice cream place is so great! Everyone is so sweet and accommodating. I love the sundaes, I almost always get a hot fudge brownie bowl.",
    attribution: "Ciera Frazier",
    stars: 5,
  },
  {
    quote:
      "William at the window convinced me to order the Tres Leches ice cream, and OMG it was amazing! The blend of hot cake and vanilla ice cream along with strawberries. I ate it before I even thought about taking a picture.",
    attribution: "Andrea Thomas",
    stars: 5,
    localGuide: true,
  },
  {
    quote:
      "We waited a long time for this location to open. I think the ice cream is better than the other two stores and the service is WAY BETTER. Trish is always so friendly, remembers your name and what you order.",
    attribution: "Beth Griffin",
    stars: 5,
  },
  {
    quote:
      "Me and a bunch of friends came right before closing and they still treated us kindly and served me some of the best ice cream I've ever had!!! This place is awesome. 10/10.",
    attribution: "pizza ball",
    stars: 5,
  },
  {
    quote:
      "Ice cream is good, it comes out quick, and the flavors are endless and extremely delicious.",
    attribution: "Dijah",
    stars: 5,
  },
  {
    quote:
      "We went for the first time on National Ice Cream Day. Small was HUGE! We had to ask for a cup to take the rest home. We plan on returning for those late night sweets cravings since they're open until 9pm.",
    attribution: "Lanh",
    stars: 5,
    localGuide: true,
  },
  {
    quote:
      "Excellent service! I tried the sweet potato brulee with ice cream and marshmallow cream. It was amazing. My son is very picky, and I let him taste my ice cream and he ate the entire thing.",
    attribution: "Kay Poole",
    stars: 5,
    localGuide: true,
  },
  {
    quote:
      "Their outdoor patio area is so cute and convenient and the employee at the window was incredibly knowledgeable and helpful! The pumpkin cheesecake bowl was delicious!",
    attribution: "Alex Klmnop",
    stars: 5,
  },
  {
    quote:
      "Their slushies are SO good. I've never had one like theirs before. The peach is delicious and the ice they use is the perfect consistency.",
    attribution: "Christina Young",
    stars: 5,
  },
  {
    quote:
      "We are very happy that a location was brought to our Northside community. Every experience with every employee, and especially the ice cream, has been amazing. Trish is absolutely phenomenal, very kind and personable, going out of her way to recognize faces and memorize your order.",
    attribution: "T Mitchell",
    stars: 5,
  },
];

/** Hand-picked reviews for the home page. */
export const featuredReviews: Review[] = [
  reviews.find((r) => r.attribution === "Brian Selph")!,
  reviews.find((r) => r.attribution === "Richard Weatherford")!,
  reviews.find((r) => r.attribution === "T Mitchell")!,
];

export interface FAQ {
  q: string;
  a: string;
  placeholder?: boolean;
}

export const faqs: FAQ[] = [
  {
    q: "What are your hours?",
    a: "For the most current hours, check our Instagram @dreamette.dinsmore or give us a visit at 6755 Dunn Ave Suite 325. (Placeholder answer: update with confirmed hours.)",
    placeholder: true,
  },
  {
    q: "What's on the menu?",
    a: "Soft serve in vanilla, chocolate, strawberry, and swirls, plus pineapple Dole Whip (dairy free). We also serve cones, cups, waffle cones and bowls, banana splits, shakes, sundaes, slushies, freezes, soda floats, ice cream bars, and pints. See our Menu page for full prices and mix-in options.",
  },
  {
    q: "Do you have dairy-free options?",
    a: "Yes! Pineapple Dole Whip is listed on our menu as dairy-free ice cream. Ask at the window about current availability.",
  },
  {
    q: "Do you have vegan options?",
    a: "Placeholder answer: please ask in store or message us on Instagram about current vegan-friendly treats.",
    placeholder: true,
  },
  {
    q: "What about nut allergies?",
    a: "Our products may contain or have come in contact with various nuts, wheat, milk, and/or eggs. If you have a nut allergy, please let our team know when you order so we can help you choose safely.",
  },
  {
    q: "Do you cater events?",
    a: "Yes! We love bringing the Dreamette experience to birthday parties, school events, church gatherings, office parties, and community celebrations across Jacksonville. Head to our Catering & Events page to start an inquiry.",
  },
  {
    q: "Can you host or cater birthday parties?",
    a: "Absolutely! Ice cream makes every birthday better. Visit our Catering & Events page and tell us about your party. (Placeholder answer: confirm party packages and pricing.)",
    placeholder: true,
  },
  {
    q: "What payment methods do you accept?",
    a: "Placeholder answer: update with accepted payment methods (cash, credit/debit, mobile pay, etc.).",
    placeholder: true,
  },
  {
    q: "Do you sell gift cards?",
    a: "Yes! Dreamette Dinsmore gift certificates have been featured on our Instagram, and they make the perfect gift for someone special. Ask at the window for current availability and denominations.",
  },
  {
    q: "Where do I park?",
    a: "Easy! We're in a plaza at 6755 Dunn Ave with a free parking lot and plenty of spaces. Park wherever's open and walk up to the window.",
  },
  {
    q: "Is there indoor seating?",
    a: "We're a classic walk-up shop: order at the window and enjoy your treat at our outdoor seating area. There's no indoor dining, which keeps the line moving and the vibes nostalgic.",
  },
  {
    q: "How do I apply for a job?",
    a: "We're always looking for friendly, energetic people! Visit our Careers page to see open roles and submit an application.",
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu/" },
  { label: "Specials", href: "/specials/" },
  { label: "About", href: "/about/" },
  { label: "Catering & Events", href: "/catering/" },
  { label: "Careers", href: "/careers/" },
  { label: "Visit Us", href: "/visit/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Reviews", href: "/reviews/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" },
];
