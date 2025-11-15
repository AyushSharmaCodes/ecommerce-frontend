import {
  Product,
  Event,
  Blog,
  GalleryImage,
  GalleryFolder,
  GalleryVideo,
  Order,
  User,
  Review,
  Comment,
  FAQ,
  AboutUsContent,
  AboutCard,
  ImpactStat,
  TimelineItem,
  TeamMember,
  FutureGoal,
  AboutUsSectionVisibility,
} from "@/types";
import {
  mockProducts,
  mockEvents,
  mockBlogs,
  mockGalleryImages,
  mockGalleryVideos,
  mockFAQs,
} from "./mockData";

const KEYS = {
  PRODUCTS: "admin_products",
  EVENTS: "admin_events",
  BLOGS: "admin_blogs",
  GALLERY_IMAGES: "admin_gallery_images",
  GALLERY_VIDEOS: "admin_gallery_videos",
  ORDERS: "admin_orders",
  USERS: "admin_users",
  REVIEWS: "product_reviews",
  COMMENTS: "blog_comments",
  CATEGORIES: "admin_categories",
  EVENT_CATEGORIES: "admin_event_categories",
  GALLERY_FOLDERS: "admin_gallery_folders",
  FAQS: "admin_faqs",
  ABOUT_US: "admin_about_us",
};

