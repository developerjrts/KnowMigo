import {
  Code,
  FileCode,
  Braces,
  Terminal,
  Database,
  Server,
  Globe,
  Smartphone,
  Monitor,
  Atom,
  Brain,
  Bot,
  Cpu,
  Palette,
  PenTool,
  Image,
  Camera,
  Video,
  Music,
  Mic,
  Languages,
  MessageCircle,
  BookOpen,
  Calculator,
  ChartNoAxesCombined,
  BriefcaseBusiness,
  Megaphone,
  Search,
  ShieldCheck,
  Cloud,
  GitBranch,
  GitFork,
  Gamepad2,
  Lightbulb,
  Presentation,
  FileText,
  Table,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface SkillIconOption {
  name: string;
  label: string;
  keywords: string[];
  component: LucideIcon;
}

export const skillIcons: SkillIconOption[] = [
  {
    name: "code",
    label: "Programming",
    keywords: ["coding", "development", "software"],
    component: Code,
  },
  {
    name: "file-code",
    label: "Web Development",
    keywords: ["html", "css", "javascript", "web"],
    component: FileCode,
  },
  {
    name: "braces",
    label: "JavaScript",
    keywords: ["js", "typescript", "json"],
    component: Braces,
  },
  {
    name: "terminal",
    label: "Terminal",
    keywords: ["command line", "cli", "linux"],
    component: Terminal,
  },
  {
    name: "atom",
    label: "React",
    keywords: ["reactjs", "react native", "frontend"],
    component: Atom,
  },
  {
    name: "database",
    label: "Database",
    keywords: ["mongodb", "mysql", "sql"],
    component: Database,
  },
  {
    name: "server",
    label: "Backend",
    keywords: ["nodejs", "express", "api"],
    component: Server,
  },
  {
    name: "globe",
    label: "Web",
    keywords: ["website", "internet", "websites"],
    component: Globe,
  },
  {
    name: "smartphone",
    label: "Mobile Development",
    keywords: ["android", "ios", "mobile apps"],
    component: Smartphone,
  },
  {
    name: "monitor",
    label: "Computer",
    keywords: ["desktop", "computer", "pc"],
    component: Monitor,
  },

  // AI and Technology
  {
    name: "brain",
    label: "Artificial Intelligence",
    keywords: ["ai", "machine learning", "deep learning"],
    component: Brain,
  },
  {
    name: "bot",
    label: "Automation",
    keywords: ["chatbot", "bots", "automation"],
    component: Bot,
  },
  {
    name: "cpu",
    label: "Electronics",
    keywords: ["hardware", "embedded", "technology"],
    component: Cpu,
  },
  {
    name: "cloud",
    label: "Cloud Computing",
    keywords: ["aws", "azure", "cloud"],
    component: Cloud,
  },
  {
    name: "shield-check",
    label: "Cybersecurity",
    keywords: ["security", "ethical hacking", "network security"],
    component: ShieldCheck,
  },
  {
    name: "git-branch",
    label: "Version Control",
    keywords: ["git", "github", "gitlab"],
    component: GitBranch,
  },
  {
    name: "github",
    label: "GitHub",
    keywords: ["repositories", "open source", "git"],
    component: GitFork,
  },

  // Design and Creativity
  {
    name: "palette",
    label: "Graphic Design",
    keywords: ["colors", "creative", "design"],
    component: Palette,
  },
  {
    name: "pen-tool",
    label: "UI/UX Design",
    keywords: ["figma", "prototyping", "wireframe"],
    component: PenTool,
  },
  {
    name: "image",
    label: "Illustration",
    keywords: ["drawing", "digital art"],
    component: Image,
  },
  {
    name: "camera",
    label: "Photography",
    keywords: ["photo", "camera"],
    component: Camera,
  },
  {
    name: "video",
    label: "Video Editing",
    keywords: ["film", "editing", "content"],
    component: Video,
  },
  {
    name: "music",
    label: "Music",
    keywords: ["singing", "instruments"],
    component: Music,
  },

  // Communication and Education
  {
    name: "languages",
    label: "Languages",
    keywords: ["english", "hindi", "marathi", "translation"],
    component: Languages,
  },
  {
    name: "message-circle",
    label: "Communication",
    keywords: ["speaking", "conversation"],
    component: MessageCircle,
  },
  {
    name: "mic",
    label: "Public Speaking",
    keywords: ["presentation", "speech"],
    component: Mic,
  },
  {
    name: "book-open",
    label: "Teaching",
    keywords: ["education", "learning", "tutoring"],
    component: BookOpen,
  },
  {
    name: "calculator",
    label: "Mathematics",
    keywords: ["math", "calculation", "statistics"],
    component: Calculator,
  },
  {
    name: "presentation",
    label: "Presentation",
    keywords: ["powerpoint", "slides"],
    component: Presentation,
  },

  // Business and Professional
  {
    name: "briefcase-business",
    label: "Business",
    keywords: ["entrepreneurship", "startup"],
    component: BriefcaseBusiness,
  },
  {
    name: "megaphone",
    label: "Marketing",
    keywords: ["digital marketing", "advertising"],
    component: Megaphone,
  },
  {
    name: "chart-no-axes-combined",
    label: "Analytics",
    keywords: ["data analytics", "business intelligence"],
    component: ChartNoAxesCombined,
  },
  {
    name: "search",
    label: "SEO",
    keywords: ["optimization", "search engine"],
    component: Search,
  },
  {
    name: "file-text",
    label: "Writing",
    keywords: ["content writing", "documentation"],
    component: FileText,
  },
  {
    name: "table",
    label: "Spreadsheets",
    keywords: ["excel", "sheets", "data"],
    component: Table,
  },

  // Other
  {
    name: "gamepad-2",
    label: "Game Development",
    keywords: ["gaming", "unity", "unreal"],
    component: Gamepad2,
  },
  {
    name: "lightbulb",
    label: "Problem Solving",
    keywords: ["ideas", "innovation"],
    component: Lightbulb,
  },
  {
    name: "wrench",
    label: "Technical Skills",
    keywords: ["tools", "maintenance", "practical"],
    component: Wrench,
  },
];
