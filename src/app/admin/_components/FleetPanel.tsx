"use client";

import React, { useMemo, useState } from "react";
import { Building2, Car, Phone, Search, UserCheck } from "lucide-react";
import { AdminRole, formatPhoneForRole, isSuperAdmin } from "@/lib/adminRole";

export interface FleetRow {
  vehicle_code: string;
  registration_number: string;
  category: string;
  model: string;
  city: string;
  seating_capacity: number;
  per_km_rate: number;
  fleet_status: string;
  driver_code: string | null;
  driver_name: string | null;
  driver_phone: string | null;
  license_number: string | null;
  driver_status: string | null;
  partner_code: string;
  partner_name: string;
  partner_phone: string;
}

interface FleetPanelProps {
  fleet: FleetRow[];
  partnerCount: number;
  connected: boolean;
  adminRole?: AdminRole;
}

export function FleetPanel({
  fleet,
  partnerCount,
  connected,
  adminRole = "customer_service",
}: FleetPanelProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");

  const cities = useMemo(
    () => Array.from(new Set(fleet.map((f) => f.city))).sort(),
    [fleet]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return fleet.filter((row) => {
      if (categoryFilter !== "all" && row.category !== categoryFilter) {
        return false;
      }
      if (cityFilter !== "all" && row.city !== cityFilter) {
        return false;
      }
      if (!q) return true;
      return (
        row.vehicle_code.toLowerCase().includes(q) ||
        row.registration_number.toLowerCase().includes(q) ||
        row.model.toLowerCase().includes(q) ||
        (row.driver_name ?? "").toLowerCase().includes(q) ||
        row.partner_name.toLowerCase().includes(q)
      );
    });
  }, [fleet, search, categoryFilter, cityFilter]);

  if (!connected) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
        <Car className="w-8 h-8 text-slate-300 mx-auto mb-3" />
        <h3 className="text-sm font-bold text-slate-900">
          Connect Supabase to view your 100 cabs
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          Add <code className="bg-slate-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded">SUPABASE_SERVICE_ROLE_KEY</code> to{" "}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded">.env.local</code> and restart the dev server.
        </p>
      </div>
    );
  }

  const availableCount = fleet.filter((f) => f.fleet_status === "available").length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Cabs", value: fleet.length, icon: Car, style: "bg-blue-50 text-blue-600 border-blue-100" },
          { label: "Available Now", value: availableCount, icon: Car, style: "bg-emerald-50 text-emerald-600 border-emerald-100" },
          { label: "Connected Drivers", value: fleet.filter((f) => f.driver_name).length, icon: UserCheck, style: "bg-amber-50 text-amber-600 border-amber-100" },
          { label: "Fleet Partners", value: partnerCount, icon: Building2, style: "bg-indigo-50 text-indigo-600 border-indigo-100" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-slate-200/90 px-4 py-3 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-semibold text-slate-500 block">{stat.label}</span>
                <span className="text-xl font-bold text-slate-900 tabular-nums mt-0.5 block">{stat.value}</span>
              </div>
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${stat.style}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200/85 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 bg-slate-50/40">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cab, reg no, driver, or partner..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#000B3B]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-400 tabular-nums mr-1">
              {filtered.length} of {fleet.length} cabs
            </span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 cursor-pointer"
            >
              <option value="all">All categories</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Prime Sedan">Prime Sedan</option>
              <option value="Innova Crysta / SUV">Innova Crysta / SUV</option>
              <option value="Tempo Traveller / Urbania">Tempo Traveller / Urbania</option>
            </select>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 cursor-pointer"
            >
              <option value="all">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 z-10">
              <tr className="border-b border-slate-200/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-4 whitespace-nowrap">Cab</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Model &amp; Category</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Driver</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Partner</th>
                <th className="py-2.5 px-4 whitespace-nowrap">City &amp; Rate</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {filtered.map((row) => (
                <tr key={row.vehicle_code} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="text-xs font-bold text-[#000B3B] tabular-nums block">
                      {row.registration_number}
                    </span>
                    <span className="text-[11px] text-slate-400">{row.vehicle_code}</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <p className="text-xs font-semibold text-slate-900">{row.model}</p>
                    <p className="text-[11px] text-slate-500">
                      {row.category} · {row.seating_capacity} seats
                    </p>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <p className="text-xs font-semibold text-slate-800">
                      {row.driver_name ?? "Unassigned"}
                    </p>
                    {row.driver_phone && (
                      isSuperAdmin(adminRole) ? (
                        <a
                          href={`tel:${row.driver_phone}`}
                          className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-[#000B3B] tabular-nums"
                        >
                          <Phone className="w-2.5 h-2.5" />
                          {row.driver_phone}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 tabular-nums">
                          <Phone className="w-2.5 h-2.5 text-slate-400" />
                          {formatPhoneForRole(row.driver_phone, adminRole)}
                        </span>
                      )
                    )}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <p className="text-xs font-semibold text-slate-800">{row.partner_name}</p>
                    <p className="text-[11px] text-slate-400">{row.partner_code}</p>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <p className="text-xs font-medium text-slate-700">{row.city}</p>
                    <p className="text-[11px] font-bold text-slate-900 tabular-nums">
                      ₹{row.per_km_rate}/km
                    </p>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border capitalize ${
                        row.fleet_status === "available"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : row.fleet_status === "allocated"
                          ? "bg-blue-50 text-blue-700 border-blue-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          row.fleet_status === "available"
                            ? "bg-emerald-500"
                            : row.fleet_status === "allocated"
                            ? "bg-blue-500"
                            : "bg-amber-500"
                        }`}
                      />
                      {row.fleet_status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
