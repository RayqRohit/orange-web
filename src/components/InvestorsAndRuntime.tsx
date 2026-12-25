"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  "AGENTS",
  "CHAT",
  "SYSTEMS",
  "EMAIL",
  "DOCS",
  "MARKETING",
];

const OUTPUTS = [
  "CUSTOMERS",
  "EMPLOYEES",
  "COUNTERPARTIES",
  "AI AGENTS",
  "SYSTEMS",
  "PUBLIC",
];

const STEP_1_WORDS = "One runtime.".split(" ");
const STEP_2_WORDS = "Every AI surface.".split(" ");

const STATEMENT_WORDS =
  "ZeroDrift is an enforcement runtime: it checks every AI message against the rules that apply to your company and fixes or blocks the ones that break them.".split(
    " "
  );

function CharRevealText({
  words,
}: {
  words: string[];
  group?: string;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const chars = Array.from(
      el.querySelectorAll<HTMLSpanElement>("[data-char]")
    );
    if (!chars.length) return;

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress 0 when top hits 85% viewport -> 1 when bottom hits 42% viewport
      const start = vh * 0.85;
      const end = vh * 0.42;
      const total = start - end + rect.height;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(total, 1)));

      const count = chars.length;
      const spread = 0.22; // smooth feathered transition across adjacent letters
      for (let i = 0; i < count; i++) {
        const charStart = (i / count) * (1 - spread);
        const t = Math.min(1, Math.max(0, (progress - charStart) / spread));
        const op = 0.16 + t * 0.84;
        chars[i].style.opacity = op.toFixed(3);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <span ref={containerRef} className="inline">
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          className="inline-block whitespace-nowrap mr-[0.22em] last:mr-0"
        >
          {word.split("").map((ch, cIdx) => (
            <span
              key={cIdx}
              data-char
              className="inline-block will-change-[opacity]"
              style={{ opacity: 0.16 }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function InvestorsAndRuntime() {
  const [groupIdx, setGroupIdx] = useState(0);
  const runtimeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setGroupIdx((prev) => (prev + 1) % INVESTOR_GROUPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth fade-in (no blur!) for step 2 & step 3 as you scroll down (reversible on scroll up)
      gsap.utils.toArray<HTMLElement>("[data-fw-fade]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, runtimeRef);

    // Direct 60fps scroll-linked progress fill for both amber vertical lines (glued to scroll!)
    const section = runtimeRef.current;
    const line1 = section?.querySelector<HTMLElement>("[data-fw-line-1]");
    const line2 = section?.querySelector<HTMLElement>("[data-fw-line-fill]");
    let rafId = 0;

    const updateLine = (el: HTMLElement | null | undefined) => {
      if (!el || !el.parentElement) return;
      const rect = el.parentElement.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.56;
      const progress = Math.min(
        1,
        Math.max(0, (triggerY - rect.top) / Math.max(rect.height, 1))
      );
      el.style.transform = `scaleY(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        updateLine(line1);
        updateLine(line2);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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

      {/* Section 3: One Runtime. Every AI Surface. (exact match to Image 2 placement & rail geometry) */}
      <section
        ref={runtimeRef}
        id="runtime"
        className="w-full text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #222222 0%, #1d1d1d 140px, #191919 280px, #191919 100%)",
        }}
      >
        {/* Uses the EXACT same max-w-[1600px] px-14 grid-cols-[40%_60%] gap-10 as Investors above so //01 aligns straight under the corner dot! */}
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-14 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] lg:gap-10">
            <div className="hidden lg:block" />
            {/* Vertical Timeline Grid: Left rail (-ml-[18px] centers dot/line directly under the Investors corner dot) | Right content */}
            <div className="grid grid-cols-[36px_1fr] gap-x-5 sm:gap-x-7 lg:-ml-[18px]">
              {/* ===== //01 One runtime. ===== */}
              <div className="relative flex flex-col items-center pt-1">
                <span className="font-mono-zd text-[9px] text-[#f3b23a] leading-none mb-2">
                //01
                </span>
                <span className="w-[5px] h-[5px] rounded-full bg-[#f3b23a] shrink-0" />
                {/* Muted base line + scroll-linked amber fill connecting //01 down to //02 */}
                <div className="relative w-px flex-1 bg-white/15 mt-1.5 mb-2 min-h-[120px] overflow-hidden">
                  <div
                    data-fw-line-1
                    className="absolute inset-x-0 top-0 bottom-0 bg-[#f3b23a] origin-top"
                  />
                </div>
              </div>

              <div className="pb-20 sm:pb-24">
                <h2
                  data-scrub-trigger="1"
                  className="font-heading text-[48px] sm:text-[60px] md:text-[68px] leading-[0.98] tracking-[-0.025em] text-white font-normal"
                >
                  <CharRevealText words={STEP_1_WORDS} group="1" />
                </h2>
              </div>

              {/* ===== //02 Every AI surface. + INPUTS Card ===== */}
              <div className="relative flex flex-col items-center pt-1">
                <span className="font-mono-zd text-[9px] text-[#f3b23a] leading-none mb-2">
                //02
                </span>
                <span className="w-[5px] h-[5px] rounded-full bg-[#f3b23a] shrink-0" />
                {/* Muted base line + scroll-linked amber fill connecting //02 down to //03 */}
                <div className="relative w-px flex-1 bg-white/15 mt-1.5 mb-2 min-h-[300px] overflow-hidden">
                  <div
                    data-fw-line-fill
                    className="absolute inset-x-0 top-0 bottom-0 bg-[#f3b23a] origin-top"
                  />
                </div>
                <span className="w-[5px] h-[5px] rounded-full bg-[#f3b23a] shrink-0" />
              </div>

              <div data-fw-fade className="pb-20 sm:pb-24">
                <h2
                  data-scrub-trigger="2"
                  className="font-heading text-[48px] sm:text-[60px] md:text-[68px] leading-[0.98] tracking-[-0.025em] text-white font-normal mb-10 sm:mb-12"
                >
                  <CharRevealText words={STEP_2_WORDS} group="2" />
                </h2>

                {/* INPUTS Double-Bordered Grid Card */}
                <div className="max-w-[540px] p-[5px] rounded-[8px] border border-white/[0.08] bg-[#161616]">
                  <div
                    className="relative rounded-[5px] border border-white/[0.06] px-6 py-5 bg-[#191919]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  >
                    <div className="font-mono-zd text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55 pb-4 mb-5 border-b border-white/[0.06]">
                      Inputs
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
                      {INPUTS.map((label) => (
                        <div key={label} className="flex items-center gap-2.5">
                          <span className="w-[18px] h-[18px] rounded-[3px] bg-[#f3b23a]/15 border border-[#f3b23a]/40 text-[#f3b23a] font-mono-zd text-[7.5px] font-medium flex items-center justify-center shrink-0">
                            AI
                          </span>
                          <span className="font-label text-[11px] font-medium uppercase tracking-[0.04em] text-white/85 whitespace-nowrap">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ===== //03 Enforcement Statement + OUTPUTS Card ===== */}
              <div className="relative flex flex-col items-center pt-3">
                <span className="font-mono-zd text-[9px] text-white/45 leading-none">
                //03
                </span>
              </div>

              <div data-fw-fade>
                <h3
                  data-scrub-trigger="3"
                  className="font-heading text-[26px] sm:text-[30px] md:text-[31px] leading-[1.3] tracking-[-0.015em] text-white font-normal mb-12 sm:mb-14 max-w-[820px]"
                >
                  <CharRevealText words={STATEMENT_WORDS} group="3" />
                </h3>

                {/* OUTPUTS Double-Bordered Grid Card */}
                <div
                  data-fw-outputs
                  className="max-w-[540px] p-[5px] rounded-[8px] border border-white/[0.08] bg-[#161616]"
                >
                  <div
                    className="relative rounded-[5px] border border-white/[0.06] px-6 py-5 bg-[#191919]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  >
                    <div className="font-mono-zd text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55 pb-4 mb-5 border-b border-white/[0.06]">
                      Outputs
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
                      {OUTPUTS.map((label) => (
                        <div key={label} className="flex items-center gap-2.5">
                          <span className="text-[#f3b23a] text-[11px] leading-none shrink-0">
                            →
                          </span>
                          <span className="font-label text-[11px] font-medium uppercase tracking-[0.04em] text-white/85 whitespace-nowrap">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
