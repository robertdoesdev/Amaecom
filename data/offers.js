window.AMAECOM_OFFERS = {
  page: {
    title: "Special offers and flexible payment",
    intro: "See what is featured, then start your application or ask a branch.",
    validity: null
  },

  application: {
    label: "Start your application",
    url: "https://forms.gle/emY2pU195RRE1Lh18",
    note: "Opens the Amaecom application form on Google Forms in a new tab."
  },

  /* A second, different form link sits at the bottom of the source page. Its purpose is unconfirmed, so it is not used. */
  otherFormUrl: "https://forms.gle/8Knh7Y1vdZsTd77LA",

  products: [
    { id: "electric-sewing-machine", name: "Electric sewing machine", tone: "blue",
      image: "2024/05/ezgif.com-gif-maker.jpg", thumb: "2024/05/ezgif.com-gif-maker-300x300.jpg",
      price: 300000, discount: 30, note: "Grab a sewing machine at a discounted price! Limited stock available!" },
    { id: "tricycle", name: "Tricycle", tone: "green",
      image: "2024/05/l7i2y564rup.jpg", thumb: "2024/05/l7i2y564rup-300x300.jpg",
      price: 250000, discount: 85, note: "Get a tricycle at a huge discount! Limited time offer." },
    { id: "digital-camera", name: "Digital camera", tone: "orange",
      image: "2024/05/Digital-SLR-Camera-PNG-Photo.png", thumb: "2024/05/Digital-SLR-Camera-PNG-Photo-300x255.png",
      price: 450000, discount: 60, note: "Capture your moments with a digital camera at a discounted price! Limited stock available." },
    { id: "motorcycle", name: "Motorcycle", tone: "red",
      image: "2024/05/Variant-Banner.png", thumb: "2024/05/Variant-Banner-300x182.png",
      price: 1600000, discount: 30, note: "Get a motorcycle at a great discount! Limited time offer." },
    { id: "rechargeable-lantern", name: "Rechargeable lantern with Bluetooth speaker", tone: "blue",
      image: "2024/05/light-and-sound.png", thumb: "2024/05/light-and-sound-300x300.png",
      price: 120000, discount: 10, note: "Light up your nights with this rechargeable lantern!" },
    { id: "security-doors", name: "Security doors", tone: "green",
      image: "2024/05/security-doors.png", thumb: "2024/05/security-doors-300x300.png",
      price: 3000000, discount: 20, note: "Secure your home with our high-quality security doors! Limited stock available." },
    { id: "roofing-sheets", name: "Roofing sheets", tone: "orange",
      image: "2024/05/3-Important-Things-to-Consider-When-Picking-a-Color-for-Your-Metal-Roof-Vera-Roofing-Construction.png",
      thumb: "2024/05/3-Important-Things-to-Consider-When-Picking-a-Color-for-Your-Metal-Roof-Vera-Roofing-Construction-300x201.png",
      price: 500000, discount: 40, note: "Protect your home with our durable roofing sheets! Limited stock available." }
  ],

  
  payment: {
    heading: "Buy Now, Pay Later",
    intro: "Amaecom offers flexible payment options. Start with the application form and confirm your terms with a branch.",
    steps: [
      "Choose the products you are interested in.",
      "Open the application form and fill it in.",
      "Call or visit your nearest branch to confirm the terms."
    ],
    /* Fill in any of these to show them. null hides the row. */
    details: [
      { label: "Payment plans", value: null },
      { label: "Deposit", value: null },
      { label: "Interest or fees", value: null },
      { label: "Who can apply", value: null },
      { label: "Approval", value: null },
      { label: "Documents needed", value: null }
    ],
    fallbackNote: "Plans, eligibility and approval terms are confirmed by Amaecom. Ask your nearest branch for current details."
  },

  closing: {
    heading: "Questions about an offer?",
    copy: "Send an enquiry and name the product you are interested in, or look through the full range."
  }
};
