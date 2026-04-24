"use client";

import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Bot, Loader2, RefreshCcw, SendHorizonal } from "lucide-react";
import { cn } from "@/lib/utils";

type Role = "assistant" | "user";

type ChatMessage = {
  id: string;
  role: Role;
  content: string;
};

type AssistantChatPanelProps = {
  title?: string;
  intro?: string;
  compact?: boolean;
  suggestions?: string[];
};

const defaultSuggestions = [
  "What questions should I ask my doctor?",
  "What does stage mean?",
  "How do I prepare for my appointment?",
];

const defaultStarter =
  "Hello. I can help you sort through questions, language, and next steps after a breast cancer diagnosis. I am here to support you, not replace your care team.";

export function AssistantChatPanel({
  title = "Haven Care Assistant",
  intro = defaultStarter,
  compact = false,
  suggestions = defaultSuggestions,
}: AssistantChatPanelProps) {
  const initialMessage = useMemo<ChatMessage[]>(
    () => [{ id: "welcome", role: "assistant", content: intro }],
    [intro],
  );
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessage);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(initialMessage);
  }, [initialMessage]);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (viewport) {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading, error]);

  async function sendMessage(customText?: string) {
    const value = (customText ?? input).trim();

    if (!value || isLoading) {
      return;
    }

    const nextUserMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: "user",
      content: value,
    };

    const nextHistory = [...messages, nextUserMessage];

    setMessages(nextHistory);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: value,
          history: nextHistory.slice(-8).map(({ role, content }) => ({ role, content })),
        }),
      });

      const payload = (await response.json()) as { error?: string; reply?: string };

      if (!response.ok || !payload.reply) {
        throw new Error(payload.error ?? "The assistant could not respond right now.");
      }

      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          content: payload.reply as string,
        },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Something went wrong while contacting the assistant.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  }

  function resetConversation() {
    setMessages(initialMessage);
    setInput("");
    setError(null);
  }

  return (
    <section className="relative overflow-hidden rounded-[36px] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.93),rgba(255,255,255,0.86))] shadow-[0_25px_80px_rgba(121,129,158,0.14)] backdrop-blur-xl">
      <div className="absolute right-[-5rem] top-[-4rem] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(199,184,255,0.36),transparent_72%)] blur-3xl" />
      <header className="relative border-b border-slate-100 px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#dde6ff,#f2d9e0)] text-slate-700 shadow-[0_10px_35px_rgba(136,140,173,0.16)]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Live support surface
              </p>
              <h2 className="mt-1 text-xl font-medium text-slate-950">{title}</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                A quiet place to sort through concerns, questions, and next steps between
                appointments.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetConversation}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 transition hover:border-slate-300 hover:text-slate-900"
          >
            <RefreshCcw className="h-4 w-4" />
            Clear
          </button>
        </div>
      </header>

      <div
        ref={viewportRef}
        className={cn(
          "relative space-y-4 overflow-y-auto px-5 py-5",
          compact ? "max-h-[440px] min-h-[440px]" : "max-h-[560px] min-h-[560px]",
        )}
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[86%] rounded-[24px] px-4 py-3 text-sm leading-7 shadow-sm",
                message.role === "user"
                  ? "rounded-br-md bg-slate-950 text-white"
                  : "rounded-bl-md border border-[#ebe6f4] bg-[#fffdfd] text-slate-700",
              )}
            >
              {message.content}
            </div>
          </div>
        ))}

        {messages.length === 1 ? (
          <div className="rounded-[28px] border border-[#eee9f6] bg-[#faf8fc] p-4">
            <p className="text-sm font-medium text-slate-800">Try a gentle starting point:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendMessage(suggestion)}
                  className="rounded-full border border-[#e4dcef] bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {isLoading ? (
          <div className="flex justify-start">
            <div className="rounded-[24px] rounded-bl-md border border-[#ebe6f4] bg-[#fffdfd] px-4 py-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#b9ace8] [animation-delay:-0.2s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#d3bdd6] [animation-delay:-0.1s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#c5d6ff]" />
                </span>
                <span>Thinking with you...</span>
              </div>
            </div>
          </div>
        ) : null}

        {error ? (
          <div className="flex items-start gap-3 rounded-[24px] border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{error} If this is urgent or medical, please contact your care team directly.</p>
          </div>
        ) : null}
      </div>

      <footer className="border-t border-slate-100 px-5 py-5">
        <div className="mb-4 rounded-[22px] border border-slate-100 bg-[#fbfaf8] px-4 py-3 text-xs leading-5 text-slate-500">
          This assistant is not a doctor, does not diagnose, and is meant to support you between
          appointments. For urgent symptoms, emergencies, or treatment decisions, contact a clinician
          right away.
        </div>

        <form onSubmit={handleSubmit} className="flex items-end gap-3">
          <label htmlFor="assistant-input" className="sr-only">
            Ask the assistant a question
          </label>
          <textarea
            id="assistant-input"
            rows={1}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about terminology, appointments, next steps, or how to organize your questions..."
            className="min-h-[58px] flex-1 resize-none rounded-[24px] border border-slate-200 bg-[#faf9fc] px-4 py-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#d9cbff] focus:bg-white"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-[24px] bg-slate-950 text-white shadow-[0_16px_40px_rgba(15,23,42,0.14)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label="Send message"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <SendHorizonal className="h-5 w-5" />}
          </button>
        </form>
      </footer>
    </section>
  );
}
