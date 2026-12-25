"use client";

import React, { useState } from "react";
import { ZeroDriftMark } from "./Icons";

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
      "Put ZeroDrift in front of any AI agent or LLM. Send every output to the enforcement API and act on the verdict. Clean responses go through. Violations are rewritten, blocked, or escalated before they're sent.",
    cta: "Learn more",
  },
  {
    id: "command",
    code: "//04",
    title: "Command",
    subtitle: "Live oversight of every verdict.",
    description:
      "Every verdict, policy, and surface across your company. What passed, what got fixed, and what was blocked, plus the evidence trail your examiner will ask for. All in one place.",
    cta: "Learn more",
  },
];

export default function PlatformTabs() {
  const [activeId, setActiveId] = useState("anchor");
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section
      id="platform"
      className="w-full bg-[#050505] text-white py-20 md:py-28 px-4 md:px-7"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* macOS-style Dark App Window Container (exact match to Image 2) */}
        <div className="rounded-[10px] border border-white/[0.1] bg-[#161616] overflow-hidden shadow-2xl">
          {/* Top Window Title Bar with 3 Hollow Dots */}
          <div className="h-[42px] px-4 bg-[#1a1a1a] border-b border-white/[0.08] flex items-center gap-2">
            <span className="w-[10px] h-[10px] rounded-full border border-white/15" />
            <span className="w-[10px] h-[10px] rounded-full border border-white/15" />
            <span className="w-[10px] h-[10px] rounded-full border border-white/15" />
          </div>

          {/* Main Split Layout: Left Sidebar Tabs | Right Content & Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] min-h-[540px]">
            {/* Left Vertical Tab Sidebar */}
            <div className="bg-[#090909] border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible">
              {TABS.map((tab) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveId(tab.id)}
                    className={`min-w-[200px] lg:min-w-0 text-left px-5 py-5 border-r lg:border-r-0 border-b border-white/[0.08] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#1a1a1a]"
                        : "bg-[#090909] hover:bg-[#121212]"
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-1">
                      <span
                        className={`font-mono-zd text-[9px] leading-none pt-[2px] shrink-0 ${
                          isActive ? "text-[#f3b23a]" : "text-white/40"
                        }`}
                      >
                        {tab.code}
                      </span>
                      <span
                        className={`font-label text-[12.5px] font-medium uppercase tracking-[0.03em] leading-none ${
                          isActive ? "text-white" : "text-white/55"
                        }`}
                      >
                        {tab.title}
                      </span>
                    </div>
                    <p
                      className={`font-label text-[12px] leading-[1.35] pl-[31px] mt-1.5 ${
                        isActive ? "text-white/75" : "text-white/35"
                      }`}
                    >
                      {tab.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Active Tab Pane */}
            <div className="min-w-0 bg-[#141414] p-8 sm:p-10 md:p-12 flex flex-col justify-between gap-10">
              {/* Top Heading + Description + Learn More CTA */}
              <div>
                <div className="flex items-start gap-2.5 mb-5">
                  <span className="font-mono-zd text-[10px] text-[#f3b23a] pt-2 shrink-0">
                    {active.code}
                  </span>
                  <h2 className="font-heading text-[38px] sm:text-[44px] leading-[1.02] tracking-[-0.02em] text-white font-normal">
                    {active.title}
                  </h2>
                </div>

                <div className="pl-0 sm:pl-9 max-w-[540px]">
                  <p className="text-[17.5px] sm:text-[18.5px] font-normal text-white leading-[1.35]">
                    {active.subtitle}
                  </p>
                  <p className="text-[17.5px] sm:text-[18.5px] font-normal text-white/50 leading-[1.38] mt-1">
                    {active.description}
                  </p>

                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-2.5 mt-7 text-[15px] font-medium text-white hover:text-[#ff7114] transition-colors"
                  >
                    <span>{active.cta}</span>
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                      <svg
                        viewBox="0 0 12 12"
                        fill="none"
                        className="w-3 h-3"
                        aria-hidden="true"
                      >
                        <path
                          d="M9.5 6H2.5M6.75 3.25L9.5 6L6.75 8.75"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>

              {/* Bottom Interactive Code/Diff Preview Cards */}
              <div className="pl-0 sm:pl-9">
                {active.id === "anchor" && (
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
                    {/* Left: AI AGENT Blocked Card */}
                    <div className="rounded-[4px] border border-white/[0.08] bg-[#191919] overflow-hidden h-full">
                      <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full border border-white/25 inline-flex items-center justify-center text-[7px] text-white/60">
                          ○
                        </span>
                        <span className="font-mono-zd text-[9.5px] uppercase tracking-[0.06em] text-white/65">
                          AI Agent
                        </span>
                      </div>
                      <div className="p-4 font-mono-zd text-[11px] leading-[1.65]">
                        <div className="text-white/55">Composed {"{"}</div>
                        <div className="text-[#e73c3c] font-medium my-1">
                          {"// BLOCKED"}
                        </div>
                        <p className="text-white/40 pl-1">
                          &ldquo;The Apex Growth Fund is a safe way to beat the
                          market&rdquo;
                        </p>
                        <div className="text-white/55 mt-1">{"}"}</div>
                      </div>
                    </div>

                    {/* Center Tiny Orange Arrow */}
                    <div className="flex justify-center text-[#f3b23a] text-[13px] md:rotate-0 rotate-90">
                      →
                    </div>

                    {/* Right: ZeroDrift Rewritten Card */}
                    <div className="rounded-[4px] border border-white/[0.08] bg-[#191919] overflow-hidden h-full">
                      <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-2">
                        <ZeroDriftMark className="w-3.5 h-3.5 text-white" />
                        <span className="font-label text-[11.5px] font-medium text-white/90">
                          ZeroDrift
                        </span>
                      </div>
                      <div className="p-4 font-mono-zd text-[11px] leading-[1.65]">
                        <div className="text-white/55">Sent {"{"}</div>
                        <div className="text-[#2fc91e] font-medium my-1">
                          {"// Rewritten"}
                        </div>
                        <p className="text-white/45 pl-1">
                          &ldquo;The Apex Growth Fund may suit certain investors
                          depending on their goals and risk tolerance.&rdquo;
                        </p>
                        <div className="text-white/55 mt-1">{"}"}</div>
                      </div>
                    </div>
                  </div>
                )}

                {active.id === "policy" && (
                  <div className="rounded-[4px] border border-white/[0.08] bg-[#191919] overflow-hidden font-mono-zd text-[11.5px]">
                    <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-2">
                      <ZeroDriftMark className="w-3.5 h-3.5 text-white" />
                      <span className="font-label text-[11.5px] font-medium text-white/90">
                        ZeroDrift · A policy your firm writes
                      </span>
                    </div>
                    <div className="divide-y divide-white/[0.06]">
                      <div className="px-5 py-4">
                        <div className="text-white/40 text-[10px] mb-1.5">Policy</div>
                        <div className="text-white/90">
                          Do not recommend the Apex Growth Fund to retail clients
                        </div>
                      </div>
                      <div className="px-5 py-3.5 flex justify-between items-center gap-4">
                        <span className="text-white/40">Type</span>
                        <span className="text-white/80">Restricted product policy</span>
                      </div>
                      <div className="px-5 py-3.5 flex justify-between items-center gap-4">
                        <span className="text-white/40">Applies to</span>
                        <span className="text-white/80">All advisors and AI agents</span>
                      </div>
                      <div className="px-5 py-3.5 flex justify-between items-center gap-4">
                        <span className="text-white/40">When matched</span>
                        <span className="text-[#e73c3c]">{"// Blocked"}</span>
                      </div>
                    </div>
                  </div>
                )}

                {active.id === "guard" && (
                  <div className="space-y-3">
                    {/* Top: cURL Request Card with 3 hollow dots */}
                    <div className="rounded-[4px] border border-white/[0.08] bg-[#141414] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-1.5">
                        <span className="w-[8px] h-[8px] rounded-full border border-white/20" />
                        <span className="w-[8px] h-[8px] rounded-full border border-white/20" />
                        <span className="w-[8px] h-[8px] rounded-full border border-white/20" />
                      </div>
                      <pre className="p-4 font-mono-zd text-[10.5px] leading-[1.7] text-white/65 whitespace-pre-wrap break-words">
                        <code>
                          <span className="text-[#f3b23a]">curl</span>{" "}
                          <span className="text-white/80">-X POST https://api.zerodrift.com/api/v3/content/validate \</span>
                          {"\n"}
                          <span className="text-white/55">  -H </span>
                          <span className="text-white/75">&quot;x-api-key: YOUR_API_KEY&quot; \-H &quot;Content-Type: application/json&quot; \</span>
                          {"\n"}
                          <span className="text-white/55">  -d </span>
                          <span className="text-white/70">&apos;&#123; &quot;body&quot;: &quot;The fund has beaten the market every quarter.&quot;, &quot;rulepack&quot;: &quot;financial_services_client_communications&quot; &#125;&apos;</span>
                          {"\n"}
                          <span className="text-white/40"># verdict: pass, rewrite, block, or escalate</span>
                        </code>
                      </pre>
                    </div>

                    {/* Center Down Arrow */}
                    <div className="flex justify-center text-[#f3b23a] text-[13px]">
                      ↓
                    </div>

                    {/* Bottom: ZeroDrift JSON Verdict Card */}
                    <div className="rounded-[4px] border border-white/[0.08] bg-[#141414] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-2">
                        <ZeroDriftMark className="w-3.5 h-3.5 text-white" />
                        <span className="font-label text-[11.5px] font-medium text-white/90">
                          ZeroDrift
                        </span>
                      </div>
                      <pre className="p-4 font-mono-zd text-[10.5px] leading-[1.65] text-white/70 whitespace-pre-wrap break-words">
                        <code>
                          {"{\n"}
                          {"  "}
                          <span className="text-[#f3b23a]">&quot;verdict&quot;</span>: &quot;rewrite&quot;,{"\n"}
                          {"  "}
                          <span className="text-[#f3b23a]">&quot;risk_level&quot;</span>: &quot;high&quot;,{"\n"}
                          {"  "}
                          <span className="text-[#f3b23a]">&quot;violations&quot;</span>: [{"\n"}
                          {"    {\n"}
                          {"      "}
                          <span className="text-[#f3b23a]">&quot;rule_cited&quot;</span>: &quot;FINRA Rule 2210&quot;,{"\n"}
                          {"      "}
                          <span className="text-[#f3b23a]">&quot;policy_match&quot;</span>: &quot;Promissory Performance Language&quot;,{"\n"}
                          {"      "}
                          <span className="text-[#f3b23a]">&quot;explanation&quot;</span>: &quot;The message implies guaranteed safety and performance.&quot;,{"\n"}
                          {"    }\n"}
                          {"  ],\n"}
                          {"  "}
                          <span className="text-[#f3b23a]">&quot;suggested_fix&quot;</span>: &quot;The fund may be appropriate for certain investors depending on objectives, risk tolerance, and time horizon. Past performance does not guarantee future results.&quot;,{"\n"}
                          {"  "}
                          <span className="text-[#f3b23a]">&quot;evidence_id&quot;</span>: &quot;evd_9x2f81&quot;,{"\n"}
                          {"}"}
                        </code>
                      </pre>
                    </div>
                  </div>
                )}

                {active.id === "command" && (
                  <div className="space-y-3">
                    {/* 2x2 Metrics Grid inside double-bordered frame */}
                    <div className="p-[5px] rounded-[6px] border border-white/[0.08] bg-[#101010]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 rounded-[4px] border border-white/[0.06] overflow-hidden bg-[#141414]">
                        {/* AI MESSAGES CHECKED */}
                        <div className="grid grid-cols-[58px_1fr] border-b border-white/[0.06] sm:border-r">
                          <div className="border-r border-white/[0.06] flex items-center justify-center p-3">
                            <span className="w-8 h-8 rounded-[4px] bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/75">
                              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                                <path d="M8 2.2c3.2 0 5.8 2.2 5.8 5 0 2.7-2.6 5-5.8 5-.8 0-1.6-.1-2.3-.4L2.6 13l.7-2.5A4.6 4.6 0 0 1 2.2 7.2c0-2.8 2.6-5 5.8-5Z" stroke="currentColor" strokeWidth="1.2" />
                                <circle cx="6.2" cy="7.2" r="0.7" fill="currentColor" />
                                <circle cx="9.8" cy="7.2" r="0.7" fill="currentColor" />
                              </svg>
                            </span>
                          </div>
                          <div className="px-4 py-4">
                            <div className="font-mono-zd text-[9px] uppercase tracking-[0.06em] text-white/45 mb-1">
                              AI Messages Checked
                            </div>
                            <div className="font-label text-[17px] font-medium text-white tabular-nums">
                              347,892
                            </div>
                          </div>
                        </div>

                        {/* PASSED CLEAN */}
                        <div className="grid grid-cols-[58px_1fr] border-b border-white/[0.06]">
                          <div className="border-r border-white/[0.06] flex items-center justify-center p-3">
                            <span className="w-8 h-8 rounded-[4px] bg-[#2fc91e]/12 border border-[#2fc91e]/25 flex items-center justify-center text-[#2fc91e]">
                              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                                <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </span>
                          </div>
                          <div className="px-4 py-4">
                            <div className="font-mono-zd text-[9px] uppercase tracking-[0.06em] text-white/45 mb-1">
                              Passed Clean
                            </div>
                            <div className="font-label text-[17px] font-medium text-white tabular-nums">
                              327,015
                            </div>
                          </div>
                        </div>

                        {/* REWRITTEN */}
                        <div className="grid grid-cols-[58px_1fr] border-b sm:border-b-0 sm:border-r border-white/[0.06]">
                          <div className="border-r border-white/[0.06] flex items-center justify-center p-3">
                            <span className="w-8 h-8 rounded-[4px] bg-[#ff7114]/12 border border-[#ff7114]/25 flex items-center justify-center text-[#ff7114]">
                              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                                <path d="M11.3 2.7l2 2L5.5 12.5H3.5v-2L11.3 2.7Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                              </svg>
                            </span>
                          </div>
                          <div className="px-4 py-4">
                            <div className="font-mono-zd text-[9px] uppercase tracking-[0.06em] text-white/45 mb-1">
                              Rewritten
                            </div>
                            <div className="font-label text-[17px] font-medium text-white tabular-nums">
                              17,394
                            </div>
                          </div>
                        </div>

                        {/* BLOCKED */}
                        <div className="grid grid-cols-[58px_1fr]">
                          <div className="border-r border-white/[0.06] flex items-center justify-center p-3">
                            <span className="w-8 h-8 rounded-[4px] bg-[#e73c3c]/12 border border-[#e73c3c]/25 flex items-center justify-center text-[#e73c3c]">
                              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                                <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.2" />
                                <path d="M4.5 11.5l7-7" stroke="currentColor" strokeWidth="1.2" />
                              </svg>
                            </span>
                          </div>
                          <div className="px-4 py-4">
                            <div className="font-mono-zd text-[9px] uppercase tracking-[0.06em] text-white/45 mb-1">
                              Blocked
                            </div>
                            <div className="font-label text-[17px] font-medium text-white tabular-nums">
                              3,483
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Summary Bar */}
                    <div className="p-[5px] rounded-[6px] border border-white/[0.08] bg-[#101010]">
                      <div className="rounded-[4px] border border-white/[0.06] bg-[#141414] px-4 py-3 flex items-center justify-center gap-2 font-mono-zd text-[9px] uppercase tracking-[0.06em] text-white/60 text-center">
                        <span className="w-1 h-1 rounded-full bg-[#f3b23a] shrink-0" />
                        <span>Every message, every employee, every agent. This week.</span>
                        <span className="w-1 h-1 rounded-full bg-[#f3b23a] shrink-0" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
