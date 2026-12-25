"use client";

import React, { useState, useEffect } from "react";
import { ZeroDriftMark } from "./Icons";

const INVESTOR_GROUPS = [
  [
    {
      name: "&&",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbaa07240986af8d8c026_%26%26logo.svg",
    },
    {
      name: "Atlas SGR",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dba916a8c4c864ca265cf_atlas.svg",
    },
    {
      name: "Founders Future",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dba766fd583e3d4596afe_founders.svg",
    },
  ],
  [
    {
      name: "a16z speedrun",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbae213e32476fe0ddd70_speedrin.svg",
    },
    {
      name: "Reign Ventures",
      src: "/assets/investor-reign.png",
    },
    {
      name: "PitchDrive",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbac7c6c95b73e181f24d_pitchdrive.svg",
    },
  ],
  [
    {
      name: "Active Capital",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbabe50737dcbcaa9e7cd_active-capital.svg",
    },
    {
      name: "Geek Ventures",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbab87d2619c3e2c1cd33_geek.svg",
    },
    {
      name: "Converge",
      src: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbaaff338ddaf9f9b5adc_converge.svg",
    },
  ],
];

const INPUTS = [
  "AI Agents",
  "AI Chat",
  "AI Systems",
  "AI Email",
  "AI Docs",
  "AI Marketing",
];

const OUTPUTS = [
  "Customers",
  "Employees",
  "Counterparties",
  "AI Agents",
  "Systems",
  "Public",
];