// Initialize localStorage with mock data if empty
const initializeStorage = () => {
  if (!localStorage.getItem(KEYS.PRODUCTS)) {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(mockProducts));
  }
  if (!localStorage.getItem(KEYS.EVENTS)) {
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(mockEvents));
  }
  if (!localStorage.getItem(KEYS.BLOGS)) {
    localStorage.setItem(KEYS.BLOGS, JSON.stringify(mockBlogs));
  }
  if (!localStorage.getItem(KEYS.GALLERY_IMAGES)) {
    localStorage.setItem(
      KEYS.GALLERY_IMAGES,
      JSON.stringify(mockGalleryImages)
    );
  }
  if (!localStorage.getItem(KEYS.GALLERY_VIDEOS)) {
    localStorage.setItem(
      KEYS.GALLERY_VIDEOS,
      JSON.stringify(mockGalleryVideos)
    );
  }
  if (!localStorage.getItem(KEYS.ORDERS)) {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.REVIEWS)) {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.COMMENTS)) {
    localStorage.setItem(KEYS.COMMENTS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.CATEGORIES)) {
    const defaultCategories = [
      { id: "1", name: "Dairy", createdAt: new Date().toISOString() },
      { id: "2", name: "Eco-Products", createdAt: new Date().toISOString() },
      { id: "3", name: "Personal Care", createdAt: new Date().toISOString() },
      { id: "4", name: "Pooja Items", createdAt: new Date().toISOString() },
      { id: "5", name: "Handicrafts", createdAt: new Date().toISOString() },
    ];
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(defaultCategories));
  }
  if (!localStorage.getItem(KEYS.EVENT_CATEGORIES)) {
    const defaultEventCategories = [
      { id: "1", name: "Katha", createdAt: new Date().toISOString() },
      { id: "2", name: "Workshop", createdAt: new Date().toISOString() },
      { id: "3", name: "Awareness", createdAt: new Date().toISOString() },
      { id: "4", name: "Celebration", createdAt: new Date().toISOString() },
      { id: "5", name: "Other", createdAt: new Date().toISOString() },
    ];
    localStorage.setItem(
      KEYS.EVENT_CATEGORIES,
      JSON.stringify(defaultEventCategories)
    );
  }
  if (!localStorage.getItem(KEYS.GALLERY_FOLDERS)) {
    localStorage.setItem(KEYS.GALLERY_FOLDERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(KEYS.FAQS)) {
    localStorage.setItem(KEYS.FAQS, JSON.stringify(mockFAQs));
  }
  if (!localStorage.getItem(KEYS.ABOUT_US)) {
    const defaultAboutUs: AboutUsContent = {
      cards: [
        {
          id: "1",
          title: "Our Mission",
          description:
            "To provide shelter, care, and rehabilitation for abandoned and injured cows while promoting sustainable farming practices and cow-based products.",
          icon: "Target",
          order: 1,
        },
        {
          id: "2",
          title: "Our Vision",
          description:
            "To create a society where every cow is respected, protected, and lives with dignity through community-driven welfare initiatives.",
          icon: "Eye",
          order: 2,
        },
      ],
      impactStats: [
        {
          id: "1",
          value: "500+",
          label: "Cows Rescued",
          icon: "TrendingUp",
          order: 1,
        },
        {
          id: "2",
          value: "2,000+",
          label: "Active Volunteers",
          icon: "Users",
          order: 2,
        },
        {
          id: "3",
          value: "₹1Cr+",
          label: "Funds Raised",
          icon: "Heart",
          order: 3,
        },
        {
          id: "4",
          value: "15+",
          label: "Awards Received",
          icon: "Award",
          order: 4,
        },
      ],
      timeline: [
        {
          id: "1",
          month: "January",
          year: "2015",
          title: "Foundation",
          description:
            "Started with a small shelter caring for 20 rescued cows",
          order: 1,
        },
        {
          id: "2",
          month: "March",
          year: "2017",
          title: "First Expansion",
          description:
            "Expanded facilities to accommodate 100+ cows with medical unit",
          order: 2,
        },
        {
          id: "3",
          month: "June",
          year: "2019",
          title: "Community Programs",
          description:
            "Launched education and awareness programs reaching 10,000+ people",
          order: 3,
        },
        {
          id: "4",
          month: "September",
          year: "2021",
          title: "Recognition",
          description: "Received state award for excellence in animal welfare",
          order: 4,
        },
        {
          id: "5",
          month: "November",
          year: "2023",
          title: "Major Milestone",
          description:
            "Crossed 500 rescued cows and established organic dairy unit",
          order: 5,
        },
        {
          id: "6",
          month: "December",
          year: "2025",
          title: "Current Day",
          description:
            "Leading cow welfare organization with nationwide impact",
          order: 6,
        },
      ],
      teamMembers: [
        {
          id: "1",
          name: "Dr. Rajesh Kumar",
          role: "Founder & CEO",
          image:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
          bio: "Veterinarian with 20+ years of experience in animal welfare and cow protection",
          order: 1,
        },
        {
          id: "2",
          name: "Priya Sharma",
          role: "Operations Director",
          image:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
          bio: "Expert in non-profit management and community outreach programs",
          order: 2,
        },
        {
          id: "3",
          name: "Arun Patel",
          role: "Veterinary Head",
          image:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
          bio: "Specialized in bovine healthcare with expertise in traditional and modern treatments",
          order: 3,
        },
        {
          id: "4",
          name: "Meera Singh",
          role: "Volunteer Coordinator",
          image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
          bio: "Passionate about building community connections and organizing welfare programs",
          order: 4,
        },
      ],
      futureGoals: [
        {
          id: "1",
          title: "Expand Capacity to 1000+ Cows",
          description:
            "Build additional facilities and infrastructure to rescue and care for over 1000 cows by 2027",
          order: 1,
        },
        {
          id: "2",
          title: "Establish Mobile Veterinary Units",
          description:
            "Launch 5 mobile units to provide healthcare services to cows in rural areas across the state",
          order: 2,
        },
        {
          id: "3",
          title: "Educational Partnerships",
          description:
            "Partner with 50+ schools and colleges to promote cow welfare awareness and sustainable practices",
          order: 3,
        },
        {
          id: "4",
          title: "Organic Product Expansion",
          description:
            "Scale up production of organic dairy and agricultural products to support goshala sustainability",
          order: 4,
        },
      ],
      footerDescription:
        "We are dedicated to the welfare and protection of cows. Our goshala provides shelter, medical care, and a loving home to abandoned and injured cows. Through community support and sustainable practices, we ensure every cow lives with dignity and care.",
      sectionVisibility: {
        missionVision: true,
        impactStats: true,
        ourStory: true,
        team: true,
        futureGoals: true,
        callToAction: true,
      },
    };
    localStorage.setItem(KEYS.ABOUT_US, JSON.stringify(defaultAboutUs));
  }
};

initializeStorage();

