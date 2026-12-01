import type { StatusJurnal } from "@/lib/tipe";

const GAYA: Record<StatusJurnal, string> = {
  diajukan: "bg-amber-50 text-amber-800 ring-amber-200",
  disetujui: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  revisi: "bg-rose-50 text-rose-800 ring-rose-200",
};

const LABEL: Record<StatusJurnal, string> = {
  diajukan: "Diajukan",
  disetujui: "Disetujui",
  revisi: "Revisi",
};

export default function StatusBadge({ status }: { status: StatusJurnal }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${GAYA[status]}`}
    >
      {LABEL[status]}
    </span>
  );
}