import type {
  Category,
  Destination,
  Stat,
  TeamMember,
  Testimonial,
  TravelPackage,
} from "@/lib/types";

export const categoryLabels: Record<Category, string> = {
  beaches: "Beaches",
  mountains: "Mountains",
  adventure: "Adventure",
  luxury: "Luxury",
  cultural: "Cultural",
};

export const destinations: Destination[] = [
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    image:
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1600&q=80",
    category: "beaches",
    price: 1890,
    rating: 4.9,
    reviews: 1240,
    description:
      "Whitewashed villages cascading over volcanic cliffs, legendary sunsets, and crystal-clear Aegean waters.",
    highlights: ["Caldera sunsets", "Volcanic beaches", "Wine tasting"],
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
    category: "adventure",
    price: 1450,
    rating: 4.8,
    reviews: 987,
    description:
      "Emerald rice terraces, sacred temples, surf-worthy waves, and a bohemian spirit that captivates every traveler.",
    highlights: ["Temple tours", "Rice terraces", "Surfing"],
  },
  {
    id: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
    category: "mountains",
    price: 2450,
    rating: 4.9,
    reviews: 756,
    description:
      "Snow-capped peaks, glassy alpine lakes, and charming villages connected by legendary scenic railways.",
    highlights: ["Scenic railways", "Glacier hikes", "Alpine lakes"],
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
    category: "luxury",
    price: 3200,
    rating: 4.7,
    reviews: 1430,
    description:
      "Futuristic skyline, seven-star hotels, desert safaris, and world-class shopping beneath golden dunes.",
    highlights: ["Desert safari", "Burj Khalifa", "Luxury stays"],
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
    category: "cultural",
    price: 2100,
    rating: 4.8,
    reviews: 865,
    description:
      "Ancient temples, tranquil zen gardens, geisha districts, and seasonal cherry blossoms in Japan's cultural heart.",
    highlights: ["Temples & shrines", "Cherry blossoms", "Tea ceremony"],
  },
  {
    id: "amalfi",
    name: "Amalfi Coast",
    country: "Italy",
    image:
      "https://images.unsplash.com/photo-1583844056282-baef15d37fa8?auto=format&fit=crop&w=1600&q=80",
    category: "beaches",
    price: 2350,
    rating: 4.9,
    reviews: 1102,
    description:
      "Cliffside villages, lemon groves, and turquoise coves along one of the world's most romantic coastlines.",
    highlights: ["Coastal drives", "Lemon groves", "Boat tours"],
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu",
    country: "Peru",
    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1600&q=80",
    category: "adventure",
    price: 1680,
    rating: 4.9,
    reviews: 923,
    description:
      "The lost city of the Incas perched above the cloud forest, reached by the legendary Inca Trail.",
    highlights: ["Inca Trail", "Sacred Valley", "Cusco tours"],
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Indian Ocean",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80",
    category: "luxury",
    price: 4100,
    rating: 5.0,
    reviews: 678,
    description:
      "Overwater villas, house reefs teeming with marine life, and sunsets painted in endless shades of gold.",
    highlights: ["Overwater villas", "Snorkeling", "Sunset cruises"],
  },
  {
    id: "safari-kenya",
    name: "Serengeti Safari",
    country: "Kenya",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80",
    category: "adventure",
    price: 2950,
    rating: 4.9,
    reviews: 540,
    description:
      "Witness the Great Migration across the endless savanna, with the Big Five at every horizon.",
    highlights: ["Big Five", "Great Migration", "Luxury camps"],
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
    category: "cultural",
    price: 1550,
    rating: 4.7,
    reviews: 1520,
    description:
      "The City of Light, with its grand boulevards, world-renowned museums, and café culture.",
    highlights: ["Eiffel Tower", "Louvre", "Seine cruises"],
  },
  {
    id: "iceland",
    name: "Iceland",
    country: "Iceland",
    image:
      "https://images.unsplash.com/photo-1612913496457-f4e83ba1a246?auto=format&fit=crop&w=1600&q=80",
    category: "mountains",
    price: 1980,
    rating: 4.8,
    reviews: 634,
    description:
      "Glaciers, waterfalls, black-sand beaches, and the dancing colors of the northern lights.",
    highlights: ["Northern lights", "Glacier lagoons", "Waterfalls"],
  },
  {
    id: "riomaggiore",
    name: "Cinque Terre",
    country: "Italy",
    image:
      "https://images.unsplash.com/photo-1592396355679-1e2a094e8bf1?auto=format&fit=crop&w=1600&q=80",
    category: "beaches",
    price: 1420,
    rating: 4.8,
    reviews: 812,
    description:
      "Five pastel fishing villages strung along the Ligurian cliffs, linked by cliffside trails.",
    highlights: ["Village hikes", "Seafood", "Coastal views"],
  },
];

