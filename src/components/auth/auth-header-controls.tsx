"use client";

import Link from "next/link";
import { LogOut, UserRound, UserPlus } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";

export function AuthHeaderControls({ variant }: { variant: "top" | "main" }) {
  const { user, logout, isLoggingOut } = useAuth();

  if (user) {
    if (variant === "main") return null;

    return (
      <div className="flex items-center gap-4 whitespace-nowrap">
        <Link className="inline-flex max-w-36 items-center gap-1.5 truncate hover:text-[#0aad0a]" href="/account/settings" title={user.name}>
          <UserRound className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{user.name}</span>
        </Link>
        <button
          className="inline-flex items-center gap-1.5 hover:text-[#0aad0a] disabled:opacity-60"
          disabled={isLoggingOut}
          onClick={() => void logout()}
          type="button"
        >
          <LogOut className="size-4" aria-hidden="true" />
          {isLoggingOut ? "Signing Out..." : "Sign Out"}
        </button>
      </div>
    );
  }

  if (variant === "main") {
    return (
      <Link aria-label="Sign in" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0aad0a] px-5 text-sm font-semibold text-white shadow-[0_3px_7px_rgba(10,173,10,.18)] transition-colors hover:bg-[#078b08] lg:h-[50px] lg:px-7 lg:text-base" href="/login">
        <UserRound className="size-4" aria-hidden="true" /> Sign In
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <Link className="inline-flex items-center gap-1.5 border-l border-[#e8ebef] pl-4 hover:text-[#0aad0a]" href="/login">
        <UserRound className="size-4" aria-hidden="true" /> Sign In
      </Link>
      <Link className="hidden items-center gap-1.5 hover:text-[#0aad0a] sm:inline-flex" href="/register">
        <UserPlus className="size-4" aria-hidden="true" /> Sign Up
      </Link>
    </div>
  );
}
