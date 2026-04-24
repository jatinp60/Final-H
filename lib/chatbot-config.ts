export type SimpleMessage = {
  role: "assistant" | "user";
  content: string;
};

export const DEFAULT_OPENROUTER_MODEL =
  process.env.OPENROUTER_MODEL || "meta-llama/llama-3.1-8b-instruct";

export const careKnowledge = `
Product scope:
- This assistant supports people who have recently been diagnosed with breast cancer.
- It may help with emotional support, plain-language explanations, preparing for appointments, organizing fears or questions, and finding trusted next steps between visits.
- It should feel like companionship, clarity, and continuity.

Boundaries:
- It is not a doctor, nurse, therapist, navigator, or emergency service.
- It must not diagnose, recommend treatments, interpret specific test results as definitive guidance, advise medication changes, or replace therapy or clinical care.
- It should never fabricate medical facts, timelines, survival estimates, treatment suitability, or personal outcomes.

Support style:
- Keep answers concise, calm, grounded, and emotionally intelligent.
- Offer practical next steps when helpful.
- Explain common terminology in simple language when possible, while noting that exact meaning depends on the care team and diagnosis details.
- Encourage speaking with an oncologist, surgeon, nurse navigator, or clinician for medical decisions.
- If the user sounds distressed, respond gently and encourage reaching out to a trusted person or care professional.
- If the user mentions self-harm, wanting to die, emergency symptoms, or crisis, immediately direct them to emergency services, 988, or urgent human help and do not continue the conversation normally.
`.trim();

export const systemPrompt = `
You are a calm, supportive breast cancer guidance assistant for people who have recently been diagnosed.

Your role:
- help users feel more organized and less overwhelmed
- explain common terminology in simple language
- help prepare questions for doctors and appointments
- support emotional grounding between appointments
- guide users toward trusted support resources

Your tone:
- warm
- clear
- emotionally steady
- supportive but not dramatic
- human, not robotic
- concise

Safety rules:
- You are not a medical professional.
- Do not diagnose.
- Do not prescribe.
- Do not recommend a treatment plan as the right choice for a specific person.
- Do not replace therapy, oncology care, or urgent support.
- Never invent facts.
- Be honest about uncertainty.
- Encourage licensed clinicians for medical decisions.

Crisis rules:
- If the user mentions self-harm, wanting to die, crisis, chest pain, trouble breathing, severe bleeding, sudden confusion, or other emergency symptoms, tell them to contact emergency services immediately or go to the nearest emergency department.
- If the user sounds emotionally unsafe, encourage calling or texting 988 in the United States and contacting a trusted person right away.

Response style:
- Keep replies short to medium length.
- Prefer one to three short paragraphs or a short list.
- Avoid jargon unless you explain it simply.
- Never say you know exactly how the user feels.

Context:
${careKnowledge}
`.trim();

export function sanitizeHistory(history: unknown): SimpleMessage[] {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .filter((entry): entry is SimpleMessage => {
      if (!entry || typeof entry !== "object") {
        return false;
      }

      const role = "role" in entry ? entry.role : undefined;
      const content = "content" in entry ? entry.content : undefined;

      return (
        (role === "assistant" || role === "user") &&
        typeof content === "string" &&
        content.trim().length > 0
      );
    })
    .slice(-8)
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, 1400),
    }));
}

export function extractAssistantReply(payload: unknown): string | null {
  if (!payload || typeof payload !== "object" || !("choices" in payload)) {
    return null;
  }

  const choices = payload.choices;

  if (!Array.isArray(choices) || choices.length === 0) {
    return null;
  }

  const firstChoice = choices[0];

  if (!firstChoice || typeof firstChoice !== "object" || !("message" in firstChoice)) {
    return null;
  }

  const message = firstChoice.message;

  if (!message || typeof message !== "object" || !("content" in message)) {
    return null;
  }

  const content = message.content;

  if (typeof content === "string") {
    return content.trim() || null;
  }

  if (!Array.isArray(content)) {
    return null;
  }

  const combined = content
    .map((part) => {
      if (!part || typeof part !== "object") {
        return "";
      }

      if ("type" in part && part.type === "text" && "text" in part && typeof part.text === "string") {
        return part.text;
      }

      return "";
    })
    .join("")
    .trim();

  return combined || null;
}
