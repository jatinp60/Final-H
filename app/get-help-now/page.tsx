import { PageHero } from "@/components/page-hero";

const emergencyCards = [
  {
    title: "Medical emergency",
    copy:
      "If you have severe symptoms, trouble breathing, chest pain, heavy bleeding, sudden confusion, or another emergency, call emergency services immediately or go to the nearest emergency department.",
  },
  {
    title: "Emotional crisis",
    copy:
      "If you feel unsafe, are thinking about harming yourself, or feel unable to cope, call or text 988 in the United States now and reach out to a trusted person right away.",
  },
  {
    title: "Urgent care question",
    copy:
      "If something is not an emergency but feels medically urgent, contact your oncologist, nurse navigator, surgeon, clinic line, or on-call care team as soon as possible.",
  },
];

export default function GetHelpNowPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get help now"
        title="When something feels urgent, the next step should be human and immediate."
        description="This page is here for moments when the assistant should not be the main tool. If your need is urgent, medical, or emotionally unsafe, please use direct human support."
        primaryHref="/#assistant"
        primaryLabel="Back to the Assistant"
        secondaryHref="/support-resources"
        secondaryLabel="Support Resources"
      />

      <section className="container px-6 pb-24">
        <div className="grid gap-5 md:grid-cols-3">
          {emergencyCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[30px] border border-white/80 bg-white/76 p-7 shadow-[0_16px_45px_rgba(15,23,42,0.05)] backdrop-blur"
            >
              <p className="text-sm font-medium tracking-[0.18em] text-slate-400 uppercase">
                Immediate pathway
              </p>
              <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] text-slate-950">
                {card.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{card.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
