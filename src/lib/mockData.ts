import { Product, Event, Blog, GalleryImage, GalleryVideo, FAQ } from "@/types";
import productMilkImg from "@/assets/product-milk.jpg";
import productGheeImg from "@/assets/product-ghee.jpg";
import productSoapImg from "@/assets/product-soap.jpg";
import productFertilizerImg from "@/assets/product-fertilizer.jpg";
import eventAwarenessImg from "@/assets/event-awareness.jpg";
import eventFarmingImg from "@/assets/event-farming.jpg";
import eventCelebrationImg from "@/assets/event-celebration.jpg";
import eventHealthImg from "@/assets/event-health.jpg";
import blogMilkBenefitsImg from "@/assets/blog-milk-benefits.jpg";
import blogSustainableFarmingImg from "@/assets/blog-sustainable-farming.jpg";
import blogCowDungImg from "@/assets/blog-cow-dung.jpg";

// Helper to check if product is new (within 3 months)
export const isProductNew = (createdAt: string): boolean => {
  const created = new Date(createdAt);
  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  return created > threeMonthsAgo;
};

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "Pure Cow Milk",
    description:
      "Fresh, organic cow milk delivered daily from our farm. Rich in nutrients and completely natural.",
    price: 60,
    mrp: 80,
    discount: 25,
    images: [productMilkImg, productMilkImg, productMilkImg, productMilkImg],
    category: "Dairy",
    tags: ["organic", "fresh", "traditional"],
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.8,
    ratingCount: 180,
    reviewCount: 142,
    inventory: 100,
    benefits: [
      "Rich in calcium and protein",
      "Boosts immunity",
      "Fresh from farm daily",
      "No preservatives",
    ],
    isReturnable: false,
    returnDays: 0,
  },
  {
    id: "2",
    title: "Organic Cow Ghee",
    description:
      "Traditional hand-churned ghee made from pure cow milk. Perfect for cooking and Ayurvedic practices.",
    price: 850,
    mrp: 1100,
    discount: 23,
    images: [
      productGheeImg,
      productGheeImg,
      productGheeImg,
      productGheeImg,
      productGheeImg,
      productGheeImg,
    ],
    category: "Dairy",
    tags: ["organic", "ayurvedic", "traditional"],
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.9,
    ratingCount: 125,
    reviewCount: 98,
    inventory: 50,
    benefits: [
      "100% pure cow ghee",
      "Hand-churned traditional method",
      "Rich in vitamins A, D, E, K",
      "Enhances digestion",
    ],
    isReturnable: true,
    returnDays: 7,
  },
  {
    id: "3",
    title: "Cow Dung Cakes",
    description:
      "Natural cow dung cakes for traditional rituals and eco-friendly fuel. Sun-dried and handmade.",
    price: 120,
    mrp: 150,
    discount: 20,
    images: ["/placeholder.svg"],
    category: "Eco-Products",
    tags: ["ecofriendly", "traditional"],
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.5,
    ratingCount: 95,
    reviewCount: 67,
    inventory: 200,
    benefits: [
      "Eco-friendly fuel",
      "Perfect for traditional rituals",
      "Natural mosquito repellent",
      "Sun-dried naturally",
    ],
    isReturnable: true,
    returnDays: 10,
  },
  {
    id: "4",
    title: "Organic Fertilizer",
    description:
      "Natural cow dung compost for your garden. Rich in nutrients and completely organic.",
    price: 300,
    mrp: 400,
    discount: 25,
    images: [productFertilizerImg],
    category: "Eco-Products",
    tags: ["organic", "ecofriendly"],
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.7,
    ratingCount: 115,
    reviewCount: 89,
    inventory: 150,
    benefits: [
      "100% organic compost",
      "Improves soil fertility",
      "Chemical-free",
      "Promotes plant growth",
    ],
    isReturnable: true,
    returnDays: 15,
  },
  {
    id: "5",
    title: "Cow Milk Soap",
    description:
      "Handmade natural soap enriched with pure cow milk. Gentle on skin and moisturizing.",
    price: 150,
    mrp: 200,
    discount: 25,
    images: [productSoapImg],
    category: "Personal Care",
    tags: ["organic", "homemade", "ayurvedic"],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.6,
    ratingCount: 165,
    reviewCount: 124,
    inventory: 80,
    benefits: [
      "Natural moisturizer",
      "Gentle on sensitive skin",
      "Contains pure cow milk",
      "Handmade with care",
    ],
    isReturnable: true,
    returnDays: 7,
  },
  {
    id: "6",
    title: "Fresh Curd",
    description:
      "Thick, creamy curd made from pure cow milk. Perfect for daily consumption and cooking.",
    price: 80,
    mrp: 100,
    discount: 20,
    images: ["/placeholder.svg"],
    category: "Dairy",
    tags: ["fresh", "organic"],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.7,
    ratingCount: 200,
    reviewCount: 156,
    inventory: 120,
    benefits: [
      "Made from pure cow milk",
      "Probiotic-rich",
      "Aids digestion",
      "Fresh daily preparation",
    ],
    isReturnable: false,
    returnDays: 0,
  },
  {
    id: "7",
    title: "Cow Urine Ark",
    description:
      "Traditional Ayurvedic cow urine ark for health and wellness. Purified and processed.",
    price: 200,
    mrp: 250,
    discount: 20,
    images: ["/placeholder.svg"],
    category: "Ayurvedic",
    tags: ["ayurvedic", "traditional"],
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.4,
    ratingCount: 85,
    reviewCount: 62,
    inventory: 60,
    benefits: [
      "Traditional remedy",
      "Purified and safe",
      "Supports immunity",
      "Ancient wisdom",
    ],
    isReturnable: true,
    returnDays: 7,
  },
  {
    id: "8",
    title: "Cow Dung Diyas",
    description:
      "Handmade eco-friendly diyas from cow dung. Perfect for festivals and worship.",
    price: 50,
    mrp: 70,
    discount: 29,
    images: ["/placeholder.svg"],
    category: "Eco-Products",
    tags: ["ecofriendly", "traditional"],
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    rating: 4.8,
    ratingCount: 140,
    reviewCount: 110,
    inventory: 250,
    benefits: [
      "100% eco-friendly",
      "Handmade with care",
      "Long-lasting burn",
      "Traditional and sacred",
    ],
    isReturnable: true,
    returnDays: 10,
  },
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Cow Welfare Awareness Program",
    description:
      "Join us for an educational program about cow welfare and sustainable farming practices. This comprehensive event will cover the importance of cow protection in our society, the benefits of cow-based farming, and how we can contribute to their wellbeing.",
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "10:00 AM",
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: "2:00 PM",
    location: {
      address: "Community Hall, Main Street, New Delhi",
      lat: 28.6139,
      lng: 77.209,
    },
    status: "upcoming",
    capacity: 100,
    registrations: 45,
    registrationAmount: 0,
    category: "awareness",
    image: eventAwarenessImg,
    isRegistrationEnabled: true,
    keyHighlights: [
      "Learn about cow welfare and protection laws",
      "Interactive sessions with farmers and experts",
      "Free educational materials and resources",
      "Networking with like-minded individuals",
    ],
    specialPrivileges: [
      "Complimentary prasad and refreshments",
      "Certificate of participation",
      "Access to exclusive cow protection resources",
    ],
  },
  {
    id: "2",
    title: "Organic Farming Workshop",
    description:
      "Learn about organic farming techniques and the role of cows in sustainable agriculture.",
    startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    location: {
      address: "Farm Location, Village Road, Haryana",
      lat: 28.6139,
      lng: 77.209,
    },
    status: "upcoming",
    capacity: 50,
    registrations: 28,
    registrationAmount: 500,
    category: "workshop",
    image: eventFarmingImg,
  },
  {
    id: "3",
    title: "Bhagavad Gita Katha",
    description:
      "Sacred discourse on Bhagavad Gita teachings and cow protection in Hindu scriptures. Experience the divine wisdom of the Bhagavad Gita and learn about the sacred significance of cows in our culture and tradition.",
    startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "6:00 PM",
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: "9:00 PM",
    location: {
      address: "Radha Krishna Temple, Vrindavan, Uttar Pradesh",
      lat: 27.5806,
      lng: 77.6978,
    },
    contactAddress: "Radha Krishna Temple, Vrindavan, Uttar Pradesh",
    status: "ongoing",
    capacity: 200,
    registrations: 150,
    registrationAmount: 0,
    category: "katha",
    kathaVachak: "Pandit Ramesh Shastri",
    image: eventCelebrationImg,
    isRegistrationEnabled: true,
    keyHighlights: [
      "Daily discourse on Bhagavad Gita chapters",
      "Special teachings on cow protection",
      "Morning and evening aarti",
      "Question and answer sessions",
      "Distribution of sacred texts",
    ],
    specialPrivileges: [
      "Front row seating for registered devotees",
      "Prasad distribution after each session",
      "Personal blessings from Katha Vachak",
      "Complimentary Bhagavad Gita book",
      "VIP darshan arrangements",
    ],
  },
  {
    id: "4",
    title: "Cow Adoption Drive",
    description:
      "Learn about our cow adoption program and sponsor a cow to support our gaushala.",
    startDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "11:00 AM",
    endTime: "3:00 PM",
    location: {
      address: "Gaushala Complex, Vrindavan, Uttar Pradesh",
      lat: 27.5806,
      lng: 77.6978,
    },
    status: "upcoming",
    capacity: 80,
    registrations: 35,
    registrationAmount: 100,
    category: "awareness",
    image: eventAwarenessImg,
  },
  {
    id: "5",
    title: "Ayurvedic Health Camp",
    description:
      "Free health checkup and consultation on Ayurvedic treatments using cow products.",
    startDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "8:00 AM",
    endTime: "4:00 PM",
    location: {
      address: "Municipal Ground, Rishikesh, Uttarakhand",
      lat: 30.0869,
      lng: 78.2676,
    },
    status: "upcoming",
    capacity: 150,
    registrations: 68,
    registrationAmount: 0,
    category: "celebration",
    image: eventHealthImg,
  },
  {
    id: "6",
    title: "Traditional Ghee Making Workshop",
    description:
      "Hands-on workshop to learn the traditional method of making pure cow ghee at home.",
    startDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "10:00 AM",
    endTime: "2:00 PM",
    location: {
      address: "Community Center, Mathura, Uttar Pradesh",
      lat: 27.4924,
      lng: 77.6737,
    },
    status: "upcoming",
    capacity: 40,
    registrations: 22,
    registrationAmount: 300,
    category: "workshop",
    image: eventFarmingImg,
  },
  {
    id: "7",
    title: "Gopashtami Celebration",
    description:
      "Join us in celebrating Gopashtami, the auspicious day dedicated to cows and Krishna.",
    startDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "6:00 AM",
    endTime: "8:00 PM",
    location: {
      address: "Iskcon Temple, Mayapur, West Bengal",
      lat: 23.4232,
      lng: 88.3886,
    },
    status: "upcoming",
    capacity: 500,
    registrations: 285,
    registrationAmount: 0,
    category: "celebration",
    image: eventCelebrationImg,
  },
  {
    id: "8",
    title: "Cow Products Exhibition",
    description:
      "Exhibition showcasing various cow-based products and their benefits for sustainable living.",
    startDate: new Date(Date.now() + 49 * 24 * 60 * 60 * 1000).toISOString(),
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    location: {
      address: "Exhibition Ground, Jaipur, Rajasthan",
      lat: 26.9124,
      lng: 75.7873,
    },
    status: "upcoming",
    capacity: 200,
    registrations: 95,
    registrationAmount: 50,
    category: "awareness",
    image: eventAwarenessImg,
  },
];

