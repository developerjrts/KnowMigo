import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import SchoolIcon from "@mui/icons-material/School";
import CategoryIcon from "@mui/icons-material/Category";
import PsychologyIcon from "@mui/icons-material/Psychology";

export const mainLinks = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: DashboardIcon,
  },
  {
    title: "User Management",
    path: "/dashboard/users",
    icon: GroupIcon,
  },
  {
    title: "Student Verification",
    path: "/dashboard/students",
    icon: SchoolIcon,
  },
  {
    title: "Categories & Subcategories",
    path: "/dashboard/categories",
    icon: CategoryIcon,
  },
  {
    title: "Skill Management",
    path: "/dashboard/skills",
    icon: PsychologyIcon,
  },
];

import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import ReportIcon from "@mui/icons-material/Report";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

export const learningLinks = [
  {
    title: "Skill Exchanges",
    path: "/dashboard/exchanges",
    icon: SwapHorizIcon,
  },
  {
    title: "Reports & Complaints",
    path: "/dashboard/reports",
    icon: ReportIcon,
  },
  {
    title: "Reviews & Ratings",
    path: "/dashboard/reviews",
    icon: StarRoundedIcon,
  },
];

import ContactMailIcon from "@mui/icons-material/ContactMail";
import SettingsIcon from "@mui/icons-material/Settings";

export const accountLinks = [
  {
    title: "My Profile",
    path: "/dashboard/profile",
    icon: ContactMailIcon,
  },
  {
    title: "Settings",
    path: "/dashboard/settings",
    icon: SettingsIcon,
  },
];
