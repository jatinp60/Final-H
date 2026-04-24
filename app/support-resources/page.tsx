import { AssistantChatPanel } from "@/components/assistant-chat-panel";
import { PageHero } from "@/components/page-hero";
import { resourceCategories } from "@/lib/site-content";

export default function SupportResourcesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Support resources"
        title="Support can look practical, emotional, and human all at once."
        description="This page is structured to make space for the kinds of help people often need after diagnosis, from counseling and support groups to navigation and financial guidance."
        secondaryHref="/get-help-now"
        secondaryLabel="Get Help Now"
      />

      <section className="container px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div className="grid gap-4 md:grid-cols-2">
            {resourceCategories.map((resource) => (
              <article
                key={resource.title}
                className="rounded-[28px] border border-white/80 bg-white/74 p-6 shadow-[0_16px_45px_rgba(15,23,42,0.05)] backdrop-blur"
              >
                <p className="text-sm font-medium tracking-[0.18em] text-slate-400 uppercase">
                  Resource area
                </p>
                <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] text-slate-950">
                  {resource.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">{resource.description}</p>
              </article>
            ))}
          </div>

          <div className="space-y-6 lg:sticky lg:top-28">
            <AssistantChatPanel
              compact
              suggestions={[
                "What kind of emotional support might help me right now?",
                "How do I ask for help from family or friends?",
                "What support can I ask my cancer center about?",
              ]}
            />
            <div className="rounded-[28px] border border-white/80 bg-white/74 p-6 text-sm leading-7 text-slate-600 shadow-[0_16px_45px_rgba(15,23,42,0.05)] backdrop-blur">
              This structure is ready for real links later. For now, it gives users a calm map of
              the kinds of support they may want to ask about.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
