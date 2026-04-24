import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/70 bg-[rgba(255,255,255,0.56)]">
      <div className="container flex flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-900">Haven Care</p>
          <p className="mt-1 max-w-lg text-sm leading-6 text-slate-500">
            Calm support, clearer questions, and steadier next steps between appointments.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-500">
          <Link href="/meet-the-assistant" className="hover:text-slate-900">
            Meet the Assistant
          </Link>
          <Link href="/support-resources" className="hover:text-slate-900">
            Support Resources
          </Link>
          <Link href="/get-help-now" className="hover:text-slate-900">
            Get Help Now
          </Link>
        </div>
      </div>
    </footer>
  );
}
