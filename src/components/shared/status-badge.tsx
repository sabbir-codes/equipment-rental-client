import { Badge } from "@/components/ui/badge";
import type { BookingStatus, EquipmentStatus, PaymentStatus } from "@/types/equipment";

type Status = EquipmentStatus | PaymentStatus | BookingStatus | "available" | "unavailable";
type Tone = "success" | "warning" | "info" | "danger" | "secondary";

const toneByStatus: Record<Status, Tone> = {
  approved: "success",
  paid: "success",
  completed: "success",
  available: "success",
  confirmed: "info",
  active: "info",
  pending: "warning",
  unpaid: "warning",
  refunded: "secondary",
  rejected: "danger",
  failed: "danger",
  cancelled: "danger",
  unavailable: "danger",
};

/** One badge for every status in tables and cards. */
export function StatusBadge({ status }: { status: Status }) {
  return (
    <Badge variant={toneByStatus[status]} className="capitalize">
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </Badge>
  );
}
