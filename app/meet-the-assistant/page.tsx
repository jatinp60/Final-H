import { AssistantChatPanel } from "@/components/assistant-chat-panel";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

const useCases = [
  "Understanding basic terminology in simpler language",
  "Turning fear or confusion into clear questions for the next appointment",
  "Preparing to talk with family, children, or a close friend",
  "Finding a calmer way to organize practical worries between visits",
];

const boundaries = [
  "It does not diagnose or interpret your results as medical advice.",
  "It does not replace therapy, counseling, or your oncology team.",
  "It does not make treatment decisions for you.",
  "It encourages human support whenever something becomes urgent, personal, or medically complex.",
];

export default function MeetTheAssistantPage() {
  return (
    <main>
      <PageHero
        eyebrow="Meet the assistant"
        title="A support companion designed for the hours between appointments."
        description="The assistant exists to make the in-between moments feel less isolating. It offers clearer language, steadier emotional support, and more structure when your questions keep changing shape."
        secondaryHref="/support-resources"
        secondaryLabel="Explore Support Resources"
      >
        <div className="max-w-xl rounded-[24px] border border-white/80 bg-white/70 px-5 py-4 text-sm leading-7 text-slate-500 shadow-[0_18px_45px_rgba(15,23,42,0.05)] backdrop-blur">
          It supports, not replaces, professional care. Its value is helping you feel more prepared,
          more organized, and a little less alone.
        </div>
      </PageHero>

      <section className="container px-6 pb-16">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-12">
            <div>
              <SectionHeading
                eyebrow="What it does"
                title="Helpful use cases, grounded in real moments."
              />
              <div className="mt-8 grid gap-4">
                {useCases.map((item) => (
                  <div key={item} className="rounded-[26px] border border-white/80 bg-white/74 p-5 text-sm leading-7 text-slate-700 shadow-[0_16px_45px_rgba(15,23,42,0.04)]">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="What it does not do"
                title="Clear boundaries are part of trust."
              />
              <div className="mt-8 grid gap-4">
                {boundaries.map((item) => (
                  <div key={item} className="rounded-[26px] border border-slate-100 bg-[#fbfaf8] p-5 text-sm leading-7 text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-28">
            <AssistantChatPanel
              compact
              suggestions={[
                "Help me prepare for my next appointment.",
                "Explain common diagnosis terms simply.",
                "How can I talk to my family about this?",
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
