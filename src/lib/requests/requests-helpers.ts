import type { RequestDetails, UserRole } from "@/types";

export const isService = (r: RequestDetails) => r.type === "SERVICE_REQUEST";

export const needsPayment = (r: RequestDetails) =>
  isService(r) &&
  r.status !== "REJECTED" &&
  r.payment?.status !== "PAID" &&
  r.payment?.status !== "REFUNDED";

export const canAssignStaff = (r: RequestDetails) =>
  r.status === "SUBMITTED" && (!isService(r) || r.payment?.status === "PAID");

export const isAwaitingPayment = (r: RequestDetails) =>
  r.status === "SUBMITTED" && isService(r) && r.payment?.status !== "PAID";

export function hasRoleAction(r: RequestDetails, role: UserRole) {
  if (role === "CITIZEN") return needsPayment(r);
  if (role === "STAFF")
    return r.status === "ASSIGNED" || r.status === "IN_PROGRESS";
  return canAssignStaff(r);
}
