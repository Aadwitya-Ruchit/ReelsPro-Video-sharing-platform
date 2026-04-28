"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Home, User } from "lucide-react";
import { useNotification } from "./Notification";

export default function Header() {
  const { data: session } = useSession();
  const { showNotification } = useNotification();

  const handleSignOut = async () => {
    try {
      await signOut({ redirect: false });
      showNotification("Signed out successfully", "success");
    } catch (err) {
      showNotification("Failed to sign out", "error");
      console.error(err);
    }
  };

  return (
    <header className="navbar bg-base-300 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex-none">
          <Link
            href="/"
            className="btn btn-ghost normal-case text-xl gap-2 font-bold"
            onClick={() => showNotification("Welcome to ImageKit ReelsPro 🧨", "info")}
          >
            <Home className="w-5 h-5" />
            ImageKit ReelsPro
          </Link>
        </div>

        <div className="flex-1 justify-end flex items-center gap-4">
          {session ? (
            <>
              <span className="text-sm font-medium opacity-70 hidden md:block">
                @{session.user?.email?.split("@")[0]}
              </span>
              <Link
                href="/upload"
                className="btn btn-primary btn-sm"
              >
                Upload Video
              </Link>
              <button
                onClick={handleSignOut}
                className="btn btn-error btn-outline btn-sm"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">
                Sign In
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}