export const mockTestimonials: any[] = [
  {
    id: "1",
    name: "Priya Sharma",
    role: "Regular Customer",
    content:
      "The pure cow milk and ghee from this gaushala has transformed our family's health. The quality is exceptional and you can taste the difference. Highly recommended!",
    rating: 5,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    role: "Organic Farmer",
    content:
      "I've been using their cow dung fertilizer for my farm and the results are amazing. My crops are healthier and the soil quality has improved significantly.",
    rating: 5,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    name: "Anita Desai",
    role: "Health Enthusiast",
    content:
      "The cow milk soap is gentle on my sensitive skin. All their products are natural and authentic. I'm so glad I found this gaushala!",
    rating: 5,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    name: "Vikram Singh",
    role: "Event Participant",
    content:
      "Attended their organic farming workshop and learned so much about sustainable practices. The team is knowledgeable and passionate about cow welfare.",
    rating: 5,
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    name: "Meera Patel",
    role: "Community Member",
    content:
      "Supporting this gaushala has been one of the best decisions. Their dedication to cow protection and promoting traditional values is truly inspiring.",
    rating: 5,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "6",
    name: "Amit Verma",
    role: "Product Buyer",
    content:
      "The hand-churned ghee is pure gold! It reminds me of my grandmother's traditional methods. Worth every penny for authentic quality.",
    rating: 5,
    createdAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockBlogs: Blog[] = [
  {
    id: "1",
    title: "The Benefits of Pure Cow Milk",
    excerpt:
      "Discover the numerous health benefits of consuming pure, organic cow milk.",
    content: "Full content of the blog post about cow milk benefits...",
    author: "Dr. Sharma",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["health", "nutrition"],
    image: blogMilkBenefitsImg,
  },
  {
    id: "2",
    title: "Sustainable Farming with Cows",
    excerpt:
      "How cows play a vital role in sustainable and organic farming practices.",
    content: "Full content about sustainable farming...",
    author: "Priya Singh",
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["farming", "sustainability"],
    image: blogSustainableFarmingImg,
  },
  {
    id: "3",
    title: "Traditional Uses of Cow Dung",
    excerpt:
      "Ancient wisdom meets modern eco-friendly practices with cow dung products.",
    content: "Full content about cow dung uses...",
    author: "Rajesh Kumar",
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ["tradition", "eco-friendly"],
    image: blogCowDungImg,
  },
];

export const mockGalleryImages: GalleryImage[] = [
  {
    id: "1",
    url: "/placeholder.svg",
    title: "Happy Cows",
    description: "Our healthy and happy cows",
  },
  {
    id: "2",
    url: "/placeholder.svg",
    title: "Farm Life",
    description: "Daily life at our farm",
  },
  {
    id: "3",
    url: "/placeholder.svg",
    title: "Milk Collection",
    description: "Fresh milk collection process",
  },
  {
    id: "4",
    url: "/placeholder.svg",
    title: "Cow Care",
    description: "Caring for our cows",
  },
];

export const mockGalleryVideos: GalleryVideo[] = [
  {
    id: "1",
    youtubeId: "dQw4w9WgXcQ",
    title: "Our Farm Tour",
    description: "Virtual tour of our farm",
  },
  {
    id: "2",
    youtubeId: "dQw4w9WgXcQ",
    title: "Cow Welfare",
    description: "How we care for our cows",
  },
  {
    id: "3",
    youtubeId: "dQw4w9WgXcQ",
    title: "Product Making",
    description: "See how we make our products",
  },
];

// Mock API functions (replace these with real API calls)
export const mockApi = {
  getProducts: async (params?: {
    category?: string;
    search?: string;
    sort?: string;
  }) => {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API delay
    let products = mockProducts.map((p) => ({
      ...p,
      isNew: isProductNew(p.createdAt),
    }));

    if (params?.category) {
      products = products.filter((p) => p.category === params.category);
    }
    if (params?.search) {
      products = products.filter(
        (p) =>
          p.title.toLowerCase().includes(params.search!.toLowerCase()) ||
          p.description.toLowerCase().includes(params.search!.toLowerCase())
      );
    }
    if (params?.sort) {
      switch (params.sort) {
        case "newest":
          products.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          break;
        case "popular":
          products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
          break;
        case "priceLowHigh":
          products.sort((a, b) => a.price - b.price);
          break;
        case "priceHighLow":
          products.sort((a, b) => b.price - a.price);
          break;
      }
    }

    return { data: products };
  },

  getProduct: async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const product = mockProducts.find((p) => p.id === id);
    if (!product) throw new Error("Product not found");
    return { data: { ...product, isNew: isProductNew(product.createdAt) } };
  },

  getEvents: async (status?: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    let events = mockEvents;
    if (status) {
      events = events.filter((e) => e.status === status);
    }
    return { data: events };
  },

  getEventById: async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const event = mockEvents.find((e) => e.id === id);
    if (!event) throw new Error("Event not found");
    return { data: event };
  },

  getBlogs: async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Sort blogs by date, newest first
    const sortedBlogs = [...mockBlogs].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return { data: sortedBlogs };
  },

  getTestimonials: async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    // Sort testimonials by date, newest first
    const sortedTestimonials = [...mockTestimonials].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return { data: sortedTestimonials };
  },

  login: async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    // Mock: admin@example.com is admin, others are customers
    const role = email === "admin@example.com" ? "admin" : "customer";
    return {
      data: {
        token: "mock-jwt-token-" + Date.now(),
        user: {
          id: "1",
          name: "Test User",
          email,
          role,
          addresses: [],
        },
      },
    };
  },
};

