import { AssistantChatPanel } from "@/components/assistant-chat-panel";
import { PageHero } from "@/components/page-hero";
import { careTeamQuestionGroups } from "@/lib/site-content";

export default function QuestionsForCareTeamPage() {
  return (
    <main>
      <PageHero
        eyebrow="Questions for your care team"
        title="A clearer way to prepare for the conversation that matters most."
        description="Use these prompts as a checklist, a note you can copy, or a starting place for your own list. You do not need to ask everything at once."
        secondaryHref="/first-steps-after-diagnosis"
        secondaryLabel="Review First Steps"
      />

      <section className="container px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div className="space-y-5">
            {careTeamQuestionGroups.map((group) => (
              <section
                key={group.title}
                className="rounded-[30px] border border-white/80 bg-white/74 p-7 shadow-[0_16px_45px_rgba(15,23,42,0.05)] backdrop-blur"
              >
                <h2 className="font-serif text-3xl tracking-[-0.04em] text-slate-950">
                  {group.title}
                </h2>
                <div className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <label
                      key={item}
                      className="flex gap-3 rounded-[22px] border border-slate-100 bg-[#fcfbf9] px-4 py-4 text-sm leading-7 text-slate-700"
                    >
                      <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="space-y-6 lg:sticky lg:top-28">
            <AssistantChatPanel
              compact
              suggestions={[
                "Help me narrow this down to my top three questions.",
                "What should I ask about side effects?",
                "How can I ask for clarification without feeling embarrassed?",
              ]}
            />
            <div className="rounded-[28px] border border-white/80 bg-white/74 p-6 text-sm leading-7 text-slate-600 shadow-[0_16px_45px_rgba(15,23,42,0.05)] backdrop-blur">
              If it helps, bring this page to your appointment or copy the questions into your
              notes app. Many people find it easier to ask questions when they do not have to
              remember everything in the moment.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
