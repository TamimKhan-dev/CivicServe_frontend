import type { LucideIcon } from "lucide-react";
import {
  Archive,
  Banknote,
  Building2,
  ClipboardList,
  Inbox,
  LayoutDashboard,
  PlusCircle,
  ScrollText,
  Settings,
  Users,
} from "lucide-react";
import type { UserRole } from "@/types";

export type DashboardUser = {
  name: string;
  email?: string;
  profileImage?: string | null;
  role: UserRole;
};

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

const getAccount = (base: string): NavGroup => ({
  label: "Account",
  items: [
    { label: "Profile & Settings", href: `${base}/profile`, icon: Settings },
  ],
});

const adminNav: NavGroup[] = [
  {
    label: "Administration",
    items: [
      {
        label: "Overview",
        href: "/admin",
        icon: LayoutDashboard,
      },
      {
        label: "All Requests",
        href: "/admin/all-requests",
        icon: Archive,
      },
      {
        label: "Departments",
        href: "/admin/departments",
        icon: Building2,
      },
      {
        label: "Audit Logs",
        href: "/admin/audit-logs",
        icon: ScrollText,
      },
    ],
  },
];

const superAdminNav: NavGroup[] = [
  {
    label: "Platform Management",
    items: [
      {
        label: "User Management",
        href: "/admin/users",
        icon: Users,
      },
    ],
  },
];

export const NAV_BY_ROLE: Record<UserRole, NavGroup[]> = {
  CITIZEN: [
    {
      label: "Citizen Services",
      items: [
        {
          label: "Overview",
          href: "/citizen",
          icon: LayoutDashboard,
        },
        {
          label: "My Requests",
          href: "/citizen/my-requests",
          icon: ClipboardList,
        },
        {
          label: "Create Request",
          href: "/citizen/create-request",
          icon: PlusCircle,
        },
        { label: "Payments", href: "/citizen/payments", icon: Banknote },
      ],
    },
    getAccount("/citizen"),
  ],
  STAFF: [
    {
      label: "Staff Workspace",
      items: [
        {
          label: "Overview",
          href: "/staff",
          icon: LayoutDashboard,
        },
        {
          label: "Assigned Queue",
          href: "/staff/assigned-requests",
          icon: Inbox,
        },
      ],
    },
    getAccount("/staff"),
  ],
  ADMIN: [...adminNav, getAccount("/admin")],

  SUPER_ADMIN: [...adminNav, ...superAdminNav, getAccount("/admin")],
};

export const ROLE_LABEL: Record<UserRole, string> = {
  CITIZEN: "Verified Citizen",
  STAFF: "Staff Member",
  ADMIN: "Administrator",
  SUPER_ADMIN: "Super Administrator",
};
