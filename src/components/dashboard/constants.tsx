import {
  Home,
  Trophy,
  Users,
  Settings,
  Table2,
  MapPin,
  Smartphone,
  Gamepad2,
} from "lucide-react";
import type { NavItemType } from "./types";

export const NavItems: NavItemType[] = [
  { icon: <Home size={20} />, label: "Dashboard" },
  { icon: <Users size={20} />, label: "Feeds" },
  { icon: <Trophy size={20} />, label: "Leaderboards" },
  { icon: <Table2 size={20} />, label: "Courts" },
  { icon: <Settings size={20} />, label: "Matches" },
];

export const Actions = [
  {
    icon: MapPin,
    title: "Find Nearby Games",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Users,
    title: "Find Skill Matches",
    gradient: "from-purple-600 to-pink-600",
  },
  {
    icon: Smartphone,
    title: "Play Virtually",
    gradient: "from-pink-600 to-rose-600",
  },
];
export const quickActions = [
  {
    title: "Find Nearby Games",
    subtitle: "Discover local courts",
    icon: <MapPin className="w-6 h-6 text-green-400" />,
    color: "from-green-500/20 to-green-800/10",
  },
  {
    title: "Find Skill Matches",
    subtitle: "Beginner level",
    icon: <Users className="w-6 h-6 text-green-300" />,
    color: "from-emerald-500/20 to-emerald-800/10",
  },
  {
    title: "Play Virtually",
    subtitle: "Play from home",
    icon: <Gamepad2 className="w-6 h-6 text-lime-400" />,
    color: "from-lime-500/20 to-lime-800/10",
  },
];

export const PingPongAvtars = [
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1550525811-e5869dd03032?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
];
export const Leaders = [
  {
    name: "Thomas",
    score: "1st Place",
    status: "Ping Pong",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=256&h=256&q=80",
  },
  {
    name: "Sarah Parker",
    score: "1st Place",
    status: "Ping Pong",
    image:
      "https://images.unsplash.com/photo-1550525811-e5869dd03032?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
  {
    name: "Emma Davis",
    score: "2nd Place",
    status: "Ping Pong",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
];
export const Events = [
  {
    title: "Beginner Clinic - Serve & Volley",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80",
    participants: 3,
  },
  {
    title: "Space Mixer Evening",
    image:
      "https://images.unsplash.com/photo-1527526029430-319f10814151?auto=format&fit=crop&w=800&q=80", // 🌌 Night party / space theme lighting
    participants: 4,
  },
  {
    title: "Monthly Club Tournament",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80", // 🏆 Tennis tournament or sports match
    participants: 2,
  },
];
export const Courts = [
  {
    title: "Naples Bath & Tennis Club",
    date: "27/05/2025",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Delray Beach Tennis Center",
    date: "27/05/2025",
    image:
      "https://images.unsplash.com/photo-1527526029430-319f10814151?auto=format&fit=crop&w=800&q=80", // 🌌 Night party / space theme lighting
  },
];
