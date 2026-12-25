"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRightCircle, PlayIcon } from "./Icons";

const HERO_THUMBNAIL =
  "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6ab3dac1e7d1535571e3f426_zerodrift-front_page-ezgif.com-video-to-avif-converter.avif";
const VIDEO_HLS_URL =
  "https://vz-9e21b0f0-4b9.b-cdn.net/a665b981-044e-402c-8e59-282c467e02d8/playlist.m3u8";

export default function Hero() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full min-h-[100svh] bg-[#222222] text-white overflow-hidden flex flex-col px-2 pb-2 pt-[62px]"
      >
        {/* Rounded Inner Hero Container (matches .hero_bg-wrap border-radius: 16px inside #222 frame) */}
        <div className="relative flex-1 w-full rounded-[16px] bg-[#141414] overflow-hidden flex flex-col">
          {/* Exact Background Image (no dark overlay crushing the golden-orange glow) */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <img
              src="/assets/hero-bg.jpg"
              alt=""
              className="w-full h-full object-cover object-left-bottom"
            />
          </div>

          {/* Architectural 5-Track CSS Grid (top empty row flexes with 1fr so horizontal band hugs tightly right above the video card) */}
          <div className="relative z-10 flex-1 w-full grid grid-cols-1 lg:grid-cols-[34.5%_16px_1fr_16px_22.5%] lg:grid-rows-[1fr_16px_minmax(260px,295px)_16px_175px]">
            {/* ===== ROW 1: Top Empty Row (behind navbar) ===== */}
            <div className="hidden lg:block border-r border-b border-white/[0.055]" />
            <div className="hidden lg:block border-b border-white/[0.055]" />
            <div className="hidden lg:block border-x border-b border-white/[0.055]" />
            <div className="hidden lg:block border-b border-white/[0.055]" />
            <div className="hidden lg:block border-l border-b border-white/[0.055]" />

            {/* ===== ROW 2: Clean 16px Horizontal Band (NO vertical lines inside!) ===== */}
            <div className="hidden lg:block lg:col-span-5" />

            {/* ===== COL 1 (ROWS 3–5): Video Thumbnail Card (anchored tight to bottom with clean gap above) ===== */}
            <div className="lg:row-span-3 p-3 lg:p-3.5 border-t border-r border-white/[0.055] flex items-end">
              <div
                data-hero-reveal
                className="relative w-full h-full max-h-[460px] rounded-[6px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] group cursor-pointer"
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
                }}
                aria-label="Play ZeroDrift introduction video"
              >
                <img
                  src={HERO_THUMBNAIL}
                  alt="ZeroDrift Introduction"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Center Frosted Glass "Click to play" Pill */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="h-[54px] px-8 rounded-[6px] bg-white/20 hover:bg-white/30 backdrop-blur-[16px] border border-white/25 inline-flex items-center gap-3 text-white text-[14.5px] font-medium tracking-[-0.01em] transition-all duration-200 group-hover:scale-[1.02]">
                    <span>Click to play</span>
                    <PlayIcon className="w-[20px] h-[20px]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Gutter between Col 1 and Col 3 (Rows 3–5, clean empty vertical track!) */}
            <div className="hidden lg:block lg:row-span-3 border-t border-white/[0.055]" />

            {/* ===== ROW 3, COL 3: Headline ===== */}
            <div className="py-10 lg:py-12 px-6 lg:px-6 border-x border-t border-b border-white/[0.055] flex items-center">
              <h1
                data-hero-reveal
                className="font-heading text-[48px] sm:text-[64px] xl:text-[78px] leading-[0.98] tracking-[-0.025em] text-white font-normal"
              >
                The Enforcement
                <br />
                Runtime for AI.
              </h1>
            </div>

            {/* Row 3, Gutter between Col 3 and Col 5 */}
            <div className="hidden lg:block border-t border-b border-white/[0.055]" />

            {/* ===== ROW 3, COL 5: Orange CTA Button ===== */}
            <div className="py-8 lg:py-12 px-6 lg:pl-7 border-l border-t border-b border-white/[0.055] flex items-center lg:justify-start">
              <a
                data-hero-reveal
                href="#contact"
                className="group w-full sm:w-auto lg:w-[172px] h-[52px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[14.5px] font-semibold inline-flex items-center justify-between gap-3 transition-colors duration-200"
              >
                <span>Get a Demo</span>
                <ArrowRightCircle
                  bgClass="bg-black text-white"
                  sizeClass="w-[22px] h-[22px]"
                />
              </a>
            </div>

            {/* ===== ROW 4: Clean 16px Horizontal Band across Cols 3–5 (NO vertical lines inside!) ===== */}
            <div className="hidden lg:block lg:col-span-3" />

            {/* ===== ROW 5, COL 3: Subtext ===== */}
            <div className="py-8 lg:py-10 px-6 lg:px-6 border-x border-t border-white/[0.055] flex items-center">
              <p
                data-hero-reveal
                className="text-[16.5px] sm:text-[18px] leading-[1.45] text-[#c2bbb3] max-w-[440px] font-normal"
              >
                Every regulation, pre-loaded. Your policies, trained on top.
                Enforced on everything AI says. Before it&apos;s sent.
              </p>
            </div>

            {/* Row 5, Gutter between Col 3 and Col 5 */}
            <div className="hidden lg:block border-t border-white/[0.055]" />

            {/* ===== ROW 5, COL 5: Bottom-Right Empty Cell ===== */}
            <div className="hidden lg:block border-l border-t border-white/[0.055]" />
          </div>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-[1000px] aspect-video bg-black rounded-[8px] overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 border border-white/25 text-white flex items-center justify-center hover:bg-[#ff7114] hover:text-black transition-colors cursor-pointer"
            >
              ✕
            </button>
            <video
              controls
              autoPlay
              playsInline
              poster={HERO_THUMBNAIL}
              className="w-full h-full object-cover"
              src={VIDEO_HLS_URL}
            >
              Your browser does not support direct HLS video playback.
            </video>
          </div>
        </div>
      )}
    </>
  );
}
