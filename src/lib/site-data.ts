/**
 * GUJARAT GOLD — central site data.
 * All image paths are clearly-labeled placeholders under /assets/images/
 * so they can be swapped for real showroom photography without touching JSX.
 */

export type NavLink = { label: string; href: string };

export type Collection = {
  id: string;
  name: string;
  description: string;
  /** Placeholder image — swap with real product photography. */
  image: string;
};

export type FeaturedProduct = {
  id: string;
  name: string;
  category: string;
  /** Placeholder image — swap with real product photography. */
  image: string;
  priceLabel: string;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  /** Placeholder avatar — swap with real client photo. */
  photo: string;
};

export type Stat = {
  id: string;
  label: string;
  value: number;
  suffix: string;
};

export type BusinessHours = { day: string; hours: string };

export type SocialLink = {
  label: string;
  href: string;
  icon: "instagram" | "facebook" | "twitter" | "youtube";
};

export const brand = {
  name: "GUJARAT GOLD",
  tagline: "Heritage Crafted in Gold & Diamond",
  established: 1985,
  address: {
    line1: "GF, Shop No. 3 & 4, Prism Complex,",
    line2: "Kankariya Road, Shahalam Tolnaka, Kankaria, Maninagar,",
    city: "Ahmedabad, Gujarat 380028",
    country: "India",
  },
  phone: "+91 261 245 6789",
  email: "care@gujaratgold.in",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235046.06726812237!2d72.30169288671875!3d23.0019231!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85cbff0556a7%3A0xce3707f97a35e9be!2sGUJARAT%20GOLD!5e0!3m2!1sen!2sin!4v1783409867279!5m2!1sen!2sin",
};

/**
 * PLACEHOLDER — replace with the real WhatsApp business number (digits only, country code prefix).
 * Format: country code + number, no plus sign. e.g. 919876543210
 */
export const WHATSAPP_NUMBER = "919898948827";

export const WHATSAPP_MESSAGE =
  "Hello GUJARAT GOLD, I'd like to enquire about your jewellery collections.";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Our Store", href: "#store" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const collections: Collection[] = [
  {
    id: "gold-jewellery",
    name: "Gold Jewellery",
    description:
      "22K & 18K handcrafted gold pieces — timeless ornaments forged by master karigars.",
    image: "/assets/generated/collection-gold-jewellery.dim_800x600.jpg",
  },
  {
    id: "diamond-jewellery",
    name: "Diamond Jewellery",
    description:
      "Certified solitaires and diamond-studded creations that capture light forever.",
    image: "/assets/generated/collection-diamond-jewellery.dim_800x600.jpg",
  },
  {
    id: "bridal-collection",
    name: "Bridal Collection",
    description:
      "Heirloom bridal sets — the jewellery that crowns a Gujarati wedding.",
    image: "/assets/generated/collection-bridal.dim_800x600.jpg",
  },
  {
    id: "necklaces",
    name: "Necklaces",
    description:
      "From delicate chains to regal rani haars, neckpieces for every occasion.",
    image: "/assets/generated/collection-necklaces.dim_800x600.jpg",
  },
  {
    id: "bangles",
    name: "Bangles",
    description:
      "Kadas, chudas and stackable bangles in gold, diamond and enamel.",
    image: "/assets/generated/collection-bangles.dim_800x600.jpg",
  },
  {
    id: "earrings",
    name: "Earrings",
    description:
      "Jhumkas, chandbalis and studs — frame your face in fine gold and stone.",
    image: "/assets/generated/collection-earrings.dim_800x600.jpg",
  },
  {
    id: "rings",
    name: "Rings",
    description:
      "Engagement rings, cocktail rings and everyday bands in gold and diamond.",
    image: "/assets/generated/collection-rings.dim_800x600.jpg",
  },
  {
    id: "mangalsutra",
    name: "Mangalsutra",
    description:
      "Sacred black-and-gold mangalsutras — modern minimal to traditional grand.",
    image: "/assets/generated/collection-mangalsutra.dim_800x600.jpg",
  },
];

