"use client";

import { useAdminRecentRequests } from "@/hooks/dashboard/admin/useAdminHooks";
import type { RequestDetails } from "@/types";
import {
  RequestListSkeleton,
  RequestRowsSkeleton,
} from "../../citizen/overview/recent-requests-skeleton";
import DataTable from "../../common/data-table/data-table";
import { EmptyState } from "../../common/data-table/table-empty-state";
import { TableRowActions } from "../../common/data-table/table-row-actions";
import {
  AdminTableMobileRow,
  adminTableColumns,
} from "../admin-request-columns";

const PAGE_SIZE = 5;

export function AdminRecentRequests() {
  const { data, isPending } = useAdminRecentRequests();
  const requests: RequestDetails[] = data?.data?.requests ?? [];

  return (
    <DataTable
      header={{
        title: "Recent Requests",
        description: "Latest requests submitted to your department",
        action: { label: "View All Requests", href: "/admin/all-requests" },
      }}
      columns={adminTableColumns}
      renderMobileRow={AdminTableMobileRow}
      data={requests}
      getRowId={(r) => r.id}
      isLoading={isPending}
      loadingState={{
        desktop: <RequestRowsSkeleton count={PAGE_SIZE} />,
        mobile: <RequestListSkeleton count={PAGE_SIZE} />,
      }}
      emptyState={<EmptyState />}
      renderActions={(r) => (
        <TableRowActions
          request={r}
          userRole="ADMIN"
          detailsHref={`/admin/all-requests/${r.id}`}
        />
      )}
    />
  );
}
