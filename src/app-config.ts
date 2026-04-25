import type { ThemeName } from "@/components/applaa/presets/themes";

export interface AppItem {
  id: number;
  title: string;
  subtitle?: string;
  image?: string;
  badge?: string;
  value?: string;
  category?: string;
  date?: string;
  progress?: number;
  [key: string]: unknown;
}

export interface AppStat {
  label: string;
  value: string;
  icon: string;
  trend?: "up" | "down" | "neutral";
}

export interface AppConfig {
  name: string;
  tagline: string;
  emoji: string;
  theme: ThemeName;
  stats: AppStat[];
  items: AppItem[];
  categories: string[];
  cta: {
    label: string;
    icon?: string;
  };
  features: {
    search?: boolean;
    filter?: boolean;
    stats?: boolean;
    detail?: boolean;
    counter?: boolean;
    progress?: boolean;
    admin?: boolean;
    offline?: boolean;
  };
}

export const APP_CONFIG: AppConfig = {
  name: "SpotDiff",
  tagline: "Find the hidden differences between two images!",
  emoji: "🔍",
  theme: "CANDY",
  stats: [
    { label: "Total Puzzles", value: "8", icon: "🧩" },
    { label: "Best Score", value: "5/5", icon: "⭐" },
    { label: "Games Played", value: "0", icon: "🎮" },
  ],
  items: [
    {
      id: 1,
      title: "Beach Scene",
      subtitle: "Find 5 differences in this sunny beach picture",
      image: "https://picsum.photos/seed/beach/400/200",
      badge: "⭐",
      value: "5 diffs",
      category: "Easy",
    },
    {
      id: 2,
      title: "Forest Adventure",
      subtitle: "Spot the hidden changes in the enchanted forest",
      image: "https://picsum.photos/seed/forest/400/200",
      badge: "⭐",
      value: "5 diffs",
      category: "Easy",
    },
    {
      id: 3,
      title: "City Park",
      subtitle: "What's different in this busy park scene?",
      image: "https://picsum.photos/seed/park/400/200",
      badge: "🔥",
      value: "7 diffs",
      category: "Medium",
    },
    {
      id: 4,
      title: "Ocean View",
      subtitle: "Find the differences in this underwater world",
      image: "https://picsum.photos/seed/ocean/400/200",
      badge: "🔥",
      value: "7 diffs",
      category: "Medium",
    },
    {
      id: 5,
      title: "Mountain Trail",
      subtitle: "Challenge yourself with this mountain scene",
      image: "https://picsum.photos/seed/mountain/400/200",
      badge: "💪",
      value: "10 diffs",
      category: "Hard",
    },
    {
      id: 6,
      title: "Space Station",
      subtitle: "Find all differences in the galaxy",
      image: "https://picsum.photos/seed/space/400/200",
      badge: "💪",
      value: "10 diffs",
      category: "Hard",
    },
  ],
  categories: ["All", "Easy", "Medium", "Hard"],
  cta: {
    label: "Play Now",
    icon: "🎯",
  },
  features: {
    search: true,
    filter: true,
    stats: true,
    detail: true,
    offline: true,
  },
};
