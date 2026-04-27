import type { AppointmentStatus } from "@/types/appointment";
import { Badge } from "@/components/shared/Badge";

const labels: Record<AppointmentStatus, string> = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  cancelled: "Cancelada",
  completed: "Completada",
};

const tones: Record<AppointmentStatus, "yellow" | "green" | "red" | "gray"> = {
  pending: "yellow",
  confirmed: "green",
  cancelled: "red",
  completed: "gray",
};

export function AppointmentStatusBadge({
  status,
}: {
  status: AppointmentStatus;
}) {
  return <Badge tone={tones[status]}>{labels[status]}</Badge>;
}

export const statusLabels = labels;
