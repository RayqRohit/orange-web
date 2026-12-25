import React from "react";
import { ArrowRightCircle } from "./Icons";

const ANCHOR_PILLARS = [
  {
    code: "//01",
    title: "Deterministic where it matters. Intelligent where it needs context.",
    desc: "A rules engine and the Anchor SLM check every message in parallel. One verdict.",
  },
  {
    code: "//02",
    title: "Every verdict is explainable.",
    desc: "Each decision cites the exact rule behind it.",
  },
  {
    code: "//03",
    title: "Every rewrite is enforced.",
    desc: "Violations are rewritten, blocked, or escalated. Rewrites are checked again before it's sent.",
  },
  {
    code: "//04",
    title: "Tuned to your company.",
    desc: "Your policies, restricted lists, approval flows, and voice.",
  },
];

const ANCHOR_SPECS = [
  { label: "Model", value: "Anchor 3.0" },
  {
    label: "Design",
    value: "An enforcement SLM and a deterministic rules engine. One verdict.",
  },
  { label: "Decisions", value: "Pass • Rewrite • Block • Escalate" },
  {
    label: "Coverage",
    value:
      "Global financial services, insurance, healthcare, and custom company policies",
  },
  {
    label: "Revalidation",
    value: "Every rewrite re-checked before it's sent. Every decision cites its rule.",
  },
  { label: "Modality", value: "Text" },
  {
    label: "Deployment",
    value: "Cloud or in-VPC. SOC 2 certified. No customer data retained.",
  },
  {
    label: "Speed",
    value:
      "Built for the send path. Checks happen in real time, without slowing conversations down.",
  },
];

const INDUSTRIES = [
  {
    code: "//01",
    title: "Financial Services",
    desc: "Enforces SEC, FINRA, FCA, MiFID II, and 30+ regimes on every AI-generated message. For broker-dealers, RIAs, asset managers, hedge funds, banks, and wealth platforms.",
    tags: ["SEC", "FINRA 2210", "FCA", "MiFID II"],
  },
  {
    code: "//02",
    title: "Insurance",
    desc: "Enforces NAIC, state DOI, and market conduct rules on AI-generated communication. For AI agents and copilots across policyholder service, underwriting, and claims.",
    tags: ["NAIC", "State DOI", "Underwriting", "Claims"],
  },
  {
    code: "//03",
    title: "Healthcare",
    desc: "Enforces HIPAA, CMS, FDA, and healthcare privacy requirements on every AI-generated communication. For providers, payers, digital health platforms, and healthcare AI systems.",
    tags: ["HIPAA", "CMS", "FDA", "PHI Guard"],
  },
];

export default function AnchorAndIndustries() {
  return (
    <>
      {/* Section 5: Introducing Anchor */}
      <section
        id="anchor"
        className="w-full bg-[#0a0a0a] text-white border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-7 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-10 pb-14 border-b border-white/12">
            <div>
              <span className="font-mono-zd text-[11px] uppercase tracking-[0.1em] text-[#ff7114] block mb-4">
                // Model
              </span>
              <h2 className="font-heading text-[44px] sm:text-[58px] leading-[1.02] tracking-[-0.02em]">
                Introducing Anchor.
              </h2>
            </div>
            <div className="flex flex-col justify-end">
              <p className="text-[20px] sm:text-[22px] text-white/85 leading-[1.4] max-w-[600px]">
                The compliance enforcement model. A small language model built
                for one job: enforcing your regulations, policies, and security
                controls on everything AI says. In real time.
              </p>
            </div>
          </div>

          {/* 4 Feature Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-white/12">
            {ANCHOR_PILLARS.map((item, idx) => (
              <div
                key={item.code}
                className={`py-9 md:px-6 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 ${
                  idx < 3 ? "lg:border-r border-white/12" : ""
                }`}
              >
                <span className="font-mono-zd text-[11px] text-[#ff7114] block mb-4">
                  {item.code}
                </span>
                <h3 className="text-[18px] font-medium leading-[1.3] mb-3 text-white">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.55] text-white/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Anchor Model Specifications Table */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-[34%_66%] gap-8 items-start">
            <div>
              <h3 className="font-mono-zd text-[11.5px] uppercase tracking-[0.1em] text-white/60 mb-4">
                Anchor Model Specifications
              </h3>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 h-11 px-5 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[13.5px] font-semibold transition-colors"
              >
                <span>Read about Anchor</span>
                <ArrowRightCircle
                  bgClass="bg-black text-white"
                  sizeClass="w-5 h-5"
                />
              </a>
            </div>

            <div className="rounded-[6px] border border-white/12 overflow-hidden bg-[#101010]">
              {ANCHOR_SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 px-5 py-3.5 text-[13.5px] ${
                    idx < ANCHOR_SPECS.length - 1
                      ? "border-b border-white/10"
                      : ""
                  }`}
                >
                  <div className="font-mono-zd text-[11px] uppercase tracking-[0.06em] text-white/45 pt-0.5">
                    {spec.label}
                  </div>
                  <div className="text-white/90">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Built for Regulated Industries */}
      <section
        id="industries"
        className="w-full bg-white text-black border-b border-black/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-7 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-8 items-end mb-14">
            <h2 className="font-heading text-[40px] sm:text-[54px] leading-[1.03] tracking-[-0.02em]">
              Built for the companies regulators watch most closely.
            </h2>
            <p className="text-[16px] leading-[1.55] text-black/65">
              Deep coverage for the regulatory regimes that govern customer
              communication, marketing, disclosures, and AI-generated outputs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border border-black/12 rounded-[6px] overflow-hidden">
            {INDUSTRIES.map((ind, idx) => (
              <div
                key={ind.code}
                className={`p-8 md:p-9 flex flex-col justify-between bg-white hover:bg-[#fafaf8] transition-colors border-b lg:border-b-0 ${
                  idx < 2 ? "lg:border-r border-black/12" : ""
                }`}
              >
                <div>
                  <span className="font-mono-zd text-[11px] text-[#ff7114] block mb-4">
                    {ind.code}
                  </span>
                  <h3 className="font-heading text-[32px] leading-[1.1] mb-4">
                    {ind.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-black/65 mb-6">
                    {ind.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {ind.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-[3px] bg-black/[0.04] border border-black/10 font-mono-zd text-[10px] text-black/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-[14px] font-medium text-black hover:text-[#ff7114] transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRightCircle
                    bgClass="bg-black text-white group-hover:bg-[#ff7114] group-hover:text-black"
                    sizeClass="w-5 h-5"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
