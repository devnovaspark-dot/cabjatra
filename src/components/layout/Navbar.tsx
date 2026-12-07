"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Car,
  Palmtree,
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  Building2,
  Landmark,
  Train,
  MapPin,
  Sparkles,
  ChevronRight,
  Compass,
  Plane,
  Clock,
  Navigation,
  Sun,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { BrandLogo } from "@/components/common/BrandLogo";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const isBookingFlow = pathname?.startsWith("/book-");
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [servicesTab, setServicesTab] = useState<"cab" | "tour">("cab");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileCabExpanded, setIsMobileCabExpanded] = useState(false);
  const [isMobileTourExpanded, setIsMobileTourExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsMobileCabExpanded(false);
        setIsMobileTourExpanded(false);
      }
      return next;
    });
  };

  const handleToggleMobileCab = () => {
    setIsMobileCabExpanded((prev) => {
      const next = !prev;
      if (next) setIsMobileTourExpanded(false);
      return next;
    });
  };

  const handleToggleMobileTour = () => {
    setIsMobileTourExpanded((prev) => {
      const next = !prev;
      if (next) setIsMobileCabExpanded(false);
      return next;
    });
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setIsMobileCabExpanded(false);
    setIsMobileTourExpanded(false);
  };

  const handleMouseEnterServices = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const handleMouseLeaveServices = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsServicesOpen(false);
        closeMobileMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    closeMobileMenu();
    setIsServicesOpen(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 print:hidden transition-colors duration-200 pointer-events-auto ${
        isBookingFlow || isScrolled
          ? "bg-[#000B3B] border-b border-white/10 shadow-lg py-2.5 sm:py-3 px-3 sm:px-6 lg:px-8"
          : "bg-[#000B3B]/95 backdrop-blur-xl border-b border-white/10 shadow-md py-2.5 sm:py-3 px-3 sm:px-6 lg:px-8"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Navigation Bar: Solid Luxury Docked Bar */}
        <nav
          className="w-full flex items-center justify-between"
          aria-label="Main Navigation"
        >
          {/* Bespoke Luxury Brand Logo */}
          <Link
            href="/"
            className="focus:outline-none focus:ring-2 focus:ring-[#FEC401] rounded-xl pr-2"
            aria-label="CABJATRA Home"
          >
            <BrandLogo size="md" variant="light" />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <Link
              href="/"
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                pathname === "/"
                  ? "text-[#FEC401] bg-white/10 font-bold shadow-xs"
                  : "text-[#FAF9F5]/90 hover:text-[#FEC401] hover:bg-white/10"
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown (Contains Book a Cab & Book a Tour) */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnterServices}
              onMouseLeave={handleMouseLeaveServices}
            >
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsServicesOpen(!isServicesOpen);
                  }
                }}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                  isServicesOpen ||
                  pathname.startsWith("/services") ||
                  pathname.startsWith("/book-cab") ||
                  pathname.startsWith("/book-tour") ||
                  pathname.startsWith("/cab-service-in-") ||
                  pathname.startsWith("/taxi-service-in-") ||
                  pathname.startsWith("/book-online-taxi-in-") ||
                  pathname.includes("tour-package") ||
                  pathname.includes("tour-packages")
                    ? "text-[#FEC401] bg-white/10 font-bold shadow-xs"
                    : "text-[#FAF9F5]/90 hover:text-[#FEC401] hover:bg-white/10"
                }`}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isServicesOpen ? "rotate-180 text-[#FEC401]" : "text-[#FAF9F5]/70"
                  }`}
                />
              </button>

              {/* Services Mega-Dropdown (Left Sidebar + Right 2-Col Symmetrical Grid + Rich Graphics + Bottom CTA Bar) */}
              {isServicesOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 lg:-translate-x-[38%] top-full mt-2.5 w-[min(860px,calc(100vw-2rem))] max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl bg-white shadow-[0_24px_56px_rgba(0,11,59,0.22),0_0_0_1px_rgba(0,11,59,0.08)] p-4 sm:p-5 animate-in fade-in slide-in-from-top-1.5 duration-150 z-50 text-[#0F172A] before:absolute before:-top-3.5 before:inset-x-0 before:h-3.5 before:content-['']"
                  role="menu"
                >
                  {/* Upward Pointer Caret Arrow */}
                  <div className="hidden sm:block absolute -top-1.5 left-1/2 lg:left-[38%] -translate-x-1/2 w-3 h-3 bg-white border-t border-l border-[#E2E8F0] rotate-45 z-20 pointer-events-none" />

                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                    {/* Left Category Sidebar */}
                    <div className="w-full sm:w-[228px] shrink-0 flex flex-col sm:border-r border-[#E2E8F0] sm:pr-4 pb-3 sm:pb-0 border-b sm:border-b-0 gap-2.5">
                      <div className="grid grid-cols-2 sm:grid-cols-1 gap-1.5 sm:gap-2">
                        <button
                          type="button"
                          onMouseEnter={() => setServicesTab("cab")}
                          onClick={() => setServicesTab("cab")}
                          className={`w-full py-2.5 px-3 rounded-xl text-xs sm:text-[13px] font-bold transition-all duration-150 flex items-center justify-between gap-2 cursor-pointer ${
                            servicesTab === "cab"
                              ? "bg-[#001162] text-white shadow-sm"
                              : "bg-[#F8FAFC] text-[#334155] hover:bg-[#F1F5F9] hover:text-[#001162]"
                          }`}
                          role="tab"
                          aria-selected={servicesTab === "cab"}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                servicesTab === "cab"
                                  ? "bg-white/15 text-[#FEC401]"
                                  : "bg-[#EFF6FF] text-[#001162]"
                              }`}
                            >
                              <Car className="w-4 h-4" />
                            </span>
                            <span className="truncate">Book a Cab</span>
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                              servicesTab === "cab"
                                ? "-rotate-90 text-[#FEC401]"
                                : "text-[#64748B]"
                            }`}
                          />
                        </button>

                        <button
                          type="button"
                          onMouseEnter={() => setServicesTab("tour")}
                          onClick={() => setServicesTab("tour")}
                          className={`w-full py-2.5 px-3 rounded-xl text-xs sm:text-[13px] font-bold transition-all duration-150 flex items-center justify-between gap-2 cursor-pointer ${
                            servicesTab === "tour"
                              ? "bg-[#001162] text-white shadow-sm"
                              : "bg-[#F8FAFC] text-[#334155] hover:bg-[#F1F5F9] hover:text-[#001162]"
                          }`}
                          role="tab"
                          aria-selected={servicesTab === "tour"}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                servicesTab === "tour"
                                  ? "bg-white/15 text-[#FEC401]"
                                  : "bg-[#ECFDF5] text-[#15803D]"
                              }`}
                            >
                              <Palmtree className="w-4 h-4" />
                            </span>
                            <span className="truncate">Book a Tour</span>
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                              servicesTab === "tour"
                                ? "-rotate-90 text-[#FEC401]"
                                : "text-[#64748B]"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Sidebar Real Photo Preview Card */}
                      <div className="hidden sm:block relative rounded-xl overflow-hidden flex-1 min-h-[168px] border border-[#E2E8F0] shadow-xs group">
                        <Image
                          src={
                            servicesTab === "cab"
                              ? "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=85&w=600&auto=format&fit=crop"
                              : "https://images.unsplash.com/photo-1576235282476-debff2a4d0b9?q=85&w=600&auto=format&fit=crop"
                          }
                          alt={
                            servicesTab === "cab"
                              ? "CabJatra Commercial AC Sedan Fleet"
                              : "Odisha Heritage & Temple Tour"
                          }
                          fill
                          sizes="225px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#000B3B]/95 via-[#000B3B]/40 to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 text-white space-y-0.5">
                          <span className="inline-block text-[9.5px] font-extrabold uppercase tracking-wider text-[#FEC401]">
                            {servicesTab === "cab" ? "Zero Surge Tariff" : "Private AC Cab"}
                          </span>
                          <p className="text-xs font-bold leading-snug text-white">
                            {servicesTab === "cab"
                              ? "Verified Commercial Fleet • 24/7 Ops"
                              : "Odisha Temples, Beaches & Heritage"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Content: Clean Symmetrical 2-Column Icon Link Grid (Exact fixed height prevents any shift) */}
                    <div className="flex-1 min-w-0 sm:h-[280px] flex flex-col justify-between">
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#64748B] px-2 mb-2 block">
                          {servicesTab === "cab" ? "Cab Services Across Odisha" : "Curated Odisha Tour Packages"}
                        </span>

                        {servicesTab === "cab" && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {[
                              {
                                href: "/cab-service-in-bhubaneswar",
                                label: "Cab Service in Bhubaneswar",
                                sub: "BBI Airport & City Rides",
                                icon: Building2,
                                iconClass: "bg-[#EFF6FF] text-[#1D4ED8] border-[#DBEAFE]",
                              },
                              {
                                href: "/cab-service-in-puri",
                                label: "Cab Service in Puri",
                                sub: "Temple & Marine Drive",
                                icon: Landmark,
                                iconClass: "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]",
                              },
                              {
                                href: "/book-online-taxi-in-kataka",
                                label: "Book Online Taxi in Kataka",
                                sub: "High Court & NH-16 Express",
                                icon: Train,
                                iconClass: "bg-[#EEF2FF] text-[#4338CA] border-[#E0E7FF]",
                              },
                              {
                                href: "/services/airport-transfers",
                                label: "Airport Transfers (BBI)",
                                sub: "Flight-Radar Tracked",
                                icon: Plane,
                                iconClass: "bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]",
                              },
                              {
                                href: "/services/outstation-cabs",
                                label: "Outstation Cabs",
                                sub: "One-Way & Round-Trip",
                                icon: Compass,
                                iconClass: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]",
                              },
                              {
                                href: "/services/hourly-rentals",
                                label: "Hourly Cab Rentals",
                                sub: "4h • 8h • 12h Standby",
                                icon: Clock,
                                iconClass: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
                              },
                              {
                                href: "/services/local-city-rides",
                                label: "Local City Rides",
                                sub: "Zero Driver Cancellations",
                                icon: Navigation,
                                iconClass: "bg-[#F3E8FF] text-[#7E22CE] border-[#E9D5FF]",
                              },
                              {
                                href: "/services",
                                label: "All Mobility Services",
                                sub: "View Complete Fleet & SLA",
                                icon: ShieldCheck,
                                iconClass: "bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]",
                              },
                            ].map((item) => {
                              const Icon = item.icon;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setIsServicesOpen(false)}
                                  className="group flex items-center justify-between gap-2.5 p-2 rounded-xl border border-transparent hover:border-[#FEC401]/60 hover:bg-[#FAF9F5] hover:shadow-2xs transition-all duration-150"
                                  role="menuitem"
                                >
                                  <span className="flex items-center gap-3 min-w-0">
                                    <span
                                      className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${item.iconClass}`}
                                    >
                                      <Icon className="w-4 h-4" />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="block text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#001162] whitespace-nowrap">
                                        {item.label}
                                      </span>
                                      <span className="block text-[10.5px] text-[#64748B] whitespace-nowrap">
                                        {item.sub}
                                      </span>
                                    </span>
                                  </span>
                                  <ChevronRight className="w-3.5 h-3.5 text-[#001162] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                                </Link>
                              );
                            })}
                          </div>
                        )}

                        {servicesTab === "tour" && (
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {[
                                {
                                  href: "/odisha-sightseeing-tour-packages",
                                  label: "Odisha Sightseeing",
                                  sub: "Heritage & Nature Circuits",
                                  icon: Compass,
                                  iconClass: "bg-[#EFF6FF] text-[#1D4ED8] border-[#DBEAFE]",
                                },
                                {
                                  href: "/bhubaneswar-tour-packages",
                                  label: "Bhubaneswar Tours",
                                  sub: "Lingaraj, Dhauli & Caves",
                                  icon: Building2,
                                  iconClass: "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]",
                                },
                                {
                                  href: "/puri-tour-packages",
                                  label: "Puri Tour Packages",
                                  sub: "Golden Beach & Temple",
                                  icon: MapPin,
                                  iconClass: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]",
                                },
                                {
                                  href: "/konark-tour-packages",
                                  label: "Konark Tour Packages",
                                  sub: "Sun Temple & Chandrabhaga",
                                  icon: Sun,
                                  iconClass: "bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]",
                                },
                                {
                                  href: "/jagannath-puri-tour-package",
                                  label: "Jagannath Puri Yatra",
                                  sub: "Sacred Darshan & Standby",
                                  icon: Landmark,
                                  iconClass: "bg-[#EEF2FF] text-[#4338CA] border-[#E0E7FF]",
                                },
                                {
                                  href: "/book-tour",
                                  label: "Custom Odisha Tour",
                                  sub: "Tailored Multi-Day Route",
                                  icon: Palmtree,
                                  iconClass: "bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]",
                                },
                              ].map((item) => {
                                const Icon = item.icon;
                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsServicesOpen(false)}
                                    className="group flex items-center justify-between gap-2.5 p-2 rounded-xl border border-transparent hover:border-[#FEC401]/60 hover:bg-[#FAF9F5] hover:shadow-2xs transition-all duration-150"
                                    role="menuitem"
                                  >
                                    <span className="flex items-center gap-3 min-w-0">
                                      <span
                                        className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${item.iconClass}`}
                                      >
                                        <Icon className="w-4 h-4" />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#001162] whitespace-nowrap">
                                          {item.label}
                                        </span>
                                        <span className="block text-[10.5px] text-[#64748B] whitespace-nowrap">
                                          {item.sub}
                                        </span>
                                      </span>
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[#001162] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                                  </Link>
                                );
                              })}
                            </div>

                            {/* Real Photo Coastal & Heritage Tour Strip */}
                            <Link
                              href="/odisha-sightseeing-tour-packages"
                              onClick={() => setIsServicesOpen(false)}
                              className="hidden sm:flex items-center justify-between gap-3 p-2 rounded-xl bg-[#FAF9F5] hover:bg-[#FFFBEB]/60 border border-[#E2E8F0] hover:border-[#FEC401] transition-colors group"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 border border-[#E2E8F0]">
                                  <Image
                                    src="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=400&auto=format&fit=crop"
                                    alt="Puri & Odisha Coastal Tour"
                                    fill
                                    sizes="80px"
                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <span className="block text-[11.5px] font-bold text-[#001162]">
                                    Golden Triangle &amp; Coastal Circuits
                                  </span>
                                  <span className="block text-[10.5px] text-[#64748B]">
                                    Bhubaneswar &bull; Konark &bull; Puri &bull; Chilika
                                  </span>
                                </div>
                              </div>
                              <span className="text-[10.5px] font-bold text-[#001162] bg-[#FEC401]/30 px-2.5 py-1 rounded-lg shrink-0 inline-flex items-center gap-1">
                                <span>Explore</span>
                                <ArrowRight className="w-3 h-3" />
                              </span>
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Full-Width Action Bar */}
                  <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                    <div className="rounded-xl bg-gradient-to-r from-[#000B3B] via-[#02146B] to-[#000B3B] border border-[#FEC401]/25 text-white px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2.5 shadow-sm">
                      <span className="text-xs font-medium text-white/95 text-center sm:text-left flex items-center gap-2">
                        {servicesTab === "cab" ? (
                          <Car className="w-4 h-4 text-[#FEC401] shrink-0 hidden sm:inline-block" />
                        ) : (
                          <Palmtree className="w-4 h-4 text-[#FEC401] shrink-0 hidden sm:inline-block" />
                        )}
                        <span>
                          {servicesTab === "cab"
                            ? "Need an hourly cab, BBI airport transfer, or outstation ride?"
                            : "Looking for a tailored Odisha temple or coastal tour itinerary?"}
                        </span>
                      </span>
                      <Link
                        href={servicesTab === "cab" ? "/book-cab" : "/book-tour"}
                        onClick={() => setIsServicesOpen(false)}
                        className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#FEC401] to-[#F59E0B] hover:brightness-105 text-[#001162] text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 transition-all shadow-xs"
                      >
                        <span>{servicesTab === "cab" ? "Book a Cab" : "Plan Your Tour"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* How It Works */}
            <Link
              href="/how-it-works"
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                pathname === "/how-it-works"
                  ? "text-[#FEC401] bg-white/10 font-bold shadow-xs"
                  : "text-[#FAF9F5]/90 hover:text-[#FEC401] hover:bg-white/10"
              }`}
            >
              How It Works
            </Link>

            {/* About Us */}
            <Link
              href="/about"
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                pathname === "/about"
                  ? "text-[#FEC401] bg-white/10 font-bold shadow-xs"
                  : "text-[#FAF9F5]/90 hover:text-[#FEC401] hover:bg-white/10"
              }`}
            >
              About Us
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                pathname === "/contact"
                  ? "text-[#FEC401] bg-white/10 font-bold shadow-xs"
                  : "text-[#FAF9F5]/90 hover:text-[#FEC401] hover:bg-white/10"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right Side Primary Tactile CTA (No Phone in Navbar) */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/book-cab"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#001162] bg-gradient-to-b from-[#FEC401] to-[#E5AD00] border-t border-white/40 shadow-skeuo-gold hover:brightness-105 transition-all duration-150 active:translate-y-0.5"
            >
              <span>Plan Your Journey</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#001162]" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/book-cab"
              className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold text-[#001162] bg-gradient-to-b from-[#FEC401] to-[#E5AD00] shadow-skeuo-gold"
            >
              Plan Trip
            </Link>
            <button
              type="button"
              onClick={handleToggleMobileMenu}
              className="p-2 rounded-xl text-white bg-white/10 hover:bg-white/20 active:scale-95 transition-all"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FEC401]" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mt-2.5 lg:hidden rounded-2xl border border-[#E2E8F0] bg-white p-3 space-y-2 shadow-[0_20px_50px_rgba(0,11,59,0.22)] max-h-[calc(100dvh-80px)] overflow-y-auto overscroll-contain animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Clean Service Accordions */}
            <div className="space-y-1.5 pb-2 border-b border-[#F1F5F9]">
              {/* 1. Book a Cab */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F5]/60 overflow-hidden">
                <button
                  type="button"
                  onClick={handleToggleMobileCab}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-left cursor-pointer"
                  aria-expanded={isMobileCabExpanded}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#001162] text-[#FEC401] flex items-center justify-center shrink-0">
                      <Car className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-bold text-[#0F172A]">Book a Cab</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] transition-transform duration-200 ${
                      isMobileCabExpanded ? "rotate-180 text-[#001162]" : ""
                    }`}
                  />
                </button>

                {isMobileCabExpanded && (
                  <div className="px-2 pb-2 pt-1 space-y-1 border-t border-[#E2E8F0] bg-white">
                    {[
                      { href: "/cab-service-in-bhubaneswar", label: "Cab Service in Bhubaneswar", icon: Building2 },
                      { href: "/cab-service-in-puri", label: "Cab Service in Puri", icon: Landmark },
                      { href: "/book-online-taxi-in-kataka", label: "Book Online Taxi in Kataka", icon: Train },
                      { href: "/services/airport-transfers", label: "Airport Transfers (BBI)", icon: Plane },
                      { href: "/services/outstation-cabs", label: "Outstation Cabs", icon: Compass },
                      { href: "/services/hourly-rentals", label: "Hourly Cab Rentals", icon: Clock },
                      { href: "/book-cab", label: "Book a Cab Online", icon: Car },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#FAF9F5] text-xs font-semibold text-[#1E293B]"
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="w-3.5 h-3.5 text-[#001162]" />
                            <span>{item.label}</span>
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 2. Book a Tour */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F5]/60 overflow-hidden">
                <button
                  type="button"
                  onClick={handleToggleMobileTour}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-left cursor-pointer"
                  aria-expanded={isMobileTourExpanded}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#ECFDF5] text-[#15803D] flex items-center justify-center shrink-0">
                      <Palmtree className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-bold text-[#0F172A]">Book a Tour</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] transition-transform duration-200 ${
                      isMobileTourExpanded ? "rotate-180 text-[#001162]" : ""
                    }`}
                  />
                </button>

                {isMobileTourExpanded && (
                  <div className="px-2 pb-2 pt-1 space-y-1 border-t border-[#E2E8F0] bg-white">
                    {[
                      { href: "/odisha-sightseeing-tour-packages", label: "Odisha Sightseeing", icon: Compass },
                      { href: "/bhubaneswar-tour-packages", label: "Bhubaneswar Tours", icon: Building2 },
                      { href: "/puri-tour-packages", label: "Puri Tour Packages", icon: MapPin },
                      { href: "/konark-tour-packages", label: "Konark Tour Packages", icon: Sun },
                      { href: "/jagannath-puri-tour-package", label: "Jagannath Puri Yatra", icon: Landmark },
                      { href: "/book-tour", label: "Custom Odisha Tour", icon: Palmtree },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#FAF9F5] text-xs font-semibold text-[#1E293B]"
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="w-3.5 h-3.5 text-[#001162]" />
                            <span>{item.label}</span>
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Standard Mobile Navigation Links */}
            <div className="space-y-1 bg-white/70 p-1.5 rounded-2xl border border-slate-200/60">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  pathname === "/"
                    ? "text-[#000B3B] bg-white shadow-2xs border border-slate-200"
                    : "text-[#334155] hover:text-[#000B3B] hover:bg-white/80"
                }`}
              >
                <span>Home</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                href="/services"
                onClick={closeMobileMenu}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  pathname === "/services"
                    ? "text-[#000B3B] bg-white shadow-2xs border border-slate-200"
                    : "text-[#334155] hover:text-[#000B3B] hover:bg-white/80"
                }`}
              >
                <span>Services Overview</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                href="/how-it-works"
                onClick={closeMobileMenu}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  pathname === "/how-it-works"
                    ? "text-[#000B3B] bg-white shadow-2xs border border-slate-200"
                    : "text-[#334155] hover:text-[#000B3B] hover:bg-white/80"
                }`}
              >
                <span>How It Works</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                href="/about"
                onClick={closeMobileMenu}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  pathname === "/about"
                    ? "text-[#000B3B] bg-white shadow-2xs border border-slate-200"
                    : "text-[#334155] hover:text-[#000B3B] hover:bg-white/80"
                }`}
              >
                <span>About Us</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  pathname === "/contact"
                    ? "text-[#000B3B] bg-white shadow-2xs border border-slate-200"
                    : "text-[#334155] hover:text-[#000B3B] hover:bg-white/80"
                }`}
              >
                <span>Contact</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
            </div>

            {/* Bottom Actions & Support */}
            <div className="pt-2.5 border-t border-slate-200 space-y-2">
              <a
                href={COMPANY_CONFIG.contact.whatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] active:translate-y-0.5 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp 24/7 Concierge</span>
              </a>
              <div className="flex items-center justify-center gap-2 py-0.5 text-[11px] text-[#64748B]">
                <Phone className="w-3.5 h-3.5 text-[#000B3B]" />
                <span>Direct Helpline:</span>
                <a
                  href={`tel:${COMPANY_CONFIG.contact.phoneRaw}`}
                  className="font-bold text-[#000B3B] hover:underline"
                >
                  {COMPANY_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
