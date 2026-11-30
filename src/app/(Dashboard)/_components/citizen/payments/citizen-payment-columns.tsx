import { CreditCard } from "lucide-react";
import { CopyIdButton } from "@/components/shared/copy-id-button";
import { formatDate } from "@/lib/formatters";
import type { RequestPayment } from "@/types";
import type { DataTableColumn } from "../../common/data-table/data-table-types";
import { PaymentBadge } from "../my-requests/payment-badge";

function TransactionId({ payment }: { payment: RequestPayment }) {
  const id = payment?.transactionId;

  if (!id) {
    return (
      <span className="text-xs text-slate-500">
        {payment ? "Awaiting transaction" : "Not paid yet"}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <span className="max-w-28 truncate font-mono text-xs text-slate-600">
        {id}
      </span>
      <CopyIdButton value={id} />
    </div>
  );
}

export const paymentColumns: DataTableColumn<RequestPayment>[] = [
  {
    id: "payment",
    header: "Payment",
    cell: (p) => (
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <CreditCard className="size-4" aria-hidden />
        </span>
        <p className="font-semibold text-slate-900">
          {p?.request.service.name}
        </p>
      </div>
    ),
  },
  {
    id: "transactionId",
    header: "Transaction ID",
    cell: (p) => <TransactionId payment={p} />,
  },
  {
    id: "paymentId",
    header: "Payment ID",
    cell: (p) => (
      <div className="flex items-center gap-1">
        <span className="max-w-28 truncate font-mono text-xs text-slate-600">
          {p.id}
        </span>
        <CopyIdButton value={p.id} />
      </div>
    ),
  },
  {
    id: "amount",
    header: "Amount",
    cell: (p) => {
      const amount = p.amount ?? p.request.service?.fee;
      return (
        <span className="font-semibold text-slate-900">
          {amount != null ? `$${amount}` : "—"}
        </span>
      );
    },
  },
  {
    id: "method",
    header: "Payment Method",
    cell: (p) => p.paymentMethod ?? "—",
  },
  {
    id: "date",
    header: "Date",
    cell: (p) => formatDate(p.paidAt ?? p.createdAt),
  },
  {
    id: "status",
    header: "Status",
    cell: (p) => <PaymentBadge status={p.status} />,
  },
];

export function PaymentMobileRow(payment: RequestPayment) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <CreditCard className="size-4" aria-hidden />
          </span>
          <div className="min-w-0 space-y-0.5">
            <p className="line-clamp-2 text-sm font-semibold text-slate-900">
              {payment?.request.service.name ?? payment?.request.service.name}
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {payment?.amount}
            </p>
          </div>
        </div>
        <div className="shrink-0">
          <PaymentBadge status={payment?.status} />
        </div>
      </div>
      <TransactionId payment={payment} />
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-500">
        <span>{payment?.paymentMethod ?? "—"}</span>
        <span aria-hidden>•</span>
        <span>{formatDate(payment?.paidAt ?? payment?.createdAt)}</span>
        <span aria-hidden>•</span>
        <span>
          Payment ID <span className="font-mono">{payment?.id}</span>
        </span>
      </div>
    </>
  );
}
