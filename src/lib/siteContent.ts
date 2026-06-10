export const siteContent = {
  meta: {
    title: "Japan Tourism - Expert-Curated Tours Across Japan",
    description: "From Tokyo's neon streets to Kyoto's ancient temples — expertly curated tours that turn complex planning into effortless adventure. Book instantly via WhatsApp.",
  },
  
  header: {
    logo: "JAPAN TOURISM",
    nav: [
      { label: "Tours", href: "#tours" },
      { label: "Why Us", href: "#why-us" },
      { label: "Booking", href: "#booking" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "Book Now",
    whatsappNumber: "+81-XXX-XXXX-XXXX", // Placeholder
    languages: ["EN", "日本語"],
  },
  
  hero: {
    badge: "🌸 Cherry Blossom Season Now Open",
    headline: {
      main: "Discover Japan",
      gradient: "Your Way",
    },
    subtext: "From Tokyo's neon streets to Kyoto's ancient temples — expertly curated tours that turn complex planning into effortless adventure. Book instantly via WhatsApp.",
    tourModes: ["Inbound Tours", "Domestic Tours"],
    ctaPrimary: "Book via WhatsApp",
    ctaSecondary: "Explore Tours ↓",
    heroImage: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1600&q=80",
  },
  
  featuredTours: {
    heading: "Featured Adventures",
    subheading: "Our most-loved journeys across Japan — from iconic golden routes to hidden regional gems.",
    filters: [
      "All Tours",
      "Cherry Blossom",
      "Autumn Foliage",
      "Off-the-Beaten-Path",
      "Family-Friendly",
      "Food & Culture",
    ],
    tours: [
      {
        id: 1,
        title: "Tokyo to Kyoto Golden Route",
        duration: "7 Days",
        price: "¥280,000",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
        description: "The ultimate first-timer journey through Japan's most iconic cities",
        tags: ["Cherry Blossom", "Family-Friendly"],
        featured: true,
        highlights: ["Mount Fuji view", "Traditional ryokan", "Bullet train experience"],
      },
      {
        id: 2,
        title: "Hokkaido Winter Wonderland",
        duration: "5 Days",
        price: "¥195,000",
        image: "https://images.unsplash.com/photo-1551524164-687a55dd1126?auto=format&fit=crop&w=1600&q=80",
        description: "Snow festivals, hot springs, and pristine winter landscapes",
        tags: ["Off-the-Beaten-Path"],
        highlights: ["Sapporo Snow Festival", "Onsen experience", "Fresh seafood"],
      },
      {
        id: 3,
        title: "Okinawa Island Paradise",
        duration: "4 Days",
        price: "¥145,000",
        image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1600&q=80",
        description: "Tropical beaches, crystal waters, and unique Ryukyu culture",
        tags: ["Family-Friendly"],
        highlights: ["Beach resort", "Snorkeling", "Island hopping"],
      },
      {
        id: 4,
        title: "Kyoto Zen & Gardens",
        duration: "3 Days",
        price: "¥98,000",
        image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80",
        description: "Deep dive into ancient temples, zen gardens, and tea ceremony",
        tags: ["Food & Culture"],
        highlights: ["17 UNESCO sites", "Tea ceremony", "Geisha district"],
      },
      {
        id: 5,
        title: "Osaka Food Adventure",
        duration: "3 Days",
        price: "¥88,000",
        image: "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=1600&q=80",
        description: "Street food paradise and culinary exploration of Kansai region",
        tags: ["Food & Culture"],
        highlights: ["Dotonbori district", "Street food tour", "Sake tasting"],
      },
      {
        id: 6,
        title: "Autumn Foliage Special",
        duration: "6 Days",
        price: "¥215,000",
        image: "https://images.unsplash.com/photo-1542640244-7e672d6cef4e?auto=format&fit=crop&w=1600&q=80",
        description: "Chase the crimson leaves from Tokyo to the Japanese Alps",
        tags: ["Autumn Foliage"],
        highlights: ["Peak foliage timing", "Mountain temples", "Traditional inns"],
      },
      {
        id: 7,
        title: "Takayama & Shirakawa-go Heritage",
        duration: "4 Days",
        price: "¥165,000",
        image: "https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=1600&q=80",
        description: "UNESCO village and preserved Edo-period towns in the mountains",
        tags: ["Off-the-Beaten-Path", "Food & Culture"],
        highlights: ["Gassho-zukuri houses", "Mountain villages", "Local crafts"],
      },
      {
        id: 8,
        title: "Hiroshima & Miyajima Peace Journey",
        duration: "3 Days",
        price: "¥105,000",
        image: "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=1600&q=80",
        description: "Moving history, floating torii gate, and island shrine",
        tags: ["Family-Friendly"],
        highlights: ["Peace Memorial", "Floating torii", "Island hiking"],
      },
    ],
  },
  
  whyUs: {
    heading: "Why Japan Tourism",
    subheading: "Your trusted partner for unforgettable Japanese experiences",
    stats: [
      { value: "12,000+", label: "Happy Travelers" },
      { value: "98%", label: "Satisfaction Rate" },
      { value: "15+", label: "Years Experience" },
      { value: "50+", label: "Tour Options" },
    ],
    features: [
      {
        title: "Expert Local Guides",
        description: "Native English-speaking guides who know the hidden gems and authentic experiences beyond guidebooks.",
        icon: "Users",
      },
      {
        title: "Instant WhatsApp Booking",
        description: "No complex forms. Chat with us, customize your tour, and book in minutes — all through WhatsApp.",
        icon: "MessageCircle",
      },
      {
        title: "Small Group Guarantee",
        description: "Maximum 12 travelers per tour. More personal attention, flexibility, and authentic connections.",
        icon: "Shield",
      },
      {
        title: "24/7 Support",
        description: "From the moment you land to your departure, our team is available around the clock for any need.",
        icon: "Clock",
      },
    ],
    testimonials: [
      {
        quote: "The cherry blossom timing was perfect, and our guide Yuki made every temple come alive with stories. Worth every yen!",
        author: "Sarah Chen",
        location: "Singapore",
        rating: 5,
      },
      {
        quote: "As a solo female traveler, I felt completely safe and welcomed. The small group became friends for life.",
        author: "Emma Rodriguez",
        location: "Spain",
        rating: 5,
      },
      {
        quote: "Best food tour ever! Our guide took us to places we would never have found. My taste buds are still celebrating.",
        author: "Michael Park",
        location: "USA",
        rating: 5,
      },
    ],
  },
  
  tourCategories: {
    inbound: {
      title: "Inbound Tours",
      subtitle: "For International Visitors",
      description: "First time in Japan? We remove the complexity: language barriers, navigation confusion, cultural uncertainty. You get the Instagram moments and the authentic depth — without the stress.",
      image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1600&q=80",
      features: [
        "Airport pickup & drop-off",
        "English-speaking guides",
        "JR Pass assistance",
        "Hotel recommendations",
        "Restaurant reservations",
      ],
      sampleItinerary: {
        title: "7-Day Golden Route Sample",
        days: [
          "Day 1: Tokyo arrival & Shibuya orientation",
          "Day 2: Senso-ji, teamLab, Akihabara",
          "Day 3: Day trip to Mt. Fuji & Hakone",
          "Day 4: Bullet train to Kyoto, Fushimi Inari",
          "Day 5: Arashiyama bamboo, Kinkaku-ji, Gion",
          "Day 6: Nara deer park, Todai-ji temple",
          "Day 7: Osaka food tour & departure",
        ],
      },
    },
    domestic: {
      title: "Domestic Tours",
      subtitle: "For Japan Residents",
      description: "Rediscover your own backyard. We curate weekend escapes and regional deep-dives that even locals rarely experience — from hidden onsen towns to seasonal festivals.",
      image: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=1600&q=80",
      features: [
        "Weekend getaway packages",
        "Seasonal festival access",
        "Hidden local spots",
        "Regional cuisine focus",
        "Photography-optimized timing",
      ],
      sampleItinerary: {
        title: "3-Day Autumn Nagano Escape",
        days: [
          "Day 1: Matsumoto Castle & sake brewery tour",
          "Day 2: Kamikochi alpine valley hiking",
          "Day 3: Jigokudani snow monkeys & onsen",
        ],
      },
    },
  },
  
  bookingProcess: {
    heading: "How Booking Works",
    subheading: "From inquiry to departure in three simple steps",
    steps: [
      {
        number: "01",
        title: "Chat with Us",
        description: "Message us on WhatsApp with your travel dates, interests, and group size. We respond within 2 hours.",
        icon: "MessageSquare",
      },
      {
        number: "02",
        title: "Customize Your Tour",
        description: "We send you a tailored itinerary with pricing. Adjust freely until it's perfect — flexibility is our specialty.",
        icon: "Settings",
      },
      {
        number: "03",
        title: "Confirm & Go",
        description: "Pay via bank transfer or credit card. Receive your travel pack (tickets, vouchers, app access) 7 days before departure.",
        icon: "CheckCircle",
      },
    ],
    guarantees: [
      "No hidden fees — all-inclusive pricing",
      "Free cancellation up to 14 days before",
      "Price match guarantee",
      "Instant booking confirmation",
    ],
  },
  
  contact: {
    heading: "Ready to Explore Japan?",
    subheading: "Get in touch and let's plan your perfect journey",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "your.email@example.com",
      phonePlaceholder: "+1 (555) 000-0000",
      tourTypePlaceholder: "Select Tour Type",
      tourTypes: ["Inbound Tour", "Domestic Tour", "Custom Itinerary", "Group Booking"],
      datePlaceholder: "Preferred Travel Month",
      messagePlaceholder: "Tell us about your dream Japan trip...",
      submitButton: "Send Inquiry",
    },
    info: {
      whatsapp: "+81-XXX-XXXX-XXXX",
      email: "hello@japantourism.com",
      phone: "+81-3-XXXX-XXXX",
      address: "Tokyo Office, Shibuya-ku, Tokyo, Japan",
      hours: "Mon-Sun: 9:00 AM - 9:00 PM JST",
    },
    socialProof: {
      heading: "Join Our Community",
      platforms: [
        { name: "Instagram", handle: "@japantourism", followers: "45K" },
        { name: "Facebook", handle: "JapanTourismOfficial", followers: "38K" },
        { name: "TripAdvisor", rating: "4.9/5", reviews: "2,100+" },
      ],
    },
  },
  
  footer: {
    tagline: "Turning Japan dreams into reality since 2008",
    columns: [
      {
        title: "Popular Tours",
        links: [
          { label: "Tokyo & Kyoto Classic", href: "#" },
          { label: "Cherry Blossom Special", href: "#" },
          { label: "Hokkaido Winter", href: "#" },
          { label: "Okinawa Beach", href: "#" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Travel Guide", href: "#" },
          { label: "Visa Information", href: "#" },
          { label: "Packing Tips", href: "#" },
          { label: "Blog", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Us", href: "#" },
          { label: "Our Guides", href: "#" },
          { label: "Sustainability", href: "#" },
          { label: "Careers", href: "#" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "FAQ", href: "#" },
          { label: "Booking Policy", href: "#" },
          { label: "Contact", href: "#contact" },
          { label: "Emergency", href: "#" },
        ],
      },
    ],
    certifications: [
      "JATA Certified",
      "TripAdvisor Excellence",
      "ISO 9001",
    ],
    copyright: "© 2024 Japan Tourism. All rights reserved.",
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
  
  floatingWhatsApp: {
    message: "Chat with us!",
    number: "+81-XXX-XXXX-XXXX",
  },
} as const;

export type SiteContent = typeof siteContent;
