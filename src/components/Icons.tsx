import React from "react";

export function ZeroDriftMark({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11.2 2.5h9.6l8.7 8.7v9.6l-8.7 8.7h-9.6L2.5 20.8v-9.6l8.7-8.7z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeDasharray="2 1.8"
      />
      <path
        d="M12.2 6.8h7.6l5.4 5.4v7.6l-5.4 5.4h-7.6l-5.4-5.4v-7.6l5.4-5.4z"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M13.5 11.2h5l2.3 2.3v5l-2.3 2.3h-5l-2.3-2.3v-5l2.3-2.3z"
        fill="#000000"
      />
    </svg>
  );
}

export function ZeroDriftLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2cb3979761a0867003_logo.svg"
      alt="ZeroDrift"
      className={`h-6 w-auto object-contain select-none ${className}`}
    />
  );
}

export function TechCrunchIcon({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 0h18v6h-6v12H6V6H0V0z" fill="#00D100" />
      <path d="M24 0h12v6H24V0z" fill="#00D100" />
      <path d="M18 6h6v6h12v6H18V6z" fill="#00D100" />
    </svg>
  );
}

export function ArrowRightCircle({
  bgClass = "bg-black text-white",
  sizeClass = "w-5 h-5",
}: {
  bgClass?: string;
  sizeClass?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${bgClass} ${sizeClass}`}
    >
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
  );
}

export function PlayIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="9.5" fill="#ff7114" />
      <circle cx="10" cy="10" r="5.5" stroke="#fff" strokeWidth="1.1" opacity="0.85" />
      <path d="M8.8 7.5L12.6 10L8.8 12.5V7.5Z" fill="#fff" />
    </svg>
  );
}

export function NavPrefixArrow() {
  return (
    <span className="self-start pb-[8px] flex-shrink-0 flex items-center justify-center">
      <span className="text-[#f3b23a] text-[8px] font-medium leading-[8px] uppercase whitespace-nowrap">
        →
      </span>
    </span>
  );
}

export function NavChevron({ open = false }: { open?: boolean }) {
  return (
    <span className="w-[19.2px] h-[19.2px] rounded-[2px] bg-white/10 flex items-center justify-center shrink-0">
      <img
        src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a193ea9cb6467aa2041a322_Caret%20Down%20MD.svg"
        alt=""
        className={`w-4 h-4 object-contain transition-transform duration-200 ${
          open ? "rotate-180" : ""
        }`}
      />
    </span>
  );
}
