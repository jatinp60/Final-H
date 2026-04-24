import Link from "next/link";
import { AssistantChatPanel } from "@/components/assistant-chat-panel";
import { SectionHeading } from "@/components/section-heading";
import { firstSteps, heroPromptSuggestions, sampleQuestions } from "@/lib/site-content";

const supportPillars = [
  {
    title: "Emotional support during overwhelming moments",
    description:
      "Offers calm, steady language when everything feels too fast, too technical, or too uncertain.",
  },
  {
    title: "Clear explanations in simple language",
    description:
      "Helps unpack unfamiliar terms so you can feel more oriented before your next appointment.",
  },
  {
    title: "Help preparing for appointments and next steps",
    description:
      "Turns racing thoughts into organized questions, notes, and practical reminders you can bring with you.",
  },
];

const helpItems = [
  "Understand common breast cancer terms in simpler language",
  "Prepare better questions for doctors and nurse navigators",
  "Organize fears, concerns, and what feels most urgent",
  "Feel more steady between visits instead of holding everything alone",
  "Identify trusted support resources for emotional and practical help",
];

export default function HomePage() {
  return (
    <main>
      <section className="container px-6 pb-20 pt-14 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="max-w-2xl pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
              AI-GUIDED SUPPORT FOR NEWLY DIAGNOSED PATIENTS
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[0.94] tracking-[-0.05em] text-slate-950 md:text-7xl">
              A calmer place to start after a breast cancer diagnosis.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Emotional support, clear explanations, and help preparing for what comes next. Built
              for the moments between appointments when fear, questions, and information all arrive
              at once.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#assistant"
                className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white shadow-[0_16px_45px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5"
              >
                Talk to the Assistant
              </a>
              <a
                href="#first-steps"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-[0_12px_30px_rgba(15,23,42,0.04)] transition hover:border-slate-300"
              >
                Explore First Steps
              </a>
            </div>

            <div className="mt-8 max-w-lg rounded-[24px] border border-white/80 bg-white/70 px-5 py-4 text-sm leading-7 text-slate-500 shadow-[0_18px_45px_rgba(15,23,42,0.05)] backdrop-blur">
              This assistant does not replace a doctor, therapist, or care team. It is here to
              support you between appointments with clarity, steadiness, and practical guidance.
            </div>
          </div>

          <div id="assistant" className="lg:sticky lg:top-28">
            <AssistantChatPanel suggestions={heroPromptSuggestions} />
          </div>
        </div>
      </section>

      <section className="container px-6 py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {supportPillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[30px] border border-white/80 bg-white/72 p-7 shadow-[0_20px_55px_rgba(15,23,42,0.05)] backdrop-blur"
            >
              <p className="text-sm font-medium tracking-[0.18em] text-slate-400 uppercase">
                Support pillar
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-tight tracking-[-0.04em] text-slate-950">
                {pillar.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <SectionHeading
            eyebrow="How it helps"
            title="Companionship, clarity, and continuity when your mind is carrying too much."
            description="The assistant is designed for people like Gail: newly diagnosed, emotionally overloaded, trying to understand medical language, daily life impact, and what to ask next."
          />

          <div className="rounded-[34px] border border-white/80 bg-white/72 p-8 shadow-[0_20px_55px_rgba(15,23,42,0.05)] backdrop-blur">
            <div className="grid gap-4">
              {helpItems.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-[24px] border border-slate-100 bg-[#fcfbf9] px-5 py-4"
                >
                  <div className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[linear-gradient(135deg,#b7cfff,#e6bccc)]" />
                  <p className="text-sm leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container px-6 py-16">
        <div className="rounded-[38px] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(255,255,255,0.74))] px-8 py-10 shadow-[0_20px_55px_rgba(15,23,42,0.05)] backdrop-blur md:px-12">
          <SectionHeading
            eyebrow="Sample questions"
            title="Small starting points for big feelings and unfamiliar decisions."
            description="Use one of these prompts to begin when you do not know what to ask first."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {sampleQuestions.map((question) => (
              <button
                key={question}
                type="button"
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-700 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition hover:border-slate-300 hover:bg-slate-50"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="first-steps" className="container px-6 py-16">
        <SectionHeading
          eyebrow="First steps after diagnosis"
          title="A steadier way to move through the first days."
          description="You do not need to process everything at once. These first steps are meant to reduce overload and help you regain a little structure."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {firstSteps.map((step, index) => (
            <div
              key={step}
              className="rounded-[28px] border border-white/80 bg-white/72 p-6 shadow-[0_16px_45px_rgba(15,23,42,0.04)] backdrop-blur"
            >
              <p className="text-sm font-medium text-slate-400">Step {index + 1}</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container px-6 py-16">
        <div className="grid gap-8 rounded-[38px] border border-white/80 bg-[#fbfaf8] px-8 py-10 shadow-[0_20px_55px_rgba(15,23,42,0.05)] md:grid-cols-3 md:px-12">
          <div className="md:col-span-1">
            <SectionHeading
              eyebrow="Trust and safety"
              title="Designed to support, with clear boundaries."
            />
          </div>
          <div className="space-y-4 md:col-span-2">
            {[
              "This assistant is not a doctor and does not diagnose.",
              "It does not replace therapy, oncology care, or clinical decision-making.",
              "It is meant to support users between appointments with clarity and steadiness.",
              "For medical decisions, users should speak with their oncologist, nurse navigator, surgeon, or care team.",
              "If someone is in crisis or having a medical emergency, they should contact emergency or crisis support immediately.",
            ].map((item) => (
              <div key={item} className="rounded-[24px] border border-slate-100 bg-white p-5 text-sm leading-7 text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container px-6 pb-28 pt-8">
        <div className="rounded-[40px] border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.94),rgba(247,243,255,0.88),rgba(255,248,249,0.92))] px-8 py-14 text-center shadow-[0_26px_70px_rgba(15,23,42,0.06)] md:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">
            A steadier next step
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight tracking-[-0.04em] text-slate-950 md:text-6xl">
            You do not have to carry all of this alone.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
            Begin with one question, one concern, or one thing you want to understand more
            clearly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/#assistant"
              className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white shadow-[0_16px_45px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5"
            >
              Start a Conversation
            </Link>
            <Link
              href="/questions-for-your-care-team"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-[0_12px_30px_rgba(15,23,42,0.04)] transition hover:border-slate-300"
            >
              Prepare for Your Next Appointment
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
