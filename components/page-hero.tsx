import Link from "next/link";
import { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  primaryHref = "/#assistant",
  primaryLabel = "Start a Conversation",
  secondaryHref,
  secondaryLabel,
}: PageHeroProps) {
  return (
    <section className="container px-6 pb-14 pt-14 md:pt-20">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.045em] text-slate-950 md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{description}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={primaryHref}
              className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white shadow-[0_16px_45px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5"
            >
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-[0_12px_30px_rgba(15,23,42,0.04)] transition hover:border-slate-300"
              >
                {secondaryLabel}
              </Link>
            ) : null}
          </div>

          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
