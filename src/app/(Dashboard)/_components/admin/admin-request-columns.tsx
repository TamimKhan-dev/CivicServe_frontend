import { MapPin, Split } from "lucide-react";
import { CopyIdButton } from "@/components/shared/copy-id-button";
import { formatDate } from "@/lib/formatters";
import { isService } from "@/lib/requests/requests-helpers";
import type { RequestDetails } from "@/types";
import { PaymentBadge } from "../citizen/my-requests/payment-badge";
import { StatusBadge } from "../citizen/overview/status-badge";
import type { DataTableColumn } from "../common/data-table/data-table-types";
import { TypeTag } from "../common/data-table/type-tag";

export const adminTableColumns: DataTableColumn<RequestDetails>[] = [
  {
    id: "request",
    header: "Request",
    cell: (r) => (
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Split className="size-4" aria-hidden />
        </span>
        <div className="min-w-0 space-y-1">
          <p className="font-semibold text-slate-900">{r.title}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            <TypeTag type={r.type} />
            {!r.assignedStaffId && (
              <>
                <span aria-hidden className="text-slate-400">
                  ·
                </span>
                <span className="text-xs font-medium text-amber-600">
                  Unassigned
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "id",
    header: "ID",
    cell: (r) => (
      <div className="flex items-center gap-1">
        <span className="max-w-24 truncate font-mono text-xs">{r.id}</span>
        <CopyIdButton value={r.id} />
      </div>
    ),
  },
  {
    id: "category",
    header: "Category",
    cell: (r) => (
      <div className="space-y-0.5">
        <p>{r.category?.name}</p>
        <p className="text-xs text-slate-500">{r.department?.name}</p>
      </div>
    ),
  },
  {
    id: "location",
    header: "Location",
    cell: (r) => (
      <div className="flex items-center gap-1.5 text-slate-700">
        <MapPin className="size-4 shrink-0 text-slate-400" aria-hidden />
        <span className="max-w-48 truncate">{r.location}</span>
      </div>
    ),
  },
  { id: "date", header: "Date", cell: (r) => formatDate(r.createdAt) },
  {
    id: "status",
    header: "Status",
    cell: (r) => (
      <div className="flex flex-col items-start gap-1.5">
        <StatusBadge status={r.status} />
        {isService(r) && <PaymentBadge status={r.payment?.status} />}
      </div>
    ),
  },
];

export function AdminTableMobileRow(r: RequestDetails) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Split className="size-4" aria-hidden />
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="line-clamp-2 text-sm font-semibold text-slate-900">
              {r.title}
            </p>
            {!r.id && (
              <p className="text-xs font-medium text-amber-600">Unassigned</p>
            )}
          </div>
        </div>
        <div className="shrink-0">
          <StatusBadge status={r.status} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-500">
        <span className="max-w-28 truncate font-mono">{r.id}</span>
        <CopyIdButton value={r.id} />
        <span aria-hidden>•</span>
        <span>{r.category?.name}</span>
        <span aria-hidden>•</span>
        <span>{formatDate(r.createdAt)}</span>
      </div>
      <p className="flex items-center gap-1.5 text-xs text-slate-600">
        <MapPin className="size-3.5 shrink-0 text-slate-400" aria-hidden />
        <span className="min-w-0 truncate">{r.location}</span>
      </p>
    </>
  );
}
