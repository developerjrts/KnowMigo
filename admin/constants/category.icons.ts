import {
  Code,
  Palette,
  Brain,
  Cpu,
  BriefcaseBusiness,
  Languages,
  TrendingUp,
  Database,
  Globe,
  Smartphone,
  Monitor,
  Camera,
  Video,
  Music,
  Calculator,
  Wrench,
  Lightbulb,
  BookOpen,
  ChartNoAxesCombined,
  Network,
  type LucideIcon,
} from "lucide-react";

export interface CategoryIconOption {
  name: string;
  label: string;
  component: LucideIcon;
}

export const categoryIcons: CategoryIconOption[] = [
  { name: "code", label: "Code", component: Code },
  { name: "palette", label: "Design", component: Palette },
  { name: "brain", label: "AI & Brain", component: Brain },
  { name: "cpu", label: "Technology", component: Cpu },
  {
    name: "briefcase-business",
    label: "Business",
    component: BriefcaseBusiness,
  },
  { name: "languages", label: "Languages", component: Languages },
  { name: "trending-up", label: "Growth", component: TrendingUp },
  { name: "database", label: "Database", component: Database },
  { name: "globe", label: "Web", component: Globe },
  { name: "smartphone", label: "Mobile", component: Smartphone },
  { name: "monitor", label: "Computer", component: Monitor },
  { name: "camera", label: "Photography", component: Camera },
  { name: "video", label: "Video", component: Video },
  { name: "music", label: "Music", component: Music },
  { name: "calculator", label: "Mathematics", component: Calculator },
  { name: "wrench", label: "Tools", component: Wrench },
  { name: "lightbulb", label: "Ideas", component: Lightbulb },
  { name: "book-open", label: "Learning", component: BookOpen },
  {
    name: "chart-no-axes-combined",
    label: "Analytics",
    component: ChartNoAxesCombined,
  },
  { name: "network", label: "Networking", component: Network },
];
