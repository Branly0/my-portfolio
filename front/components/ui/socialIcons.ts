import type { ComponentType } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link as LinkIcon, Mail } from "lucide-react";

type Icon = ComponentType<{ className?: string }>;

// Icon for each key in site.socials. Add one here when you add a new social link.
const icons: Record<string, Icon> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: Mail,
};

export function socialIcon(name: string): Icon {
  return icons[name] ?? LinkIcon;
}
