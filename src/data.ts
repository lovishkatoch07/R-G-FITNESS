/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Testimonial, Facility, MembershipPlan, WhyChooseItem, GalleryItem } from "./types";

export const GOOGLE_RATING = {
  stars: 4.4,
  reviewsCount: "82+ Reviews",
  source: "Google Reviews"
};

export const INSTAGRAM_HANDLE = "rgfitness_jammu";
export const FACEBOOK_HANDLE = "rgfitness_jammu";
export const gymPhoneNumber = "+91 70067 97900"; // Active helpline for R.G Fitness
export const GYM_LOCATION = {
  address: "187, Behind Govt. Girls Hr. Sec. School, Jammu, Jammu & Kashmir 180005",
  mapEmbedUrl: "https://www.google.com/maps?q=187,+Behind+Govt.+Girls+Hr.+Sec.+School,+Jammu&z=17&output=embed", // Working live map embed URL
  gmapsLink: "https://www.google.com/maps/search/?api=1&query=187,+Behind+Govt.+Girls+Hr.+Sec.+School,+Jammu",
  openingHours: [
    { day: "Open Daily", hours: "05:00 AM - 10:00 PM" }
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
    id: "modern-equipment",
    title: "Modern Gym Equipment",
    description: "Train with high-quality machines and equipment designed for effective workouts.",
    iconName: "Dumbbell"
  },
  {
    id: "expert-trainers",
    title: "Expert Trainers",
    description: "Experienced trainers dedicated to helping members reach their fitness goals.",
    iconName: "Users"
  },
  {
    id: "supportive-environment",
    title: "Supportive Environment",
    description: "Friendly staff and motivating coaches that make every member feel welcome.",
    iconName: "HeartHandshake"
  },
  {
    id: "personal-guidance",
    title: "Personal Guidance",
    description: "Get customized support and workout recommendations whenever you need.",
    iconName: "Sparkles"
  },
  {
    id: "unisex-facility",
    title: "Unisex Facility",
    description: "Comfortable and inclusive environment for both men and women to train confidently.",
    iconName: "ShieldCheck"
  },
  {
    id: "clean-maintained",
    title: "Clean & Well-Maintained",
    description: "Professional hygiene standards, active sanitation, and regular equipment maintenance.",
    iconName: "Wind"
  }
];

export const whyChooseItems: WhyChooseItem[] = [
  {
    id: "rating-badge",
    title: "4.4 Star Google Rating",
    description: "Proudly recognized as Jammu's trusted training hub for delivering exceptional customer experiences.",
    iconName: "CheckCircle2",
    accentText: "Top Rated unisex gym"
  },
  {
    id: "positive-reviews",
    title: "82+ Positive Reviews",
    description: "Our members love our motivating trainers, pristine equipment, and professional workout culture.",
    iconName: "Sparkles",
    accentText: "Highly Recommended"
  },
  {
    id: "expert-coaches",
    title: "Professional Trainers",
    description: "Learn proper biomechanics, workout structures, and transformation plans from certified coaches.",
    iconName: "Users",
    accentText: "Certified Experts"
  },
  {
    id: "unisex-comfort",
    title: "Inclusive Unisex Environment",
    description: "We host an extremely welcoming space where both men and women train comfortably with equal support.",
    iconName: "HeartHandshake",
    accentText: "Safe & Friendly"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    author: "Prince Sharma",
    role: "Regular Member",
    rating: 5,
    text: "Big respect to my trainer Arif and Rocky — the people behind the discipline, progress, and motivation.",
    date: "2 months ago",
    isGoogleReview: true
  },
  {
    id: "review-2",
    author: "Aashviee Kochhar",
    role: "Fitness Enthusiast",
    rating: 5,
    text: "Overall experience is mind-blowing. The coaches are well trained and put in a lot of effort for every member.",
    date: "1 month ago",
    isGoogleReview: true
  },
  {
    id: "review-3",
    author: "Gym Member",
    role: "Verified Member",
    rating: 5,
    text: "The staff and trainers treat everyone equally and create a supportive environment.",
    date: "3 weeks ago",
    isGoogleReview: true
  },
  {
    id: "review-4",
    author: "Gym Member",
    role: "Active Lifter",
    rating: 5,
    text: "One of the most motivating gyms in Jammu with excellent coaching support.",
    date: "4 months ago",
    isGoogleReview: true
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    imageUrl: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
    category: "Cardio Zone",
    title: "Ultra-Modern Cardio Suite",
    caption: "High-end commercial treadmills and ellipticals overlooks Jammu's scenic streets."
  },
  {
    id: "gal-2",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop",
    category: "Strength Training",
    title: "Heavy Resistance Racks",
    caption: "Plate-loaded stacks, heavy free-weights, and disinfected anti-slip bars."
  },
  {
    id: "gal-3",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    category: "Workout Setup",
    title: "Perfect Transformation Zones",
    caption: "Symmetric equipment configurations with convenient weight layout patterns."
  },
  {
    id: "gal-4",
    imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop",
    category: "Interior Design",
    title: "Symmetric Aesthetic Layouts",
    caption: "Spacious training floors designed for safe biomechanical motion paths."
  },
  {
    id: "gal-5",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    category: "Cardio Zone",
    title: "Hydration Facilities",
    caption: "Clean, hygienic hot and cold RO water dispensers easily accessible."
  },
  {
    id: "gal-6",
    imageUrl: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop",
    category: "Interior Design",
    title: "Pure Ventilation & AC",
    caption: "Fully operational central climate controllers managing refreshing air."
  }
];

export const mockCounters = [
  { value: "4.4 ★", label: "Google Rating", sub: "82+ reviews verified" },
  { value: "₹800", label: "Starting Plan", sub: "Unbeatable local rate" },
  { value: "100%", label: "Unisex Comfort", sub: "Safe & inclusive space" },
  { value: "05 AM", label: "Early Access", sub: "Work out in your preferred slot" }
];