export const featuredProducts: FeaturedProduct[] = [
  {
    id: "fp-1",
    name: "Royal Bridal Haar",
    category: "Bridal Collection",
    image: "/assets/images/featured-bridal-haar.jpg",
    priceLabel: "Price on Request",
  },
  {
    id: "fp-2",
    name: "Solitaire Diamond Ring",
    category: "Diamond Jewellery",
    image: "/assets/images/featured-solitaire-ring.jpg",
    priceLabel: "Price on Request",
  },
  {
    id: "fp-3",
    name: "Heritage Gold Kada",
    category: "Bangles",
    image: "/assets/images/featured-gold-kada.jpg",
    priceLabel: "Price on Request",
  },
  {
    id: "fp-4",
    name: "Chandbali Earrings",
    category: "Earrings",
    image: "/assets/images/featured-chandbali.jpg",
    priceLabel: "Price on Request",
  },
  {
    id: "fp-5",
    name: "Diamond Mangalsutra",
    category: "Mangalsutra",
    image: "/assets/images/featured-mangalsutra.jpg",
    priceLabel: "Price on Request",
  },
  {
    id: "fp-6",
    name: "Temple Necklace Set",
    category: "Necklaces",
    image: "/assets/images/featured-temple-set.jpg",
    priceLabel: "Price on Request",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Priya Desai",
    location: "Surat, Gujarat",
    quote:
      "My bridal set from GUJARAT GOLD became a family heirloom. The craftsmanship is unmatched — every detail felt personal.",
    rating: 5,
    /** Placeholder avatar — swap with real client photo. */
    photo: "/assets/generated/testimonial-1.dim_400x400.jpg",
  },
  {
    id: "t-2",
    name: "Rajesh Mehta",
    location: "Mumbai, Maharashtra",
    quote:
      "I've bought diamond jewellery across India. The certification, transparency and warmth here is in a league of its own.",
    rating: 5,
    /** Placeholder avatar — swap with real client photo. */
    photo: "/assets/generated/testimonial-2.dim_400x400.jpg",
  },
  {
    id: "t-3",
    name: "Anjali Patel",
    location: "Ahmedabad, Gujarat",
    quote:
      "Three generations of my family have shopped here. The trust they've earned over decades shows in every piece.",
    rating: 5,
    /** Placeholder avatar — swap with real client photo. */
    photo: "/assets/generated/testimonial-3.dim_400x400.jpg",
  },
  {
    id: "t-4",
    name: "Vikram Shah",
    location: "Vadodara, Gujarat",
    quote:
      "From the welcome to the final fitting, the experience felt royal. The mangalsutra I chose is simply breathtaking.",
    rating: 5,
    /** Placeholder avatar — swap with real client photo. */
    photo: "/assets/generated/testimonial-4.dim_400x400.jpg",
  },
];

export const stats: Stat[] = [
  { id: "s-1", label: "Years of Trust", value: 40, suffix: "+" },
  { id: "s-2", label: "Happy Customers", value: 25000, suffix: "+" },
  { id: "s-3", label: "Designs Crafted", value: 12000, suffix: "+" },
  { id: "s-4", label: "Collections", value: 8, suffix: "" },
];

export const businessHours: BusinessHours[] = [
  { day: "Monday – Friday", hours: "10:00 AM – 8:30 PM" },
  { day: "Saturday", hours: "10:00 AM – 9:00 PM" },
  { day: "Sunday", hours: "11:00 AM – 7:00 PM" },
];

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Twitter", href: "https://twitter.com", icon: "twitter" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
];

/** Section ids used for anchor navigation — kept in sync with navLinks. */
export const sectionIds = {
  home: "home",
  about: "about",
  collections: "collections",
  featured: "featured",
  store: "store",
  testimonials: "testimonials",
  contact: "contact",
} as const;