// Generic CRUD operations
const getItems = <T>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const setItems = <T>(key: string, items: T[]): void => {
  localStorage.setItem(key, JSON.stringify(items));
};

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Products
export const productStorage = {
  getAll: (): Product[] => getItems<Product>(KEYS.PRODUCTS),

  getById: (id: string): Product | undefined => {
    const products = getItems<Product>(KEYS.PRODUCTS);
    return products.find((p) => p.id === id);
  },

  create: (product: Omit<Product, "id" | "createdAt">): Product => {
    const products = getItems<Product>(KEYS.PRODUCTS);
    const newProduct: Product = {
      ...product,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    products.push(newProduct);
    setItems(KEYS.PRODUCTS, products);
    return newProduct;
  },

  update: (id: string, updates: Partial<Product>): Product | null => {
    const products = getItems<Product>(KEYS.PRODUCTS);
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...updates };
    setItems(KEYS.PRODUCTS, products);
    return products[index];
  },

  delete: (id: string): boolean => {
    const products = getItems<Product>(KEYS.PRODUCTS);
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) return false;
    setItems(KEYS.PRODUCTS, filtered);
    return true;
  },
};

// Events
export const eventStorage = {
  getAll: (): Event[] => getItems<Event>(KEYS.EVENTS),

  getById: (id: string): Event | undefined => {
    const events = getItems<Event>(KEYS.EVENTS);
    return events.find((e) => e.id === id);
  },

  create: (event: Omit<Event, "id">): Event => {
    const events = getItems<Event>(KEYS.EVENTS);
    const newEvent: Event = {
      ...event,
      id: generateId(),
    };
    events.push(newEvent);
    setItems(KEYS.EVENTS, events);
    return newEvent;
  },

  update: (id: string, updates: Partial<Event>): Event | null => {
    const events = getItems<Event>(KEYS.EVENTS);
    const index = events.findIndex((e) => e.id === id);
    if (index === -1) return null;

    events[index] = { ...events[index], ...updates };
    setItems(KEYS.EVENTS, events);
    return events[index];
  },

  delete: (id: string): boolean => {
    const events = getItems<Event>(KEYS.EVENTS);
    const filtered = events.filter((e) => e.id !== id);
    if (filtered.length === events.length) return false;
    setItems(KEYS.EVENTS, filtered);
    return true;
  },
};

// Blogs
export const blogStorage = {
  getAll: (): Blog[] => getItems<Blog>(KEYS.BLOGS),

  getById: (id: string): Blog | undefined => {
    const blogs = getItems<Blog>(KEYS.BLOGS);
    return blogs.find((b) => b.id === id);
  },

  create: (blog: Omit<Blog, "id" | "date">): Blog => {
    const blogs = getItems<Blog>(KEYS.BLOGS);
    const newBlog: Blog = {
      ...blog,
      id: generateId(),
      date: new Date().toISOString(),
    };
    blogs.push(newBlog);
    setItems(KEYS.BLOGS, blogs);
    return newBlog;
  },

  update: (id: string, updates: Partial<Blog>): Blog | null => {
    const blogs = getItems<Blog>(KEYS.BLOGS);
    const index = blogs.findIndex((b) => b.id === id);
    if (index === -1) return null;

    blogs[index] = { ...blogs[index], ...updates };
    setItems(KEYS.BLOGS, blogs);
    return blogs[index];
  },

  delete: (id: string): boolean => {
    const blogs = getItems<Blog>(KEYS.BLOGS);
    const filtered = blogs.filter((b) => b.id !== id);
    if (filtered.length === blogs.length) return false;
    setItems(KEYS.BLOGS, filtered);
    return true;
  },
};

// Gallery Images
export const galleryImageStorage = {
  getAll: (): GalleryImage[] => getItems<GalleryImage>(KEYS.GALLERY_IMAGES),

  getById: (id: string): GalleryImage | undefined => {
    const images = getItems<GalleryImage>(KEYS.GALLERY_IMAGES);
    return images.find((i) => i.id === id);
  },

  create: (image: Omit<GalleryImage, "id">): GalleryImage => {
    const images = getItems<GalleryImage>(KEYS.GALLERY_IMAGES);
    const newImage: GalleryImage = {
      ...image,
      id: generateId(),
    };
    images.push(newImage);
    setItems(KEYS.GALLERY_IMAGES, images);
    return newImage;
  },

  update: (id: string, updates: Partial<GalleryImage>): GalleryImage | null => {
    const images = getItems<GalleryImage>(KEYS.GALLERY_IMAGES);
    const index = images.findIndex((i) => i.id === id);
    if (index === -1) return null;

    images[index] = { ...images[index], ...updates };
    setItems(KEYS.GALLERY_IMAGES, images);
    return images[index];
  },

  delete: (id: string): boolean => {
    const images = getItems<GalleryImage>(KEYS.GALLERY_IMAGES);
    const filtered = images.filter((i) => i.id !== id);
    if (filtered.length === images.length) return false;
    setItems(KEYS.GALLERY_IMAGES, filtered);
    return true;
  },
};

