"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/site-content";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-[rgba(250,248,245,0.78)] backdrop-blur-xl">
      <div className="container px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#dde7ff,#f3d6de)] text-sm font-semibold text-slate-700 shadow-[0_10px_35px_rgba(125,136,163,0.14)]">
              HC
            </span>
            <span>
              <span className="block text-sm font-medium text-slate-950">Haven Care</span>
              <span className="block text-xs text-slate-500">Guided support after diagnosis</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition",
                    isActive
                      ? "bg-white text-slate-950 shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
                      : "text-slate-500 hover:text-slate-900",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/#assistant"
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white shadow-[0_14px_40px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5"
          >
            Start a Conversation
          </Link>
        </div>

        <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 xl:hidden">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-2 text-sm transition",
                  isActive
                    ? "bg-white text-slate-950 shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
                    : "border border-white/60 bg-white/50 text-slate-500 hover:text-slate-900",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
