/* ==========================================================================
   Aureka Beauty — Verified Product Catalog & Contact Constants
   Source: docs/business-questionnaire.pdf & verified assets/products/ labels
   ========================================================================== */

const AUREKA_CONFIG = {
  brandName: "Aureka Beauty",
  founder: "Taruna Kachhara",
  established: "24 May 2021",
  location: "Udaipur, Rajasthan, India",
  email: "aurekaherbals@gmail.com",
  whatsappNumber: "917850019737",
  whatsappDisplay: "+91 78500 19737",
  instagramUrl: "https://www.instagram.com/aureka.herbals?cnvx=dWduNWJzNWFzaHVy",
  instagramHandle: "@aureka.herbals",
  mapsUrl: "https://maps.app.goo.gl/UBvFtdsRLZWzWCeT9?g_st=ac"
};

const AUREKA_PRODUCTS = [
  {
    id: "jata-manjul-tailam",
    number: 1,
    name: "Jata Manjul Tailam",
    subtitle: "Hair Growth Oil",
    category: "hair",
    categoryLabel: "Hair Care",
    size: "100 ml",
    price: "₹1,500",
    showPrice: true,
    featured: true,
    image: "assets/products/01-jata-manjul-tailam/jata-manjul-main.jpeg",
    alt: "Aureka Herbals Jata Manjul Tailam 100 ml hair growth oil bottle in natural outdoor light",
    shortDesc:
      "An Ayurvedic herbal hair oil crafted with over 60 botanical herbs to deeply nourish the scalp, strengthen hair roots, and support healthier-looking hair.",
    fullDesc:
      "Jatamanjul Tailam is a small-batch Ayurvedic herbal oil crafted from over 60 botanical herbs including Jatamansi, Bakuchi, Brahmi, Rosemary, and Bhringraj. Formulated to deeply nourish the scalp, support hair roots, and care for thinning or dull hair.",
    ingredients:
      "Over 60 herbs including Jatamansi, Bakuchi, Brahmi, Rosemary, and Bhringraj.",
    usage:
      "Twice a week, apply gently to the scalp at night, leave overnight, and rinse the next day."
  },
  {
    id: "rogahara-tailam",
    number: 2,
    name: "Rogahara Tailam",
    subtitle: "Soothing Skin & Body Oil",
    category: "skin",
    categoryLabel: "Skin Care",
    size: "100 ml",
    price: "₹1,500",
    showPrice: true,
    featured: true,
    image: "assets/products/02-rogahara-tailam/rogahara-main.jpeg",
    alt: "Aureka Herbals Rogahara Tailam 100 ml soothing body and skin oil bottle",
    shortDesc:
      "A 100% herbal soothing oil crafted with medicinal herbs to help calm dry, itchy, and irritated skin.",
    fullDesc:
      "Rogahara Tailam is a small-batch botanical oil prepared using traditional medicinal herbs without synthetic chemicals. Designed for gentle topical care to soothe dry, itchy, or irritated skin.",
    ingredients:
      "Medicinal herbal infusion including Neem, Karanj, and Giloy.",
    usage:
      "For external skin use. Please message Taruna Kachhara on WhatsApp for personal guidance suited to your skin."
  },
  {
    id: "rosemary-oil",
    number: 3,
    name: "Rosemary Oil",
    subtitle: "Botanical Scalp & Hair Oil",
    category: "hair",
    categoryLabel: "Hair Care",
    size: "50 ml",
    price: "₹800",
    showPrice: true,
    featured: true,
    image: "assets/products/03-rosemary-oil/rosemary-main.jpeg",
    alt: "Aureka Herbals Rosemary Oil 50 ml bottle surrounded by green leaves",
    shortDesc:
      "A botanical rosemary infusion in olive and coconut oils to nourish the scalp, ease dryness, and support strong hair.",
    fullDesc:
      "A concentrated herbal extract of rosemary blended with nourishing plant oils. Traditional Ayurveda values rosemary for invigorating scalp massage, helping soothe scalp itchiness and flakiness while supporting stronger, healthier-looking hair.",
    ingredients: "Rosemary, Olive Oil, and Coconut Oil.",
    usage:
      "Twice a week, apply gently to the scalp at night, leave overnight, and rinse the next day."
  },
  {
    id: "amla-neem-oil",
    number: 4,
    name: "Amla & Neem Oil",
    subtitle: "Nourishing Scalp & Hair Oil",
    category: "hair",
    categoryLabel: "Hair Care",
    size: "100 ml",
    price: "₹700",
    showPrice: true,
    featured: false,
    image: "assets/products/04-amla-neem-oil/amla-neem-main.jpeg",
    alt: "Aureka Herbals Amla and Neem Oil 100 ml bottle in garden setting",
    shortDesc:
      "A traditional Ayurvedic blend of Amla and Neem to purify the scalp, soothe flakiness, and promote natural shine.",
    fullDesc:
      "A nourishing Ayurvedic blend combining Vitamin C-rich Amla with purifying Neem. Crafted to care for the scalp, ease dryness and itchiness, strengthen roots, and support soft, shiny hair.",
    ingredients: "Amla and Neem.",
    usage:
      "Twice a week, apply gently to the scalp at night, leave overnight, and rinse the next day."
  },
  {
    id: "bhringraj-hibiscus-oil",
    number: 5,
    name: "Bhringraj & Hibiscus Oil",
    subtitle: "Conditioning Hair Oil",
    category: "hair",
    categoryLabel: "Hair Care",
    size: "50 ml",
    price: "₹800",
    showPrice: true,
    featured: false,
    image: "assets/products/05-bhringraj-hibiscus-oil/bhringraj-hibiscus-main.jpeg",
    alt: "Aureka Herbals Bhringraj and Hibiscus Oil 50 ml bottle outdoors",
    shortDesc:
      "Handmade herbal blend of Bhringraj and Hibiscus that revitalizes the scalp, conditions strands, and supports natural shine.",
    fullDesc:
      "An Ayurvedic handmade oil uniting Bhringraj and Hibiscus in nourishing plant oils. Crafted to deeply condition hair lengths, revitalize the scalp, nourish roots, and bring out natural softness and shine.",
    ingredients: "Bhringraj, Hibiscus, Olive Oil, and Coconut Oil.",
    usage:
      "Twice a week, apply gently to the scalp at night, leave overnight, and rinse the next day."
  },
  {
    id: "shiro-shuddhi",
    number: 6,
    name: "Shiro Shuddhi",
    subtitle: "Anti-Dandruff Hair Oil",
    category: "hair",
    categoryLabel: "Hair Care",
    size: "100 ml",
    price: "₹800",
    showPrice: true,
    featured: false,
    image: "assets/products/06-shiro-shuddhi/shiro-shuddhi-main.jpeg",
    alt: "Aureka Herbals Shiro Shuddhi Anti-Dandruff Hair Oil 100 ml bottle",
    shortDesc:
      "A cooling herbal hair oil designed to deeply cleanse the scalp, ease flakiness and itchiness, and nourish roots.",
    fullDesc:
      "Shiro Shuddhi is a herbal anti-dandruff hair oil crafted to cleanse and refresh the scalp, soothe itchiness, reduce visible flakiness, and support a balanced, nourished scalp environment.",
    ingredients:
      "Neem, Triphala, Jatamansi, Brahmi, and Tea Tree (bottle label also notes Babool and Ashoka).",
    usage:
      "Twice a week, apply gently to the scalp at night, leave overnight, and rinse the next day."
  },
  {
    id: "sharvanga",
    number: 7,
    name: "Sharvanga",
    subtitle: "Body Massage Oil",
    category: "body",
    categoryLabel: "Body & Daily Care",
    size: "100 ml",
    price: "₹1,000",
    showPrice: true,
    featured: false,
    image: "assets/products/07-sharvanga/sharvanga-main.jpeg",
    alt: "Aureka Herbals Sharvanga Body Massage Oil 100 ml bottle",
    shortDesc:
      "A traditional herbal body massage oil crafted with medicinal herbs to relax tense muscles and promote comfort.",
    fullDesc:
      "Sharvanga Body Massage Oil is prepared using medicinal herbs and plants for soothing daily body massage, helping ease muscular tension and encourage relaxation.",
    ingredients:
      "Medicinal herbs and plants including Ashwagandha, Nilgiri, and Nirgundi.",
    usage:
      "For external body massage. Enquire on WhatsApp for personal usage guidance from Taruna Kachhara."
  },
  {
    id: "mridukesha",
    number: 8,
    name: "Mridukesha",
    subtitle: "Hair Nourishment Oil",
    category: "hair",
    categoryLabel: "Hair Care",
    size: "100 ml",
    price: "₹800",
    showPrice: true,
    featured: true,
    image: "assets/products/08-mridukesha/mridukesha-main.jpeg",
    alt: "Aureka Herbals Mridukesha Hair Nourishment Oil 100 ml bottle nestled in leaves",
    shortDesc:
      "A botanical nourishment oil crafted for dry, dull, or lifeless hair to restore natural softness and lustre.",
    fullDesc:
      "Mridukesha Hair Nourishment Oil is packed with soothing medicinal herbs and botanicals tailored for dry, dull, and lifeless hair—supporting scalp comfort, softness, and natural shine.",
    ingredients:
      "Medicinal herbs including Aloe Vera, China Rose (Hibiscus), and Mogra.",
    usage:
      "Twice a week, apply gently to the scalp and hair at night, leave overnight, and rinse the next day."
  },
  {
    id: "herbal-face-scrub",
    number: 9,
    name: "Herbal Face Scrub",
    subtitle: "Botanical Exfoliating Powder",
    category: "skin",
    categoryLabel: "Skin Care",
    size: "50 g",
    price: null,
    showPrice: false,
    featured: false,
    image: "assets/products/09-herbal-face-scrub/face-scrub-main.jpeg",
    alt: "Aureka Herbals Herbal Face Scrub 50g jar showing natural golden herbal powder",
    shortDesc:
      "A small-batch herbal facial scrub powder made with tamarind seed powder, orange peel powder, and rice flour.",
    fullDesc:
      "Crafted in small batches without machinery using simple botanical powders—Tamarind seed powder, Orange peel powder, and Rice flour—for gentle facial exfoliation and cleansing.",
    ingredients: "Tamarind seed powder, Orange peel powder, and Rice flour.",
    usage:
      "Enquire on WhatsApp for current pricing and owner-guided preparation and usage tips."
  },
  {
    id: "herbal-tooth-powder",
    number: 10,
    name: "Herbal Tooth Powder",
    subtitle: "Traditional Botanical Oral Care",
    category: "body",
    categoryLabel: "Body & Daily Care",
    size: "50 g",
    price: null,
    showPrice: false,
    featured: false,
    image: "assets/products/10-herbal-tooth-powder/tooth-powder-main.jpeg",
    alt: "Aureka Herbals Herbal Tooth Powder 50g amber glass jar",
    shortDesc:
      "A traditional herbal tooth powder blended with 28 botanical roots, leaves, barks, and aromatic spices.",
    fullDesc:
      "Prepared at home in small batches with a rich blend of 28 traditional herbs, barks, leaves, and spices for everyday natural oral care.",
    ingredients:
      "Amla powder, Neem, Cinnamon, Clove, Black salt, Turmeric, Babool leaf powder, Almond, Walnut charcoal powder, Licorice powder, Bay leaf, Eucalyptus powder, Mint, Kalonji, Fennel seeds, Alum, Black cardamom, Nagarmotha, Manjistha, Bakuchi, Sheesham, Arjun bark powder, Marigold, Star anise, Guggul, Peepal bark powder, Betel leaf powder, and Peppermint.",
    usage:
      "Enquire on WhatsApp for current pricing and owner-guided usage instructions."
  },
  {
    id: "herbal-massage-oil",
    number: 11,
    name: "Herbal Massage Oil (Varicose Vein)",
    subtitle: "Botanical Body Massage Oil",
    category: "body",
    categoryLabel: "Body & Daily Care",
    size: "100 ml",
    price: null,
    showPrice: false,
    featured: false,
    image: "assets/products/11-herbal-massage-oil/massage-oil-main.jpeg",
    alt: "Aureka Herbals Varicose Veins Body Massage Oil 100 ml glass bottle",
    shortDesc:
      "A small-batch botanical body massage oil infused with 16 traditional herbs, leaves, and plant oils.",
    fullDesc:
      "Prepared at home without machinery using 16 herbs, botanical leaves, castor oil, and olive oil (labelled Varicose Veins Body Massage Oil) for gentle topical leg and body massage.",
    ingredients:
      "Belpatra, Giloy, Guduchi, Ashwagandha, Shatavari, Pippali, Guggul, Brahmi, Jatamansi, Mulethi, Castor oil, Lemon leaves, Orange leaves, Amla leaves, Olive oil, and Ajwain.",
    usage:
      "For external massage use. Enquire on WhatsApp for current pricing and owner-guided directions."
  },
  {
    id: "almond-amla-bhringraj-oil",
    number: 12,
    name: "Almond–Amla–Bhringraj Hair Oil",
    subtitle: "100% Pure & Handmade Hair Oil",
    category: "hair",
    categoryLabel: "Hair Care",
    size: "100 ml",
    price: null,
    showPrice: false,
    featured: false,
    image: "assets/products/12-almond-amla-bhringraj-oil/almond-amla-bhringraj-main.jpeg",
    alt: "Aureka Herbals Almond Amla Bhringraj Hair Growth Oil 100 ml glass bottle",
    shortDesc:
      "100% pure and handmade small-batch hair oil crafted with Almond, Amla, and Bhringraj for all hair types.",
    fullDesc:
      "Manufactured at home in small batches without machinery, this classic combination of Almond, Amla, and Bhringraj is crafted to nourish hair roots, strengthen strands, and support overall hair quality across all hair types. Shelf life: 2–3 years.",
    ingredients: "Almond, Amla, and Bhringraj.",
    usage:
      "Twice a week, apply at night, leave overnight, and rinse the next day."
  }
];

function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${AUREKA_CONFIG.whatsappNumber}?text=${encoded}`;
}
