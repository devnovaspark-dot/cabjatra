"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Car } from "lucide-react";
import { ADMIN_AUTH_KEY } from "./_data/mockBookings";
import { AdminDashboard } from "./_components/AdminDashboard";

export default function AdminPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth/session", { cache: "no-store" })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          try {
            localStorage.removeItem(ADMIN_AUTH_KEY);
          } catch {
            // ignore
          }
          router.replace("/admin/login");
          setAuthorized(false);
          return;
        }
        const data = await res.json();
        if (data?.session) {
          try {
            localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(data.session));
          } catch {
            // ignore
          }
        }
        setAuthorized(true);
      })
      .catch(() => {
        if (!active) return;
        router.replace("/admin/login");
        setAuthorized(false);
      });
    return () => {
      active = false;
    };
  }, [router]);

  if (!authorized) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#F4F6FA] gap-3">
        <div className="w-11 h-11 rounded-2xl bg-[#000B3B] text-[#FEC401] flex items-center justify-center shadow-md animate-pulse">
          <Car className="w-5 h-5" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Verifying Admin Session...
        </p>
      </div>
    );
  }

  return <AdminDashboard />;
}
