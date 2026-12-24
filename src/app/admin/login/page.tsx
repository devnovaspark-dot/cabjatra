"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { AdminRole, ADMIN_AUTH_KEY, getRoleLabel } from "@/lib/adminRole";

type LoginPhase = "idle" | "verifying" | "success";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("customer_service");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState<LoginPhase>("idle");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth/session", { cache: "no-store" })
      .then((res) => {
        if (active && res.ok) {
          router.replace("/admin");
        }
      })
      .catch(() => {
        // stay on login page
      });
    return () => {
      active = false;
    };
  }, [router]);

  const completeLogin = async (loginEmail: string, loginPassword: string) => {
    if (phase !== "idle") return;
    setPhase("verifying");
    setError("");

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
          role,
          remember,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Invalid credentials.");
        setPhase("idle");
        return;
      }

      try {
        localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(data.session));
      } catch {
        // ignore storage errors
      }
      setPhase("success");
      setTimeout(() => {
        router.push("/admin");
      }, 550);
    } catch {
      setError("Could not reach authentication server.");
      setPhase("idle");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }
    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    void completeLogin(email.trim(), password);
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-[#F8F9FB] relative overflow-hidden">
      {/* Smooth Post-Login Transition Overlay */}
      <AnimatePresence>
        {phase === "success" && (
          <motion.div
            key="login-success-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[10050] bg-[#000B3B] flex flex-col items-center justify-center p-6 text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center max-w-xs w-full"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 20,
                  delay: 0.05,
                }}
                className="w-14 h-14 rounded-2xl bg-[#FEC401] text-[#000B3B] flex items-center justify-center shadow-xl shadow-[#FEC401]/25 mb-5"
              >
                <Check className="w-7 h-7 stroke-[2.75]" />
              </motion.div>

              <BrandLogo size="sm" />

              <p className="text-base font-bold text-white mt-5">
                Welcome back, {getRoleLabel(role)}
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Opening live booking console...
              </p>

              <div className="w-44 h-1 rounded-full bg-white/15 overflow-hidden mt-5">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  className="h-full bg-[#FEC401] rounded-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left Visual Brand Panel */}
      <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-screen overflow-hidden bg-[#000B3B] flex flex-col justify-between p-7 sm:p-10 pb-12 sm:pb-14">
        <motion.div
          initial={{ scale: 1.06, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/images/Outstation highway corridors.webp"
            alt="CabJatra Odisha Fleet"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#000B3B] via-[#000B3B]/40 to-[#000B3B]/75"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-10"
        >
          <BrandLogo size="md" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="relative z-10 mt-10 max-w-sm"
        >
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Odisha Fleet Dispatch
          </h1>
          <p className="text-sm text-slate-200/90 mt-2 leading-relaxed">
            Real-time bookings, driver allocation, and instant WhatsApp updates.
          </p>
        </motion.div>
      </div>

      {/* Right Login Form */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12 relative">
        <div
          className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[400px] bg-white rounded-2xl border border-slate-200/90 shadow-[0_14px_40px_-14px_rgba(0,11,59,0.12)] p-7 sm:p-8"
        >
          <div className="mb-7 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Cabjatra Sign in
            </h2>
            <span className="w-9 h-9 rounded-xl bg-[#000B3B]/5 text-[#000B3B] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Access Role
              </label>
              <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
                {(
                  [
                    { id: "customer_service", label: "Customer Service" },
                    { id: "super_admin", label: "Super Admin" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={phase !== "idle"}
                    onClick={() => setRole(opt.id)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      role === opt.id
                        ? "bg-white text-[#000B3B] shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={phase !== "idle"}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#000B3B] focus:ring-2 focus:ring-[#000B3B]/10 transition-all disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={phase !== "idle"}
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#000B3B] focus:ring-2 focus:ring-[#000B3B]/10 transition-all disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-md transition-colors cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 cursor-pointer select-none pt-0.5">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-slate-300 text-[#000B3B] focus:ring-[#000B3B]"
              />
              <span className="text-xs text-slate-600">Keep me signed in</span>
            </label>

            <button
              type="submit"
              disabled={phase !== "idle"}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-[#000B3B] hover:bg-[#09185C] active:scale-[0.99] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-[#000B3B]/15 transition-all cursor-pointer disabled:opacity-75"
            >
              {phase === "verifying" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#FEC401]" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4 text-[#FEC401]" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
