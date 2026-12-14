export type Language = "EN" | "TA";

export interface LocalizedText {
  EN: string;
  TA: string;
}

export interface ProductItem {
  id: string;
  canonicalName: string;
  category: LocalizedText;
  title: LocalizedText;
  variantMeta?: LocalizedText;
  description: LocalizedText;
  footnote?: LocalizedText;
  image: string;
  alt: LocalizedText;
}

export interface MetricItem {
  value: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface InquiryTypeOption {
  value: "Retail Order" | "Bulk / Corporate Gifting" | "Donor / NGO Partnership";
  label: LocalizedText;
}

export interface ContactPerson {
  name: string;
  phone: string;
  tel: string;
}

export const HERO_IMAGE = "/src/assets/images/hero_pavai_craft_1797250914098.jpg";

export const CONTACTS: ContactPerson[] = [
  { name: "Vasuki", phone: "9786871543", tel: "+919786871543" },
  { name: "Akash", phone: "7010418029", tel: "+917010418029" },
  { name: "Vrinda", phone: "9652867039", tel: "+919652867039" },
];

export const INSTAGRAM_URL = "https://www.instagram.com/paavai_shg/";
export const INSTAGRAM_HANDLE = "@PAAVAI_SHG";
export const WHATSAPP_FALLBACK_URL =
  "https://wa.me/919786871543?text=Hello%20Pavai%20Mahalir%20SHG%2C%20I%20would%20like%20to%20inquire%20about%20your%20products.";

export const METRICS: MetricItem[] = [
  {
    value: "1,000",
    label: { EN: "Single Women Target", TA: "தனித்து வாழும் பெண்கள் இலக்கு" },
    detail: { EN: "Livelihood project reach", TA: "வாழ்வாதாரத் திட்ட இலக்கு" },
  },
  {
    value: "750+",
    label: { EN: "Members Enrolled", TA: "இணைந்துள்ள உறுப்பினர்கள்" },
    detail: { EN: "Active federation women", TA: "செயல்பாட்டில் உள்ள மகளிர்" },
  },
  {
    value: "15",
    label: { EN: "Women Office Bearers", TA: "மகளிர் நிர்வாகிகள்" },
    detail: { EN: "Community-elected leaders", TA: "மக்களால் தேர்ந்தெடுக்கப்பட்டோர்" },
  },
  {
    value: "5",
    label: { EN: "Villages (Thiruvarankulam Block)", TA: "கிராமங்கள் (திருவரங்குளம் ஒன்றியம்)" },
    detail: { EN: "Pudukkottai District", TA: "புதுக்கோட்டை மாவட்டம்" },
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "pavai-nutrimix",
    canonicalName: "Pavai Nutrimix (50g & 500g)",
    category: { EN: "Food & Nutrition", TA: "உணவு மற்றும் ஊட்டச்சத்து" },
    title: { EN: "Pavai Nutrimix", TA: "பாவை சத்துமாவு" },
    variantMeta: { EN: "50g & 500g packs", TA: "50 கிராம் & 500 கிராம்" },
    description: {
      EN: "Wholesome 15-grain & nut health mix with ragi, kambu, cholam, pulses, almonds & cashews.",
      TA: "ராகி, கம்பு, சோளம், பயறு வகைகள், பாதாம் மற்றும் முந்திரி கலந்த 15 தானியங்கள் மற்றும் கொட்டைகள் கொண்ட சத்தான கலவை.",
    },
    footnote: {
      EN: "FSSAI Reg. 22424162000019",
      TA: "FSSAI பதிவு எண். 22424162000019",
    },
    image: "/src/assets/images/product_nutrimix_1797250916191.jpg",
    alt: {
      EN: "Bowl of Pavai Nutrimix 15-grain health mix surrounded by millets, almonds, and cashews",
      TA: "ராகி, கம்பு, பாதாம் மற்றும் முந்திரியுடன் பாவை சத்துமாவு",
    },
  },
  {
    id: "apparel-tailoring",
    canonicalName: "Apparel & Tailoring",
    category: { EN: "Handcrafted Textiles", TA: "கைத்தறி மற்றும் தையல்" },
    title: { EN: "Apparel & Tailoring", TA: "ஆடைகள் மற்றும் தையல்" },
    variantMeta: { EN: "Nighties XL · Petticoats XL & XXL", TA: "நைட்டி XL · பாவாடை XL & XXL" },
    description: {
      EN: "Hand-finished cotton Nighties (XL) in floral and batik/tie-dye prints, plus Cotton Petticoats (XL & XXL).",
      TA: "மலர் மற்றும் பாட்டிக்/டை-டை அச்சுகளில் கையால் நேர்த்தியாகத் தைக்கப்பட்ட பருத்தி நைட்டிகள் (XL) மற்றும் பருத்தி பாவாடைகள் (XL & XXL).",
    },
    image: "/src/assets/images/product_apparel_1797250916907.jpg",
    alt: {
      EN: "Folded cotton nighties and petticoats in teal, terracotta, and cream floral batik prints",
      TA: "நீலம், மண்நிறம் மற்றும் கிரீம் மலர் பாட்டிக் அச்சு பருத்தி ஆடைகள்",
    },
  },
  {
    id: "home-pooja",
    canonicalName: "Home & Pooja Essentials",
    category: { EN: "Home & Tradition", TA: "வீடு மற்றும் பூஜை பொருட்கள்" },
    title: { EN: "Home & Pooja Essentials", TA: "வீடு மற்றும் பூஜை பொருட்கள்" },
    variantMeta: { EN: "Door Mats · 12 Clay Diyas · Ghee Wicks", TA: "மிதியடிகள் · 12 அகல் விளக்குகள் · நெய் திரி" },
    description: {
      EN: "Ribbed Handwoven Cotton Door Mats, Clay Lamps (12 ghee wick diyas), and molded Ghee Wicks.",
      TA: "கைத்தறி பருத்தி மிதியடிகள், மண் அகல் விளக்குகள் (12 நெய் திரி விளக்குகள்) மற்றும் வார்க்கப்பட்ட நெய் திரிகள்.",
    },
    image: "/src/assets/images/product_pooja_1797250916696.jpg",
    alt: {
      EN: "Handwoven ribbed cotton door mat beside clay diya lamps and cotton ghee wicks on a brass tray",
      TA: "கைத்தறி பருத்தி மிதியடி, மண் அகல் விளக்குகள் மற்றும் நெய் திரிகள்",
    },
  },
  {
    id: "natural-personal-care",
    canonicalName: "Natural Personal Care",
    category: { EN: "Herbal Wellness", TA: "இயற்கை பராமரிப்பு" },
    title: { EN: "Natural Personal Care", TA: "இயற்கை மூலிகை சோப்புகள்" },
    variantMeta: { EN: "Handmade Herbal Bars", TA: "கையால் செய்யப்பட்ட மூலிகை சோப்" },
    description: {
      EN: "Gentle handmade herbal soaps crafted in small batches with natural ingredients.",
      TA: "இயற்கையான பொருட்களைக் கொண்டு சிறு தொகுப்புகளாகக் கையால் தயாரிக்கப்படும் மென்மையான மூலிகை சோப்புகள்.",
    },
    image: "/src/assets/images/product_soaps_1797250916649.jpg",
    alt: {
      EN: "Stack of handmade herbal soap bars with dried neem leaves and vetiver root on stone tray",
      TA: "வேப்பிலை மற்றும் வெட்டிவேருடன் இயற்கை மூலிகை சோப்புகள்",
    },
  },
  {
    id: "nursery-plants",
    canonicalName: "Nursery Plants & Saplings",
    category: { EN: "Horticulture Collective", TA: "தோட்டக்கலை நாற்றங்கால்" },
    title: { EN: "Nursery Plants & Saplings", TA: "நாற்றங்கால் செடிகள் & மரக்கன்றுகள்" },
    variantMeta: { EN: "Collective-Grown Saplings", TA: "மகளிர் குழுவால் வளர்க்கப்பட்டவை" },
    description: {
      EN: "Healthy horticultural saplings grown and tended with care by our women's collective.",
      TA: "எங்கள் மகளிர் கூட்டமைப்பால் அக்கறையுடன் வளர்க்கப்பட்டு பராமரிக்கப்படும் ஆரோக்கியமான தோட்டக்கலை மரக்கன்றுகள்.",
    },
    image: "/src/assets/images/product_nursery_1797250915758.jpg",
    alt: {
      EN: "Healthy young saplings and flowering herb plants in terracotta and biodegradable pots in a sunlit nursery",
      TA: "நாற்றங்காலில் வளர்க்கப்பட்ட ஆரோக்கியமான செடிகள் மற்றும் மரக்கன்றுகள்",
    },
  },
];

export const INQUIRY_TYPES: InquiryTypeOption[] = [
  { value: "Retail Order", label: { EN: "Retail Order", TA: "சில்லறை கொள்முதல்" } },
  { value: "Bulk / Corporate Gifting", label: { EN: "Bulk / Corporate Gifting", TA: "மொத்த / நிறுவன பரிசு ஆணைகள்" } },
  { value: "Donor / NGO Partnership", label: { EN: "Donor / NGO Partnership", TA: "நன்கொடையாளர் / தொண்டு நிறுவனக் கூட்டாண்மை" } },
];

export const UI_COPY = {
  brandTitle: {
    EN: "PAVAI MAHALIR SHG",
    TA: "பாவை மகளிர் கூட்டமைப்பு",
  },
  brandSub: {
    EN: "Initiative of SELVA Trust",
    TA: "செல்வா டிரஸ்ட் முன்னெடுப்பு",
  },
  nav: {
    story: { EN: "Story", TA: "பயணம்" },
    products: { EN: "Products", TA: "பொருட்கள்" },
    impact: { EN: "Impact", TA: "தாக்கம்" },
    inquire: { EN: "Inquire", TA: "விசாரணை" },
    cta: { EN: "Send Inquiry", TA: "விசாரணை அனுப்ப" },
  },
  hero: {
    kicker: {
      EN: "Single Women Federation · Pudukkottai, Tamil Nadu",
      TA: "தனித்து வாழும் மகளிர் கூட்டமைப்பு · புதுக்கோட்டை, தமிழ்நாடு",
    },
    headline: {
      EN: "Handmade goods crafted by single women in rural Tamil Nadu.",
      TA: "தமிழக கிராமப்புறத் தனித்து வாழும் பெண்களின் கைவண்ணத்தில் உருவான பொருட்கள்.",
    },
    body: {
      EN: "Every nutrimix pack, cotton garment, pooja essential, herbal soap, and sapling supports dignified livelihoods led by 750+ women across five villages of Thiruvarankulam Block.",
      TA: "ஒவ்வொரு சத்துமாவு பொட்டலமும், பருத்தி ஆடையும், பூஜை பொருளும், மூலிகை சோப்பும், மரக்கன்றும் திருவரங்குளம் ஒன்றியத்தின் 5 கிராமங்களில் உள்ள 750+ மகளிரின் கண்ணியமான வாழ்வாதாரத்தை வலுப்படுத்துகிறது.",
    },
    primaryCta: { EN: "Explore Products", TA: "பொருட்களைக் காண்க" },
    secondaryCta: { EN: "Bulk & Partner Inquiries", TA: "மொத்த & கூட்டாண்மை விசாரணை" },
  },
  impact: {
    sectionLabel: { EN: "Our Reach", TA: "எங்கள் தாக்கம்" },
    heading: {
      EN: "Building a women-owned rural enterprise by 2030.",
      TA: "2030-க்குள் மகளிருக்கு சொந்தமான தன்னிறைவு கிராமப்புற நிறுவனம்.",
    },
  },
  story: {
    sectionLabel: { EN: "Our Story", TA: "எங்கள் பயணம்" },
    heading: {
      EN: "From collective resilience to sustainable enterprise.",
      TA: "கூட்டு மனவலிமையிலிருந்து நிலையான தொழில்முனைவு வரை.",
    },
    paragraphs: {
      EN: [
        "Pavai Mahalir SHG was established under SELVA Trust's \"Improvement of Livelihood of 1,000 Single Women\" project (May 2024–April 2027), supported by Dignity Asbl.",
        "Guided by 15 community-elected women office bearers across five villages of Thiruvarankulam Block, the federation launched commercial marketing in May 2025 with a clear vision: growing into a self-sustaining, women-owned rural enterprise by 2030.",
      ],
      TA: [
        "டிக்னிட்டி ஏ.எஸ்.பி.எல் (Dignity Asbl) ஆதரவுடன் செல்வா டிரஸ்டின் \"1,000 தனித்து வாழும் பெண்களின் வாழ்வாதார மேம்பாடு\" திட்டத்தின் (மே 2024–ஏப்ரல் 2027) கீழ் பாவை மகளிர் கூட்டமைப்பு நிறுவப்பட்டது.",
        "திருவரங்குளம் ஒன்றியத்தின் ஐந்து கிராமங்களைச் சேர்ந்த 15 மகளிர் நிர்வாகிகளின் வழிகாட்டுதலுடன், மே 2025-ல் வணிகச் சந்தைப்படுத்தலைத் தொடங்கி, 2030-க்குள் தன்னிறைவு பெற்ற மகளிருக்குச் சொந்தமான கிராமப்புற நிறுவனமாக வளரும் இலக்குடன் செயல்படுகிறது.",
      ],
    },
    timeline: [
      { period: "May 2024", label: { EN: "Project Launch", TA: "திட்டத் தொடக்கம்" } },
      { period: "May 2025", label: { EN: "Commercial Marketing", TA: "வணிகச் சந்தைப்படுத்தல்" } },
      { period: "April 2027", label: { EN: "Phase Milestone", TA: "திட்ட இலக்கு" } },
      { period: "2030", label: { EN: "Self-Sustaining Enterprise", TA: "தன்னிறைவு நிறுவனம்" } },
    ],
  },
  products: {
    sectionLabel: { EN: "Our Catalogue", TA: "எங்கள் தயாரிப்புகள்" },
    heading: {
      EN: "Crafted with care. Priced on inquiry.",
      TA: "அக்கறையுடன் உருவாக்கப்பட்டவை. விலை விவரத்திற்கு தொடர்பு கொள்ளவும்.",
    },
    subnote: {
      EN: "We do not list fixed prices online so our team can share accurate quotes for retail packs, bulk gifting, or institutional orders.",
      TA: "சில்லறை, மொத்தப் பரிசு மற்றும் நிறுவன ஆணைகளுக்குத் துல்லியமான விலை விவரங்களை வழங்க, விலைகள் நேரடியாக விசாரணையில் பகிரப்படும்.",
    },
    inquireBtn: { EN: "Inquire Now", TA: "இப்போது விசாரிக்க" },
    pricingNote: { EN: "Pricing on inquiry", TA: "விலை விசாரணையில்" },
  },
  form: {
    sectionLabel: { EN: "Direct Inquiry", TA: "நேரடி விசாரணை" },
    heading: {
      EN: "Write to our federation team.",
      TA: "எங்கள் கூட்டமைப்புக் குழுவிற்கு எழுதுங்கள்.",
    },
    subtitle: {
      EN: "Every inquiry is saved directly to our Google Sheet so Vasuki, Akash, or Vrinda can follow up promptly.",
      TA: "உங்கள் விசாரணைகள் நேரடியாக எங்கள் Google Sheet-இல் சேமிக்கப்படும்; வாசுகி, ஆகாஷ் அல்லது விருந்தா விரைவில் தொடர்பு கொள்வார்கள்.",
    },
    nameLabel: { EN: "Full Name", TA: "முழுப் பெயர்" },
    namePlaceholder: { EN: "Enter your full name", TA: "உங்கள் முழுப் பெயரை உள்ளிடவும்" },
    phoneLabel: { EN: "Phone / WhatsApp Number", TA: "தொலைபேசி / வாட்ஸ்அப் எண்" },
    phonePlaceholder: { EN: "e.g., 9876543210", TA: "எ.கா., 9876543210" },
    emailLabel: { EN: "Email", TA: "மின்னஞ்சல்" },
    optional: { EN: "(optional)", TA: "(விருப்பத்திற்குரியது)" },
    emailPlaceholder: { EN: "you@example.com", TA: "you@example.com" },
    typeLabel: { EN: "Inquiry Type", TA: "விசாரணை வகை" },
    productsLabel: { EN: "Product(s) of Interest", TA: "விருப்பமான பொருட்கள்" },
    messageLabel: { EN: "Estimated Quantity / Notes", TA: "மதிப்பிடப்பட்ட அளவு / குறிப்புகள்" },
    messagePlaceholder: {
      EN: "Share quantities, preferred sizes/variants, delivery location, or partnership ideas...",
      TA: "அளவு, விரும்பும் வகைகள், அனுப்ப வேண்டிய இடம் அல்லது கூட்டாண்மை விவரங்களைப் பகிரவும்...",
    },
    langBadge: { EN: "Language detected", TA: "கண்டறியப்பட்ட மொழி" },
    submit: { EN: "Submit Inquiry", TA: "விசாரணையைச் சமர்ப்பிக்கவும்" },
    submitting: { EN: "Saving inquiry...", TA: "சேமிக்கப்படுகிறது..." },
    successTitle: {
      EN: "Inquiry received and recorded.",
      TA: "உங்கள் விசாரணை பதிவு செய்யப்பட்டது.",
    },
    successBody: {
      EN: "Thank you for supporting Pavai Mahalir SHG. Our team will reach out shortly via phone or WhatsApp with pricing and availability.",
      TA: "பாவை மகளிர் கூட்டமைப்பை ஆதரித்தமைக்கு நன்றி. விலை மற்றும் விவரங்களுடன் எங்கள் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.",
    },
    sendAnother: { EN: "Send another inquiry", TA: "மற்றொரு விசாரணை அனுப்ப" },
    errorTitle: {
      EN: "Could not save your inquiry online right now.",
      TA: "தற்போது இணையத்தில் விசாரணையைச் சேமிக்க முடியவில்லை.",
    },
    errorBody: {
      EN: "Please reach our team directly on WhatsApp or phone below so we don't miss your request.",
      TA: "தயவுசெய்து கீழே உள்ள வாட்ஸ்அப் அல்லது தொலைபேசி எண்கள் மூலம் எங்கள் குழுவை நேரடியாகத் தொடர்பு கொள்ளவும்.",
    },
    whatsappCta: { EN: "Message on WhatsApp", TA: "வாட்ஸ்அப்பில் செய்தி அனுப்ப" },
  },
  footer: {
    locationLabel: { EN: "Location", TA: "முகவரி" },
    location: {
      EN: "Kothamangalam, Pudukkottai – 614624, Tamil Nadu",
      TA: "கொத்தமங்கலம், புதுக்கோட்டை – 614624, தமிழ்நாடு",
    },
    contactsLabel: { EN: "Direct Contacts", TA: "நேரடித் தொடர்புகள்" },
    socialLabel: { EN: "Social", TA: "சமூக வலைதளம்" },
    copyright: {
      EN: "© 2026 Pavai Mahalir SHG · Initiative of SELVA Trust",
      TA: "© 2026 பாவை மகளிர் கூட்டமைப்பு · செல்வா டிரஸ்ட் முன்னெடுப்பு",
    },
  },
  chat: {
    title: { EN: "Ask Pavai Assistant", TA: "பாவை உதவியாளரிடம் கேளுங்கள்" },
    subtitle: { EN: "Products, orders & partnerships", TA: "பொருட்கள், ஆணைகள் & கூட்டாண்மை" },
    greeting: {
      EN: "Vanakkam! I can share details about Pavai Mahalir SHG products, our story under SELVA Trust, or help you send an inquiry directly to our team. How can I help today?",
      TA: "வணக்கம்! பாவை மகளிர் கூட்டமைப்பின் பொருட்கள், செல்வா டிரஸ்ட் பயணம் அல்லது நேரடியாக விசாரணை அனுப்ப நான் உதவ முடியும். இன்று நான் எவ்வாறு உதவலாம்?",
    },
    placeholder: { EN: "Type in English or தமிழ்...", TA: "தமிழ் அல்லது ஆங்கிலத்தில் தட்டச்சு செய்க..." },
    quickReplies: [
      { EN: "Product details", TA: "பொருள் விவரங்கள்" },
      { EN: "Bulk / gifting orders", TA: "மொத்த / பரிசு ஆணைகள்" },
      { EN: "Partner with us", TA: "எங்களுடன் இணைய" },
      { EN: "Contact team", TA: "குழுவைத் தொடர்பு கொள்ள" },
    ],
    submitInquiryBtn: { EN: "Submit Inquiry to Team", TA: "குழுவிற்கு விசாரணையை அனுப்ப" },
    submittedMsg: {
      EN: "Your inquiry has been saved to our Google Sheet! Our team will follow up soon.",
      TA: "உங்கள் விசாரணை எங்கள் Google Sheet-இல் சேமிக்கப்பட்டது! எங்கள் குழு விரைவில் தொடர்பு கொள்ளும்.",
    },
    readyHeading: { EN: "Ready to send to our team", TA: "குழுவிற்கு அனுப்பத் தயார்" },
  },
};
