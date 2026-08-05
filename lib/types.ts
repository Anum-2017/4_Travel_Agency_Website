export type Category =
  | "beaches"
  | "mountains"
  | "adventure"
  | "luxury"
  | "cultural";

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  category: Category;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  highlights: string[];
}

export interface TravelPackage {
  id: string;
  title: string;
  location: string;
  image: string;
  price: number;
  originalPrice?: number;
  duration: string;
  rating: number;
  reviews: number;
  activities: string[];
  category: Category;
  featured?: boolean;
  discount?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  quote: string;
  trip: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  destination: string;
  travelDate: string;
  travelers: string;
  message: string;
}
