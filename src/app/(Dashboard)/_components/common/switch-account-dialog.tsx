"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Loader2, LogOut, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DEMO_CREDENTIALS } from "@/app/(Auth)/_components/demo-login";
import { OPTIONS } from "@/app/(Auth)/_components/Others/demo-login-data";
import { dashboardRoute } from "@/components/shared/Navbar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useLogin } from "@/hooks/auth/useAuth";
import { cn } from "@/lib/utils";
import { useAuth } from "@/providers/auth.provider";
import type { UserRole } from "@/types";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLogout: () => void;
};

export function SwitchAccountDialog({ open, onOpenChange, onLogout }: Props) {
  const _router = useRouter();
  const _queryClient = useQueryClient();
  const { user } = useAuth();
  const { mutate: login } = useLogin();
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);

  const handleSwitch = (role: UserRole) => {
    setPendingRole(role);
    login(DEMO_CREDENTIALS[role], {
      onSuccess: () => {
        window.location.assign(dashboardRoute[role]);
      },
      onError: () => setPendingRole(null),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Switch account</DialogTitle>
          <DialogDescription>Log in as another demo account.</DialogDescription>
        </DialogHeader>

        <ul className="space-y-2.5">
          {OPTIONS.map((o) => {
            const isActive = user?.email === DEMO_CREDENTIALS[o.role].email;
            return (
              <li key={o.role}>
                <button
                  type="button"
                  disabled={pendingRole !== null || isActive}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => handleSwitch(o.role)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors disabled:cursor-not-allowed",
                    o.rowClass,
                    isActive && "ring-2 ring-blue-600",
                    !isActive && pendingRole !== null && "opacity-60",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg",
                      o.iconClass,
                    )}
                  >
                    <o.icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-bold text-slate-900">
                        {o.title}
                      </span>
                      <span
                        className={cn(
                          "rounded px-1.5 py-px text-[10px] font-semibold",
                          o.tagClass,
                        )}
                      >
                        {o.tag}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      {o.subtitle}
                    </span>
                  </span>
                  {isActive ? (
                    <span className="shrink-0 text-xs font-semibold text-blue-700">
                      Current
                    </span>
                  ) : pendingRole === o.role ? (
                    <Loader2
                      className="size-4 shrink-0 animate-spin text-slate-500"
                      aria-hidden
                    />
                  ) : (
                    <Zap
                      className="size-4 shrink-0 text-slate-400"
                      aria-hidden
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <Separator />

        <button
          type="button"
          disabled={pendingRole !== null}
          onClick={() => {
            onOpenChange(false);
            onLogout();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut className="size-4" aria-hidden />
          Log out
        </button>
      </DialogContent>
    </Dialog>
  );
}
