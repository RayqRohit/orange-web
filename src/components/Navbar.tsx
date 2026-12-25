"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ZeroDriftLogo,
  TechCrunchIcon,
  NavPrefixArrow,
  NavChevron,
} from "./Icons";

interface DropdownItem {
  code: string;
  label: string;
  desc: string;
  href: string;
}

const DROPDOWNS: Record<string, DropdownItem[]> = {
  Platform: [
    {
      code: "//00",
      label: "Overview",
      desc: "The Enforcement Runtime for AI.",
      href: "#runtime",
    },
    {
      code: "//01",
      label: "Policy",
      desc: "Regulations and company rules.",
      href: "#platform",
    },
    {
      code: "//02",
      label: "GUARD",
      desc: "Enforcement where AI communicates.",
      href: "#platform",
    },
    {
      code: "//03",
      label: "Command",
      desc: "Live oversight and controls.",
      href: "#platform",
    },
  ],
  Models: [
    {
      code: "//00",
      label: "Anchor 3.0",
      desc: "The compliance enforcement model.",
      href: "#anchor",
    },
    {
      code: "//01",
      label: "Benchmark Report",
      desc: "The first compliance enforcement model.",
      href: "#anchor",
    },
  ],
  Solutions: [
    {
      code: "//00",
      label: "All Solutions",
      desc: "ZeroDrift validates, rewrites, and blocks AI-generated communication across the industries, agents, and workflows where compliance risk is highest.",
      href: "#industries",
    },
    {
      code: "//01",
      label: "Financial Services",
      desc: "Compliant AI team comms, on every rule.",
      href: "#industries",
    },
    {
      code: "//02",
      label: "Insurance",
      desc: "Compliant AI policyholder & claims comms.",
      href: "#industries",
    },
    {
      code: "//03",
      label: "Healthcare",
      desc: "Compliant AI patient & payer comms.",
      href: "#industries",
    },
    {
      code: "//04",
      label: "AI Platforms & Vendors",
      desc: "Ship AI products with enforcement built in.",
      href: "#industries",
    },
    {
      code: "//05",
      label: "Security",
      desc: "Real-time controls for risky AI outputs.",
      href: "#trust",
    },
    {
      code: "//06",
      label: "AI Leadership",
      desc: "See and govern all AI comms, firm-wide.",
      href: "#platform",
    },
    {
      code: "//07",
      label: "Engineering",
      desc: "One API call in front of any LLM.",
      href: "#developers",
    },
    {
      code: "//08",
      label: "Compliance",
      desc: "Enforce every rule in real time, exam-ready.",
      href: "#trust",
    },
    {
      code: "//09",
      label: "AI agents & Copilots",
      desc: "Stop risky agent outputs before they're sent.",
      href: "#developers",
    },
  ],
  Developers: [
    {
      code: "//00",
      label: "Overview",
      desc: "Build with the enforcement API.",
      href: "#developers",
    },
    {
      code: "//01",
      label: "Quickstart",
      desc: "First enforced message in minutes.",
      href: "https://docs.zerodrift.com/",
    },
    {
      code: "//02",
      label: "API Reference",
      desc: "Every endpoint, OpenAPI spec included.",
      href: "https://docs.zerodrift.com/api-reference/introduction",
    },
  ],
  Company: [
    {
      code: "//00",
      label: "Company",
      desc: "The team building the Enforcement Runtime.",
      href: "#investors",
    },
    {
      code: "//01",
      label: "Security",
      desc: "We protect regulated enterprise data.",
      href: "#trust",
    },
    {
      code: "//02",
      label: "Careers",
      desc: "We're hiring in New York.",
      href: "#contact",
    },
    {
      code: "//03",
      label: "Resources",
      desc: "Research, guides, and the blog",
      href: "#developers",
    },
    {
      code: "//04",
      label: "Glossary",
      desc: "The terms behind the Enforcement Runtime.",
      href: "#anchor",
    },
    {
      code: "//05",
      label: "Contact",
      desc: "Talk to sales, support, or press.",
      href: "#contact",
    },
  ],
};

