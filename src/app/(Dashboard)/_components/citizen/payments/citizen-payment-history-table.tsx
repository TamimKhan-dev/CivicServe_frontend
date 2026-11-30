"use client";

import { useAllPaymentsList } from "@/hooks/dashboard/citizen/useCitizenHooks";
import DataTable from "../../common/data-table/data-table";
import { EmptyState } from "../../common/data-table/table-empty-state";
import {
  RequestListSkeleton,
  RequestRowsSkeleton,
} from "../overview/recent-requests-skeleton";
import { PaymentMobileRow, paymentColumns } from "./citizen-payment-columns";

const PAGE_SIZE = 5;

export default function CitizenPaymentHistoryTable() {
  const { data, isPending } = useAllPaymentsList();
  const payments = data?.data ?? [];

  return (
    <DataTable
      header={{
        title: "Payment History",
        description: "See all your payments",
        action: { label: "Go to My Requests", href: "/citizen/my-requests" },
      }}
      columns={paymentColumns}
      renderMobileRow={PaymentMobileRow}
      data={payments}
      getRowId={(r) => r.id}
      isLoading={isPending}
      loadingState={{
        desktop: <RequestRowsSkeleton count={PAGE_SIZE} />,
        mobile: <RequestListSkeleton count={PAGE_SIZE} />,
      }}
      emptyState={<EmptyState />}
    />
  );
}
