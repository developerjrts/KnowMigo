import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import VerifiedIcon from "@mui/icons-material/Verified";

import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import HistoryIcon from "@mui/icons-material/History";

import ContactMailIcon from "@mui/icons-material/ContactMail";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";

export const mainLinks = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: DashboardIcon,
  },
  {
    title: "Explore Students",
    path: "/dashboard/students",
    icon: PeopleAltIcon,
  },
  {
    title: "Explore Skills",
    path: "/dashboard/skills",
    icon: AutoAwesomeIcon,
  },
  {
    title: "My Skills",
    path: "/dashboard/my-skills",
    icon: VerifiedIcon,
  },
];

export const learningLinks = [
  {
    title: "Exchange Request",
    path: "/dashboard/requests",
    icon: SwapHorizIcon,
  },
  {
    title: "My Session",
    path: "/dashboard/sessions",
    icon: CalendarTodayIcon,
  },
  {
    title: "Messages",
    path: "/dashboard/messages",
    icon: ChatRoundedIcon,
  },
  {
    title: "Learning History",
    path: "/dashboard/history",
    icon: HistoryIcon,
  },
];

export const accountLinks = [
  {
    title: "My Profile",
    path: "/dashboard/profile",
    icon: ContactMailIcon,
  },
  {
    title: "Notifications",
    path: "/dashboard/notifications",
    icon: NotificationsNoneRoundedIcon,
  },
  {
    title: "Settings",
    path: "/dashboard/settings",
    icon: SettingsIcon,
  },
];
