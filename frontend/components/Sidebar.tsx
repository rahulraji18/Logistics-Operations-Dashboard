"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import clsx from "clsx";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/shipments", label: "Shipments", icon: Package },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 bg-manifest-ink text-white h-screen sticky top-0">
      <div className="flex items-center gap-2 px-6 h-16 border-b border-manifest-hairline">
        <div className="h-7 w-7 rounded-md bg-route-primary flex items-center justify-center font-display font-bold text-xs">
          M
        </div>
        <span className="font-display font-medium tracking-tight text-sm">Manifest</span>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                active
                  ? "bg-white/10 text-white font-medium"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon size={17} strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-manifest-hairline">
        <div className="px-3 mb-3">
          <p className="text-sm font-medium truncate">{user?.name ?? "—"}</p>
          <p className="text-xs text-white/40 truncate">{user?.email ?? ""}</p>
        </div>
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 transition"
        >
          <LogOut size={17} strokeWidth={2} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