// Gallery Videos
export const galleryVideoStorage = {
  getAll: (): GalleryVideo[] => getItems<GalleryVideo>(KEYS.GALLERY_VIDEOS),

  getById: (id: string): GalleryVideo | undefined => {
    const videos = getItems<GalleryVideo>(KEYS.GALLERY_VIDEOS);
    return videos.find((v) => v.id === id);
  },

  create: (video: Omit<GalleryVideo, "id">): GalleryVideo => {
    const videos = getItems<GalleryVideo>(KEYS.GALLERY_VIDEOS);
    const newVideo: GalleryVideo = {
      ...video,
      id: generateId(),
    };
    videos.push(newVideo);
    setItems(KEYS.GALLERY_VIDEOS, videos);
    return newVideo;
  },

  update: (id: string, updates: Partial<GalleryVideo>): GalleryVideo | null => {
    const videos = getItems<GalleryVideo>(KEYS.GALLERY_VIDEOS);
    const index = videos.findIndex((v) => v.id === id);
    if (index === -1) return null;

    videos[index] = { ...videos[index], ...updates };
    setItems(KEYS.GALLERY_VIDEOS, videos);
    return videos[index];
  },

  delete: (id: string): boolean => {
    const videos = getItems<GalleryVideo>(KEYS.GALLERY_VIDEOS);
    const filtered = videos.filter((v) => v.id !== id);
    if (filtered.length === videos.length) return false;
    setItems(KEYS.GALLERY_VIDEOS, filtered);
    return true;
  },
};

// Orders
export const orderStorage = {
  getAll: (): Order[] => getItems<Order>(KEYS.ORDERS),

  getById: (id: string): Order | undefined => {
    const orders = getItems<Order>(KEYS.ORDERS);
    return orders.find((o) => o.id === id);
  },

  getByUserId: (userId: string): Order[] => {
    const orders = getItems<Order>(KEYS.ORDERS);
    return orders.filter((o) => o.userId === userId);
  },

  create: (order: Order): Order => {
    const orders = getItems<Order>(KEYS.ORDERS);
    orders.push(order);
    setItems(KEYS.ORDERS, orders);
    return order;
  },

  update: (id: string, updates: Partial<Order>): Order | null => {
    const orders = getItems<Order>(KEYS.ORDERS);
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return null;

    orders[index] = { ...orders[index], ...updates };
    setItems(KEYS.ORDERS, orders);
    return orders[index];
  },

  delete: (id: string): boolean => {
    const orders = getItems<Order>(KEYS.ORDERS);
    const filtered = orders.filter((o) => o.id !== id);
    if (filtered.length === orders.length) return false;
    setItems(KEYS.ORDERS, filtered);
    return true;
  },
};

// Users
export const userStorage = {
  getAll: (): User[] => getItems<User>(KEYS.USERS),

  getById: (id: string): User | undefined => {
    const users = getItems<User>(KEYS.USERS);
    return users.find((u) => u.id === id);
  },

  create: (user: User): User => {
    const users = getItems<User>(KEYS.USERS);
    users.push(user);
    setItems(KEYS.USERS, users);
    return user;
  },

  update: (id: string, updates: Partial<User>): User | null => {
    const users = getItems<User>(KEYS.USERS);
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    users[index] = { ...users[index], ...updates };
    setItems(KEYS.USERS, users);
    return users[index];
  },

  delete: (id: string): boolean => {
    const users = getItems<User>(KEYS.USERS);
    const filtered = users.filter((u) => u.id !== id);
    if (filtered.length === users.length) return false;
    setItems(KEYS.USERS, filtered);
    return true;
  },
};

