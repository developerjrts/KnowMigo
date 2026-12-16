import * as LucideIcons from "lucide-react";
import type { LucideIcon, LucideProps } from "lucide-react";

interface IconProps extends LucideProps {
  name?: string;
}

const Icon = ({ name, ...props }: IconProps) => {
  const icons = LucideIcons as unknown as Record<string, LucideIcon>;

  const iconName = name
    ?.split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

  const IconComponent =
    iconName && icons[iconName] ? icons[iconName] : LucideIcons.BookOpen;

  return <IconComponent {...props} />;
};

export default Icon;
