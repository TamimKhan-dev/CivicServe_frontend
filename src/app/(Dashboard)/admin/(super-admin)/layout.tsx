import type { ReactNode } from "react";
import RoleGuard from "@/components/guards/role-guard";

export default function SuperAdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <RoleGuard roles={["SUPER_ADMIN"]}>{children}</RoleGuard>;
}