// Reviews
export const reviewStorage = {
  getAll: (): Review[] => getItems<Review>(KEYS.REVIEWS),

  getByProductId: (productId: string): Review[] => {
    const reviews = getItems<Review>(KEYS.REVIEWS);
    return reviews
      .filter((r) => r.productId === productId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  },

  create: (review: Omit<Review, "id" | "createdAt">): Review => {
    const reviews = getItems<Review>(KEYS.REVIEWS);
    const newReview: Review = {
      ...review,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    reviews.push(newReview);
    setItems(KEYS.REVIEWS, reviews);
    return newReview;
  },

  delete: (id: string): boolean => {
    const reviews = getItems<Review>(KEYS.REVIEWS);
    const filtered = reviews.filter((r) => r.id !== id);
    if (filtered.length === reviews.length) return false;
    setItems(KEYS.REVIEWS, filtered);
    return true;
  },
};

// Comments
export const commentStorage = {
  getAll: (): Comment[] => getItems<Comment>(KEYS.COMMENTS),

  getByBlogId: (blogId: string): Comment[] => {
    const comments = getItems<Comment>(KEYS.COMMENTS);
    return comments
      .filter((c) => c.blogId === blogId && !c.isDeleted)
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
  },

  create: (comment: Omit<Comment, "id" | "createdAt">): Comment => {
    const comments = getItems<Comment>(KEYS.COMMENTS);
    const newComment: Comment = {
      ...comment,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    comments.push(newComment);
    setItems(KEYS.COMMENTS, comments);
    return newComment;
  },

  update: (id: string, content: string): Comment | null => {
    const comments = getItems<Comment>(KEYS.COMMENTS);
    const index = comments.findIndex((c) => c.id === id);
    if (index === -1) return null;

    comments[index] = {
      ...comments[index],
      content,
      updatedAt: new Date().toISOString(),
    };
    setItems(KEYS.COMMENTS, comments);
    return comments[index];
  },

  flag: (id: string, reason: string, flaggedBy: string): Comment | null => {
    const comments = getItems<Comment>(KEYS.COMMENTS);
    const index = comments.findIndex((c) => c.id === id);
    if (index === -1) return null;

    comments[index] = {
      ...comments[index],
      isFlagged: true,
      flagReason: reason,
      flaggedBy,
      flaggedAt: new Date().toISOString(),
    };
    setItems(KEYS.COMMENTS, comments);
    return comments[index];
  },

  unflag: (id: string): Comment | null => {
    const comments = getItems<Comment>(KEYS.COMMENTS);
    const index = comments.findIndex((c) => c.id === id);
    if (index === -1) return null;

    comments[index] = {
      ...comments[index],
      isFlagged: false,
      flagReason: undefined,
      flaggedBy: undefined,
      flaggedAt: undefined,
    };
    setItems(KEYS.COMMENTS, comments);
    return comments[index];
  },

  getFlagged: (): Comment[] => {
    const comments = getItems<Comment>(KEYS.COMMENTS);
    return comments
      .filter((c) => c.isFlagged && !c.isDeleted)
      .sort(
        (a, b) =>
          new Date(b.flaggedAt || 0).getTime() -
          new Date(a.flaggedAt || 0).getTime()
      );
  },

  delete: (id: string): boolean => {
    const comments = getItems<Comment>(KEYS.COMMENTS);
    const index = comments.findIndex((c) => c.id === id);
    if (index === -1) return false;

    comments[index] = { ...comments[index], isDeleted: true };
    setItems(KEYS.COMMENTS, comments);
    return true;
  },
};

// Categories
export interface Category {
  id: string;
  name: string;
  createdAt: string;
}

export const categoryStorage = {
  getAll: (): Category[] => getItems<Category>(KEYS.CATEGORIES),

  getById: (id: string): Category | undefined => {
    const categories = getItems<Category>(KEYS.CATEGORIES);
    return categories.find((c) => c.id === id);
  },

  create: (name: string): Category => {
    const categories = getItems<Category>(KEYS.CATEGORIES);
    const newCategory: Category = {
      id: generateId(),
      name: name.trim(),
      createdAt: new Date().toISOString(),
    };
    categories.push(newCategory);
    setItems(KEYS.CATEGORIES, categories);
    return newCategory;
  },

  update: (id: string, name: string): Category | null => {
    const categories = getItems<Category>(KEYS.CATEGORIES);
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) return null;

    categories[index] = { ...categories[index], name: name.trim() };
    setItems(KEYS.CATEGORIES, categories);
    return categories[index];
  },

  delete: (id: string): boolean => {
    const categories = getItems<Category>(KEYS.CATEGORIES);
    const filtered = categories.filter((c) => c.id !== id);
    if (filtered.length === categories.length) return false;
    setItems(KEYS.CATEGORIES, filtered);
    return true;
  },
};

// Event Categories (for internal admin use only)
export const eventCategoryStorage = {
  getAll: (): Category[] => getItems<Category>(KEYS.EVENT_CATEGORIES),

  getById: (id: string): Category | undefined => {
    const categories = getItems<Category>(KEYS.EVENT_CATEGORIES);
    return categories.find((c) => c.id === id);
  },

  create: (name: string): Category => {
    const categories = getItems<Category>(KEYS.EVENT_CATEGORIES);
    const newCategory: Category = {
      id: generateId(),
      name: name.trim(),
      createdAt: new Date().toISOString(),
    };
    categories.push(newCategory);
    setItems(KEYS.EVENT_CATEGORIES, categories);
    return newCategory;
  },

  update: (id: string, name: string): Category | null => {
    const categories = getItems<Category>(KEYS.EVENT_CATEGORIES);
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) return null;

    categories[index] = { ...categories[index], name: name.trim() };
    setItems(KEYS.EVENT_CATEGORIES, categories);
    return categories[index];
  },

  delete: (id: string): boolean => {
    const categories = getItems<Category>(KEYS.EVENT_CATEGORIES);
    const filtered = categories.filter((c) => c.id !== id);
    if (filtered.length === categories.length) return false;
    setItems(KEYS.EVENT_CATEGORIES, filtered);
    return true;
  },
};

// Gallery Folders
export const galleryFolderStorage = {
  getAll: (): GalleryFolder[] => getItems<GalleryFolder>(KEYS.GALLERY_FOLDERS),

  getById: (id: string): GalleryFolder | undefined => {
    const folders = getItems<GalleryFolder>(KEYS.GALLERY_FOLDERS);
    return folders.find((f) => f.id === id);
  },

  create: (folder: Omit<GalleryFolder, "id" | "createdAt">): GalleryFolder => {
    const folders = getItems<GalleryFolder>(KEYS.GALLERY_FOLDERS);
    const newFolder: GalleryFolder = {
      ...folder,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    folders.push(newFolder);
    setItems(KEYS.GALLERY_FOLDERS, folders);
    return newFolder;
  },

  update: (
    id: string,
    updates: Partial<GalleryFolder>
  ): GalleryFolder | null => {
    const folders = getItems<GalleryFolder>(KEYS.GALLERY_FOLDERS);
    const index = folders.findIndex((f) => f.id === id);
    if (index === -1) return null;

    folders[index] = { ...folders[index], ...updates };
    setItems(KEYS.GALLERY_FOLDERS, folders);
    return folders[index];
  },

  delete: (id: string): boolean => {
    const folders = getItems<GalleryFolder>(KEYS.GALLERY_FOLDERS);
    const filtered = folders.filter((f) => f.id !== id);
    if (filtered.length === folders.length) return false;
    setItems(KEYS.GALLERY_FOLDERS, filtered);
    return true;
  },

  // Add images to folder
  addImages: (id: string, imageUrls: string[]): GalleryFolder | null => {
    const folders = getItems<GalleryFolder>(KEYS.GALLERY_FOLDERS);
    const index = folders.findIndex((f) => f.id === id);
    if (index === -1) return null;

    folders[index].images = [...folders[index].images, ...imageUrls];
    setItems(KEYS.GALLERY_FOLDERS, folders);
    return folders[index];
  },

  // Remove image from folder
  removeImage: (folderId: string, imageUrl: string): GalleryFolder | null => {
    const folders = getItems<GalleryFolder>(KEYS.GALLERY_FOLDERS);
    const index = folders.findIndex((f) => f.id === folderId);
    if (index === -1) return null;

    folders[index].images = folders[index].images.filter(
      (url) => url !== imageUrl
    );
    setItems(KEYS.GALLERY_FOLDERS, folders);
    return folders[index];
  },
};

// FAQ Storage
export const faqStorage = {
  getAll: (): FAQ[] => {
    return getItems<FAQ>(KEYS.FAQS);
  },

  getById: (id: string): FAQ | null => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    return faqs.find((f) => f.id === id) || null;
  },

  getByCategory: (category: string): FAQ[] => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    return faqs.filter((f) => f.category === category && f.isActive !== false);
  },

  create: (faq: Omit<FAQ, "id" | "createdAt">): FAQ => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    const newFaq: FAQ = {
      ...faq,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      isActive: faq.isActive !== false,
    };
    setItems(KEYS.FAQS, [...faqs, newFaq]);
    return newFaq;
  },

  update: (id: string, updates: Partial<FAQ>): FAQ | null => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    const index = faqs.findIndex((f) => f.id === id);
    if (index === -1) return null;

    faqs[index] = {
      ...faqs[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    setItems(KEYS.FAQS, faqs);
    return faqs[index];
  },

  delete: (id: string): boolean => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    const filtered = faqs.filter((f) => f.id !== id);
    if (filtered.length === faqs.length) return false;
    setItems(KEYS.FAQS, filtered);
    return true;
  },

  getCategories: (): string[] => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    const categories = new Set(faqs.map((f) => f.category));
    return Array.from(categories).sort();
  },

  // Category management methods
  updateCategory: (oldCategory: string, newCategory: string): boolean => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    const updatedFaqs = faqs.map((faq) =>
      faq.category === oldCategory
        ? { ...faq, category: newCategory, updatedAt: new Date().toISOString() }
        : faq
    );
    setItems(KEYS.FAQS, updatedFaqs);
    return true;
  },

  deleteCategory: (category: string): boolean => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    const faqsInCategory = faqs.filter((f) => f.category === category);
    if (faqsInCategory.length > 0) {
      // Category has FAQs, cannot delete
      return false;
    }
    return true;
  },

  reorder: (faqIds: string[]): void => {
    const faqs = getItems<FAQ>(KEYS.FAQS);
    const reordered = faqs.map((faq) => ({
      ...faq,
      order: faqIds.indexOf(faq.id),
    }));
    reordered.sort((a, b) => (a.order || 0) - (b.order || 0));
    setItems(KEYS.FAQS, reordered);
  },
};

