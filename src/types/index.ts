export type Role = "customer" | "admin";

export interface User {
  id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  gender?: "male" | "female" | "other";
  role: Role;
  addresses: Address[];
  createdBy?: string; // Admin ID who created this admin user
  isActive?: boolean; // Active/Inactive status for admins
  isDeleted?: boolean; // Whether account is permanently deleted
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  pincode: string;
  locality: string;
  addressLine: string;
  city: string;
  state: string;
  country: string;
  landmark?: string;
  alternatePhone?: string;
  addressType: "home" | "work";
  isDefault?: boolean;
  type?: "shipping" | "billing";
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  mrp?: number;
  discount?: number;
  images: string[];
  category: string;
  tags?: string[];
  createdAt: string;
  rating?: number;
  ratingCount?: number;
  reviewCount?: number;
  inventory?: number;
  isNew?: boolean;
  benefits?: string[];
  isReturnable?: boolean;
  returnDays?: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  location: { lat?: number; lng?: number; address?: string };
  status: "upcoming" | "ongoing" | "completed";
  capacity?: number;
  image?: string;
  registrations?: number;
  registrationAmount?: number;
  category?: string; // Dynamic category from admin (internal use only)
  kathaVachak?: string;
  contactAddress?: string;
  isRegistrationEnabled?: boolean;
  keyHighlights?: string[];
  specialPrivileges?: string[];
}

export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  image?: string;
  tags?: string[];
  published?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product: Product;
}

export type OrderStatus =
  // Normal Flow
  | "processing"
  | "confirmed"
  | "shipped"
  | "outfordelivery"
  | "delivered"
  // Cancellation Flow
  | "cancellationrequested"
  | "cancellationpending"
  | "cancellationapproved"
  | "cancellationrejected"
  | "refundinitiated"
  | "refundinprogress"
  | "refundcompleted"
  | "cancelled"
  // Return Flow
  | "returnrequested"
  | "returnpending"
  | "returnapproved"
  | "returnrejected"
  | "pickupscheduled"
  | "pickupattempted"
  | "pickupcompleted"
  | "intransittowarehouse"
  | "qcinprogress"
  | "qcpassed"
  | "qcfailed"
  | "returncompleted"
  | "returnclosed";

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  billingAddress?: Address;
  paymentStatus: "pending" | "paid" | "failed";
  createdAt: string;
  updatedAt?: string;
  // Cancel/Return request details
  cancelReason?: string;
  cancelComments?: string;
  cancelRequestedAt?: string;
  returnReason?: string;
  returnIssue?: string;
  returnImages?: string[];
  returnRequestedAt?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title?: string;
  description?: string;
}

export interface GalleryFolder {
  id: string;
  title: string;
  description?: string;
  images: string[]; // Array of image URLs
  createdAt: string;
}

export interface GalleryVideo {
  id: string;
  youtubeId: string;
  title?: string;
  description?: string;
}

export interface Review {
  id: string;
  productId: string;
  userId?: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  verified?: boolean;
}

export interface Comment {
  id: string;
  blogId: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  parentId?: string;
  isDeleted?: boolean;
  isFlagged?: boolean;
  flagReason?: string;
  flaggedBy?: string;
  flaggedAt?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  image?: string;
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order?: number;
  isActive?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface AboutCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  icon: string;
  order: number;
}

export interface TimelineItem {
  id: string;
  month: string;
  year: string;
  title: string;
  description: string;
  order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  order: number;
}

export interface FutureGoal {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface AboutUsSectionVisibility {
  missionVision: boolean;
  impactStats: boolean;
  ourStory: boolean;
  team: boolean;
  futureGoals: boolean;
  callToAction: boolean;
}

export interface AboutUsContent {
  cards: AboutCard[];
  impactStats: ImpactStat[];
  timeline: TimelineItem[];
  teamMembers: TeamMember[];
  futureGoals: FutureGoal[];
  footerDescription: string;
  sectionVisibility: AboutUsSectionVisibility;
}
