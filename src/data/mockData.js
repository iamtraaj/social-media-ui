import MyProfile from "../assets/images/MyProfile.jpg";
import vk_p from "../assets/images/vk_p.jpg";
import rgs from "../assets/images/rgs.jpg";
import rgs_p from "../assets/images/rgs_p.jpg";
import vk from "../assets/images/vk.jpg";
import n from "../assets/images/n.jpeg";
import p from "../assets/images/p.jpeg";
import r from "../assets/images/r.jpeg";
import sk from "../assets/images/sk.jpg";

export const currentUser = {
  id: "me",
  name: "Md Tauseef Alam",
  handle: "@iamtraaj",
  avatar: MyProfile,
};

export const stories = [
  {
    id: "s0",
    name: "Your Story",
    avatar: currentUser.avatar,
    isOwn: true,
    seen: false,
  },
  {
    id: "s1",
    name: "priyanshu_singh",
    avatar: p,
    seen: false,
  },
  {
    id: "s2",
    name: "md_rahmat",
    avatar: r,
    seen: false,
  },
  {
    id: "s3",
    name: "najim",
    avatar: n,
    seen: true,
  },
  {
    id: "s4",
    name: "virat.kohli",
    avatar: vk_p,
    seen: true,
  },
  {
    id: "s5",
    name: "rohit_sharma",
    avatar: rgs_p,
    seen: false,
  },
  {
    id: "s6",
    name: "silent_killer",
    avatar: sk,
    seen: true,
  },
];

export const posts = [
  {
    id: "p1",
    user: {
      name: "Priyanshu Singh",
      handle: "@priyanshu_singh",
      avatar: p,
      hasStory: true,
      online: true,
    },
    timestamp: "2m ago",
    text: "Just shipped the new design system 🎉 Six months of #tokens, component variants, and late-night Figma sessions — finally in production. Huge thanks to the team. #design #ux #figma",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    likes: 284,
    comments: 47,
    shares: 19,
    liked: false,
  },
  {
    id: "p2",
    user: {
      name: "Md Rahmat",
      handle: "@md_rahmat",
      avatar: r,
      hasStory: true,
      online: false,
    },
    timestamp: "18m ago",
    text: "Hot take: being busy is not the same as being productive. It’s easy to fill your day with small tasks and still feel like you’ve accomplished nothing meaningful. Real progress comes from focused, uninterrupted work on things that actually matter. Fewer distractions, fewer context switches, and more intentional effort can take you much further than constantly staying ‘busy’.",
    image: null,
    likes: 512,
    comments: 93,
    shares: 64,
    liked: true,
  },
  {
    id: "p3",
    user: {
      name: "Najim Khan",
      handle: "najim",
      avatar: n,
      hasStory: false,
      online: true,
    },
    timestamp: "1h ago",
    text: "The way golden hour light hits old architecture is just unmatched. Shot this on a walk through the old quarter. No edits — just raw atmosphere. #photography #travel #goldenHour",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80",
    likes: 1_043,
    comments: 128,
    shares: 87,
    liked: false,
  },
  {
    id: "p4",
    user: {
      name: "Virat Kohli",
      handle: "@virat.kohli",
      avatar: vk_p,
      hasStory: false,
      online: false,
    },
    timestamp: "3h ago",
    text: "Big games demand big performances. Happy to contribute with a century and take the team forward 💯🔥 #RunMachine #Kohli #MatchWinning",
    image: vk,
    likes: "17.3k",
    comments: 957,
    shares: 212,
    liked: false,
  },
  {
    id: "p5",
    user: {
      name: "Rohit Sharma",
      handle: "@rohit_sharma",
      avatar: rgs_p,
      hasStory: true,
      online: true,
    },
    timestamp: "5h ago",
    text: "Felt good out there today. Timing was right, and happy to convert it into a hundred 💯😊 #Cricket #RohitSharma #GoodDay",
    image: rgs,
    likes: "32k",
    comments: 796,
    shares: 354,
    liked: false,
  },
];

export const suggestions = [
  {
    id: "u1",
    name: "Md Alam",
    handle: "@silent_killer",
    avatar: sk,
    reason: "Followed by @priyanshu_singh and 3 others you follow",
  },
  {
    id: "u2",
    name: "Sable Chen",
    handle: "@sable.ui",
    avatar: "https://i.pravatar.cc/150?img=32",
    reason: "Popular in #design",
  },
  {
    id: "u3",
    name: "Omar Hassan",
    handle: "@omarh",
    avatar: "https://i.pravatar.cc/150?img=53",
    reason: "New to the platform",
  },
];

export const trending = [
  { id: "t1", category: "Technology", tag: "#SCSS", posts: "14.2K posts" },
  { id: "t2", category: "Design", tag: "#DesignSystem", posts: "9.8K posts" },
  { id: "t3", category: "Dev", tag: "#OpenSource", posts: "31K posts" },
  { id: "t4", category: "Career", tag: "#TechJobs", posts: "7.4K posts" },
  { id: "t5", category: "Frontend", tag: "#React", posts: "52K posts" },
];

export const navItems = [
  { id: "home", label: "Home", icon: "home", badge: null, active: true },
  {
    id: "explore",
    label: "Explore",
    icon: "compass",
    badge: null,
    active: false,
  },
  {
    id: "messages",
    label: "Messages",
    icon: "message",
    badge: 4,
    active: false,
  },
  {
    id: "bookmarks",
    label: "Bookmarks",
    icon: "bookmark",
    badge: null,
    active: false,
  },
  { id: "profile", label: "Profile", icon: "user", badge: null, active: false },
];
