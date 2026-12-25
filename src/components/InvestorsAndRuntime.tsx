"use client";

import React from "react";
import { ZeroDriftMark } from "./Icons";

const INVESTOR_LOGOS = [
  { name: "a16z speedrun" },
  { name: "PITCHDRIVE" },
  { name: "ACTIVE CAPITAL" },
  { name: "GEEK VENTURES" },
  { name: "CONVERGE" },
  { name: "ATLAS" },
  { name: "FOUNDERS" },
  { name: "REIGN", img: "/assets/investor-reign.png" },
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
  return (
    <>
      {/* Section 2: Investors & Team Pedigree */}
      <section
        id="investors"
        className="w-full bg-white text-black border-b border-black/10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-7 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[34.5%_65.5%] gap-8 items-start mb-12">
            <div className="flex items-center gap-2 font-mono-zd text-[11px] uppercase tracking-[0.08em] text-[#ff7114]">
              <span>//00</span>
              <span className="text-black/50">Investors</span>
            </div>
            <h2 className="font-heading text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.02em] max-w-[680px]">
              Backed by leading AI venture capital companies.
            </h2>
          </div>

          {/* Infinite Logo Marquee */}
          <div className="relative border-y border-black/10 py-8 overflow-hidden -mx-4 md:-mx-7 px-4 md:px-7">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="zd-marquee-track items-center gap-16 pr-16">
              {[...INVESTOR_LOGOS, ...INVESTOR_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="flex items-center justify-center min-w-[140px] h-10 opacity-70 hover:opacity-100 transition-opacity"
                >
                  {logo.img ? (
                    <img
                      src={logo.img}
                      alt={logo.name}
                      className="h-6 w-auto object-contain grayscale contrast-125"
                    />
                  ) : (
                    <span className="font-label text-[15px] font-semibold tracking-[0.14em] text-black whitespace-nowrap">
                      {logo.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Team Pedigree Row */}
          <div className="mt-14 pt-6 grid grid-cols-1 lg:grid-cols-[34.5%_65.5%] gap-8 items-center">
            <h2 className="text-[20px] sm:text-[22px] leading-[1.35] font-normal text-black/85 max-w-[380px]">
              Built by a team from Google DeepMind, Microsoft, Goldman Sachs,
              and GitHub.
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
              <div className="h-14 px-4 rounded-[4px] border border-black/10 flex items-center justify-center bg-[#fafaf9]">
                <img
                  src="/assets/logo-google.png"
                  alt="Google DeepMind"
                  className="max-h-7 w-auto object-contain opacity-80"
                />
              </div>
              <div className="h-14 px-4 rounded-[4px] border border-black/10 flex items-center justify-center bg-[#fafaf9]">
                <img
                  src="/assets/logo-microsoft.png"
                  alt="Microsoft"
                  className="max-h-7 w-auto object-contain opacity-80"
                />
              </div>
              <div className="h-14 px-4 rounded-[4px] border border-black/10 flex items-center justify-center bg-[#fafaf9]">
                <img
                  src="/assets/logo-goldman.png"
                  alt="Goldman Sachs"
                  className="max-h-7 w-auto object-contain opacity-80"
                />
              </div>
              <div className="h-14 px-4 rounded-[4px] border border-black/10 flex items-center justify-center bg-[#fafaf9]">
                <span className="font-label text-[16px] font-semibold tracking-[-0.02em] text-black/80">
                  GitHub
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: One Runtime. Every AI Surface. */}
      <section
        id="runtime"
        className="w-full bg-[#0a0a0a] text-white border-b border-white/10 overflow-hidden"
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
