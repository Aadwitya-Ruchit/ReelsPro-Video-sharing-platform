"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { Film, LogOut, Plus, User } from "lucide-react";

export default function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();

  // Do not show header on login and register pages
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  // Get user's email prefix as name
  const username = session?.user?.email ? session.user.email.split("@")[0] : "User";

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-base-100/70 border-b border-base-content/10 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-gradient-to-tr from-primary to-secondary rounded-xl text-primary-content shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
            <Film className="w-5 h-5 animate-pulse" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">
            ReelsPro
          </span>
        </Link>

        {/* Navigation / Actions */}
        {session ? (
          <div className="flex items-center gap-4">
            {/* Upload Button */}
            {pathname !== "/upload" && (
              <Link
                href="/upload"
                className="btn btn-primary btn-sm md:btn-md gap-2 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Upload Reel</span>
              </Link>
            )}

            {/* User Dropdown */}
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar bg-base-200/50 hover:bg-base-200 border border-base-content/10"
              >
                <div className="w-10 rounded-full flex items-center justify-center text-primary font-bold">
                  <User className="w-5 h-5 mx-auto mt-2 text-primary" />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-2xl bg-base-200 border border-base-content/10 rounded-2xl w-52"
              >
                <li className="menu-title px-4 py-2 text-xs font-semibold text-base-content/60">
                  Logged in as <span className="text-primary truncate block font-bold">@{username}</span>
                </li>
                <div className="h-[1px] bg-base-content/10 my-1"></div>
                <li>
                  <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="text-error hover:bg-error/10 gap-2 font-medium"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="btn btn-ghost btn-sm rounded-xl font-semibold"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="btn btn-primary btn-sm rounded-xl font-semibold"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}