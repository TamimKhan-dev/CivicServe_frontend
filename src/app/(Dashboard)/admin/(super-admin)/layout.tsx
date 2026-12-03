import type { ReactNode } from "react";
import RoleGuard from "@/components/guards/role-guard";
import { DashboardShell } from "../../_components/common/dashboard-shell";

export default function SuperAdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <RoleGuard roles={["SUPER_ADMIN"]}>
      <DashboardShell>{children}</DashboardShell>
    </RoleGuard>
  );
}
