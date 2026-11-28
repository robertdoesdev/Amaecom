window.AMAECOM_CHAT = {
  title: "Chat with Amabot",
  botName: "AmaBot",
  welcome: "Hello, and welcome to Amaecom. I can point you to products, special offers, payment information and stores. Pick a question or type your own.",
  namePlaceholder: "Your name",
  messagePlaceholder: "Type your message",
  launcherLabel: "Chat",
  defaultUserName: "You",

  suggestions: [
    { label: "What products do you sell?", topic: "products" },
    { label: "Tell me about special offers", topic: "offers" },
    { label: "How do payment plans work?", topic: "payment" },
    { label: "Where is my nearest store?", topic: "stores" }
  ],

  topics: {
    products: {
      keywords: ["product", "products", "sell", "catalogue", "catalog", "freezer", "fridge", "refrigerator", "tv", "television", "audio", "washing", "generator", "fan", "mattress", "cooker", "blender", "price", "buy"],
      reply: "Amaecom sells freezers, refrigerators, smart TVs, LG audio, washing machines, kitchen appliances, generators, rechargeable fans and mattresses. You can search the catalogue or browse by category.",
      links: [
        { label: "Browse all products", href: "products.html" },
        { label: "Shop by category", href: "categories.html" }
      ]
    },
    offers: {
      keywords: ["offer", "offers", "special", "promo", "promotion", "discount", "deal", "sewing", "tricycle", "camera", "motorcycle", "lantern", "door", "roofing"],
      reply: "Our special offers page shows the featured products. Prices and discounts are not listed online, so ask a branch for current details.",
      links: [{ label: "See special offers", href: "special-offers.html" }]
    },
    payment: {
      keywords: ["pay", "payment", "plan", "plans", "installment", "instalment", "later", "credit", "apply", "application", "finance", "deposit"],
      reply: "Amaecom offers flexible payment options. This demo cannot quote plans, interest or eligibility. Start with the application form on the special offers page, then confirm the terms with a branch.",
      links: [{ label: "Payment information", href: "special-offers.html#payment" }],
      actions: [{ label: "Find a nearby store", action: "find-store" }]
    },
    stores: {
      keywords: ["store", "stores", "branch", "branches", "shop", "location", "locations", "near", "nearest", "address", "visit", "where", "directions"],
      reply: "You are shopping in {{state}}. Here are the branches:\n{{branches}}",
      replyNoState: "Choose your state and I will list the Amaecom branches there.",
      replyNoBranch: "There is no Amaecom branch listed in {{state}} yet. Call {{phone}} or email {{email}} and we will point you to the nearest one.",
      actions: [{ label: "Open the store finder", action: "find-store" }]
    },
    contact: {
      keywords: ["contact", "call", "phone", "email", "number", "reach", "agent", "human", "person", "support", "help", "complaint", "whatsapp"],
      reply: "This demo chat does not connect you to a person. To reach Amaecom, call {{phone}} ({{hours}}) or email {{email}}.",
      links: [{ label: "Contact page", href: "contact.html" }]
    },
    greeting: {
      keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      reply: "Hello! What would you like to know about: products, special offers, payment or stores?"
    },
    thanks: {
      keywords: ["thanks", "thank you", "thx"],
      reply: "You are welcome. Ask me anything else, or use the contact page to reach the Amaecom team."
    }
  },

  fallback: {
    reply: "I only have a few prewritten answers in this demo. Try one of the questions below, or contact Amaecom on {{phone}}.",
    links: [{ label: "Contact page", href: "contact.html" }]
  }
};
