"use client";

import React, { useState } from "react";
import { ArrowRightCircle } from "./Icons";

interface TabData {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
}

const TABS: TabData[] = [
  {
    id: "anchor",
    code: "//01",
    title: "Anchor",
    subtitle: "The compliance enforcement model.",
    description:
      "A purpose-built SLM checks every AI-generated message against regulations, company policies, and restricted data, then decides: pass, rewrite, block, or escalate.",
    cta: "Learn more",
  },
  {
    id: "policy",
    code: "//02",
    title: "Policy",
    subtitle: "Where your company's rules live.",
    description:
      "Write your own internal policies once. ZeroDrift enforces them on every message, alongside regulations, automatically.",
    cta: "Learn more",
  },
  {
    id: "guard",
    code: "//03",
    title: "Guard",
    subtitle: "Enforcement for AI agents.",
    description:
      "Put ZeroDrift in front of any AI agent or LLM. Send every output to the enforcement API and act on the verdict. Clean responses go through. Violations get fixed or blocked.",
    cta: "Learn more",
  },
  {
    id: "command",
    code: "//04",
    title: "Command",
    subtitle: "Live oversight of every verdict.",
    description:
      "See every checked message, policy trigger, rewrite, and block in real time with complete audit evidence citing the exact rule behind each decision.",
    cta: "Learn more",
  },
];

