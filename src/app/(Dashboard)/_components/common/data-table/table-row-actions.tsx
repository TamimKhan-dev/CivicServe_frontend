"use client";

import { useQueryClient } from "@tanstack/react-query";
import { cn } from "cn";
import { ArrowRight, CreditCard, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCreatePayment } from "@/hooks/dashboard/citizen/useCitizenHooks";
import { useUpdateRequestStatus } from "@/hooks/dashboard/staff/useStaffHooks";
import { canAssignStaff, needsPayment } from "@/lib/requests/requests-helpers";
import type { RequestDetails, UserRole } from "@/types";
import { AssignStaffDialog } from "../../admin/all-requests/assign-staff-dialog";

type Props = {
  request: RequestDetails;
  userRole: UserRole;
  detailsHref?: string;
  className?: string;
};

export function TableRowActions({
  request,
  userRole,
  detailsHref,
  className,
}: Props) {
  const queryClient = useQueryClient();
  const { mutate: pay, isPending: isPaying } = useCreatePayment();
  const { mutate: updateStatus, isPending: isUpdating } =
    useUpdateRequestStatus();

  const staffAction =
    userRole === "STAFF"
      ? request.status === "ASSIGNED"
        ? { label: "Start Work", next: "IN_PROGRESS" as const }
        : request.status === "IN_PROGRESS"
          ? { label: "Mark as Resolved", next: "RESOLVED" as const }
          : null
      : null;

  return (
    <div className={cn("flex items-center gap-4", className)}>
      {userRole === "ADMIN" && canAssignStaff(request) && (
        <AssignStaffDialog requestId={request.id} />
      )}
      {staffAction && (
        <Button
          size="sm"
          disabled={isUpdating}
          onClick={() =>
            updateStatus(
              { requestId: request.id, status: staffAction.next },
              {
                onSuccess: () => {
                  queryClient.invalidateQueries({ queryKey: ["all-requests"] });
                  queryClient.invalidateQueries({
                    queryKey: ["recent-assigned-tasks"],
                  });
                  toast.success(
                    staffAction.next === "RESOLVED"
                      ? "Request resolved"
                      : "Work started",
                  );
                },
              },
            )
          }
          className="h-8 bg-blue-600 px-3 text-xs font-semibold hover:bg-blue-700"
        >
          {isUpdating && (
            <Loader2 className="size-3.5 animate-spin" aria-hidden />
          )}
          {staffAction.label}
        </Button>
      )}

      {userRole === "CITIZEN" && needsPayment(request) && (
        <Button
          size="sm"
          disabled={isPaying}
          onClick={() => pay(request.id)}
          className="h-8 bg-blue-600 px-3 text-xs font-semibold hover:bg-blue-700"
        >
          {isPaying ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden />
          ) : (
            <CreditCard className="size-3.5" aria-hidden />
          )}
          Pay Now
        </Button>
      )}

      {detailsHref && (
        <Link
          href={detailsHref}
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          View Details
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}
