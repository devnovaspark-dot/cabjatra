"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Car,
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowRight,
  MessageSquare,
  Building2,
  Landmark,
  Train,
  Sparkles,
  ChevronRight,
  Compass,
  Plane,
  Clock,
  Navigation,
} from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { BrandLogo } from "@/components/common/BrandLogo";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const isBookingFlow = pathname?.startsWith("/book-");
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileCabExpanded, setIsMobileCabExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleToggleMobileMenu = () => {
    setMobileMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsMobileCabExpanded(false);
      }
      return next;
    });
  };

  const handleToggleMobileCab = () => {
    setIsMobileCabExpanded((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setIsMobileCabExpanded(false);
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
                  pathname.startsWith("/cab-service-in-") ||
                  pathname.startsWith("/taxi-service-in-") ||
                  pathname.startsWith("/book-online-taxi-in-")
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

              {/* Services Mega-Dropdown (Brand Photo Card + Categorized 2-Column Menu + Bottom Action Bar) */}
              {isServicesOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 lg:-translate-x-[38%] top-full mt-2.5 w-[min(840px,calc(100vw-2rem))] max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl bg-white shadow-[0_24px_56px_rgba(0,11,59,0.22),0_0_0_1px_rgba(0,11,59,0.08)] p-4 sm:p-5 animate-in fade-in slide-in-from-top-1.5 duration-150 z-50 text-[#0F172A] before:absolute before:-top-3.5 before:inset-x-0 before:h-3.5 before:content-['']"
                  role="menu"
                >
                  {/* Upward Pointer Caret Arrow */}
                  <div className="hidden sm:block absolute -top-1.5 left-1/2 lg:left-[38%] -translate-x-1/2 w-3 h-3 bg-white border-t border-l border-[#E2E8F0] rotate-45 z-20 pointer-events-none" />

                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                    {/* Left Brand Preview Card (Full Height, No Redundant Tab) */}
                    <div className="hidden sm:flex w-[216px] shrink-0 flex-col">
                      <div className="relative rounded-xl overflow-hidden flex-1 min-h-[250px] border border-[#E2E8F0] shadow-xs group">
                        <Image
                          src="/images/Menu Sidebar Photo Card.webp"
                          alt="CabJatra Commercial AC Sedan Fleet"
                          fill
                          sizes="220px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Right Content: Categorized 2-Column Balanced Grid (4 By City + 4 By Ride Type) */}
                    <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      {/* Column A: By City */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#64748B] px-2.5 pb-1 block border-b border-[#F1F5F9]">
                          Cab Service By City
                        </span>
                        <div className="space-y-1">
                          {[
                            {
                              href: "/cab-service-in-bhubaneswar",
                              label: "Cab Service in Bhubaneswar",
                              sub: "BBI Airport & City Rides",
                              icon: Building2,
                              isHighlight: false,
                            },
                            {
                              href: "/cab-service-in-puri",
                              label: "Cab Service in Puri",
                              sub: "Temple & Marine Drive",
                              icon: Landmark,
                              isHighlight: false,
                            },
                            {
                              href: "/book-online-taxi-in-kataka",
                              label: "Book Online Taxi in Kataka",
                              sub: "High Court & NH-16 Express",
                              icon: Train,
                              isHighlight: false,
                            },
                            {
                              href: "/book-cab",
                              label: "Book Custom Route",
                              sub: "Any Pickup & Drop in Odisha",
                              icon: Car,
                              isHighlight: true,
                            },
                          ].map((item) => {
                            const Icon = item.icon;
                            const isCurrent = pathname === item.href;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsServicesOpen(false)}
                                className={`group flex items-center justify-between gap-2 p-2 rounded-xl border transition-all duration-150 ${
                                  isCurrent
                                    ? "bg-[#FAF9F5] border-[#FEC401]/70 shadow-2xs"
                                    : "border-transparent hover:border-[#FEC401]/60 hover:bg-[#FAF9F5]"
                                }`}
                                role="menuitem"
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <span
                                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                                      item.isHighlight || isCurrent
                                        ? "bg-[#000B3B] text-[#FEC401] border-[#000B3B]"
                                        : "bg-[#F8FAFC] text-[#02146B] border-[#E2E8F0] group-hover:bg-[#000B3B] group-hover:text-[#FEC401] group-hover:border-[#000B3B]"
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#001162] truncate">
                                      {item.label}
                                    </span>
                                    <span className="block text-[10.5px] text-[#64748B] truncate">
                                      {item.sub}
                                    </span>
                                  </span>
                                </span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#001162] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column B: By Ride Type */}
                      <div className="space-y-1.5 sm:border-l sm:border-[#F1F5F9] sm:pl-5">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#64748B] px-2.5 pb-1 block border-b border-[#F1F5F9]">
                          By Ride Type
                        </span>
                        <div className="space-y-1">
                          {[
                            {
                              href: "/services/airport-transfers",
                              label: "Airport Transfers (BBI)",
                              sub: "Live Flight Tracked",
                              icon: Plane,
                            },
                            {
                              href: "/services/outstation-cabs",
                              label: "Outstation Cabs",
                              sub: "One-Way & Round-Trip",
                              icon: Compass,
                            },
                            {
                              href: "/services/hourly-rentals",
                              label: "Hourly Cab Rentals",
                              sub: "4h • 8h • 12h Standby",
                              icon: Clock,
                            },
                            {
                              href: "/services/local-city-rides",
                              label: "Local City Rides",
                              sub: "Zero Driver Cancellations",
                              icon: Navigation,
                            },
                          ].map((item) => {
                            const Icon = item.icon;
                            const isCurrent = pathname === item.href;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsServicesOpen(false)}
                                className={`group flex items-center justify-between gap-2 p-2 rounded-xl border transition-all duration-150 ${
                                  isCurrent
                                    ? "bg-[#FAF9F5] border-[#FEC401]/70 shadow-2xs"
                                    : "border-transparent hover:border-[#FEC401]/60 hover:bg-[#FAF9F5]"
                                }`}
                                role="menuitem"
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <span
                                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                                      isCurrent
                                        ? "bg-[#000B3B] text-[#FEC401] border-[#000B3B]"
                                        : "bg-[#F8FAFC] text-[#02146B] border-[#E2E8F0] group-hover:bg-[#000B3B] group-hover:text-[#FEC401] group-hover:border-[#000B3B]"
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-[12.5px] font-bold text-[#0F172A] group-hover:text-[#001162] truncate">
                                      {item.label}
                                    </span>
                                    <span className="block text-[10.5px] text-[#64748B] truncate">
                                      {item.sub}
                                    </span>
                                  </span>
                                </span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#001162] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Full-Width Action Bar */}
                  <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                    <div className="rounded-xl bg-gradient-to-r from-[#000B3B] via-[#02146B] to-[#000B3B] border border-[#FEC401]/25 text-white px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2.5 shadow-sm">
                      <span className="text-xs font-medium text-white/95 text-center sm:text-left flex items-center gap-2">
                        <Car className="w-4 h-4 text-[#FEC401] shrink-0 hidden sm:inline-block" />
                        <span>
                          Need an hourly cab, BBI airport transfer, or outstation ride?
                        </span>
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`tel:${COMPANY_CONFIG.contact.phoneRaw}`}
                          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#FEC401]" />
                          <span>{COMPANY_CONFIG.contact.phoneDisplay}</span>
                        </a>
                        <Link
                          href="/book-cab"
                          onClick={() => setIsServicesOpen(false)}
                          className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#FEC401] to-[#F59E0B] hover:brightness-105 text-[#001162] text-xs font-extrabold inline-flex items-center gap-1.5 transition-all shadow-xs"
                        >
                          <span>Book a Cab</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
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
