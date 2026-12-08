import type { ProjectStatus } from "@/types/project";
import "./StatusPill.css";

interface StatusPillProps {
  status: ProjectStatus;
}

export function StatusPill({ status }: StatusPillProps) {
  return (
    <span className={`status-pill status-pill--${status.variant}`}>
      <span className="status-pill__dot" aria-hidden="true" />
      {status.label}
    </span>
  );
}
