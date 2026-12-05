import type { ExperienceBadge } from "@/types/experience";
import "./Badge.css";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "experience";
  experienceVariant?: ExperienceBadge["variant"];
}

export function Badge({
  children,
  variant = "experience",
  experienceVariant,
}: BadgeProps) {
  const className = [
    "badge",
    `badge--${variant}`,
    experienceVariant ? `badge--${experienceVariant}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={className}>{children}</span>;
}