export const mockFAQs: FAQ[] = [
  {
    id: "1",
    question: "What is Gaushala's mission?",
    answer:
      "Our mission is to provide a safe haven for cows, protect them from harm, and promote their welfare while preserving traditional Vedic values. We are dedicated to creating awareness about the importance of cow protection and sustainable farming practices that benefit both animals and the environment.",
    category: "Cow Welfare",
    order: 1,
    isActive: true,
    createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    question: "How do you care for the cows?",
    answer:
      "Our cows receive comprehensive care including regular veterinary check-ups, nutritious organic feed, clean shelters, and plenty of space to graze freely. We follow traditional and modern best practices to ensure their physical and emotional well-being. Each cow is treated with love and respect, and we maintain a low stress environment.",
    category: "Cow Welfare",
    order: 2,
    isActive: true,
    createdAt: new Date(Date.now() - 85 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    question: "Can I visit the Gaushala?",
    answer:
      "Yes! We welcome visitors who want to learn about cow welfare and our farming practices. Please contact us in advance to schedule a visit. We also organize regular events and workshops where you can interact with our cows and learn about sustainable agriculture. Check our Events page for upcoming opportunities.",
    category: "Cow Welfare",
    order: 3,
    isActive: true,
    createdAt: new Date(Date.now() - 80 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    question: "Are your products organic and chemical-free?",
    answer:
      "Yes! All our products are 100% organic and free from chemicals, pesticides, and artificial additives. Our cows are fed only natural, organic fodder, and we use traditional methods for product preparation. We maintain strict quality standards to ensure you receive pure, wholesome products that honor ancient traditions.",
    category: "Products",
    order: 1,
    isActive: true,
    createdAt: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    question: "What products do you offer?",
    answer:
      "We offer a range of cow-based products including fresh milk, ghee (clarified butter), curd, cow milk soap, cow dung cakes for traditional rituals, and organic fertilizer made from cow dung compost. All products are handmade using traditional methods and sourced directly from our Gaushala.",
    category: "Products",
    order: 2,
    isActive: true,
    createdAt: new Date(Date.now() - 70 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "6",
    question: "How can I place an order?",
    answer:
      "You can browse our products on the Shop page and add items to your cart. We offer convenient online ordering with multiple payment options including credit/debit cards, UPI, and cash on delivery. Orders are typically processed within 24 hours, and we provide reliable delivery to your doorstep.",
    category: "Orders & Delivery",
    order: 1,
    isActive: true,
    createdAt: new Date(Date.now() - 65 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "7",
    question: "What are your delivery areas?",
    answer:
      "We currently deliver to most areas within the city and surrounding regions. Delivery charges may vary based on distance. For areas outside our regular delivery zone, please contact us, and we'll do our best to arrange delivery. We also offer pickup options from our Gaushala for local customers.",
    category: "Orders & Delivery",
    order: 2,
    isActive: true,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "8",
    question: "How can I donate to the Gaushala?",
    answer:
      "We accept donations through our website's Donate page. You can make one-time contributions or set up monthly recurring donations. We also accept in-kind donations of fodder, veterinary supplies, and farm equipment. All donations are used directly for cow care and facility maintenance. Donation receipts are provided for tax purposes.",
    category: "Donations",
    order: 1,
    isActive: true,
    createdAt: new Date(Date.now() - 55 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
