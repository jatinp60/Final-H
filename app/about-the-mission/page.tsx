import { AssistantChatPanel } from "@/components/assistant-chat-panel";
import { PageHero } from "@/components/page-hero";

const missionPoints = [
  "The first days after a diagnosis are often emotionally flooded and information-heavy.",
  "Appointments can be brief, but the fear, confusion, and practical questions often continue afterward.",
  "This assistant exists to offer steadier support between those moments of clinical care.",
  "Its purpose is clarity, compassion, and continuity rather than certainty or replacement.",
];

export default function AboutMissionPage() {
  return (
    <main>
      <PageHero
        eyebrow="About the mission"
        title="Built around the emotional weight that often arrives after the appointment ends."
        description="This product exists because the need for support does not begin and end in the clinic. People often go home with questions, fear, paperwork, and decisions still echoing."
        secondaryHref="/meet-the-assistant"
        secondaryLabel="Meet the Assistant"
      />

      <section className="container px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            {missionPoints.map((point) => (
              <div
                key={point}
                className="rounded-[28px] border border-white/80 bg-white/74 p-6 text-sm leading-7 text-slate-700 shadow-[0_16px_45px_rgba(15,23,42,0.05)] backdrop-blur"
              >
                {point}
              </div>
            ))}
            <div className="rounded-[28px] border border-slate-100 bg-[#fbfaf8] p-6 text-sm leading-7 text-slate-600">
              The mission is not to offer false certainty. It is to create a more humane bridge
              between appointments, so users feel less alone while they wait, wonder, and prepare.
            </div>
          </div>

          <div className="space-y-6 lg:sticky lg:top-28">
            <AssistantChatPanel
              compact
              suggestions={[
                "Help me make sense of the questions in my head.",
                "I feel overwhelmed. Can we break things into steps?",
                "How can I prepare for my next conversation with my care team?",
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
