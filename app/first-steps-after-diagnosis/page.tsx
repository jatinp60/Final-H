import { AssistantChatPanel } from "@/components/assistant-chat-panel";
import { PageHero } from "@/components/page-hero";
import { firstSteps } from "@/lib/site-content";

export default function FirstStepsPage() {
  return (
    <main>
      <PageHero
        eyebrow="First steps after diagnosis"
        title="A steadier checklist for the first stretch of uncertainty."
        description="This page is designed to reduce overwhelm, not add to it. Use it as a gentle framework for what matters first, what can wait, and what questions may help next."
        secondaryHref="/questions-for-your-care-team"
        secondaryLabel="Prepare Your Questions"
      />

      <section className="container px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[34px] border border-white/80 bg-white/72 p-8 shadow-[0_18px_50px_rgba(15,23,42,0.05)] backdrop-blur">
            <div className="grid gap-4">
              {firstSteps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-[24px] border border-slate-100 bg-[#fcfbf9] px-5 py-4"
                >
                  <p className="text-sm font-medium text-slate-400">Step {index + 1}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:sticky lg:top-28">
            <AssistantChatPanel
              compact
              suggestions={[
                "Help me sort through what to do first.",
                "What information should I bring to my appointment?",
                "How do I keep track of everything?",
              ]}
            />
            <div className="rounded-[28px] border border-white/80 bg-white/72 p-6 text-sm leading-7 text-slate-600 shadow-[0_18px_50px_rgba(15,23,42,0.05)] backdrop-blur">
              You do not need to understand the entire road ahead before taking the next right step.
              Often the most helpful thing is simply writing down what feels unclear and bringing it
              with you.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