export default function InvestorsAndRuntime() {
  const [groupIdx, setGroupIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setGroupIdx((prev) => (prev + 1) % INVESTOR_GROUPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const visibleCards = [
    ...INVESTOR_GROUPS[groupIdx],
    ...INVESTOR_GROUPS[(groupIdx + 1) % INVESTOR_GROUPS.length],
  ];

  return (
    <>
      {/* Section 2: Investors & Team Pedigree (exact match to Image 2: dark #222, 40/60 split, 3x2 grid with corner dots) */}
      <section
        id="investors"
        className="w-full bg-[#222222] text-white overflow-hidden"
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-14 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="max-w-[400px]">
              <h2 className="font-heading text-[40px] sm:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal">
                Backed by leading
                <br />
                AI venture
                <br />
                capital companies.
              </h2>
              <p className="font-heading text-[18px] sm:text-[19px] leading-[1.35] text-white/50 mt-5 max-w-[330px]">
                Built by a team from Google DeepMind, Microsoft, Goldman Sachs,
                and GitHub.
              </p>
            </div>

            {/* Right 3x2 Investor Card Grid with Subtle Background Grid & Corner Dots */}
            <div className="relative p-10 sm:p-14 md:p-16 border border-white/[0.035]">
              {/* Subtle square grid background (shifted -1px so outer top/left lines never double up) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                  backgroundPosition: "-1px -1px",
                }}
              />

              {/* 4 Corner Dots (vector SVG for mathematically perfect crisp circles at any zoom) */}
              {[
                "-top-[10px] -left-[10px]",
                "-top-[10px] -right-[10px]",
                "-bottom-[10px] -left-[10px]",
                "-bottom-[10px] -right-[10px]",
              ].map((pos) => (
                <svg
                  key={pos}
                  viewBox="0 0 20 20"
                  width="20"
                  height="20"
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${pos} w-[20px] h-[20px] z-20`}
                >
                  <circle cx="10" cy="10" r="10" fill="#222222" />
                  <circle cx="10" cy="10" r="5" fill="#4d4d4d" />
                </svg>
              ))}

              {/* 3x2 Dark Logo Cards (auto-cycling all 9 investors like Webflow __AB_LOGO_LOOP_INIT__) */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-11">
                {visibleCards.map((card, i) => (
                  <div
                    key={`${card.name}-${i}`}
                    className="h-[118px] sm:h-[136px] rounded-[4px] bg-[#262626] border border-white/[0.08] flex items-center justify-center px-6 hover:bg-[#2d2d2d] transition-all duration-500"
                  >
                    <img
                      src={card.src}
                      alt={card.name}
                      className="max-w-[78%] max-h-[42%] object-contain opacity-95 transition-opacity duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: One Runtime. Every AI Surface. */}
      <section
        id="runtime"
        className="w-full bg-[#222222] text-white border-b border-white/10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-7 py-20 md:py-28">
          {/* Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12 border-b border-white/12">
            <div>
              <span className="font-mono-zd text-[11px] text-[#ff7114] block mb-3">
                //01
              </span>
              <h2 className="font-heading text-[42px] sm:text-[56px] leading-[1.03] tracking-[-0.02em]">
                One runtime.
              </h2>
            </div>
            <div className="md:border-l border-white/12 md:pl-10">
              <span className="font-mono-zd text-[11px] text-[#ff7114] block mb-3">
                //02
              </span>
              <h2 className="font-heading text-[42px] sm:text-[56px] leading-[1.03] tracking-[-0.02em] text-white/90">
                Every AI surface.
              </h2>
            </div>
          </div>

          {/* Firewall Flow Diagram */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr_1fr] gap-0 border border-white/12 rounded-[6px] overflow-hidden bg-[#0f0f0f]">
            {/* Inputs */}
            <div className="p-7 md:p-8 border-b lg:border-b-0 lg:border-r border-white/12">
              <div className="font-mono-zd text-[10.5px] uppercase tracking-[0.1em] text-white/45 mb-6">
                Inputs
              </div>
              <div className="grid grid-cols-2 gap-3">
                {INPUTS.map((item) => (
                  <div
                    key={item}
                    className="h-11 px-3.5 rounded-[4px] bg-[#161616] border border-white/10 flex items-center text-[13.5px] font-medium text-white/85"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Center ZeroDrift Enforcement Node */}
            <div className="relative p-8 md:p-10 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-white/12 zd-dot-grid overflow-hidden">
              {/* Vertical orange pulsing line */}
              <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-white/10 overflow-hidden">
                <div className="w-full h-24 bg-gradient-to-b from-transparent via-[#ff7114] to-transparent zd-signal-pulse" />
              </div>

              <div className="relative z-10 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black border border-[#ff7114]/50 shadow-[0_0_40px_rgba(255,113,20,0.2)] mb-5">
                <ZeroDriftMark className="w-5 h-5 text-[#ff7114]" />
                <span className="font-mono-zd text-[11px] uppercase tracking-[0.12em] text-white">
                  //03 Enforcement Runtime
                </span>
              </div>

              <h3 className="relative z-10 text-[18px] sm:text-[20px] leading-[1.45] text-white/90 max-w-[440px]">
                ZeroDrift is an enforcement runtime: it checks every AI message
                against the rules that apply to your company and fixes or blocks
                the ones that break them.
              </h3>

              <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-2">
                {["Pass", "Rewrite", "Block", "Escalate"].map((v, i) => (
                  <span
                    key={v}
                    className={`px-3 py-1 rounded-[3px] font-mono-zd text-[10.5px] uppercase tracking-[0.06em] border ${
                      i === 0
                        ? "border-[#2fc91e]/40 text-[#2fc91e] bg-[#2fc91e]/10"
                        : i === 1
                        ? "border-[#f3b23a]/40 text-[#f3b23a] bg-[#f3b23a]/10"
                        : i === 2
                        ? "border-[#e73c3c]/40 text-[#e73c3c] bg-[#e73c3c]/10"
                        : "border-[#ff7114]/40 text-[#ff7114] bg-[#ff7114]/10"
                    }`}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>

            {/* Outputs */}
            <div className="p-7 md:p-8">
              <div className="font-mono-zd text-[10.5px] uppercase tracking-[0.1em] text-white/45 mb-6">
                Outputs
              </div>
              <div className="grid grid-cols-2 gap-3">
                {OUTPUTS.map((item) => (
                  <div
                    key={item}
                    className="h-11 px-3.5 rounded-[4px] bg-[#161616] border border-white/10 flex items-center gap-2 text-[13.5px] font-medium text-white/85"
                  >
                    <span className="text-[#ff7114] text-[12px]">→</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
