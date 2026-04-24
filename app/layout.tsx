import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Haven Care",
  description:
    "A premium healthcare support assistant experience for people recently diagnosed with breast cancer.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="relative min-h-screen overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-[-10rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(204,190,255,0.44),rgba(204,190,255,0.08)_45%,transparent_72%)] blur-3xl" />
            <div className="absolute right-[-8rem] top-[2rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(250,209,218,0.42),rgba(191,216,255,0.14)_46%,transparent_72%)] blur-3xl" />
            <div className="absolute bottom-[-12rem] left-[25%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(196,215,255,0.2),transparent_68%)] blur-3xl" />
          </div>
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
