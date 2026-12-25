import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZeroDrift | The Enforcement Runtime for AI",
  description:
    "ZeroDrift checks everything AI says against regulations like SEC, FINRA, and HIPAA plus your own company policies, then fixes or blocks violations before they're sent.",
  icons: {
    icon: "/assets/favicon.jpg",
    apple: "/assets/favicon.jpg",
  },
  openGraph: {
    title: "ZeroDrift | The Enforcement Runtime for AI",
    description:
      "ZeroDrift checks everything AI says against regulations like SEC, FINRA, and HIPAA plus your own company policies, then fixes or blocks violations before they're sent.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#ff7114] selection:text-black">
        {children}
      </body>
    </html>
  );
}
