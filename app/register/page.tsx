"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useNotification } from "../components/Notification";
import Link from "next/link";
import { Film, Mail, Lock, Loader2, UserPlus } from "lucide-react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { data: session, status } = useSession();
  const { showNotification } = useNotification();

  // Redirect if already authenticated
  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      showNotification("Passwords do not match ❌", "error");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Registration failed");

      showNotification("Registration successful! 🎉", "success");
      router.push("/login");
    } catch (error) {
      showNotification(
        error instanceof Error ? error.message : "Registration failed",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || status === "authenticated") {
    return (
      <div className="flex-1 flex items-center justify-center bg-base-300 min-h-[70vh]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12 bg-base-300 relative overflow-hidden min-h-[calc(100vh-4rem)]">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/15 blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-secondary/15 blur-[120px] -z-10 pointer-events-none"></div>

      <div className="w-full max-w-md bg-base-100/40 backdrop-blur-xl border border-base-content/10 p-8 rounded-3xl shadow-2xl relative">
        {/* Header/Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-gradient-to-tr from-primary to-secondary rounded-2xl text-primary-content shadow-lg shadow-primary/25 mb-4">
            <Film className="w-6 h-6 animate-pulse" />
          </div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-1">
            Create Account
          </h1>
          <p className="text-sm text-base-content/60 text-center">
            Sign up to start publishing and checking out reels
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div className="form-control">
            <label htmlFor="email" className="label py-1">
              <span className="label-text font-semibold text-base-content/75">Email Address</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/40">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                className="input input-bordered w-full pl-10 focus:input-primary transition-all duration-200 rounded-xl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-control">
            <label htmlFor="password" className="label py-1">
              <span className="label-text font-semibold text-base-content/75">Password</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/40">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                className="input input-bordered w-full pl-10 focus:input-primary transition-all duration-200 rounded-xl"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-control">
            <label htmlFor="confirmPassword" className="label py-1">
              <span className="label-text font-semibold text-base-content/75">Confirm Password</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/40">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type="password"
                id="confirmPassword"
                placeholder="••••••••"
                className="input input-bordered w-full pl-10 focus:input-primary transition-all duration-200 rounded-xl"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full gap-2 rounded-xl mt-2 shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Registering...
              </>
            ) : (
              <>
                Register Account
                <UserPlus className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Login Link */}
          <div className="text-center mt-6 text-sm text-base-content/70">
            Already have an account?{" "}
            <Link href="/login" className="link link-primary font-semibold hover:opacity-85 transition-opacity">
              Login here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}