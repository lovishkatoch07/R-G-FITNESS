/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Testimonial, Facility, MembershipPlan, WhyChooseItem, GalleryItem } from "./types";

export const GOOGLE_RATING = {
  stars: 4.8,
  reviewsCount: "116+ Reviews",
  source: "Google Reviews"
};

export const INSTAGRAM_HANDLE = "thestrengthculture";
export const FACEBOOK_HANDLE = "thestrengthculture";
export const gymPhoneNumber = "+919596887888"; // Real-style contact for The Strength Culture
export const GYM_LOCATION = {
  address: "Plot No. 5, Opposite Kamla Palace, Talab Tillo, Link Road, Jammu, Jammu & Kashmir 180002",
  mapEmbedUrl: "https://www.google.com/maps?q=THE%20STRENGTH%20CULTURE,%20Talab%20Tillo,%20Jammu&z=17&output=embed", // Working live map embed URL for The Strength Culture Jammu
  gmapsLink: "https://www.google.com/maps/search/?api=1&query=THE+STRENGTH+CULTURE+Talab+Tillo+Jammu",
  openingHours: [
    { day: "Open Daily", hours: "Closes at 4 PM" }
  ]
};

export const membershipPlans: MembershipPlan[] = [
  {
    id: "strength-training",
    name: "Strength Plan",
    price: 800,
    period: "month",
    badge: "Popular Value",
    features: [
      "Full access to Heavy Weight area",
      "Custom free-weights training setup",
      "Essential gym accessories & safety belts",
      "Central air-conditioned comfort",
      "Hot & Cold RO Purified Water",
      "Pristine hygienic floors & restrooms",
      "Beginner-friendly basic guidance",
      "No hidden maintenance fees"
    ],
    recommended: false
  },
  {
    id: "cardio-training",
    name: "Cardio Plan",
    price: 1500,
    period: "month",
    badge: "Premium Elite",
    features: [
      "ALL Strength Plan benefits included",
      "Unlimited access to High-End Cardio Zone",
      "Premium Treadmills & Cross Trainers",
      "Interactive digital interface on cardio machines",
      "Priority assistance from motivating trainers",
      "Personal locker accessibility",
      "Flexible workout hours slots",
      "Complementary fitness body analysis"
    ],
    recommended: true
  }
];

export const facilities: Facility[] = [
  {
    id: "world-class-equipment",
    title: "World-Class Equipment",
    description: "Train using premium-quality machines and equipment designed for maximum performance.",
    iconName: "Flame"
  },
  {
    id: "powerlifting-setup",
    title: "Powerlifting Setup",
    description: "Dedicated combo racks, competition-style plates, and strength-focused training areas.",
    iconName: "Dumbbell"
  },
  {
    id: "professional-trainers",
    title: "Professional Trainers",
    description: "Experienced trainers providing guidance, motivation, and proper workout techniques.",
    iconName: "Wind"
  },
  {
    id: "motivating-environment",
    title: "Motivating Environment",
    description: "A positive and energetic atmosphere that helps members stay consistent and focused.",
    iconName: "Droplet"
  },
  {
    id: "strength-focus",
    title: "Strength Training Focus",
    description: "Specialized setup for strength athletes, bodybuilders, and powerlifters.",
    iconName: "ShieldCheck"
  },
  {
    id: "clean-modern",
    title: "Clean & Modern Facility",
    description: "Well-maintained gym environment with modern infrastructure and equipment.",
    iconName: "Sparkles"
  }
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    id: "affordable-pricing",
    title: "Incredible Price-To-Value Ratio",
    description: "Unlock absolute elite-quality training facilities starting at just ₹800/month. No heavy initiation charges, complete cost transparency.",
    iconName: "BadgeIndianRupee",
    accentText: "Best Rate in Jammu"
  },
  {
    id: "hygienic-environment",
    title: "Unrivaled Hygienic Shield",
    description: "We lead Jammu with our pristine cleanliness index. Equipment is actively wiped after sessions, maintaining 100% odor-free conditions.",
    iconName: "CheckCircle2",
    accentText: "Always Spotless"
  },
  {
    id: "modern-equipment",
    title: "Modern Biomechanical Brands",
    description: "Our range contains scientifically-aligned weight stacks and plate structures designed to protect joints and maximize muscle activation.",
    iconName: "Cpu",
    accentText: "State-of-the-Art"
  },
  {
    id: "motivating-atmosphere",
    title: "Calm, Focused & Welcoming",
    description: "Experience positive fitness energy with carefully designed acoustics, motivational lighting, and zero intimidation.",
    iconName: "HeartHandshake",
    accentText: "Positive Vibes Only"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    author: "Arush Sharma",
    role: "Regular Member",
    rating: 5,
    text: "The best gym in Jammu with high-quality and advanced machinery. Great environment inside the gym.",
    date: "4 months ago",
    isGoogleReview: true
  },
  {
    id: "review-2",
    author: "Madhvan Sharma",
    role: "Fitness Enthusiast",
    rating: 5,
    text: "This gym is fantastic. Friendly staff, modern equipment, excellent cleanliness, and a great variety of training options.",
    date: "a year ago",
    isGoogleReview: true
  },
  {
    id: "review-3",
    author: "Rizwan Mughal",
    role: "Local Guide",
    rating: 5,
    text: "One of the finest places to train in North India. Best-in-class equipment, amazing ambience, and a heaven for strength training and powerlifters.",
    date: "2 years ago",
    isGoogleReview: true
  },
  {
    id: "review-4",
    author: "Member Review",
    role: "Regular Lifter",
    rating: 5,
    text: "Environment is so motivating. Trainers are polite and supportive. Feels like a second home.",
    date: "2 months ago",
    isGoogleReview: true
  },
  {
    id: "review-5",
    author: "Member Review",
    role: "Strength Athlete",
    rating: 5,
    text: "This place has one of the biggest and finest machine setups for back and leg training.",
    date: "3 months ago",
    isGoogleReview: true
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
    category: "Cardio Zone",
    title: "Ultra-Modern Treadmills",
    caption: "Pristine, commercial Cardio setups overlooking Jammu's scenic Link Road."
  },
  {
    id: "gal-2",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop",
    category: "Strength Training",
    title: "Heavy Resistance Rack",
    caption: "Premium metal bells, high weight capacities, and disinfected anti-slip bars."
  },
  {
    id: "gal-3",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    category: "Workout Setup",
    title: "Disinfected Weight Plates",
    caption: "Clean, organized plate stacks with convenient grip patterns for easy loading."
  },
  {
    id: "gal-4",
    imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop",
    category: "Interior Design",
    title: "Symmetric Aesthetic Layout",
    caption: "Spacious training floors designed for safe biomechanical movement paths."
  },
  {
    id: "gal-5",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    category: "Pure RO Water",
    title: "Hydration Facilities",
    caption: "State of the art hot and cold RO water dispensers situated at key access nodes."
  },
  {
    id: "gal-6",
    imageUrl: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop",
    category: "Acoustics & Air",
    title: "Pure Airflow",
    caption: "Fully-functional high-capacity central air conditioners managing crisp cooling temperature."
  }
];

export const mockCounters = [
  { value: "4.8 ★", label: "Google Rating", sub: "116+ reviews verified" },
  { value: "₹800", label: "Starting Plan", sub: "Most affordable in Talab Tillo" },
  { value: "100%", label: "Hygienic Shield", sub: "Spotless multi-cycle clean daily" },
  { value: "05 AM", label: "Early Access", sub: "Work out in your preferred slot" }
];