const NAV_ITEMS = [
  { label: "Platform", hasDropdown: true },
  { label: "Models", hasDropdown: true },
  { label: "Solutions", hasDropdown: true },
  { label: "Developers", hasDropdown: true },
  { label: "Pricing", hasDropdown: false, href: "#contact" },
  { label: "Company", hasDropdown: true },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top TechCrunch Announcement Banner (matches .section_banner + .banner_container) */}
      <div
        className={`w-full px-2 bg-[#222222] transition-all duration-300 ${
          scrolled ? "h-0 overflow-hidden opacity-0" : "opacity-100"
        }`}
      >
        <div className="w-full px-2 bg-[#1a1a1a] rounded-b-[16px] flex items-center justify-center">
          <a
            href="https://techcrunch.com/2026/06/02/zerodrift-raises-10-million-to-protect-ai-models-from-themselves/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 px-3 py-4 text-white text-[13.5px] hover:opacity-95 transition-opacity"
          >
            <TechCrunchIcon className="w-[22px] h-[14px] shrink-0" />
            <span className="font-semibold tracking-[-0.01em] truncate">
              ZeroDrift Raises $10M Seed Round to Protect AI Models from Themselves
            </span>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-[6px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
              <svg
                viewBox="0 0 12 12"
                fill="none"
                className="w-3 h-3"
                aria-hidden="true"
              >
                <path
                  d="M9.875 5.86279L2.375 5.86279"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* Main Floating Navbar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled ? "pt-4 px-4 md:px-6" : "pt-6 px-4 md:px-6"
        }`}
      >
        <div className="w-full flex items-center justify-between gap-4">
          {/* Left Logo Card */}
          <Link
            href="/"
            className="h-[58px] px-6 py-1 rounded-[8px] bg-black flex items-center justify-center hover:bg-[#0c0c0c] transition-colors"
            aria-label="ZeroDrift Homepage"
          >
            <ZeroDriftLogo />
          </Link>

          {/* Right Desktop Nav Container */}
          <div
            className="hidden lg:flex items-center h-[58px] bg-black rounded-[8px] p-1 relative"
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <nav className="flex items-center gap-0.5 px-2">
              {NAV_ITEMS.map((item) =>
                item.hasDropdown ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(openDropdown === item.label ? null : item.label)
                      }
                      className="group flex items-center gap-[4px] px-[12px] py-[8px] text-[16px] font-medium leading-[16px] tracking-[-0.02rem] text-white/80 hover:text-white rounded-[4px] transition-colors cursor-pointer"
                    >
                      <NavPrefixArrow />
                      <span className="whitespace-nowrap">{item.label}</span>
                      <NavChevron open={openDropdown === item.label} />
                    </button>

                    {openDropdown === item.label && DROPDOWNS[item.label] && (
                      <div
                        className={`absolute top-full left-0 pt-[20px] ${
                          item.label === "Solutions"
                            ? "min-w-[36rem]"
                            : item.label === "Platform"
                            ? "min-w-[29rem]"
                            : "min-w-[16.5rem]"
                        }`}
                      >
                        {item.label === "Solutions" ? (
                          <div className="bg-[#222222] border-t border-l border-[#2c2c2c] rounded-[4px] overflow-hidden shadow-2xl">
                            {/* //00 Full-width header */}
                            <a
                              href="#industries"
                              onClick={() => setOpenDropdown(null)}
                              className="flex flex-col gap-[2px] px-[16px] py-[16px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                            >
                              <div className="flex items-start gap-2">
                                <span className="font-mono-zd text-[9px] leading-none text-[#f3b23a] pt-[2px] shrink-0">
                                  {DROPDOWNS.Solutions[0].code}
                                </span>
                                <span className="font-label text-[13px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                  {DROPDOWNS.Solutions[0].label}
                                </span>
                              </div>
                              <p className="font-label text-[12.5px] leading-[1.4] text-white/60 mt-1 pl-[31px] max-w-[440px]">
                                {DROPDOWNS.Solutions[0].desc}
                              </p>
                            </a>

                            {/* BY INDUSTRY */}
                            <div className="px-[16px] py-[7px] border-r border-b border-[#2c2c2c] font-label text-[10px] font-medium uppercase tracking-[0.06em] text-white/45 bg-[#1d1d1d]">
                              By Industry
                            </div>
                            <div className="grid grid-cols-2">
                              {DROPDOWNS.Solutions.slice(1, 5).map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="flex flex-col gap-[2px] px-[16px] py-[14px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                                >
                                  <div className="flex items-start gap-2">
                                    <span className="font-mono-zd text-[9px] leading-none text-[#f3b23a] pt-[2px] shrink-0">
                                      {sub.code}
                                    </span>
                                    <span className="font-label text-[13px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                      {sub.label}
                                    </span>
                                  </div>
                                  <p className="font-label text-[12px] leading-[1.35] text-white/60 mt-1 pl-[31px]">
                                    {sub.desc}
                                  </p>
                                </a>
                              ))}
                            </div>

                            {/* BY TEAM */}
                            <div className="px-[16px] py-[7px] border-r border-b border-[#2c2c2c] font-label text-[10px] font-medium uppercase tracking-[0.06em] text-white/45 bg-[#1d1d1d]">
                              By Team
                            </div>
                            <div className="grid grid-cols-2">
                              {DROPDOWNS.Solutions.slice(5, 9).map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="flex flex-col gap-[2px] px-[16px] py-[14px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                                >
                                  <div className="flex items-start gap-2">
                                    <span className="font-mono-zd text-[9px] leading-none text-[#f3b23a] pt-[2px] shrink-0">
                                      {sub.code}
                                    </span>
                                    <span className="font-label text-[13px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                      {sub.label}
                                    </span>
                                  </div>
                                  <p className="font-label text-[12px] leading-[1.35] text-white/60 mt-1 pl-[31px]">
                                    {sub.desc}
                                  </p>
                                </a>
                              ))}
                            </div>

                            {/* BY SURFACE */}
                            <div className="px-[16px] py-[7px] border-r border-b border-[#2c2c2c] font-label text-[10px] font-medium uppercase tracking-[0.06em] text-white/45 bg-[#1d1d1d]">
                              By Surface
                            </div>
                            <div className="grid grid-cols-2">
                              {DROPDOWNS.Solutions.slice(9, 10).map((sub) => (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="flex flex-col gap-[2px] px-[16px] py-[14px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                                >
                                  <div className="flex items-start gap-2">
                                    <span className="font-mono-zd text-[9px] leading-none text-[#f3b23a] pt-[2px] shrink-0">
                                      {sub.code}
                                    </span>
                                    <span className="font-label text-[13px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                      {sub.label}
                                    </span>
                                  </div>
                                  <p className="font-label text-[12px] leading-[1.35] text-white/60 mt-1 pl-[31px]">
                                    {sub.desc}
                                  </p>
                                </a>
                              ))}
                              <div className="border-r border-b border-[#2c2c2c] bg-[#222222]" />
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`bg-[#222222] border-t border-l border-[#2c2c2c] rounded-[4px] grid overflow-hidden shadow-2xl ${
                              item.label === "Platform" ? "grid-cols-2" : "grid-cols-1"
                            }`}
                          >
                            {DROPDOWNS[item.label].map((sub) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="flex flex-col gap-[2px] px-[13px] py-[16px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors group/item"
                              >
                                <div className="flex items-start gap-2">
                                  <span className="font-mono-zd text-[9px] leading-none text-[#f3b23a] pt-[2px] shrink-0">
                                    {sub.code}
                                  </span>
                                  <span className="font-label text-[13.5px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                    {sub.label}
                                  </span>
                                </div>
                                <p className="font-label text-[12.5px] leading-[1.35] text-white/60 mt-1 pl-[31px]">
                                  {sub.desc}
                                </p>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-[4px] px-[12px] py-[8px] text-[16px] font-medium leading-[16px] tracking-[-0.02rem] text-white/80 hover:text-white rounded-[4px] transition-colors"
                  >
                    <NavPrefixArrow />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center gap-1 pl-2 h-full">
              <a
                href="#contact"
                className="h-full px-7 rounded-[6px] bg-white text-black text-[15px] font-medium tracking-[-0.01rem] flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                Get a Demo
              </a>
              <a
                href="#contact"
                className="h-full px-7 rounded-[6px] bg-[#2a2a2a] text-white text-[15px] font-medium tracking-[-0.01rem] flex items-center justify-center hover:bg-[#343434] transition-colors"
              >
                Sign in
              </a>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden h-[46px] px-4 rounded-[6px] bg-black border border-white/15 text-white flex items-center gap-2 text-[13px] font-medium"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            <span className="flex flex-col gap-1 w-4">
              <span
                className={`h-[1.5px] w-full bg-white transition-transform ${
                  mobileOpen ? "rotate-45 translate-y-[2.5px]" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-full bg-white transition-transform ${
                  mobileOpen ? "-rotate-45 -translate-y-[2.5px]" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 mx-4 bg-[#0e0e0e]/98 backdrop-blur-xl border border-white/15 rounded-[8px] p-4 shadow-2xl">
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.hasDropdown ? DROPDOWNS[item.label]?.[0]?.href ?? "#" : item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 flex items-center justify-between text-white text-[15px] font-medium"
              >
                <span className="flex items-center gap-2">
                  <span className="text-[#ff7114]">↳</span>
                  {item.label}
                </span>
              </a>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="h-10 rounded-[4px] bg-white text-black text-[13.5px] font-semibold flex items-center justify-center"
            >
              Get a Demo
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="h-10 rounded-[4px] bg-[#1a1a1a] border border-white/15 text-white text-[13.5px] font-medium flex items-center justify-center"
            >
              Sign in
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
