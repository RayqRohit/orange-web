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
        className="relative w-full min-h-[100svh] bg-[#0c0c0c] text-white overflow-hidden flex flex-col pt-[108px]"
      >
        {/* Background Image + Warm Burnt Orange Glow (matches screenshot exactly) */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/assets/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover opacity-55 mix-blend-screen"
          />
          {/* Deep dark charcoal top/right wash */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 80% at 18% 92%, rgba(255,113,20,0.42) 0%, rgba(168,72,18,0.22) 32%, rgba(12,12,12,0.88) 70%, #0d0d0d 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(16,16,16,0.92) 0%, rgba(16,16,16,0.35) 38%, rgba(16,16,16,0.2) 70%, rgba(255,113,20,0.16) 100%)",
            }}
          />
        </div>

        {/* Architectural 3-Column Grid */}
        <div className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-7 flex flex-col">
          {/* Top empty grid row */}
          <div className="grid grid-cols-1 lg:grid-cols-[34.5%_43.5%_22%] flex-1 min-h-[110px] md:min-h-[155px] border-b border-white/12">
            <div className="hidden lg:block border-r border-white/12" />
            <div className="hidden lg:block border-r border-white/12" />
            <div className="hidden lg:block" />
          </div>

          {/* Main Hero Content Row */}
          <div className="grid grid-cols-1 lg:grid-cols-[34.5%_43.5%_22%]">
            {/* Column 1: Video Thumbnail Card */}
            <div className="py-5 lg:py-4 lg:pr-5 lg:border-r border-white/12 flex items-center">
              <div
                data-hero-reveal
                className="relative w-full aspect-square rounded-[4px] overflow-hidden bg-[#191919] border border-white/15 group cursor-pointer shadow-2xl"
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
                {/* Soft vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

                {/* Center Frosted Glass "Click to play" Pill */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="zd-glass-btn h-[52px] px-7 rounded-[4px] inline-flex items-center gap-3 text-white text-[14.5px] font-medium tracking-[-0.01em] transition-all duration-200 group-hover:scale-[1.03]">
                    <span>Click to play</span>
                    <PlayIcon className="w-[20px] h-[20px]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Column 2: H1 Headline + Subheadline split by hairline */}
            <div className="flex flex-col justify-between lg:border-r border-white/12">
              <div className="py-8 lg:py-10 lg:px-10 border-b border-white/12 flex-1 flex items-center">
                <h1
                  data-hero-reveal
                  className="font-heading text-[48px] sm:text-[62px] xl:text-[74px] leading-[1.02] tracking-[-0.025em] text-white font-normal"
                >
                  The Enforcement
                  <br />
                  Runtime for AI.
                </h1>
              </div>

              <div className="py-7 lg:py-9 lg:px-10">
                <p
                  data-hero-reveal
                  className="text-[16px] sm:text-[17.5px] leading-[1.45] text-[#a7a099] max-w-[440px] font-normal"
                >
                  Every regulation, pre-loaded. Your policies, trained on top.
                  Enforced on everything AI says. Before it&apos;s sent.
                </p>
              </div>
            </div>

            {/* Column 3: Orange CTA Button centered vertically */}
            <div className="flex flex-col">
              <div className="py-6 lg:py-10 lg:px-6 border-b border-white/12 flex-1 flex items-center lg:justify-center">
                <a
                  data-hero-reveal
                  href="#contact"
                  className="group w-full sm:w-auto lg:w-[172px] h-[54px] px-5 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[14.5px] font-semibold inline-flex items-center justify-between gap-3 transition-all duration-200 shadow-[0_8px_30px_rgba(255,113,20,0.28)]"
                >
                  <span>Get a Demo</span>
                  <ArrowRightCircle
                    bgClass="bg-black text-white"
                    sizeClass="w-[22px] h-[22px]"
                  />
                </a>
              </div>
              <div className="hidden lg:block py-9 lg:px-6 min-h-[120px]" />
            </div>
          </div>

          {/* Bottom thin accent strip */}
          <div className="h-[10px] w-full border-t border-white/12 mt-auto" />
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