export const travelPackages: TravelPackage[] = [
  {
    id: "mediterranean-escape",
    title: "Mediterranean Island Escape",
    location: "Santorini, Greece",
    image:
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1600&q=80",
    price: 1890,
    originalPrice: 2290,
    duration: "7 Days",
    rating: 4.9,
    reviews: 340,
    activities: ["Sunset cruise", "Wine tasting", "Volcano tour"],
    category: "beaches",
    featured: true,
    discount: 18,
  },
  {
    id: "alpine-adventure",
    title: "Alpine Wonders Explorer",
    location: "Interlaken, Switzerland",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1600&q=80",
    price: 2450,
    duration: "6 Days",
    rating: 4.9,
    reviews: 215,
    activities: ["Paragliding", "Glacier trek", "Jungfrau railway"],
    category: "mountains",
    featured: true,
  },
  {
    id: "dubai-luxury",
    title: "Dubai Ultra-Luxury",
    location: "Dubai, UAE",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
    price: 3200,
    originalPrice: 3700,
    duration: "5 Days",
    rating: 4.8,
    reviews: 178,
    activities: ["Burj Khalifa", "Desert safari", "Yacht dinner"],
    category: "luxury",
    discount: 14,
  },
  {
    id: "bali-wellness",
    title: "Bali Wellness Retreat",
    location: "Ubud, Indonesia",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
    price: 1450,
    duration: "8 Days",
    rating: 4.8,
    reviews: 290,
    activities: ["Yoga", "Rice terrace walks", "Spa rituals"],
    category: "adventure",
    featured: true,
  },
  {
    id: "serengeti-safari",
    title: "Serengeti Grand Safari",
    location: "Masai Mara, Kenya",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80",
    price: 2950,
    originalPrice: 3400,
    duration: "7 Days",
    rating: 5.0,
    reviews: 160,
    activities: ["Game drives", "Balloon safari", "Masai village"],
    category: "adventure",
    discount: 13,
  },
  {
    id: "kyoto-cherry",
    title: "Kyoto Spring Discovery",
    location: "Kyoto, Japan",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
    price: 2100,
    duration: "6 Days",
    rating: 4.9,
    reviews: 205,
    activities: ["Cherry blossom", "Tea ceremony", "Arashiyama bamboo"],
    category: "cultural",
  },
  {
    id: "maldives-dive",
    title: "Maldives Overwater Escape",
    location: "North Malé Atoll, Maldives",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80",
    price: 4100,
    duration: "6 Days",
    rating: 5.0,
    reviews: 132,
    activities: ["Overwater villa", "Diving", "Sunset cruise"],
    category: "luxury",
  },
  {
    id: "amalfi-coast",
    title: "Amalfi Coastal Romance",
    location: "Positano, Italy",
    image:
      "https://images.unsplash.com/photo-1583844056282-baef15d37fa8?auto=format&fit=crop&w=1600&q=80",
    price: 2350,
    originalPrice: 2650,
    duration: "5 Days",
    rating: 4.9,
    reviews: 247,
    activities: ["Boat tour", "Capri day trip", "Cooking class"],
    category: "beaches",
    discount: 11,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Mitchell",
    location: "New York, USA",
    avatar: "",
    rating: 5,
    quote:
      "WanderVista crafted the honeymoon of our dreams. Every detail, from the sunset cruise in Santorini to the cliffside hotel, was flawless. We never had to think about anything.",
    trip: "Mediterranean Island Escape",
  },
  {
    id: "t2",
    name: "James Carter",
    location: "London, UK",
    avatar: "",
    rating: 5,
    quote:
      "The Serengeti safari exceeded every expectation. Our guide was incredible and the luxury camp felt like a dream. I've traveled with many agencies—none compare.",
    trip: "Serengeti Grand Safari",
  },
  {
    id: "t3",
    name: "Amelia Nguyen",
    location: "Sydney, Australia",
    avatar: "",
    rating: 5,
    quote:
      "From booking to return, everything was seamless. The app-style itinerary meant we always knew what was next. Bali was magical and our family retreat was unforgettable.",
    trip: "Bali Wellness Retreat",
  },
  {
    id: "t4",
    name: "David Okafor",
    location: "Toronto, Canada",
    avatar: "",
    rating: 5,
    quote:
      "I asked for adventure and they delivered. Paragliding over the Alps was a once-in-a-lifetime moment. Their attention to safety and detail gave total peace of mind.",
    trip: "Alpine Wonders Explorer",
  },
];

export const stats: Stat[] = [
  { id: "s1", value: 25000, suffix: "+", label: "Happy Travelers" },
  { id: "s2", value: 120, suffix: "+", label: "Destinations" },
  { id: "s3", value: 15, suffix: "", label: "Years of Experience" },
  { id: "s4", value: 98, suffix: "%", label: "Satisfaction Rate" },
];

export const team: TeamMember[] = [
  {
    id: "m1",
    name: "Elena Rossi",
    role: "Founder & CEO",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    bio: "Former luxury hotelier with 15+ years crafting unforgettable journeys across 60 countries.",
  },
  {
    id: "m2",
    name: "Marcus Chen",
    role: "Head of Destinations",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    bio: "Explorer and route specialist who has personally scouted every destination we offer.",
  },
  {
    id: "m3",
    name: "Priya Sharma",
    role: "Travel Experience Designer",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    bio: "Turns traveler dreams into bespoke itineraries with a passion for cultural immersion.",
  },
  {
    id: "m4",
    name: "Tomás Rivera",
    role: "Adventure Lead",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
    bio: "Certified mountain guide and saftey-obsessed adventurer for all thrill-seeking trips.",
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  explore: [
    { label: "Destinations", href: "/destinations" },
    { label: "Tour Packages", href: "/packages" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  destinations: [
    { label: "Beaches", href: "/destinations?category=beaches" },
    { label: "Mountains", href: "/destinations?category=mountains" },
    { label: "Adventure", href: "/destinations?category=adventure" },
    { label: "Luxury", href: "/destinations?category=luxury" },
    { label: "Cultural", href: "/destinations?category=cultural" },
  ],
};
