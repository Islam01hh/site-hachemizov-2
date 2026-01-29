import type { LucideIcon } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
};

export type DestinationCategory = 'mountain' | 'canyon' | 'cave' | 'waterfall' | 'plateau' | 'thermal';

export type Destination = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  longDescription: string[];
  howToGetThere: string;
  bestTime: string;
  coordinates: string;
  tips: string[];
  category: DestinationCategory;
  location: {
    lat: number;
    lng: number;
  };
};

export type Route = {
  id: string;
  name: string;
  duration: string;
  type: string;
  image: string;
  days: {
    day: number;
    title: string;
    description: string;
    distance: string;
    difficulty: 'Легко' | 'Средне' | 'Сложно';
    locations: string[];
  }[];
};

export type Tip = {
  id: string;
  title: string;
  content: string[];
  icon: LucideIcon;
};

export type Review = {
  id: string;
  name: string;
  text: string;
  avatar: string;
};

export type HotelReview = {
  author: string;
  text: string;
  rating: number;
};

export type Hotel = {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number; // 1-5
  priceFrom: number; // price in rubles
  reviews: HotelReview[];
};

export type CultureTopic = {
  id: string;
  title: string;
  description: string;
  longDescription: string[];
  icon: LucideIcon;
  image: string;
};