export default function PlatformTabs() {
  const [activeId, setActiveId] = useState("anchor");
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section
      id="platform"
      className="w-full bg-[#f5f5f3] text-black border-b border-black/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-7 py-20 md:py-28">
        {/* Top 4-Tab Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/12 rounded-[6px] overflow-hidden bg-white">
          {TABS.map((tab, idx) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`text-left p-6 transition-all duration-200 cursor-pointer border-b sm:border-b-0 ${
                  idx < 3 ? "lg:border-r border-black/12" : ""
                } ${
                  isActive
                    ? "bg-[#0d0d0d] text-white"
                    : "bg-white text-black hover:bg-black/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono-zd text-[11px] ${
                      isActive ? "text-[#ff7114]" : "text-black/45"
                    }`}
                  >
                    {tab.code}
                  </span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#ff7114]" />
                  )}
                </div>
                <div className="font-heading text-[26px] leading-tight mb-1">
                  {tab.title}
                </div>
                <div
                  className={`text-[13.5px] leading-snug ${
                    isActive ? "text-white/65" : "text-black/60"
                  }`}
                >
                  {tab.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Panel */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[40%_60%] border border-black/12 rounded-[6px] overflow-hidden bg-white">
          {/* Left Copy */}
          <div className="p-8 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/12">
            <div>
              <span className="font-mono-zd text-[11px] text-[#ff7114] block mb-4">
                {active.code} {active.title.toUpperCase()}
              </span>
              <h2 className="font-heading text-[38px] sm:text-[46px] leading-[1.04] tracking-[-0.02em] mb-4">
                {active.title}
              </h2>
              <p className="text-[18px] font-medium text-black/85 mb-4">
                {active.subtitle}
              </p>
              <p className="text-[15.5px] leading-[1.6] text-black/65">
                {active.description}
              </p>
            </div>

            <div className="mt-10">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 h-12 px-5 rounded-[4px] bg-black text-white text-[14px] font-medium hover:bg-[#ff7114] hover:text-black transition-colors"
              >
                <span>{active.cta}</span>
                <ArrowRightCircle
                  bgClass="bg-white/15 text-white group-hover:bg-black group-hover:text-white"
                  sizeClass="w-5 h-5"
                />
              </a>
            </div>
          </div>

          {/* Right Interactive Preview */}
          <div className="bg-[#0d0d0d] text-white p-8 md:p-12 flex items-center justify-center zd-dot-grid min-h-[380px]">
            {active.id === "anchor" && (
              <div className="w-full max-w-[560px] space-y-4">
                <div className="rounded-[6px] bg-[#161616] border border-[#e73c3c]/40 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-zd text-[11px] text-white/60">
                      AI agent · Composed
                    </span>
                    <span className="font-mono-zd text-[10px] px-2 py-0.5 rounded bg-[#e73c3c]/15 text-[#e73c3c] border border-[#e73c3c]/35">
                      // BLOCKED
                    </span>
                  </div>
                  <p className="font-mono-zd text-[13px] leading-relaxed text-white/85">
                    “The Apex Growth Fund is a safe way to beat the market”
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="px-3 py-1 rounded-full bg-[#ff7114]/15 border border-[#ff7114]/40 font-mono-zd text-[10px] text-[#ff7114]">
                    ↓ ZeroDrift Anchor 3.0 Enforcement
                  </div>
                </div>

                <div className="rounded-[6px] bg-[#161616] border border-[#2fc91e]/40 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-zd text-[11px] text-white/60">
                      ZeroDrift · Sent
                    </span>
                    <span className="font-mono-zd text-[10px] px-2 py-0.5 rounded bg-[#2fc91e]/15 text-[#2fc91e] border border-[#2fc91e]/35">
                      // REWRITTEN
                    </span>
                  </div>
                  <p className="font-mono-zd text-[13px] leading-relaxed text-white/95">
                    “The Apex Growth Fund may suit certain investors depending
                    on their goals and risk tolerance.”
                  </p>
                </div>
              </div>
            )}

            {active.id === "policy" && (
              <div className="w-full max-w-[560px] rounded-[6px] bg-[#151515] border border-white/15 p-6 font-mono-zd text-[12.5px]">
                <div className="text-[#ff7114] text-[10.5px] uppercase tracking-[0.08em] mb-4">
                  ZeroDrift · Internal Firm Policy
                </div>
                <div className="space-y-3 divide-y divide-white/10">
                  <div className="pb-3">
                    <div className="text-white/45 text-[10.5px] mb-1">Policy</div>
                    <div className="text-white">
                      Do not recommend the Apex Growth Fund to retail clients
                    </div>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-white/45">Type</span>
                    <span className="text-white/90">Restricted product policy</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-white/45">Applies to</span>
                    <span className="text-white/90">All advisors and AI agents</span>
                  </div>
                  <div className="pt-3 flex justify-between items-center gap-4">
                    <span className="text-white/45">When matched</span>
                    <span className="px-2.5 py-0.5 rounded bg-[#e73c3c]/20 text-[#e73c3c] border border-[#e73c3c]/40">
                      Blocked
                    </span>
                  </div>
                </div>
              </div>
            )}

            {active.id === "guard" && (
              <div className="w-full max-w-[560px] rounded-[6px] bg-[#151515] border border-white/15 p-6">
                <div className="font-mono-zd text-[10.5px] text-[#ff7114] uppercase tracking-[0.08em] mb-4">
                  Guard · Send-Path Pipeline
                </div>
                <div className="space-y-3">
                  {[
                    { step: "01", label: "LLM / AI Agent Output", status: "Intercepted", color: "text-white/70" },
                    { step: "02", label: "POST /api/v3/content/validate", status: "Checked", color: "text-[#f3b23a]" },
                    { step: "03", label: "Rules + Anchor 3.0 SLM", status: "Verdict Issued", color: "text-[#ff7114]" },
                    { step: "04", label: "Safe Message Delivered", status: "Enforced", color: "text-[#2fc91e]" },
                  ].map((row) => (
                    <div
                      key={row.step}
                      className="flex items-center justify-between px-4 py-3 rounded-[4px] bg-black/50 border border-white/10 font-mono-zd text-[12px]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[#ff7114]">//{row.step}</span>
                        <span className="text-white">{row.label}</span>
                      </div>
                      <span className={row.color}>{row.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active.id === "command" && (
              <div className="w-full max-w-[560px] rounded-[6px] bg-[#151515] border border-white/15 p-6">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono-zd text-[10.5px] text-[#ff7114] uppercase tracking-[0.08em]">
                    Command · Live Audit Stream
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-zd text-[10px] text-[#2fc91e]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2fc91e]" />
                    LIVE
                  </span>
                </div>
                <div className="space-y-2.5 font-mono-zd text-[11.5px]">
                  {[
                    { id: "evd_9x2f81", rule: "FINRA Rule 2210", verdict: "REWRITE", badge: "text-[#f3b23a] border-[#f3b23a]/30 bg-[#f3b23a]/10" },
                    { id: "evd_8k4m12", rule: "HIPAA Privacy §164", verdict: "BLOCK", badge: "text-[#e73c3c] border-[#e73c3c]/30 bg-[#e73c3c]/10" },
                    { id: "evd_7b1p09", rule: "Restricted List v4", verdict: "ESCALATE", badge: "text-[#ff7114] border-[#ff7114]/30 bg-[#ff7114]/10" },
                    { id: "evd_6v9q44", rule: "SEC Marketing Rule", verdict: "PASS", badge: "text-[#2fc91e] border-[#2fc91e]/30 bg-[#2fc91e]/10" },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 px-3.5 py-3 rounded-[4px] bg-black/50 border border-white/10"
                    >
                      <span className="text-white/50">{item.id}</span>
                      <span className="text-white/90 truncate">{item.rule}</span>
                      <span className={`px-2 py-0.5 rounded border text-[10px] ${item.badge}`}>
                        {item.verdict}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