// About Us Content
export const aboutUsStorage = {
  get: (): AboutUsContent | null => {
    const data = localStorage.getItem(KEYS.ABOUT_US);
    return data ? JSON.parse(data) : null;
  },

  update: (content: AboutUsContent): void => {
    localStorage.setItem(KEYS.ABOUT_US, JSON.stringify(content));
  },

  // Cards (Mission/Vision)
  addCard: (card: Omit<AboutCard, "id">): AboutCard => {
    const content = aboutUsStorage.get();
    if (!content) throw new Error("About Us content not initialized");

    const newCard: AboutCard = {
      ...card,
      id: generateId(),
    };
    content.cards.push(newCard);
    aboutUsStorage.update(content);
    return newCard;
  },

  updateCard: (
    id: string,
    updates: Partial<Omit<AboutCard, "id">>
  ): AboutCard | null => {
    const content = aboutUsStorage.get();
    if (!content) return null;

    const index = content.cards.findIndex((c) => c.id === id);
    if (index === -1) return null;

    content.cards[index] = { ...content.cards[index], ...updates };
    aboutUsStorage.update(content);
    return content.cards[index];
  },

  deleteCard: (id: string): boolean => {
    const content = aboutUsStorage.get();
    if (!content) return false;

    const filtered = content.cards.filter((c) => c.id !== id);
    if (filtered.length === content.cards.length) return false;
    content.cards = filtered;
    aboutUsStorage.update(content);
    return true;
  },

  // Impact Stats
  updateImpactStat: (
    id: string,
    updates: Partial<Omit<ImpactStat, "id">>
  ): ImpactStat | null => {
    const content = aboutUsStorage.get();
    if (!content) return null;

    const index = content.impactStats.findIndex((s) => s.id === id);
    if (index === -1) return null;

    content.impactStats[index] = { ...content.impactStats[index], ...updates };
    aboutUsStorage.update(content);
    return content.impactStats[index];
  },

  // Timeline
  addTimelineItem: (item: Omit<TimelineItem, "id">): TimelineItem => {
    const content = aboutUsStorage.get();
    if (!content) throw new Error("About Us content not initialized");

    const newItem: TimelineItem = {
      ...item,
      id: generateId(),
    };
    content.timeline.push(newItem);
    aboutUsStorage.update(content);
    return newItem;
  },

  updateTimelineItem: (
    id: string,
    updates: Partial<Omit<TimelineItem, "id">>
  ): TimelineItem | null => {
    const content = aboutUsStorage.get();
    if (!content) return null;

    const index = content.timeline.findIndex((t) => t.id === id);
    if (index === -1) return null;

    content.timeline[index] = { ...content.timeline[index], ...updates };
    aboutUsStorage.update(content);
    return content.timeline[index];
  },

  deleteTimelineItem: (id: string): boolean => {
    const content = aboutUsStorage.get();
    if (!content) return false;

    const filtered = content.timeline.filter((t) => t.id !== id);
    if (filtered.length === content.timeline.length) return false;
    content.timeline = filtered;
    aboutUsStorage.update(content);
    return true;
  },

  // Team Members
  addTeamMember: (member: Omit<TeamMember, "id">): TeamMember => {
    const content = aboutUsStorage.get();
    if (!content) throw new Error("About Us content not initialized");

    const newMember: TeamMember = {
      ...member,
      id: generateId(),
    };
    content.teamMembers.push(newMember);
    aboutUsStorage.update(content);
    return newMember;
  },

  updateTeamMember: (
    id: string,
    updates: Partial<Omit<TeamMember, "id">>
  ): TeamMember | null => {
    const content = aboutUsStorage.get();
    if (!content) return null;

    const index = content.teamMembers.findIndex((m) => m.id === id);
    if (index === -1) return null;

    content.teamMembers[index] = { ...content.teamMembers[index], ...updates };
    aboutUsStorage.update(content);
    return content.teamMembers[index];
  },

  deleteTeamMember: (id: string): boolean => {
    const content = aboutUsStorage.get();
    if (!content) return false;

    const filtered = content.teamMembers.filter((m) => m.id !== id);
    if (filtered.length === content.teamMembers.length) return false;
    content.teamMembers = filtered;
    aboutUsStorage.update(content);
    return true;
  },

  // Future Goals
  addFutureGoal: (goal: Omit<FutureGoal, "id">): FutureGoal => {
    const content = aboutUsStorage.get();
    if (!content) throw new Error("About Us content not initialized");

    const newGoal: FutureGoal = {
      ...goal,
      id: generateId(),
    };
    content.futureGoals.push(newGoal);
    aboutUsStorage.update(content);
    return newGoal;
  },

  updateFutureGoal: (
    id: string,
    updates: Partial<Omit<FutureGoal, "id">>
  ): FutureGoal | null => {
    const content = aboutUsStorage.get();
    if (!content) return null;

    const index = content.futureGoals.findIndex((g) => g.id === id);
    if (index === -1) return null;

    content.futureGoals[index] = { ...content.futureGoals[index], ...updates };
    aboutUsStorage.update(content);
    return content.futureGoals[index];
  },

  deleteFutureGoal: (id: string): boolean => {
    const content = aboutUsStorage.get();
    if (!content) return false;

    const filtered = content.futureGoals.filter((g) => g.id !== id);
    if (filtered.length === content.futureGoals.length) return false;
    content.futureGoals = filtered;
    aboutUsStorage.update(content);
    return true;
  },

  // Footer Description
  updateFooterDescription: (description: string): void => {
    const content = aboutUsStorage.get();
    if (!content) return;

    content.footerDescription = description;
    aboutUsStorage.update(content);
  },

  // Section Visibility
  updateSectionVisibility: (
    visibility: Partial<AboutUsSectionVisibility>
  ): void => {
    const content = aboutUsStorage.get();
    if (!content) return;

    content.sectionVisibility = {
      ...content.sectionVisibility,
      ...visibility,
    };
    aboutUsStorage.update(content);
  },
};
