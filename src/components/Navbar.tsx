"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ZeroDriftLogo,
  TechCrunchIcon,
  ArrowRightCircle,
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
      label: "Guard",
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
      code: "//01",
      label: "Anchor 3.0",
      desc: "Purpose-built SLM for AI enforcement.",
      href: "#anchor",
    },
    {
      code: "//02",
      label: "Benchmark Report",
      desc: "Accuracy, latency, and rule coverage.",
      href: "#anchor",
    },
  ],
  Solutions: [
    {
      code: "//01",
      label: "Financial Services",
      desc: "SEC, FINRA, FCA, MiFID II & 30+ regimes.",
      href: "#industries",
    },
    {
      code: "//02",
      label: "Insurance",
      desc: "NAIC, state DOI, and market conduct.",
      href: "#industries",
    },
    {
      code: "//03",
      label: "Healthcare",
      desc: "HIPAA, CMS, FDA privacy enforcement.",
      href: "#industries",
    },
    {
      code: "//04",
      label: "AI Agents & Copilots",
      desc: "Real-time send-path checks for LLMs.",
      href: "#developers",
    },
  ],
  Developers: [
    {
      code: "//01",
      label: "Quickstart API",
      desc: "Add enforcement in one HTTP call.",
      href: "#developers",
    },
    {
      code: "//02",
      label: "SDKs & MCP",
      desc: "Node, Python, and agent integrations.",
      href: "#developers",
    },
  ],
  Company: [
    {
      code: "//01",
      label: "About",
      desc: "Built by DeepMind, Microsoft & Goldman alumni.",
      href: "#investors",
    },
    {
      code: "//02",
      label: "Security & Trust",
      desc: "SOC 2 Type II, ISO 27001, HIPAA, GDPR.",
      href: "#trust",
    },
    {
      code: "//03",
      label: "Press",
      desc: "ZeroDrift raises $10M Seed Round.",
      href: "#developers",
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
      {/* Top TechCrunch Announcement Banner */}
      <div
        className={`w-full bg-[#131415] border-b border-white/10 transition-all duration-300 ${
          scrolled ? "h-0 overflow-hidden border-b-0 opacity-0" : "h-11 opacity-100"
        }`}
      >
        <a
          href="https://techcrunch.com/2026/06/02/zerodrift-raises-10-million-to-protect-ai-models-from-themselves/"
          target="_blank"
          rel="noopener noreferrer"
          className="group h-full max-w-[1440px] mx-auto px-4 flex items-center justify-center gap-3 text-white text-[13px] hover:opacity-95 transition-opacity"
        >
          <TechCrunchIcon className="w-5 h-3.5 shrink-0" />
          <span className="font-medium tracking-[-0.01em] truncate">
            ZeroDrift Raises $10M Seed Round to Protect AI Models from Themselves
          </span>
          <ArrowRightCircle
            bgClass="bg-[#ff7114] text-black"
            sizeClass="w-[20px] h-[20px]"
          />
        </a>
      </div>

      {/* Main Floating Navbar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled ? "pt-3 px-4 md:px-7" : "pt-5 px-4 md:px-7"
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Left Logo Card */}
          <Link
            href="/"
            className="h-[46px] px-4 rounded-[6px] bg-black border border-white/10 flex items-center hover:border-white/25 transition-colors shadow-lg"
            aria-label="ZeroDrift Homepage"
          >
            <ZeroDriftLogo />
          </Link>

          {/* Right Desktop Nav Container */}
          <div
            className="hidden lg:flex items-center h-[46px] bg-black/95 backdrop-blur-md border border-white/10 rounded-[6px] p-1 shadow-2xl relative"
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <nav className="flex items-center gap-1 px-2">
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
                      className="group flex items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium text-white/90 hover:text-white rounded-[4px] hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <NavPrefixArrow />
                      <span>{item.label}</span>
                      <NavChevron open={openDropdown === item.label} />
                    </button>

                    {openDropdown === item.label && DROPDOWNS[item.label] && (
                      <div className="absolute top-[calc(100%+10px)] left-0 w-[300px] bg-[#0d0d0d]/95 backdrop-blur-xl border border-white/15 rounded-[8px] p-2 shadow-2xl">
                        {DROPDOWNS[item.label].map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3 py-2.5 rounded-[5px] hover:bg-white/[0.06] transition-colors group/item"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-mono-zd text-[10px] text-[#ff7114]">
                                {sub.code}
                              </span>
                              <span className="text-[13.5px] font-medium text-white group-hover/item:text-[#ff7114] transition-colors">
                                {sub.label}
                              </span>
                            </div>
                            <p className="text-[12px] text-white/55 mt-0.5 pl-[34px]">
                              {sub.desc}
                            </p>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium text-white/90 hover:text-white rounded-[4px] hover:bg-white/[0.06] transition-colors"
                  >
                    <NavPrefixArrow />
                    <span>{item.label}</span>
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center gap-1 pl-1">
              <a
                href="#contact"
                className="h-[36px] px-4 rounded-[4px] bg-white text-black text-[13px] font-semibold flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                Get a Demo
              </a>
              <a
                href="#contact"
                className="h-[36px] px-4 rounded-[4px] bg-[#181818] border border-white/10 text-white text-[13px] font-medium flex items-center justify-center hover:bg-[#242424] transition-colors"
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
